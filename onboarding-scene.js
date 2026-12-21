// The onboarding view: one still picture of the valley, painted for the person's own hour.
// Its shapes are layers of the app's sunset picture; each hour keeps that sunset's mood.
const W = 240, OY = 60, SHORE = OY + 180;
const AT = { cloudL: [0, 12], cloudR: [328, 23], puffs: [0, 91], range: [0, 105], hill: [0, 143], trees: [50, 101] };
const p = s => s.split(' ').map(v => [0, 2, 4].map(i => parseInt(v.slice(i, i + 2), 16)));
// sky top to horizon | cloud shade, body, light, rim | rock shade, lit, snow, rim | hill low, high, rim | pine dark, mid, light, rim | sun, ring
const HOUR = {
  morning: ['3f4aa6 6c62bd 9f7fcb d89cc6 ffb9ab ffdf9f', '8565b3 d08dbd ffc6b6 fff0cf', '4f4596 866ab4 ffcfc6 ffc4ac', '2a5569 4b8f80 ffd9a0', '1a2b4a 2c5660 6c9474 f0b890', 'fff3cf ffd99a'],
  day: ['2559c4 437cda 6ea3e8 a6c4ec f4cfc0 ffe3a4', '9196dc dfc6e4 fff2e0 fffbe8', '4d57b0 8480cd ffe6d8 ffdcc0', '1c646c 3a9c80 ffe9a8', '113846 1d6256 5ea066 ffe09a', 'fffbe6 ffeebc'],
  golden: ['43399a 7352ae ad669f e28084 ffa766 ffd67a', '7d4f9a ca798b ffba84 ffe8a8', '48347f 7f538d ffbd92 ffcf90', '26505a 58885c ffdf90', '18293b 334e40 8c8850 ffc878', 'fff2be ffd46c'],
  sunset: ['3d1a69 602467 8b2c62 cc4b5b f06d56 ffa656', '55256a 8d3f64 cb6c5a ffba8c', '341e5e 613869 b96d7c f4946c', '1a4854 2f8270 f8b27c', '101730 213849 4b6b5a ea9c68', 'ffe8a8 ffbe5e'],
  night: ['0d0a30 1a134c 301e68 542b79 8a3f7f c5647b', '281a5a 4b307f 794c98 cf90b4', '1a1244 332260 8d639f b0709c', '122c49 1e4d5f b57a9c', '0a1030 142545 2a4860 8d6c9a', 'fdf1d6 e79ab0'],
};
for (const k in HOUR) HOUR[k] = HOUR[k].map(p);
const KEYS = [['night', 0], ['night', 4.8], ['morning', 6.4], ['morning', 8.6], ['day', 11], ['day', 15.4], ['golden', 17], ['golden', 17.6], ['sunset', 18.4], ['sunset', 19.4], ['night', 20.6], ['night', 24]];
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c, a = 1) => `rgba(${c.map(Math.round).join()},${a})`, hash = n => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
const make = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const src = {};
export async function load(art = 'icons/onboarding/') {
  await Promise.all(Object.keys(AT).map(async n => {
    const i = new Image(); i.src = `${art}${n}.png`; await i.decode();
    const c = make(i.width, i.height), q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(i, 0, 0); src[n] = q.getImageData(0, 0, i.width, i.height);
  }));
}
function dye(S, r, lift = 1) { const c = make(S.width, S.height), m = c.getContext('2d'), o = m.createImageData(S.width, S.height); const L = Array.from({ length: 16 }, (_, i) => { const t = Math.min(1, i / 15 * lift); return t < .5 ? lerp(r[0], r[1], t * 2) : lerp(r[1], r[2], t * 2 - 1); }); for (let j = 0; j < S.data.length; j += 4) if (S.data[j + 3]) { const v = S.data[j + 1] ? r[3] : L[Math.round(S.data[j] / 17)]; o.data[j] = v[0]; o.data[j + 1] = v[1]; o.data[j + 2] = v[2]; o.data[j + 3] = 255; } m.putImageData(o, 0, 0); return c; }

