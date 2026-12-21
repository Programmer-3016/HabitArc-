import { createJourney, drawExpress } from './sunset-express.js';
// Zero account or habit data leaves the device; coordinates are rounded to 0.1 deg and never persisted.

const WEATHER_CACHE_KEY = 'habitarc_local_weather_v1';
const WEATHER_TYPES = new Set(['clear', 'cloudy', 'fog', 'rain', 'storm', 'snow']);
const WEATHER_TTL_MS = 15 * 60 * 1000;
// When a refresh fails, the last known weather is closer to the truth than a clear sky.
const WEATHER_STALE_MS = 3 * 60 * 60 * 1000;
// Gusts from Beaufort 8 (a gale) upward read as a storm even with no thunder.
const STORM_GUST_KMH = 62;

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

// `now` holds the measured amounts (mm, cm, km/h); `soon` the forecast for the next hour.
// A storm on its way shows as a storm, because that is what people want to know.
export function classifyWmoWeather(code, precip = 0, now = {}, soon = {}) {
  const c = Number(code ?? 0);
  const p = Number(precip ?? 0);
  const num = v => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const soonCode = Number(soon.code ?? -1);
  if (c >= 95 || soonCode >= 95 || num(now.gusts) >= STORM_GUST_KMH) return 'storm';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86 || num(now.snowfall) > 0) return 'snow';
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || num(now.rain) + num(now.showers) > 0.05 || p > 0.15) return 'rain';
  if (c === 45 || c === 48) return 'fog';
  if (c === 3) return 'cloudy';
  return 'clear';
}

// Says whether the storm is here or only on its way, for the label on the card.
export function stormIsComing(code, now = {}, soon = {}) {
  const num = v => (Number.isFinite(Number(v)) ? Number(v) : 0);
  return Number(code ?? 0) < 95 && num(now.gusts) < STORM_GUST_KMH && Number(soon.code ?? -1) >= 95;
}

export const WEATHER_LABELS = { clear: 'Clear', cloudy: 'Cloudy', fog: 'Fog', rain: 'Rain', storm: 'Storm', snow: 'Snow' };

function readCachedWeather() {
  try {
    const raw = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || 'null');
    const age = Date.now() - Number(raw?.ts);
    if (WEATHER_TYPES.has(raw?.wx) && age >= 0 && age < WEATHER_STALE_MS) {
      return { wx: raw.wx, fresh: age < WEATHER_TTL_MS, known: true, sun: raw.sun, coming: !!raw.coming, exact: !!raw.exact };
    }
  } catch { /* ignore storage errors */ }
  return { wx: 'clear', fresh: false, known: false };
}

// The exact area, only when the person has already allowed location. Never asks on its own.
function exactPosition(ask = false) {
  return new Promise(resolve => {
    const geo = typeof navigator !== 'undefined' ? navigator.geolocation : null;
    if (!geo) return resolve(null);
    const read = () => geo.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: false, maximumAge: 30 * 60 * 1000, timeout: ask ? 15000 : 5000 });
    if (ask) return read();
    const query = navigator.permissions?.query?.({ name: 'geolocation' });
    if (!query) return resolve(null);
    query.then(state => (state.state === 'granted' ? read() : resolve(null)), () => resolve(null));
  });
}

async function locationPermission() {
  try { return (await navigator.permissions?.query?.({ name: 'geolocation' }))?.state || 'prompt'; }
  catch { return 'prompt'; }
}

function fetchPrivacySafe(url, ms) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : 0;
  const opts = {
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    ...(ctrl ? { signal: ctrl.signal } : {}),
  };
  return fetch(url, opts).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

