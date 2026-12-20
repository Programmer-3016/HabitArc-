// HabitArc's own pixel materials: the purple train from the app, station stone, trees, signs, phones.
import * as THREE from 'three';
import { PX, PPM, ramp, hex, h2, fbm, texOf, billboard, mulberry } from './px.js';
import { mat } from './kit.js';
import { text, textW } from '../pixel-kit.js';

export const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
export const INK = '#1c1533';

// ── ground ──
export function slabs() {   // station platform, 5 m repeat along x, 5.5 m deep, tactile strip near the track
  const W = 160, H = 176, P = new PX(W, H), R = ramp(['#3f3856', '#6b6280', '#938aa2', '#b9b0bf', '#dcd3d8']), Y = ramp(['#7d5416', '#c48a22', '#f2bf3f', '#ffe08a']);
  P.fill((x, y) => { const z = H - 1 - y; if (z > 148 && z < 160) { const u = x % 8 - 3.5, v = (z - 148) % 6 - 2.5, d = u * u + v * v; return Y(z === 149 || z === 159 ? .1 : d < 4 ? (u + v < 0 ? .95 : .72) : .45, x, y); } const row = Math.floor(z / 27), off = row % 2 * 20, c = Math.floor((x + off) / 40), u = (x + off) % 40, w = z % 27; let v = .48 + h2(c % 4, row, 4) * .2 + (fbm(x * .2, z * .2, 3) - .5) * .4; if (u === 0 || w === 0) v = .03; else if (u === 1 || w === 26) v += .14; if (h2(x, z, 9) > .97) v += .2; return R(v, x, y); }); return P.done();
}
export function gravel() { const P = new PX(128, 128), R = ramp(['#241c34', '#443853', '#66576f', '#8a7a8c', '#b09fa6']); P.fill((x, y) => { const c = 3.2, X = Math.floor(x / c), Y = Math.floor(y / c), k = h2(X % 40, Y % 40, 2), u = x / c - X, v = y / c - Y; return R(.15 + k * .6 + (u + v < .8 ? .2 : -.1), x, y); }); return P.done(); }
export function turf(o = {}) { const P = new PX(192, 192), G = ramp(o.cols ?? ['#1b3540', '#27524c', '#3a7652', '#62a05a', '#a0cf74'], .6); P.fill((x, y) => { const n = fbm(x * .06, y * .06, 5) * .6 + fbm(x * .3, y * .3, 8) * .5; let v = n * .95 - .1; if (h2(x, y, 3) > .94) v += .25; if (h2(x, y, 6) > .9965) return hex(h2(x, y, 7) > .5 ? '#ff9ec4' : '#ffe9a0'); return G(v, x, y); }); return P.done(); }
export function tiles() { const P = new PX(128, 128), R = ramp(['#2a2146', '#473b69', '#655887', '#8579a3', '#a99ec0']); P.fill((x, y) => { const s = 32, X = Math.floor(x / s), Y = Math.floor(y / s), u = x % s, v = y % s, m = (X + Y) % 2; let k = (m ? .5 : .36) + (fbm(x * .15, y * .15, 2) - .5) * .35; const d = Math.abs(u - 15.5) + Math.abs(v - 15.5); if (m && d < 9 && d > 6.5) k += .25; if (!u || !v) k = .03; else if (u === 1 || v === 1) k += .12; return R(k, x, y); }); return P.done(); }