// H is how many rows the screen needs
function paint(hour, H) {
  const h = ((hour % 24) + 24) % 24, i = Math.max(0, KEYS.findIndex((k, n) => n < KEYS.length - 1 && h >= k[1] && h <= KEYS[n + 1][1])), [a, t0] = KEYS[i], [b, t1] = KEYS[i + 1], f = (h - t0) / (t1 - t0), k = a === b ? 0 : f * f * (3 - 2 * f), night = (a === 'night' ? 1 - k : 0) + (b === 'night' ? k : 0);
  const [sky, cloud, rock, hill, pine, sun] = HOUR[a].map((g, n) => g.map((c, m) => lerp(c, HOUR[b][n][m], k))), canvas = make(W, H), g = canvas.getContext('2d'); g.imageSmoothingEnabled = false;
  // the sun sits low by the peak all day, a little higher at noon; after dark the moon takes its place
  const e = Math.min(1, Math.max(0, (h - 5.6) / 13.9)), up = h > 5.6 && h < 19.5, arc = Math.sin(Math.PI * e), sx = up ? 104 + e * 26 : 118, sy = OY + (up ? 122 - arc * 46 : 94), R = up ? 24 - arc * 6 : 10, step = up ? 13 : 12, ring = up ? [.7, .48, .28, .13] : [.34, .2, .1].map(v => v * night);
  const im = g.createImageData(W, OY + 190), d = im.data;
  for (let y = 0; y < OY + 190; y += 1) for (let x = 0; x < W; x += 1) { const q = Math.max(0, Math.min(4.999, (y - OY + 46) / 34)), n = Math.floor(q), u = (q - n - .16) / .68; let c = u > BAYER[(y % 4) * 4 + (x % 4)] ? sky[n + 1] : sky[n]; const r = Math.hypot(x - sx, y - sy); if (up && r < R) c = sun[0]; else { const z = Math.max(0, Math.floor((r - R) / step)); if (z < ring.length) c = lerp(c, sun[1], ring[z]); } const o = (y * W + x) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; }
  g.putImageData(im, 0, 0);
  if (!up) { g.fillStyle = css(sun[0], Math.min(1, night * 1.5)); for (let y = -10; y <= 10; y += 1) for (let x = -10; x <= 10; x += 1) if (x * x + y * y < 98 && (x - 5) ** 2 + (y + 3) ** 2 > 70) g.fillRect(sx + x, sy + y, 1, 1); }
  if (night > .05) for (let n = 0; n < 80; n += 1) { const x = Math.floor(hash(n + 1) * W), y = Math.floor(hash(n + 2) * (OY + 84)); if (Math.hypot(x - sx, y - sy) < 16) continue; g.fillStyle = `rgba(255,244,226,${night * (.35 + hash(n) * .6) * (1 - y / (OY + 130))})`; g.fillRect(x, y, 1, 1); if (n % 13 === 0) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } }
  const soft = cloud.map((c, n) => lerp(c, sky[4], n === 3 ? .18 : .4)), A = { cloudL: dye(src.cloudL, cloud), cloudR: dye(src.cloudR, cloud), puffs: dye(src.puffs, soft), range: dye(src.range, rock), hill: dye(src.hill, [hill[0], hill[1], lerp(hill[1], hill[2], .14), hill[2]]), trees: dye(src.trees, [pine[0], pine[1], pine[2], lerp(pine[2], pine[3], .3)], 1.55) };
  const put = n => g.drawImage(A[n], AT[n][0] - 268, AT[n][1] + OY), flip = (c, x, y) => { g.save(); g.translate(x + c.width, y); g.scale(-1, 1); g.drawImage(c, 0, 0); g.restore(); };
  flip(A.cloudL, 126, OY - 46); flip(A.cloudR, -152, OY - 14); put('cloudR'); put('puffs'); put('range'); put('hill'); put('trees');
  // a calm lake: the whole view upside down, a little darker with depth, broken by short still ripples
  const deep = lerp(sky[0], rock[0], .35);
  g.fillStyle = css(lerp(hill[0], pine[0], .55)); for (let x = 0; x < W; x += 1) g.fillRect(x, SHORE - 2 - Math.round(1.2 + Math.sin(x / 17) * 1.1), 1, 6);
  for (let y = SHORE; y < H; y += 1) { const z = (y - SHORE) / (H - SHORE), from = Math.max(0, Math.round(SHORE - 1 - (y - SHORE) * Math.min(1, (SHORE - 1) / (H - SHORE)))), band = Math.floor((y - SHORE) / 2), off = hash(band * 1.9) > .58 ? Math.round((hash(band) - .5) * (2 + z * 7)) : 0; g.drawImage(canvas, 0, from, W, 1, off, y, W, 1); if (off > 0) g.drawImage(canvas, W - off, from, off, 1, 0, y, off, 1); else if (off < 0) g.drawImage(canvas, 0, from, -off, 1, W + off, y, -off, 1); }
  const veil = g.createLinearGradient(0, SHORE, 0, H); veil.addColorStop(0, css(deep, .16)); veil.addColorStop(.5, css(deep, .3)); veil.addColorStop(1, css(deep, .62)); g.fillStyle = veil; g.fillRect(0, SHORE, W, H - SHORE);
  g.fillStyle = css(lerp(sky[5], [255, 255, 255], .3), .65); g.fillRect(0, SHORE + 1, W, 1);
  for (let y = SHORE + 4, n = 0; y < H; y += 3 + Math.floor((y - SHORE) / 34)) { const z = (y - SHORE) / (H - SHORE); for (let q = 0; q < 7 - z * 3; q += 1) { n += 1; const w = 4 + Math.round(hash(n) * (8 + z * 26)); g.fillStyle = css(q % 3 ? lerp(sky[4], sky[5], .5) : deep, q % 3 ? .2 - z * .08 : .22); g.fillRect(Math.round(hash(n + 40) * (W + 20) - 10), y, w, 1); } }
  // the sun's own path of light
  for (let y = SHORE + 2, n = 0; y < Math.min(H, SHORE + 170); y += 2, n += 1) { const z = (y - SHORE) / 170, half = 5 + z * 22; for (let q = 0; q < 3; q += 1) { const u = hash(n * 3 + q); g.fillStyle = css(lerp(sun[1], sun[0], u), (up ? .85 : .5) * (1 - z) * (.35 + .65 * u)); const w = 2 + Math.round(u * (4 + z * 12)); g.fillRect(Math.round(sx + (hash(n + q * 9) - .5) * 2 * half - w / 2), y, w, 1); } }
  canvas.sun = { x: sx, y: sy };
  return canvas;
}