let inflightWeatherPromise = null;
async function fetchLocalAreaWeather({ ask = false } = {}) {
  if (inflightWeatherPromise && !ask) return inflightWeatherPromise;
  inflightWeatherPromise = (async () => {
    // An internet address often points to another city, so the device's own location comes first.
    const exact = await exactPosition(ask);
    let lat = exact?.lat;
    let lon = exact?.lon;
    if (!exact) {
      const gRes = await fetchPrivacySafe('https://get.geojs.io/v1/ip/geo.json', 2600);
      if (!gRes.ok) return null;
      const location = await gRes.json();
      lat = Number.parseFloat(location?.latitude);
      lon = Number.parseFloat(location?.longitude);
    }
    // A time zone can span many climates. Don't show another city's weather on lookup failure.
    if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) return null;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(1)}&longitude=${lon.toFixed(1)}`
      + '&current=weather_code,precipitation,rain,showers,snowfall,wind_gusts_10m'
      + '&hourly=weather_code&forecast_hours=2'
      + '&daily=sunrise,sunset&timezone=auto&timeformat=unixtime&forecast_days=1';
    const wRes = await fetchPrivacySafe(url, 3400);
    if (!wRes.ok) return null;
    const data = await wRes.json();
    if (!Number.isFinite(data?.current?.weather_code)) return null;
    const cur = data.current;
    const measured = { rain: cur.rain, showers: cur.showers, snowfall: cur.snowfall, gusts: cur.wind_gusts_10m };
    // The next full hour after now; the first hourly slot is the current one.
    const times = data.hourly?.time || [];
    const next = times.findIndex(t => t > cur.time);
    const soon = { code: next >= 0 ? data.hourly.weather_code?.[next] : undefined };
    const wx = classifyWmoWeather(cur.weather_code, cur.precipitation, measured, soon);
    const coming = wx === 'storm' && stormIsComing(cur.weather_code, measured, soon);
    const rise = data.daily?.sunrise?.[0];
    const set = data.daily?.sunset?.[0];
    const sun = Number.isFinite(rise) && Number.isFinite(set) && set > rise ? { rise, set } : undefined;
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify({ wx, ts: Date.now(), sun, coming, exact: !!exact }));
    } catch { /* ignore quota errors */ }
    return { wx, sun, coming, exact: !!exact };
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
  let coming = false;
  let exact = false;
  let sun;
  // A small label says which weather the scene shows. While the area is only a guess from the
  // internet address, tapping it asks for the device's location.
  const tag = document.createElement('button');
  tag.type = 'button';
  tag.className = 'ha-s1-weather';
  tag.hidden = true;
  hero.append(tag);
  tag.addEventListener('click', async () => {
    if (exact || tag.dataset.busy) return;
    tag.dataset.busy = '1';
    const result = await fetchLocalAreaWeather({ ask: true });
    delete tag.dataset.busy;
    if (result && !destroyed && curHourOverride == null) apply(result);
    else void showTag();
  });
  async function showTag() {
    const label = curWeather === 'storm' && coming ? 'Storm coming' : WEATHER_LABELS[curWeather];
    const askable = !exact && (await locationPermission()) !== 'denied';
    tag.hidden = !weatherKnown;
    tag.textContent = label;
    tag.classList.toggle('is-askable', askable);
    tag.disabled = !askable;
    tag.setAttribute('aria-label', askable ? `Weather: ${label}, based on your rough area. Use my exact location` : `Weather here: ${label}`);
  }
  let weatherKnown = false;
  function apply(result) {
    curWeather = result.wx;
    coming = !!result.coming;
    exact = !!result.exact;
    sun = result.sun;
    weatherKnown = true;
    updateSkyLayers();
    syncLoop();
    void showTag();
  }
  let curHourOverride = null;
  let scene = 'Day';
  let darkness = 0;
  const coast = skyStage.querySelector('.ha-s1-sky-plate');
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
    // Use the same shoreline throughout the day. Blend the light continuously
    // around sunrise and sunset, including in overcast and snowy weather.
    const { night, day, morning, golden } = skyWeights;
    darkness = night;
    const [light, saturation, tint] = ({
      clear: [1, 1, 0], cloudy: [.92, .49, -9], fog: [1, .26, -12],
      rain: [.78, .45, -18], storm: [.64, .44, -23], snow: [1.16, .32, -15],
    })[curWeather] || [1, 1, 0];
    const brightness = light * (1 + day*.13 + morning*.08 - night*.53);
    const hue = tint - day*28 - morning*14 + golden*17 - night*27;
    const chroma = saturation * (1 - day*.16 - night*.2);
    coast.style.filter = `brightness(${brightness}) saturate(${chroma}) hue-rotate(${hue}deg)`;
    hero.dataset.s1Weather = curWeather;
    hero.dataset.scene = scene;
  }

  function drawFrame(now) {
    if (destroyed || !canvas.isConnected || document.hidden || !visible) return;
    const still = reducedMotion?.matches;
    drawExpress(ctx, scene, journey.position(now), still ? 0 : (now - start) / 1000,
      still ? -1 : journey.effects(now), darkness, journey.exitProgress(now));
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
    if (cached.known && curHourOverride == null) {
      curWeather = cached.wx;
      coming = cached.coming;
      exact = cached.exact;
      sun = cached.sun;
      weatherKnown = true;
    }
    if (!cached.fresh && navigator.onLine !== false) {
      // Retain the current scene during a refresh, and keep it if the refresh fails.
      void fetchLocalAreaWeather().then(result => {
        if (result && !destroyed && hero.isConnected && curHourOverride == null) apply(result);
      });
    }
    updateSkyLayers();
    syncLoop();
    void showTag();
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
    tag.remove();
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
      if (WEATHER_TYPES.has(weather)) {
        curWeather = weather;
        coming = false;
        weatherKnown = true;
      } else {
        curWeather = readCachedWeather().wx;
      }
      updateSkyLayers();
      syncLoop();
      void showTag();
    },
  };

  window.HabitArcScenery = activeController;
  window.addEventListener('online', refresh);
  setProgress(window.HabitArc.getTodayProgress());
  refresh();
  // The sky and the train come in together, never one before the other.
  const show = () => skyStage.classList.add('ready');
  if (coast?.decode) coast.decode().then(show, show); else show();
}
