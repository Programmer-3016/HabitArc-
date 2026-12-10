// S1 Stitch Bento Trio + Horizon Split — Live 24h Alpine pixel sky & privacy-safe local weather engine.
// Zero account or habit data leaves the device; coordinates are rounded to 0.1 deg and never persisted.

const WEATHER_CACHE_KEY = 'habitarc_local_weather_v1';
const WEATHER_OVERRIDE_KEY = 'habitarc_weather_override';
const WEATHER_TTL_MS = 30 * 60 * 1000;

const TZ_COORDS = {
  'Asia/Kolkata': [28.61, 77.21],
  'Asia/Calcutta': [28.61, 77.21],
  'Asia/Dubai': [25.20, 55.27],
  'Asia/Singapore': [1.35, 103.82],
  'Asia/Tokyo': [35.68, 139.77],
  'Asia/Seoul': [37.57, 126.98],
  'Europe/London': [51.51, -0.13],
  'Europe/Paris': [48.86, 2.35],
  'Europe/Berlin': [52.52, 13.40],
  'America/New_York': [40.71, -74.01],
  'America/Chicago': [41.88, -87.63],
  'America/Denver': [39.74, -104.99],
  'America/Los_Angeles': [34.05, -118.24],
  'America/Toronto': [43.65, -79.38],
  'Australia/Sydney': [-33.87, 151.21],
};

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
      return { wx: raw.wx, fresh };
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
    const tz = (typeof Intl !== 'undefined' && Intl.DateTimeFormat().resolvedOptions().timeZone) || 'Asia/Kolkata';
    let [lat, lon] = TZ_COORDS[tz] || [28.61, 77.21];

    try {
      const gRes = await fetchPrivacySafe('https://get.geojs.io/v1/ip/geo.json', 2600);
      if (gRes.ok) {
        const g = await gRes.json();
        if (g?.latitude != null && g?.longitude != null) {
          const parsedLat = Number(g.latitude);
          const parsedLon = Number(g.longitude);
          if (Number.isFinite(parsedLat) && Number.isFinite(parsedLon)) {
            lat = parsedLat;
            lon = parsedLon;
          }
        }
      }
    } catch { /* fallback to timezone region coordinates */ }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(1)}&longitude=${lon.toFixed(1)}&current=weather_code,precipitation`;
    const wRes = await fetchPrivacySafe(url, 3400);
    if (!wRes.ok) return null;
    const data = await wRes.json();
    const wx = classifyWmoWeather(data?.current?.weather_code, data?.current?.precipitation);
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify({ wx, ts: Date.now() }));
    } catch { /* ignore quota errors */ }
    return wx;
  })().catch(() => null).finally(() => {
    inflightWeatherPromise = null;
  });
  return inflightWeatherPromise;
}

const RAIN = Array.from({ length: 36 }, (_, i) => ({
  x: (i * 47 + 13) % 280,
  y: (i * 31 + 7) % 90,
  spd: 2.8 + (i % 4) * 0.5,
  layer: i % 3 === 0 ? 0 : 1,
}));

const SNOW = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 53 + 9) % 280,
  y: (i * 29 + 5) % 90,
  sz: i % 3 === 0 ? 2 : 1,
  spd: 0.45 + (i % 3) * 0.18,
  sway: i * 0.9,
}));

const STARS = [
  [22, 10], [52, 7], [84, 14], [114, 8], [146, 16],
  [172, 9], [236, 11], [258, 15], [38, 22], [96, 24],
];

function drawDisc(ctx, cx, cy, rings) {
  for (const [r, col] of rings) {
    ctx.fillStyle = col;
    const r2 = r * r;
    for (let dy = -r; dy <= r; dy += 1) {
      for (let dx = -r; dx <= r; dx += 1) {
        if (dx * dx + dy * dy <= r2) ctx.fillRect(cx + dx, cy + dy, 1, 1);
      }
    }
  }
}

let activeController = null;

export function mountDashboardScenery() {
  const canvas = document.getElementById('ha-s1-sky-canvas');
  const hero = canvas?.closest?.('.ha-progress-card');
  const skyStage = canvas?.parentElement;
  if (!canvas || !hero || !skyStage) return;

  if (activeController && activeController.canvas === canvas && canvas.isConnected) {
    activeController.refresh();
    return;
  }
  activeController?.destroy?.();

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let curWeather = readCachedWeather().wx;
  let curHourOverride = null;
  let curHour = 12;
  let skyWeights = computeSkyWeights(12);
  let tick = 0;
  let animTimer = 0;
  let destroyed = false;

  const astroBuf = document.createElement('canvas');
  astroBuf.width = 280;
  astroBuf.height = 90;
  const actx = astroBuf.getContext('2d');

  const maskImg = new Image();
  maskImg.decoding = 'async';
  maskImg.src = 'icons/skies/s1-sky-mask.png';
  maskImg.onload = () => {
    if (!destroyed && canvas.isConnected) drawFrame();
  };

  function getEffectiveHour() {
    if (typeof curHourOverride === 'number' && Number.isFinite(curHourOverride)) {
      return ((curHourOverride % 24) + 24) % 24;
    }
    const now = new Date();
    return now.getHours() + now.getMinutes() / 60;
  }

  function updateSkyLayers() {
    curHour = getEffectiveHour();
    skyWeights = computeSkyWeights(curHour);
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
  }

  function drawFrame() {
    if (destroyed || !canvas.isConnected) return;
    if (canvas.width !== 280) canvas.width = 280;
    if (canvas.height !== 90) canvas.height = 90;
    const ctx = canvas.getContext('2d');
    if (!ctx || !actx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 280, 90);

    const isRain = curWeather === 'rain' || curWeather === 'storm';
    const isStorm = curWeather === 'storm';
    const isSnow = curWeather === 'snow';
    const staticMode = Boolean(reducedMotion?.matches);
    const tAnim = staticMode ? 12 : tick;
    const mReady = maskImg.complete && maskImg.naturalWidth > 0;

    actx.clearRect(0, 0, 280, 90);
    if (!isRain && !isSnow) {
      const sv = Math.max(0, Math.min(1, skyWeights.night + skyWeights.sunset * 0.45));
      if (sv > 0.04) {
        for (let i = 0; i < STARS.length; i += 1) {
          const [sx, sy] = STARS[i];
          const tw = staticMode ? 0.78 : (0.4 + 0.6 * Math.abs(Math.sin(tAnim * 0.06 + i * 1.3)));
          actx.fillStyle = `rgba(254, 249, 195, ${(sv * tw * 0.85).toFixed(2)})`;
          actx.fillRect(sx, sy, 1, 1);
        }
      }

      const nsc = Math.max(0, Math.min(1, skyWeights.sunset * 1.45));
      const sa = (curHour >= 5.3 && curHour <= 19.35)
        ? Math.max(0, (1 - skyWeights.night * 1.3) * (1 - nsc))
        : 0;
      if (sa > 0.03) {
        const p = (curHour - 5.8) / (18.75 - 5.8);
        const cx = Math.round(196 + Math.sin(p * Math.PI) * -10);
        const cy = Math.round(56 - Math.max(0, Math.sin(Math.max(0, Math.min(1, p)) * Math.PI)) * 37);
        const warm = Math.min(1, skyWeights.morning + skyWeights.golden * 0.85 + skyWeights.sunset);
        actx.globalAlpha = sa;
        drawDisc(actx, cx, cy, [
          [19, warm > 0.4 ? 'rgba(253,186,116,0.22)' : 'rgba(224,244,255,0.22)'],
          [14, warm > 0.4 ? 'rgba(254,215,170,0.38)' : 'rgba(254,249,215,0.40)'],
          [9,  warm > 0.4 ? 'rgba(255,240,192,0.68)' : 'rgba(255,253,235,0.72)'],
          [5,  warm > 0.4 ? '#fff6d1' : '#ffffff'],
        ]);
        actx.globalAlpha = 1;
      }

      const mv = Math.max(0, Math.min(1, skyWeights.night * 1.15 - 0.1));
      if (mv > 0.04) {
        actx.globalAlpha = mv;
        drawDisc(actx, 196, 19, [
          [14, 'rgba(147,197,253,0.10)'],
          [10, 'rgba(186,230,253,0.16)'],
        ]);
        for (let dy = -7; dy <= 7; dy += 1) {
          for (let dx = -7; dx <= 7; dx += 1) {
            const d1 = dx * dx + dy * dy;
            const d2 = (dx - 3.2) * (dx - 3.2) + (dy + 1.8) * (dy + 1.8);
            if (d1 <= 50 && d2 > 34) {
              actx.fillStyle = (d1 > 40 || d2 < 42) ? '#fde047' : '#fffbeb';
              actx.fillRect(196 + dx, 19 + dy, 1, 1);
            }
          }
        }
        actx.globalAlpha = 1;
      }

      if (mReady) {
        actx.globalCompositeOperation = 'destination-in';
        actx.drawImage(maskImg, 0, 0, 280, 90);
        actx.globalCompositeOperation = 'source-over';
      }
      ctx.drawImage(astroBuf, 0, 0);
    }

    if (isRain) {
      const flash = (!staticMode && isStorm && (tAnim % 135 >= 2 && tAnim % 135 <= 4)) ? 0.22 : 0;
      if (flash > 0) {
        ctx.fillStyle = `rgba(224, 242, 254, ${flash})`;
        ctx.fillRect(0, 0, 280, 90);
      }
      for (const d of RAIN) {
        const x = ((d.x - tAnim * d.spd * 0.42) % 280 + 280) % 280;
        const y = (d.y + tAnim * d.spd) % 90;
        const len = d.layer === 1 ? 6 : 4;
        ctx.fillStyle = d.layer === 1 ? 'rgba(214, 236, 252, 0.62)' : 'rgba(162, 202, 238, 0.36)';
        for (let k = 0; k < len; k += 1) {
          ctx.fillRect(Math.round(x - k * 0.42), Math.round(y + k), 1, 1);
        }
      }
    } else if (isSnow) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      for (const f of SNOW) {
        const y = (f.y + tAnim * f.spd) % 90;
        const x = ((f.x + Math.sin(tAnim * 0.05 + f.sway) * 5) % 280 + 280) % 280;
        ctx.fillRect(Math.round(x), Math.round(y), f.sz, f.sz);
      }
    }
  }

  function needsAnimationLoop() {
    if (destroyed || !canvas.isConnected || document.hidden || reducedMotion?.matches) return false;
    if (curWeather === 'rain' || curWeather === 'storm' || curWeather === 'snow') return true;
    return (skyWeights.night + skyWeights.sunset * 0.45) > 0.05;
  }

  function syncLoop() {
    if (animTimer) {
      clearInterval(animTimer);
      animTimer = 0;
    }
    drawFrame();
    if (needsAnimationLoop()) {
      animTimer = window.setInterval(() => {
        if (!needsAnimationLoop()) {
          clearInterval(animTimer);
          animTimer = 0;
          return;
        }
        tick += 1;
        drawFrame();
      }, 45);
    }
  }

  function refresh() {
    if (destroyed || !hero.isConnected) {
      destroy();
      return;
    }
    const cached = readCachedWeather();
    curWeather = cached.wx;
    updateSkyLayers();
    syncLoop();
    if (!cached.fresh && typeof navigator !== 'undefined' && navigator.onLine !== false) {
      void fetchLocalAreaWeather().then(wx => {
        if (!destroyed && wx && wx !== curWeather && hero.isConnected) {
          curWeather = wx;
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
      if (animTimer) { clearInterval(animTimer); animTimer = 0; }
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
    if (animTimer) { clearInterval(animTimer); animTimer = 0; }
    clearInterval(clockTimer);
    reducedMotion?.removeEventListener?.('change', onReducedMotionChange);
    document.removeEventListener('visibilitychange', onVisibility);
    if (activeController?.canvas === canvas) activeController = null;
  }

  activeController = {
    canvas,
    refresh,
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
  refresh();
}
