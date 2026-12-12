import { createJourney, drawExpress } from './sunset-express.js';
// Zero account or habit data leaves the device; coordinates are rounded to 0.1 deg and never persisted.

const WEATHER_CACHE_KEY = 'habitarc_local_weather_v1';
const WEATHER_OVERRIDE_KEY = 'habitarc_weather_override';
const WEATHER_TTL_MS = 30 * 60 * 1000;

// Warp the existing artwork timeline to the local sunrise and sunset, in epoch seconds.
// With no fresh solar forecast, keep the offline, device-clock sky.
export function solarHour(now, sun, fallback) {
  if (!sun || !Number.isFinite(sun.rise) || !Number.isFinite(sun.set) || sun.set <= sun.rise) return fallback;
  const morning = (now - sun.rise) / 3600;
  const evening = (now - sun.set) / 3600;
  if (morning < -2 || evening > 2) return 0;
  if (morning <= 0) return 6.1 + morning;
  if (evening >= 0) return 19 + evening;
  return 6.1 + 12.9 * morning / (morning - evening);
}

export function computeSkyWeights(h) {
  const keys = [
    { name: 'night',   t: 0.0 },
    { name: 'night',   t: 4.8 },
    { name: 'morning', t: 6.5 },
    { name: 'morning', t: 8.2 },
    { name: 'day',     t: 11.2 },
    { name: 'day',     t: 15.6 },
    { name: 'golden',  t: 17.4 },
    { name: 'sunset',  t: 18.65 },
    { name: 'sunset',  t: 19.35 },
    { name: 'night',   t: 20.85 },
    { name: 'night',   t: 24.0 },
  ];
  const u = ((Number(h) % 24) + 24) % 24;
  const w = { morning: 0, day: 0, golden: 0, sunset: 0, night: 0 };
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (u >= a.t && u <= b.t) {
      if (a.name === b.name || b.t === a.t) {
        w[a.name] = 1;
      } else {
        const f = (u - a.t) / (b.t - a.t);
        const s = f * f * (3 - 2 * f);
        w[a.name] += (1 - s);
        w[b.name] += s;
      }
      break;
    }
  }
  return w;
}

export function classifyWmoWeather(code, precip = 0) {
  const c = Number(code ?? 0);
  const p = Number(precip ?? 0);
  if (c >= 95) return 'storm';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow';
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || p > 0.15) return 'rain';
  return 'clear';
}

function readCachedWeather() {
  try {
    const ov = localStorage.getItem(WEATHER_OVERRIDE_KEY);
    if (ov === 'clear' || ov === 'rain' || ov === 'storm' || ov === 'snow') {
      return { wx: ov, fresh: true };
    }
    const raw = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || 'null');
    if (raw && (raw.wx === 'clear' || raw.wx === 'rain' || raw.wx === 'storm' || raw.wx === 'snow')) {
      const fresh = (Date.now() - Number(raw.ts || 0)) < WEATHER_TTL_MS;
      return { wx: raw.wx, fresh, sun: fresh ? raw.sun : null };
    }
  } catch { /* ignore storage errors */ }
  return { wx: 'clear', fresh: false };
}

function fetchPrivacySafe(url, ms) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : 0;
  const opts = {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    ...(ctrl ? { signal: ctrl.signal } : {}),
  };
  return fetch(url, opts).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

