// W1 · Zero-Blur 16-Bit Layered Ridge Scenery + Dot-Free Sky-Harmonized Card + Auto Area Weather
// Syncs Dashboard's Today's Progress card silently with local time of day (Dawn -> Day -> Sunset -> Full-Moon Night)
// and real-time local area weather (Rain / Storm / Snow / Clear via Open-Meteo, cached 35m, offline-safe).

const WEATHER_CACHE_KEY = 'habitarc_local_weather_v1';
const WEATHER_TTL_MS = 35 * 60 * 1000;
const WEATHER_RETRY_MS = 5 * 60 * 1000;
const WEATHER_MAX_AGE_MS = 2 * 60 * 60 * 1000;

const PAL_CLEAR_ATMOS = {
  morning: {
    top: [250, 219, 189], bot: [244, 204, 210], mid: [222, 174, 172], rim: [255, 245, 200], glow: [255, 242, 182],
    ink: [36, 17, 15], sub: [124, 42, 20], bar: [146, 48, 18], pod: [255, 250, 235], isDark: 0
  },
  day: {
    top: [192, 228, 252], bot: [222, 241, 254], mid: [128, 184, 230], rim: [244, 252, 255], glow: [244, 252, 255],
    ink: [10, 36, 62], sub: [12, 74, 110], bar: [12, 74, 110], pod: [248, 253, 255], isDark: 0
  },
  evening: {
    top: [58, 27, 68], bot: [37, 18, 50], mid: [92, 42, 88], rim: [251, 191, 116], glow: [176, 80, 78],
    ink: [255, 248, 240], sub: [253, 224, 138], bar: [250, 204, 21], pod: [255, 245, 214], isDark: 1
  },
  night: {
    top: [19, 30, 59], bot: [12, 19, 40], mid: [34, 54, 96], rim: [186, 224, 253], glow: [44, 72, 128],
    ink: [244, 248, 255], sub: [165, 216, 255], bar: [253, 224, 71], pod: [241, 247, 255], isDark: 1
  }
};

const PAL_RAIN_ATMOS = {
  morning: {
    top: [192, 210, 225], bot: [214, 226, 236], mid: [128, 154, 176], rim: [232, 242, 250], glow: [224, 236, 246],
    ink: [18, 32, 46], sub: [44, 74, 100], bar: [28, 56, 84], pod: [245, 250, 255], isDark: 0
  },
  day: {
    top: [182, 206, 224], bot: [208, 225, 238], mid: [114, 144, 170], rim: [226, 240, 250], glow: [220, 236, 248],
    ink: [15, 30, 46], sub: [36, 70, 98], bar: [24, 56, 84], pod: [244, 250, 255], isDark: 0
  },
  evening: {
    top: [38, 42, 68], bot: [26, 29, 49], mid: [62, 66, 98], rim: [168, 180, 214], glow: [96, 88, 128],
    ink: [244, 247, 255], sub: [196, 210, 242], bar: [125, 211, 252], pod: [240, 246, 255], isDark: 1
  },
  night: {
    top: [18, 27, 48], bot: [12, 18, 34], mid: [32, 46, 76], rim: [138, 176, 220], glow: [42, 66, 106],
    ink: [242, 247, 255], sub: [165, 206, 245], bar: [125, 211, 252], pod: [238, 246, 255], isDark: 1
  }
};

const PAL_DARK_CLEAR = {
  morning: {
    top: [62, 36, 42], bot: [40, 23, 30], mid: [96, 56, 60], rim: [253, 186, 116], glow: [132, 74, 56],
    ink: [255, 247, 237], sub: [254, 215, 170], bar: [253, 186, 116], pod: [255, 246, 224], isDark: 1
  },
  day: {
    top: [23, 51, 84], bot: [16, 34, 58], mid: [42, 86, 134], rim: [147, 213, 253], glow: [48, 104, 158],
    ink: [240, 249, 255], sub: [186, 230, 253], bar: [56, 189, 248], pod: [240, 250, 255], isDark: 1
  },
  evening: PAL_CLEAR_ATMOS.evening,
  night:   PAL_CLEAR_ATMOS.night,
};