// ── the train, in the colours of the app's Sunset Express ──
const T = { d: '#43174f', b: '#7b2d8e', l: '#a64bb5', h: '#d98ad8', p: '#ffd0e2', g: '#352a5e', g2: '#6c62a8' };
export function carSide(len = 9.6) {
  const W = Math.round(len * PPM), H = 96, P = new PX(W, H), E = new PX(W, H), S = ramp([T.d, '#5f2372', T.b, '#9040a2', T.l]), Wn = ramp(['#ff9d4a', '#ffc46b', '#ffe6a0', '#fffbe0'], .5);
  P.fill((x, y) => { if (y < 3) return hex(y ? T.h : INK); if (y > 92) return hex(INK); let v = .62 - y / H * .35 + (fbm(x * .1, y * .3, 4) - .5) * .12; if (y > 62 && y < 67) return hex(y === 63 ? '#ffe9f2' : T.p); if (y > 78) v -= .25; if (x < 2 || x > W - 3) v = 0; if (y === 70 || y === 71) v -= .2; return S(v, x, y); });
  const win = (x0, w, y0 = 20, h = 34) => { P.rect(x0 - 2, y0 - 2, w + 4, h + 4, INK); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x0 + x, Y = y0 + y, gl = (x + y * .6) % 26 < 6; P.set(X, Y, gl ? T.g2 : T.g); let v = .75 - y / h * .35 - (Math.abs(x / w - .5)) * .3; const seat = y > h - 9, head = ((X * 7) >> 5) % 5 === 1 && y > h - 17 && Math.abs((x % 22) - 11) < 4; E.set(X, Y, seat || head ? '#7a3550' : Wn(v, X, Y)); } };
  const n = 3, door = 30, gap = (W - 16) / n; for (let i = 0; i < n; i++) { const x = Math.round(8 + i * gap); win(x + 6, 44); win(x + 56 - 4, Math.round(gap - 56 - door + 2) > 12 ? 10 : 8); const dx = Math.round(x + gap - door - 2); P.rect(dx, 12, door, 80, INK); P.rect(dx + 1, 13, door - 2, 78, '#8f3fa1'); P.rect(dx + door / 2 - 1, 13, 2, 78, INK); win(dx + 4, 8, 20, 36); win(dx + door - 12, 8, 20, 36); P.rect(dx + 1, 62, door - 2, 4, T.p); }
  return [P.done(), E.done()];
}
export function carFront() {
  const W = 80, H = 96, P = new PX(W, H), E = new PX(W, H), S = ramp([T.d, '#5f2372', T.b, '#9040a2', T.l]);
  P.fill((x, y) => { const r = y < 8 ? 8 - y : 0; if (x < r || x > W - 1 - r) return null; if (y < 2 || x < 2 || x > W - 3 || y > 92) return hex(INK); if (y > 62 && y < 67) return hex(T.p); return S(.66 - y / H * .4 + (x < 6 ? -.2 : x > W - 8 ? .16 : 0), x, y); });
  P.rect(8, 6, 64, 11, INK); P.rect(11, 8, 24, 7, '#ffb878'); E.rect(11, 8, 24, 7, '#ffc890'); for (let i = 0; i < 5; i++) { P.rect(42 + i * 6, 8, 3, 7, '#f4e6ff'); E.rect(42 + i * 6, 8, 3, 7, '#f4e6ff'); }
  for (const [x, w] of [[7, 20], [30, 20], [53, 20]]) { P.rect(x - 1, 20, w + 2, 36, INK); for (let y = 21; y < 55; y++) for (let i = 0; i < w; i++) { const g = i + (y - 21) * .7 > 26; P.set(x + i, y, g ? '#b1a9d6' : y > 46 ? '#4a4485' : '#5d58a0'); E.set(x + i, y, y > 45 ? '#5a3450' : g ? '#7a6a70' : '#4b3a55'); } }
  for (const x of [9, 61]) { P.rect(x, 70, 11, 8, INK); P.rect(x + 1, 71, 9, 6, '#fff3c8'); E.rect(x + 1, 71, 9, 6, '#ffffff'); } P.rect(30, 70, 20, 7, INK); P.rect(32, 72, 16, 3, '#ff8c7a'); P.rect(24, 84, 32, 7, INK); P.rect(34, 80, 12, 8, '#ffc04a'); return [P.done(), E.done()];
}
export const roofSkin = () => { const P = new PX(96, 96), R = ramp(['#241a3e', '#3b2c5c', '#54427a', '#75619b']); P.fill((x, y) => R(y % 12 === 0 ? .05 : .45 + (fbm(x * .1, y * .2, 3) - .5) * .4 + (y % 12 === 1 ? .2 : 0), x, y)); return P.done(); };