// Stand the shore just behind the sheet's top edge, whatever the phone's shape.
const clock = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
let shown = '', at = null, turning = 0, cost = 0;
export function show(canvas, sheet, hour = clock(), live = false) {
  const wide = canvas.parentElement.clientWidth, top = sheet.offsetTop; if (!wide || !top) return;
  const k = wide / W, y = Math.min(0, top + 8 - SHORE * k), rows = Math.max(SHORE + 16, Math.ceil((top + 26 - y) / k)), key = [wide, top, hour.toFixed(1)].join();
  if (key === shown) return; shown = key;
  const lay = h => { const t = performance.now(), view = paint(h, rows); if (canvas.height !== rows) { canvas.width = W; canvas.height = rows; } canvas.getContext('2d').drawImage(view, 0, 0); canvas.style.height = `${rows * k}px`; canvas.style.transform = `translateY(${Math.round(y)}px)`; cost = performance.now() - t; };
  const from = at; at = hour; cancelAnimationFrame(turning);
  if (!live || from === null || Math.abs(from - hour) < .3) return lay(hour);
  if (cost > 24) { // a slower phone: fade the old view out over the new one
    const old = make(canvas.width, canvas.height); old.getContext('2d').drawImage(canvas, 0, 0); old.className = 'ob-view-old'; old.style.height = canvas.style.height; old.style.top = `${new DOMMatrix(getComputedStyle(canvas).transform).m42}px`; canvas.after(old); old.addEventListener('animationend', () => old.remove()); setTimeout(() => old.remove(), 700); return lay(hour);
  }
  const start = performance.now(); let last = 0;
  turning = requestAnimationFrame(function turn(now) { const f = Math.min(1, (now - start) / 620), s = f * f * (3 - 2 * f); if (f === 1) return lay(hour); if (now - last > 34) { last = now; lay(from + (hour - from) * s); } turning = requestAnimationFrame(turn); });
}

// A small window on one hour, centred on its sun or moon.
export function thumb(canvas, hour) {
  const view = paint(hour, SHORE + 16), g = canvas.getContext('2d'), { x, y } = view.sun; g.imageSmoothingEnabled = false;
  g.drawImage(view, Math.min(W - canvas.width, Math.max(0, Math.round(x) - 60)), Math.min(SHORE - 14 - canvas.height, Math.round(y) - 27), canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
}