const PAL_DARK_RAIN = {
  morning: {
    top: [32, 46, 64], bot: [21, 31, 46], mid: [52, 72, 96], rim: [165, 200, 230], glow: [66, 92, 122],
    ink: [242, 248, 255], sub: [186, 216, 242], bar: [125, 211, 252], pod: [240, 248, 255], isDark: 1
  },
  day: {
    top: [26, 44, 66], bot: [18, 30, 48], mid: [46, 72, 102], rim: [162, 204, 236], glow: [58, 92, 128],
    ink: [240, 248, 255], sub: [182, 218, 246], bar: [56, 189, 248], pod: [240, 248, 255], isDark: 1
  },
  evening: PAL_RAIN_ATMOS.evening,
  night:   PAL_RAIN_ATMOS.night,
};

// All 8 real HabitArc themes supported seamlessly
const THEME_ANCHORS = {
  light:    { isDarkTheme: false, tint: [196, 181, 253], mix: 0.05 },
  sage:     { isDarkTheme: false, tint: [167, 243, 208], mix: 0.14 },
  dark:     { isDarkTheme: true,  tint: [42, 33, 69],    mix: 0.12 },
  forest:   { isDarkTheme: true,  tint: [22, 61, 43],    mix: 0.22 },
  midnight: { isDarkTheme: true,  tint: [24, 44, 70],    mix: 0.18 },
  ocean:    { isDarkTheme: true,  tint: [19, 62, 78],    mix: 0.22 },
  purple:   { isDarkTheme: true,  tint: [52, 32, 92],    mix: 0.20 },
  sunset:   { isDarkTheme: true,  tint: [78, 34, 50],    mix: 0.22 },
};