// ── trees and plants: clumps lit from the upper right, like the app's clouds ──
export function tree(kind = 'sakura', seed = 1) {
  const W = 168, H = 180, P = new PX(W, H), q = mulberry(seed * 77 + 5), B = ramp(['#1b1226', '#33203a', '#53344c', '#7a5260', '#a77a76']), C = ramp({ sakura: ['#6b2a5e', '#a8447e', '#e0699c', '#ff9ec4', '#ffd0e2', '#fff3f8'], pine: ['#10202f', '#183b41', '#235a4c', '#3a7f58', '#6aa668', '#a6cf86'], gold: ['#5a2438', '#96403a', '#d06a3c', '#f39a4a', '#ffc878', '#ffeebb'] }[kind], .55);
  const limb = (x, y, a, l, r) => { for (let i = 0; i < l; i++) { const R0 = r * (1 - i / l * .45); for (let k = -R0; k <= R0; k++) P.set(Math.round(x + Math.cos(a + Math.PI / 2) * k), Math.round(y + Math.sin(a + Math.PI / 2) * k), B(.45 + k / R0 * .4 + (h2(i >> 1, k | 0, seed) - .5) * .4, i, k | 0)); x += Math.cos(a); y += Math.sin(a); a += (q() - .5) * .07; } return [x, y, a]; };
  const tips = []; let [x, y, a] = limb(84, 179, -Math.PI / 2 - .06, 70, 7); for (const da of [-1.0, -.45, .25, .85]) { const t = limb(x, y + 8, a + da, 40, 4); tips.push(t); }
  const puffs = [[84, 46, 38], [46, 66, 31], [124, 64, 32], [66, 36, 28], [106, 34, 27], [30, 86, 20], [142, 84, 20], [84, 74, 30]];
  for (const [cx, cy, r] of puffs.sort((m, n) => n[1] - m[1])) for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const X = cx + xx, Y = cy + yy, n = fbm(X * .12, Y * .12, seed, 3), e = r * (.80 + .34 * n); const d = Math.hypot(xx, yy * 1.12); if (d > e) continue; if (d > e - 3 && h2(X, Y, seed) > .62) continue; const nz = Math.sqrt(Math.max(0, 1 - (d / e) ** 2)); let v = .16 + .44 * (xx / r * .55 - yy / r * .75) + nz * .36 + (fbm(X * .28, Y * .28, seed + 4, 2) - .5) * .62; P.set(X, Y, C(v, X, Y)); }
  for (let i = 0; i < 60; i++) { const X = 14 + q() * 140, Y = 14 + q() * 96; if (P.get(X, Y)) { P.rect(X | 0, Y | 0, 2, 2, C(.97, 0, 0)); } } P.outline(.3, [24, 14, 44]); return texOf(P.done(), { mip: true });
}
export function bush(seed = 1, flower = '#ff9ec4') { const W = 64, H = 40, P = new PX(W, H), C = ramp(['#13222f', '#1c3f42', '#2c6550', '#4c8a5a', '#86b56c']); for (const [cx, cy, r] of [[18, 26, 14], [44, 27, 14], [31, 20, 16]]) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y), X = cx + x, Y = cy + y; if (d > r * (.85 + .25 * h2(X >> 1, Y >> 1, seed)) || Y > 39) continue; P.set(X, Y, h2(X, Y, seed) > .965 ? hex(flower) : C(.35 + .4 * (x / r * .5 - y / r * .7) + (h2(X >> 1, Y >> 1, 3) - .5) * .45, X, Y)); } P.outline(.3); return texOf(P.done(), { mip: true }); }
export function grass(seed = 1) { const P = new PX(32, 22), C = ramp(['#1b3342', '#2d5f50', '#5a8f5c', '#a3c878']), q = mulberry(seed); for (let i = 0; i < 15; i++) { let x = 4 + q() * 24; const h = 8 + q() * 12, b = (q() - .5) * .5; for (let y = 0; y < h; y++) { P.set(Math.round(x), 21 - y, C(.2 + y / h * .75, x | 0, y)); x += b * y / h; } if (q() > .72) P.rect(Math.round(x) - 1, 20 - h | 0, 3, 2, q() > .5 ? '#ff9ec4' : '#ffe9a0'); } return texOf(P.done(), { mip: true }); }