let inflightWeatherPromise = null;
async function fetchLocalAreaWeather() {
  if (inflightWeatherPromise) return inflightWeatherPromise;
  inflightWeatherPromise = (async () => {
    const gRes = await fetchPrivacySafe('https://get.geojs.io/v1/ip/geo.json', 2600);
    if (!gRes.ok) return null;
    const location = await gRes.json();
    const lat = Number.parseFloat(location?.latitude);
    const lon = Number.parseFloat(location?.longitude);
    // A time zone can span many climates. Don't show another city's weather on lookup failure.
    if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) return null;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(1)}&longitude=${lon.toFixed(1)}`
      + '&current=weather_code,precipitation&daily=sunrise,sunset&timezone=auto&timeformat=unixtime&forecast_days=1';
    const wRes = await fetchPrivacySafe(url, 3400);
    if (!wRes.ok) return null;
    const data = await wRes.json();
    if (!Number.isFinite(data?.current?.weather_code)) return null;
    const wx = classifyWmoWeather(data.current.weather_code, data.current.precipitation);
    const rise = data.daily?.sunrise?.[0];
    const set = data.daily?.sunset?.[0];
    const sun = Number.isFinite(rise) && Number.isFinite(set) && set > rise ? { rise, set } : undefined;
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify({ wx, ts: Date.now(), sun }));
    } catch { /* ignore quota errors */ }
    return { wx, sun };
  })().catch(() => null).finally(() => {
    inflightWeatherPromise = null;
  });
  return inflightWeatherPromise;
}

let activeController = null;

export function mountDashboardScenery() {
  const canvas = document.getElementById('ha-s1-sky-canvas');
  const hero = canvas?.closest('.ha-progress-card');
  const skyStage = canvas?.parentElement;
  const ctx = canvas?.getContext('2d');
  if (!hero || !skyStage || !ctx) return;
  if (activeController?.canvas === canvas && canvas.isConnected) {
    activeController.refresh();
    return;
  }
  activeController?.destroy();
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const journey = createJourney();
  const start = performance.now();
  let curWeather = 'clear';
  let sun;
  let curHourOverride = null;
  let scene = 'Day';
  let frameId = 0;
  let lastPaint = 0;
  let visible = true;
  let destroyed = false;

  function setProgress(progress, animate = false) {
    journey.update(progress, performance.now(), animate && !reducedMotion?.matches && !document.hidden);
    drawFrame(performance.now());
  }

  function getEffectiveHour() {
    if (typeof curHourOverride === 'number' && Number.isFinite(curHourOverride)) {
      return ((curHourOverride % 24) + 24) % 24;
    }
    const now = new Date();
    return solarHour(now.getTime() / 1000, sun, now.getHours() + now.getMinutes() / 60);
  }

  function updateSkyLayers() {
    const skyWeights = computeSkyWeights(getEffectiveHour());
    scene = curWeather !== 'clear' ? curWeather[0].toUpperCase() + curWeather.slice(1)
      : skyWeights.night >= 0.5 ? 'Night' : skyWeights.sunset >= 0.5 ? 'Sunset' : 'Day';
    const precip = (curWeather === 'rain' || curWeather === 'storm' || curWeather === 'snow') ? 1 : 0;
    const clear = 1 - precip;

    const setOp = (sel, val) => {
      const el = skyStage.querySelector(sel);
      if (el) el.style.opacity = Math.max(0, Math.min(1, val)).toFixed(3);
    };

    setOp('.is-morn', skyWeights.morning * clear);
    setOp('.is-day', skyWeights.day * clear);
    setOp('.is-gold', skyWeights.golden * clear);
    setOp('.is-sun', skyWeights.sunset * clear);
    setOp('.is-night', skyWeights.night * clear);
    setOp('.is-rain-day', precip * (skyWeights.morning + skyWeights.day));
    setOp('.is-rain-eve', precip * (skyWeights.golden + skyWeights.sunset));
    setOp('.is-rain-night', precip * skyWeights.night);

    hero.dataset.s1Weather = curWeather;
    hero.dataset.scene = scene;
  }

  function drawFrame(now) {
    if (destroyed || !canvas.isConnected || document.hidden || !visible) return;
    const still = reducedMotion?.matches;
    drawExpress(ctx, scene, journey.position(now), still ? 0 : (now - start) / 1000,
      still ? -1 : journey.effects(now));
    lastPaint = now;
  }

  function animate(now) {
    if (!canvas.isConnected) return destroy();
    if (document.hidden || !visible || reducedMotion?.matches || destroyed) return;
    // Pixel movement does not need a full 60/120 FPS repaint.
    if (now - lastPaint >= 1000 / 30 - 1) drawFrame(now);
    frameId = requestAnimationFrame(animate);
  }

  function syncLoop() {
    cancelAnimationFrame(frameId);
    if (document.hidden || !visible || destroyed) return;
    if (reducedMotion?.matches) journey.settle();
    drawFrame(performance.now());
    if (!reducedMotion?.matches) frameId = requestAnimationFrame(animate);
  }

  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    syncLoop();
  }) : null;
  observer?.observe(hero);

  function refresh() {
    if (destroyed || !hero.isConnected) {
      destroy();
      return;
    }
    const cached = readCachedWeather();
    curWeather = cached.wx;
    sun = cached.sun;
    updateSkyLayers();
    syncLoop();
    if (!cached.fresh && typeof navigator !== 'undefined' && navigator.onLine !== false) {
      void fetchLocalAreaWeather().then(result => {
        if (!destroyed && result && hero.isConnected && curHourOverride == null) {
          curWeather = result.wx;
          sun = result.sun;
          updateSkyLayers();
          syncLoop();
        }
      });
    }
  }

  const onReducedMotionChange = () => {
    if (!hero.isConnected) { destroy(); return; }
    syncLoop();
  };
  reducedMotion?.addEventListener?.('change', onReducedMotionChange);

  const onVisibility = () => {
    if (!hero.isConnected) { destroy(); return; }
    if (document.hidden) {
      cancelAnimationFrame(frameId);
    } else {
      refresh();
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  const clockTimer = window.setInterval(() => {
    if (!hero.isConnected) { destroy(); return; }
    if (!document.hidden) refresh();
  }, 60 * 1000);

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    cancelAnimationFrame(frameId);
    observer?.disconnect();
    window.removeEventListener('online', refresh);
    clearInterval(clockTimer);
    reducedMotion?.removeEventListener?.('change', onReducedMotionChange);
    document.removeEventListener('visibilitychange', onVisibility);
    if (activeController?.canvas === canvas) activeController = null;
  }

  activeController = {
    canvas,
    refresh,
    setProgress,
    rewardDelay: () => journey.rewardDelay(performance.now()),
    destroy,
    setPreview({ hour = null, weather = null } = {}) {
      curHourOverride = (typeof hour === 'number' && Number.isFinite(hour)) ? hour : null;
      if (weather === 'clear' || weather === 'rain' || weather === 'storm' || weather === 'snow') {
        curWeather = weather;
      } else {
        curWeather = readCachedWeather().wx;
      }
      updateSkyLayers();
      syncLoop();
    },
  };

  window.HabitArcScenery = activeController;
  window.addEventListener('online', refresh);
  setProgress(window.HabitArc.getTodayProgress());
  refresh();
}