const clamp255 = v => Math.max(0, Math.min(255, Math.round(v)));
const rgbStr = a => `${clamp255(a[0])}, ${clamp255(a[1])}, ${clamp255(a[2])}`;
const cssRgb = a => `rgb(${rgbStr(a)})`;
const blend3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export function computeSkyWeights(h) {
  const keys = [
    { name: 'night',   t: 0.0 },
    { name: 'night',   t: 5.0 },
    { name: 'morning', t: 6.4 },
    { name: 'morning', t: 8.25 },
    { name: 'day',     t: 11.25 },
    { name: 'day',     t: 16.25 },
    { name: 'evening', t: 18.15 },
    { name: 'evening', t: 19.4 },
    { name: 'night',   t: 21.25 },
    { name: 'night',   t: 24.0 },
  ];
  const hour = Number(h);
  const u = Number.isFinite(hour) ? ((hour % 24) + 24) % 24 : 12;
  const w = { morning: 0, day: 0, evening: 0, night: 0 };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (u >= a.t && u <= b.t) {
      if (a.name === b.name || b.t === a.t) w[a.name] = 1;
      else {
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

function computeAtmosCardWeights(w) {
  const darkMass = w.evening + w.night;
  if (darkMass >= 0.5) {
    const eveRaw = w.evening + w.morning * 0.85 + w.day * 0.75;
    const nightRaw = w.night + w.morning * 0.15 + w.day * 0.25;
    const sum = eveRaw + nightRaw || 1;
    return { morning: 0, day: 0, evening: eveRaw / sum, night: nightRaw / sum };
  }
  const mornRaw = w.morning + w.evening * 0.88 + w.night * 0.70;
  const dayRaw = w.day + w.evening * 0.12 + w.night * 0.30;
  const sum = mornRaw + dayRaw || 1;
  return { morning: mornRaw / sum, day: dayRaw / sum, evening: 0, night: 0 };
}

function mixPhaseVec(pal, w, key) {
  return [
    pal.morning[key][0] * w.morning + pal.day[key][0] * w.day + pal.evening[key][0] * w.evening + pal.night[key][0] * w.night,
    pal.morning[key][1] * w.morning + pal.day[key][1] * w.day + pal.evening[key][1] * w.evening + pal.night[key][1] * w.night,
    pal.morning[key][2] * w.morning + pal.day[key][2] * w.day + pal.evening[key][2] * w.evening + pal.night[key][2] * w.night,
  ];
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
    const raw = JSON.parse(localStorage.getItem(WEATHER_CACHE_KEY) || 'null');
    const age = Date.now() - raw?.ts;
    if (raw && ['clear', 'rain', 'storm', 'snow'].includes(raw.wx) && age >= 0 && age < WEATHER_MAX_AGE_MS) {
      return { wx: raw.wx, fresh: age < WEATHER_TTL_MS };
    }
  } catch { /* ignore storage errors */ }
  return { wx: 'clear', fresh: false };
}

async function fetchJson(url, ms) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : 0;
  try {
    const response = await fetch(url, { signal: ctrl?.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    return response.ok ? await response.json() : null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

let inflightWeatherPromise = null;
let lastWeather = null;
let retryWeatherAt = 0;
async function fetchLocalAreaWeather() {
  if (lastWeather && Date.now() - lastWeather.ts < WEATHER_TTL_MS) return lastWeather.wx;
  if (inflightWeatherPromise) return inflightWeatherPromise;
  if (Date.now() < retryWeatherAt) return null;
  retryWeatherAt = Date.now() + WEATHER_RETRY_MS;
  inflightWeatherPromise = (async () => {
    // If IP geolocation is unavailable, use the device clock alone rather than guessing a city.
    const area = await fetchJson('https://get.geojs.io/v1/ip/geo.json', 2600);
    const lat = parseFloat(area?.latitude);
    const lon = parseFloat(area?.longitude);
    if (!Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180) return null;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(1)}&longitude=${lon.toFixed(1)}&current=weather_code,precipitation`;
    const data = await fetchJson(url, 3400);
    if (!Number.isFinite(data?.current?.weather_code)) return null;
    const wx = classifyWmoWeather(data.current.weather_code, data.current.precipitation);
    lastWeather = { wx, ts: Date.now() };
    try {
      localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(lastWeather));
    } catch { /* ignore quota errors */ }
    return wx;
  })().catch(() => null).finally(() => {
    inflightWeatherPromise = null;
  });
  return inflightWeatherPromise;
}

// Deterministic W1 Layered 16-Bit Foothill & Flank Pine Spire Profiles (2px pixel blocks, zero blur!)
function midRidgeBlocks(gx, gw) {
  const nx = gx / Math.max(1, gw);
  const hBase = 6.2 + Math.sin(nx * 14.5 + 0.4) * 2.5 + Math.cos(nx * 31.0) * 1.4 + Math.sin(nx * 59.0) * 0.7;
  let pine = 0;
  if (nx < 0.18) {
    const p = (gx % 6) - 2.5;
    pine = Math.max(0, 3.8 - Math.abs(p) * 1.45) * (nx < 0.13 ? 1 : 0.6);
  } else if (nx > 0.81) {
    const p = (gx % 7) - 3;
    pine = Math.max(0, 4.4 - Math.abs(p) * 1.4);
  }
  return Math.max(3, Math.round(hBase + pine));
}

function fgRidgeBlocks(gx, gw) {
  const nx = gx / Math.max(1, gw);
  const hBase = 3.6 + Math.sin(nx * 12.2 + 2.1) * 1.8 + Math.cos(nx * 26.5 + 1.0) * 1.0;
  let pine = 0;
  if (nx < 0.12) {
    const p = ((gx + 2) % 5) - 2;
    pine = Math.max(0, 2.8 - Math.abs(p) * 1.3);
  } else if (nx > 0.87) {
    const p = ((gx + 1) % 6) - 2.5;
    pine = Math.max(0, 3.2 - Math.abs(p) * 1.25);
  }
  return Math.max(2, Math.round(hBase + pine));
}

const RAIN_DROPS = Array.from({ length: 42 }, (_, i) => ({
  rx: ((i * 47 + 13) % 1000) / 1000,
  ry: ((i * 31 + 7) % 1000) / 1000,
  spd: 3.0 + (i % 4) * 0.55,
  layer: i % 3 === 0 ? 0 : 1,
}));

const SNOW_FLAKES = Array.from({ length: 28 }, (_, i) => ({
  rx: ((i * 53 + 9) % 1000) / 1000,
  ry: ((i * 29 + 5) % 1000) / 1000,
  sz: i % 3 === 0 ? 3 : 2,
  spd: 0.45 + (i % 3) * 0.2,
  sway: i * 0.9,
}));

const STAR_TWINKLES = [
  [0.07, 0.16], [0.18, 0.11], [0.30, 0.21], [0.43, 0.13],
  [0.54, 0.19], [0.86, 0.14], [0.24, 0.29], [0.48, 0.28],
];

let activeController = null;

export function mountDashboardScenery() {
  const canvas = document.getElementById('ha-w1-sky-canvas');
  const hero = canvas?.closest?.('.ha-progress-card');
  const skyHeader = canvas?.parentElement;
  if (!canvas || !hero || !skyHeader) return;

  if (activeController && activeController.canvas === canvas && canvas.isConnected) {
    activeController.refresh();
    return;
  }
  activeController?.destroy?.();

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let curWeather = readCachedWeather().wx;
  let curHourOverride = null;
  let curWeatherOverride = null;
  let skyWeights = { morning: 0, day: 1, evening: 0, night: 0 };
  let seamColors = { top: [192, 228, 252], mid: [128, 184, 230], rim: [244, 252, 255], isDark: false };
  let tick = 0;
  let animTimer = 0;
  let inViewport = true;
  let destroyed = false;

  function resolveTheme() {
    const attr = document.documentElement?.getAttribute?.('data-theme');
    if (attr && THEME_ANCHORS[attr]) return attr;
    if (document.documentElement?.classList?.contains?.('dark')) return 'dark';
    return 'light';
  }

  function currentHour() {
    if (typeof curHourOverride === 'number' && Number.isFinite(curHourOverride)) return curHourOverride;
    const now = new Date();
    return now.getHours() + now.getMinutes() / 60;
  }

  function syncCanvasResolution() {
    const rectW = Math.round(skyHeader.clientWidth || 358);
    const rectH = Math.round(skyHeader.clientHeight || 72);
    const w = Math.max(240, Math.min(720, rectW));
    const h = Math.max(58, Math.min(150, rectH));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function applySkyAndHarmony() {
    if (destroyed || !hero.isConnected) return;
    const h = currentHour();
    skyWeights = computeSkyWeights(h);
    const isWet = curWeather === 'rain' || curWeather === 'storm' || curWeather === 'snow';

    let mOp = 0, dOp = 0, eOp = 0, nOp = 0, rdOp = 0, reOp = 0, rnOp = 0;
    if (!isWet) {
      mOp = skyWeights.morning;
      dOp = skyWeights.day;
      eOp = skyWeights.evening;
      nOp = skyWeights.night;
    } else {
      rdOp = skyWeights.morning * 0.85 + skyWeights.day;
      reOp = skyWeights.evening + skyWeights.morning * 0.15;
      rnOp = skyWeights.night;
    }

    // Composited alpha differs from mix weight: keep the bottom active layer opaque
    // so two half-strength skies never dim against the dark backing at twilight.
    let accumulated = 0;
    for (const [name, weight] of Object.entries({ morn: mOp, day: dOp, eve: eOp, night: nOp, 'rain-day': rdOp, 'rain-eve': reOp, 'rain-night': rnOp })) {
      accumulated += weight;
      hero.style.setProperty(`--w1-${name}`, (accumulated ? weight / accumulated : 0).toFixed(3));
    }

    const themeKey = resolveTheme();
    const anchor = THEME_ANCHORS[themeKey] || THEME_ANCHORS.light;
    let palSet, wUsed;

    if (anchor.isDarkTheme || curWeather === 'storm') {
      palSet = isWet ? PAL_DARK_RAIN : PAL_DARK_CLEAR;
      wUsed = skyWeights;
    } else {
      palSet = isWet ? PAL_RAIN_ATMOS : PAL_CLEAR_ATMOS;
      wUsed = computeAtmosCardWeights(skyWeights);
    }

    let top  = mixPhaseVec(palSet, wUsed, 'top');
    let bot  = mixPhaseVec(palSet, wUsed, 'bot');
    let mid  = mixPhaseVec(palSet, wUsed, 'mid');
    const rim  = mixPhaseVec(palSet, wUsed, 'rim');
    const glow = mixPhaseVec(palSet, wUsed, 'glow');
    const ink  = mixPhaseVec(palSet, wUsed, 'ink');
    const sub  = mixPhaseVec(palSet, wUsed, 'sub');
    const bar  = mixPhaseVec(palSet, wUsed, 'bar');
    const pod  = mixPhaseVec(palSet, wUsed, 'pod');

    const darkVal = palSet.morning.isDark * wUsed.morning + palSet.day.isDark * wUsed.day + palSet.evening.isDark * wUsed.evening + palSet.night.isDark * wUsed.night;
    const isCardDark = darkVal >= 0.5;
    if (isCardDark === anchor.isDarkTheme && anchor.mix > 0) {
      top = blend3(top, anchor.tint, anchor.mix * 0.65);
      bot = blend3(bot, anchor.tint, anchor.mix);
      mid = blend3(mid, anchor.tint, anchor.mix * 0.5);
    }

    const inkCss = cssRgb(ink);
    const subCss = cssRgb(sub);
    const barCss = cssRgb(bar);

    hero.style.setProperty('--w1-top', rgbStr(top));
    hero.style.setProperty('--w1-bot', rgbStr(bot));
    hero.style.setProperty('--w1-glow', rgbStr(glow));
    hero.style.setProperty('--w1-pod-bg', cssRgb(pod));
    hero.style.setProperty('--w1-bar-bg', isCardDark ? 'rgba(0, 0, 0, 0.32)' : 'rgba(255, 255, 255, 0.50)');
    hero.style.setProperty('--w1-bar-bdr', isCardDark ? 'rgba(255, 255, 255, 0.34)' : 'rgba(18, 18, 21, 0.34)');
    hero.style.setProperty('--w1-bar-tick', isCardDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(18, 18, 21, 0.20)');
    hero.style.setProperty('--w1-div', isCardDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(18, 18, 21, 0.16)');

    // Sync semantic hero tokens so all nested text/eyebrow/bars harmonize automatically across all 8 themes
    hero.style.setProperty('--ha-hero-bg', cssRgb(bot));
    hero.style.setProperty('--ha-hero-fg', inkCss);
    hero.style.setProperty('--ha-hero-sub', subCss);
    hero.style.setProperty('--rpg-hero-eyebrow', inkCss);
    hero.style.setProperty('--ha-hero-ring-fill', barCss);
    hero.style.setProperty('--ha-hero-divider', isCardDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(18, 18, 21, 0.16)');
    if (anchor.isDarkTheme) {
      hero.style.removeProperty('--ha-hero-border');
    } else {
      hero.style.setProperty('--ha-hero-border', '#121215');
    }

    seamColors = {
      top: top.map(clamp255),
      mid: mid.map(clamp255),
      rim: rim.map(clamp255),
      isDark: isCardDark,
    };

    hero.dataset.w1Weather = curWeather;
  }

  function drawFrame() {
    if (destroyed || !canvas.isConnected) return;
    syncCanvasResolution();
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    const isRain = curWeather === 'rain' || curWeather === 'storm';
    const isStorm = curWeather === 'storm';
    const isSnow = curWeather === 'snow';
    const clearNightStrength = (!isRain && !isSnow) ? (skyWeights.night + skyWeights.evening * 0.42) : 0;
    const staticMode = Boolean(reducedMotion?.matches);

    if (!staticMode && isStorm && (tick % 180 === 4 || tick % 180 === 7)) {
      ctx.fillStyle = 'rgba(224, 242, 254, 0.18)';
      ctx.fillRect(0, 0, W, H);
    }

    // 1) Quiet 16-bit star twinkles on Clear Dusk / Clear Night
    if (clearNightStrength > 0.14) {
      for (let i = 0; i < STAR_TWINKLES.length; i++) {
        const tx = Math.round(STAR_TWINKLES[i][0] * W);
        const ty = Math.round(STAR_TWINKLES[i][1] * H);
        const wave = staticMode ? 0.75 : (0.28 + 0.72 * Math.abs(Math.sin(tick * 0.08 + i * 1.3)));
        const a = wave * clearNightStrength;
        ctx.fillStyle = `rgba(254, 249, 195, ${a.toFixed(2)})`;
        ctx.fillRect(tx, ty, 2, 2);
      }
    }

    // 2) Falling 16-bit diagonal pixel raindrops + V-splashes on ridge (or pixel snowflakes)
    const splashY = H - 12;
    if (isRain) {
      const windDx = isStorm ? -3 : -2;
      const speedMul = isStorm ? 1.45 : 1.0;
      const tAnim = staticMode ? 12 : tick;
      for (let i = 0; i < RAIN_DROPS.length; i++) {
        if (!isStorm && i % 4 === 3) continue;
        const d = RAIN_DROPS[i];
        const py = ((d.ry * H + tAnim * d.spd * speedMul) % (H + 12)) - 6;
        const px = ((d.rx * W + (py * windDx) / 9) % W + W) % W;
        ctx.fillStyle = d.layer === 0 ? 'rgba(186, 214, 238, 0.38)' : 'rgba(224, 242, 254, 0.74)';
        const steps = d.layer === 0 ? 3 : 4;
        for (let s = 0; s < steps; s++) {
          ctx.fillRect(Math.round(px - s * (isStorm ? 1 : 0.6)), Math.round(py + s * 2), 1, 2);
        }
        if (!staticMode && d.layer === 1 && Math.abs(py - splashY) < 2.3) {
          ctx.fillStyle = 'rgba(232, 246, 255, 0.84)';
          ctx.fillRect(Math.round(px) - 2, splashY - 2, 1, 1);
          ctx.fillRect(Math.round(px) + 2, splashY - 2, 1, 1);
          ctx.fillRect(Math.round(px) - 1, splashY - 1, 3, 1);
        }
      }
    } else if (isSnow) {
      const tAnim = staticMode ? 10 : tick;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      for (const f of SNOW_FLAKES) {
        const py = (f.ry * H + tAnim * f.spd) % H;
        const px = ((f.rx * W + Math.sin(tAnim * 0.05 + f.sway) * 6) % W + W) % W;
        ctx.fillRect(Math.round(px), Math.round(py), f.sz, f.sz);
      }
    }

    // 3) W1 Zero-Blur Two-Layer 16-Bit Foothill & Flank Pine Silhouette + 1px Rim Highlight!
    const PX = 2;
    const GW = Math.ceil(W / PX);
    const topCss = `rgb(${seamColors.top.join(',')})`;
    const midCss = `rgb(${seamColors.mid.join(',')})`;
    const rimCss = `rgba(${seamColors.rim.join(',')},${seamColors.isDark ? '0.68' : '0.82'})`;

    for (let gx = 0; gx < GW; gx++) {
      const mh = midRidgeBlocks(gx, GW);
      const fh = fgRidgeBlocks(gx, GW);
      const my = H - mh * PX;
      const fy = H - fh * PX;
      if (my < fy) {
        ctx.fillStyle = rimCss;
        ctx.fillRect(gx * PX, my - 1, PX, 1);
        ctx.fillStyle = midCss;
        ctx.fillRect(gx * PX, my, PX, fy - my + 2);
      }
      ctx.fillStyle = topCss;
      ctx.fillRect(gx * PX, fy, PX, H - fy);
    }
  }

  function needsAnimationLoop() {
    if (destroyed || !canvas.isConnected || document.hidden || !inViewport || reducedMotion?.matches) return false;
    if (curWeather === 'rain' || curWeather === 'storm' || curWeather === 'snow') return true;
    return (skyWeights.night + skyWeights.evening * 0.42) > 0.14;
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
    curWeather = curWeatherOverride ?? cached.wx;
    applySkyAndHarmony();
    syncLoop();
    if (!curWeatherOverride && !cached.fresh && typeof navigator !== 'undefined' && navigator.onLine !== false) {
      void fetchLocalAreaWeather().then(wx => {
        if (!destroyed && !curWeatherOverride && wx && wx !== curWeather && hero.isConnected) {
          curWeather = wx;
          applySkyAndHarmony();
          syncLoop();
        }
      });
    }
  }

  const themeObserver = typeof MutationObserver !== 'undefined'
    ? new MutationObserver(() => {
        if (!hero.isConnected) { destroy(); return; }
        applySkyAndHarmony();
        drawFrame();
      })
    : null;
  themeObserver?.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  const resizeObserver = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(() => {
        if (!hero.isConnected) { destroy(); return; }
        drawFrame();
      })
    : null;
  resizeObserver?.observe(skyHeader);
  const intersectionObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(([entry]) => {
        inViewport = entry.isIntersecting;
        syncLoop();
      })
    : null;
  intersectionObserver?.observe(skyHeader);

  const onVisibility = () => {
    if (!hero.isConnected) { destroy(); return; }
    if (document.hidden) {
      if (animTimer) { clearInterval(animTimer); animTimer = 0; }
    } else {
      refresh();
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('online', refresh);
  reducedMotion?.addEventListener?.('change', syncLoop);

  const clockTimer = window.setInterval(() => {
    if (!hero.isConnected) { destroy(); return; }
    if (!document.hidden) refresh();
  }, 60 * 1000);

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    if (animTimer) { clearInterval(animTimer); animTimer = 0; }
    clearInterval(clockTimer);
    themeObserver?.disconnect();
    resizeObserver?.disconnect();
    intersectionObserver?.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('online', refresh);
    reducedMotion?.removeEventListener?.('change', syncLoop);
    if (activeController?.canvas === canvas) activeController = null;
    if (window.HabitArcScenery?.canvas === canvas) delete window.HabitArcScenery;
  }

  activeController = {
    canvas,
    refresh,
    destroy,
    setPreview({ hour = null, weather = null } = {}) {
      curHourOverride = (typeof hour === 'number' && Number.isFinite(hour)) ? hour : null;
      curWeatherOverride = ['clear', 'rain', 'storm', 'snow'].includes(weather) ? weather : null;
      refresh();
    }
  };

  window.HabitArcScenery = activeController;
  refresh();
}