// ── signs: lettering in the same 5×7 face as the film ──
export function sign(label, on, o = {}) { const k = o.k ?? 2, w = textW(label, k) + 16 * 1, h = 7 * k + 14, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = INK; g.fillRect(0, 0, w, h); g.fillStyle = on ? (o.bg ?? '#ffda4b') : '#3d3162'; g.fillRect(2, 2, w - 4, h - 4); g.fillStyle = on ? 'rgba(255,255,255,.45)' : 'rgba(255,255,255,.12)'; g.fillRect(2, 2, w - 4, 1); text(g, label, w / 2 + 1, 7, { k, al: 'c', c: on ? INK : '#9b8fc4' }); return c; }
export function signBoard(label, width, o = {}) { const a = texOf(sign(label, false, o)), b = texOf(sign(label, true, o)), r = a.image.height / a.image.width, m = new THREE.MeshLambertMaterial({ map: a, emissive: new THREE.Color('#ffffff'), emissiveMap: a, emissiveIntensity: .25 }), e = new THREE.Mesh(new THREE.PlaneGeometry(width, width * r), m); e.userData.set = on => { m.map = m.emissiveMap = on ? b : a; m.emissiveIntensity = on ? .2 : .25; m.color.set(on ? '#bdb4c6' : '#ffffff'); m.needsUpdate = true; }; return e; }

// ── phones as tall as a house, showing the real app ──
export function phone(img, h = 6.2) {
  const k = img.height / img.width, b = .13, sh = h - b * 2, sw = sh / k, w = sw + b * 2, r = .46, g = new THREE.Group(); const rr = (W, H, R) => { const s = new THREE.Shape(), x = -W / 2, y = -H / 2; s.moveTo(x + R, y); s.lineTo(x + W - R, y); s.quadraticCurveTo(x + W, y, x + W, y + R); s.lineTo(x + W, y + H - R); s.quadraticCurveTo(x + W, y + H, x + W - R, y + H); s.lineTo(x + R, y + H); s.quadraticCurveTo(x, y + H, x, y + H - R); s.lineTo(x, y + R); s.quadraticCurveTo(x, y, x + R, y); return s; };
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rr(w, h, r), { depth: .34, bevelEnabled: false, curveSegments: 5 }), new THREE.MeshLambertMaterial({ color: '#2c2149' })); body.position.set(0, h / 2, -.34); body.castShadow = true; g.add(body);
  const sg = new THREE.ShapeGeometry(rr(sw, sh, r - b), 8), p = sg.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / sw + .5; uv[i * 2 + 1] = p.getY(i) / sh + .5; } sg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; const m = new THREE.MeshBasicMaterial({ map: t, fog: false, color: new THREE.Color(.82, .82, .84) }), s = new THREE.Mesh(sg, m); s.position.set(0, h / 2, .012); g.add(s); g.userData = { mat: m, w }; return g;
}
// ── sprites from a sheet, lit by the scene ──
export function actor(img, fw, fh, ppm) { const t = texOf(img); t.repeat.set(fw / img.width, fh / img.height); t.offset.y = 1 - fh / img.height; const m = billboard(t, fw / ppm, fh / ppm, {}); m.material.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, diffuseColor.rgb * 1.5);\n#include <opaque_fragment>'); }; m.userData.frame = f => { t.offset.x = f * fw / img.width; }; return m; }
export const M = {};
export function materials() { Object.assign(M, { slab: mat(slabs()), gravel: mat(gravel()), turf: mat(turf()), tiles: mat(tiles()), roofSkin: mat(roofSkin()), steel: new THREE.MeshLambertMaterial({ color: '#5a4f7c' }), rail: new THREE.MeshLambertMaterial({ color: '#c9c0e6' }), dark: new THREE.MeshLambertMaterial({ color: '#2a2046' }) }); return M; }
