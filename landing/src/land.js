// Solid ground for the far places: mountains with cliffs and meadows, whole groves in one draw, villages of real roofs, rope fences, lantern posts and tall dark grass.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf } from './px.js';
import { Mason, lay } from './keep.js';
import { pixelize } from './pixel.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = k => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k;

// mauve ground with scratched, moonlit grass
export function meadowTex(n = 256, o = {}) {
  const P = new PX(n, n), G = ramp(o.cols ?? ['#241f45', '#352d58', '#4a3f6c', '#625480', '#7d6e98', '#9c8fb6'], .35), w = f => (x, y) => { const a = cl((x - n * .82) / (n * .18)), b = cl((y - n * .82) / (n * .18)), q = v => f(x, v) * (1 - a) + f(x - n, v) * a; return q(y) * (1 - b) + q(y - n) * b; }, A = w((x, y) => fbm(x * .025, y * .025, 5, 3)), B = w((x, y) => fbm(x * .09, y * .09, 9, 3));
  P.fill((x, y) => { const a = A(x, y), b = B(x, y), patch = cl((a - .47) * 7); return G(.30 + (b - .5) * .42 + patch * .13 + (h2(x, y, 2) > .96 ? .12 : 0), x, y); });
  for (let i = 0; i < n * n / 26; i++) { const x = h2(i, 1) * n | 0, y = h2(i, 2) * n | 0, a = A(x, y), l = 2 + (h2(i, 3) * 4 | 0); if (h2(i, 4) > cl((a - .40) * 5)) continue; const c = G(.62 + h2(i, 5) * .36, x, y), d = h2(i, 6) > .5 ? 1 : -1; for (let k = 0; k < l; k++) P.set((x + (k > l / 2 ? d : 0) + n) % n, (y - k + n) % n, c); }
  return P.done();
}
let SK; const skins = () => SK ??= (() => { const C = ramp(['#17153a', '#29254f', '#403a66', '#5b5380', '#7c739d'], .35), P = new PX(96, 96); P.fill((x, y) => { const u = fbm(x * .05, y * .12, 4, 3), c = fbm(x * .16, y * .05, 8, 3); return C(.42 + (u - .5) * .9 - (Math.abs(c - .5) < .035 ? .32 : 0) + ((y + (u * 18 | 0)) % 15 < 2 ? .2 : 0), x, y); }); return { rock: texOf(P.done(), { repeat: [1, 1], mip: true }), grass: texOf(meadowTex(), { repeat: [1, 1], mip: true }) }; })();
export const meadowMat = (o = {}) => new THREE.MeshLambertMaterial({ map: skins().grass, color: o.color ?? '#ffffff', fog: o.fog ?? true });
// height(x, z) gives the shape; steep faces become rock, flat ones meadow
export function terrain(height, [x0, x1, nx], [z0, z1, nz], o = {}) {
  const A = { rock: { p: [], u: [] }, grass: { p: [], u: [] } }, X = i => mix(x0, x1, i / nx), Z = k => mix(z0, z1, k / nz), q = (i, k) => { const x = X(i) + (h2(i, k, 1) - .5) * (o.rough ?? 0), z = Z(k) + (h2(i, k, 2) - .5) * (o.rough ?? 0); return [x, height(x, z), z]; }, n = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), g = new THREE.Group(), T = o.tile ?? 7;
  const tri = (P, Q, R) => { if (o.sea !== undefined && Math.max(P[1], Q[1], R[1]) < o.sea) return; a.set(Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]); b.set(R[0] - P[0], R[1] - P[1], R[2] - P[2]); n.crossVectors(a, b).normalize(); const e = n.y < (o.steep ?? .62) ? A.rock : A.grass, side = Math.abs(n.x) > Math.abs(n.z); for (const V of [P, Q, R]) { e.p.push(...V); e.u.push(...(e === A.rock ? [(side ? V[2] : V[0]) / T, V[1] / T] : [V[0] / T, V[2] / T])); } };
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const P = q(i, k), Q = q(i, k + 1), R = q(i + 1, k + 1), S = q(i + 1, k); tri(P, Q, R); tri(P, R, S); }
  for (const [k, e] of Object.entries(A)) { if (!e.p.length) continue; const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(e.p, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(e.u, 2)); G.computeVertexNormals(); const m = new THREE.Mesh(G, new THREE.MeshLambertMaterial({ map: (o.skin ?? skins())[k], fog: o.fog ?? true, color: o.color ?? '#ffffff', emissive: '#ffffff', emissiveMap: (o.skin ?? skins())[k], emissiveIntensity: o.glow ?? .12 })); m.receiveShadow = !!o.shadow; pixelize(m.material); g.add(m); }
  return g;
}
// a mountain standing in the sea: broad shoulders, terraces, a level crown
export function mountain({ r = 40, d = 30, h = 17, flat = .3, seed = 1, sea = 0, at = [0, 0], fog, color, glow, skin, n = 46, shape }) {
  const f = shape ?? ((x, z) => { const a = Math.atan2(z / d, x / r), u = Math.hypot((x - at[0] * .0) / r, z / d) * (1 + .13 * Math.sin(a * 3 + seed) + .08 * Math.sin(a * 7 + seed * 2) + .05 * Math.sin(a * 13 + seed)), k = cl(1 - (u - flat) / (1 - flat)), t = 4, s = k * t, c = Math.floor(s), e = s - c, y = (c + cl((e - .34) / .5) ** .8) / t; return u > 1.08 ? -6 : u < flat ? h + fbm(x * .1, z * .1, seed) * .5 : -2.5 + (h + 2.5) * (y * .78 + k * .22) + (fbm(x * .16 + seed, z * .16, seed) - .5) * 3.4 * cl((1 - k) * 4) * cl(k * 4); });
  const g = terrain(f, [-r * 1.12, r * 1.12, n], [-d * 1.12, d * 1.12, Math.round(n * .8)], { rough: r / n * .7, sea: sea - 1, fog, color, glow, skin, tile: 9 }); g.userData.f = f; g.userData.spread = (count, s0, s1, inner = flat * 1.05, outer = .93) => { const l = []; for (let i = 0; l.length < count && i < count * 9; i++) { const a = h2(i, 1, seed) * 6.283, u = Math.sqrt(mix(inner * inner, outer * outer, h2(i, 2, seed))), x = Math.cos(a) * u * r, z = Math.sin(a) * u * d, y = f(x, z), e = 1.2, sl = Math.hypot(f(x + e, z) - f(x - e, z), f(x, z + e) - f(x, z - e)) / (2 * e); if (y < sea + 1.2 || sl > 2.4) continue; l.push([x, y - .35, z, mix(s0, s1, h2(i, 3, seed)), h2(i, 4) > .5]); } return l; }; return g;
}

// small houses with lit windows, a tall pagoda among them; everything of one village is a handful of draws
export function village(list, pagodas = [], o = {}) {
  const M = new Mason();
  for (const [x, y, z, w, d, two] of list) { M.stone(x, y - 1.4, z, w + 1.4, d + 1.4, w + .7, d + .7, 1.5, 2); M.walls(x, y, z, w, d, 2.6); M.lights(x, y + .8, z, w, d, .95, 1.1, Math.max(2, Math.round(w / 1.8)), 2); if (two) { M.roof(x, y + 2.5, z, w / 2 - .5, d / 2 - .5, w / 2 + 1, d / 2 + 1, .9, .25, 3, 4); M.walls(x, y + 3.2, z, w - 1.2, d - 1.2, 2.2); M.lights(x, y + 3.9, z, w - 1.2, d - 1.2, .85, .95, Math.max(2, Math.round(w / 2)), 2); M.roof(x, y + 5.3, z, w * .3, .1, w / 2 + .4, d / 2 + .4, 2, .4, 4, 4); M.box('edge', x, y + 7.2, z, w * .66, .3, .4); } else { M.roof(x, y + 2.5, z, w * .34, .1, w / 2 + 1, d / 2 + 1, 2.1, .4, 4, 4); M.box('edge', x, y + 4.5, z, w * .74, .3, .4); } }
  for (const [x, y, z, s] of pagodas) { M.stone(x, y - 2, z, 9 * s, 9 * s, 7.4 * s, 7.4 * s, 2, 3); let Y = y; for (let i = 0; i < 5; i++) { const w = (5.6 - i * .7) * s, h = (i ? 2 : 2.6) * s; M.walls(x, Y, z, w, w, h); M.lights(x, Y + h * .35, z, w, w, .7 * s, h * .42, 3, 3); M.roof(x, Y + h, z, w / 2 - .5 * s, w / 2 - .5 * s, w / 2 + 1.5 * s, w / 2 + 1.5 * s, .95 * s, .5 * s, 3, 6); Y += h + .75 * s; } M.box('gold', x, Y, z, .3 * s, 4.2 * s, .3 * s); for (let k = 0; k < 4; k++) M.box('gold', x, Y + (1 + k * .7) * s, z, (1.1 - k * .18) * s, .16 * s, (1.1 - k * .18) * s); }
  o.more?.(M); const g = lay(M, { top: o.top ?? 60, fog: o.fog ?? true, skin: o.skin, ...(o.key ? { key: o.key } : {}) }); g.userData.set(1.1, 0); return g;
}

// ── near things from the dusk picture ──
const WOOD = new THREE.MeshLambertMaterial({ color: '#7a3550' }), WOOD2 = new THREE.MeshLambertMaterial({ color: '#4a2040' }), ROPE = new THREE.MeshLambertMaterial({ color: '#e6cfa0' });
const bx = (g, x, y, z, w, h, d, m, r = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y + h / 2, z); q.rotation.z = r; q.castShadow = q.receiveShadow = true; g.add(q); return q; };
export function fence(g, pts) {   // posts and two rails tied with rope; pts: [x, y, z]
  pts.forEach(([x, y, z], i) => { bx(g, x, y - .2, z, .17, 1.25, .17, WOOD); bx(g, x, y + 1.02, z, .21, .07, .21, WOOD2); for (const h of [.38, .78]) { const r = bx(g, x, y + h - .08, z + .03, .24, .2, .22, ROPE); r.castShadow = false; } const n = pts[i + 1]; if (n) for (const h of [.42, .82]) { const dx = n[0] - x, dy = n[1] - y, dz = n[2] - z, l = Math.hypot(dx, dy, dz), q = new THREE.Mesh(new THREE.BoxGeometry(l, .1, .09), WOOD); q.position.set(x + dx / 2, y + h + dy / 2, z + dz / 2); q.rotation.set(0, -Math.atan2(dz, dx), Math.atan2(dy, Math.hypot(dx, dz)), 'YXZ'); q.castShadow = true; g.add(q); } });
}
export function post(g, x, y, z, s = 1, side = 1) {   // the tall crossed post with one pale lantern; returns where its light is
  bx(g, x, y - .2, z, .26 * s, 3.9 * s, .26 * s, WOOD); bx(g, x + side * .32 * s, y + 3.05 * s, z, 2 * s, .26 * s, .3 * s, WOOD2); bx(g, x + side * .32 * s, y + 3.32 * s, z, 2.2 * s, .1 * s, .4 * s, WOOD); bx(g, x + side * .3 * s, y + 2.5 * s, z, .7 * s, .13 * s, .13 * s, WOOD, side * .78); const c = [x + side * 1 * s, y + 2.35 * s, z];
  bx(g, c[0], c[1] + .5 * s, z, .03, .24 * s, .03, WOOD2); const L = new THREE.Mesh(new THREE.CylinderGeometry(.19 * s, .19 * s, .62 * s, 8), post.m ??= new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.45, 1.15), fog: false })); L.position.set(c[0], c[1] + .2 * s, z); g.add(L); for (const k of [-.15, .53]) bx(g, c[0], c[1] + k * s, z, .3 * s, .07 * s, .3 * s, WOOD2); return [c[0], c[1] + .1 * s, z + .5];
}
// tall dark grass close to the eye
let BL; export const bladesTex = () => BL ??= (() => { const P = new PX(96, 40), C = ['#2a1030', '#3d1838', '#5a2444', '#74304e'].map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))); for (let i = 0; i < 150; i++) { const x0 = h2(i, 1) * 96, l = 10 + h2(i, 2) * 29, b = (h2(i, 3) - .5) * 15, c = C[i < 60 ? 0 : i < 110 ? 1 : i < 138 ? 2 : 3]; for (let k = 0; k < l; k++) { const u = k / l, w = u < .5 ? 2 : 1, x = Math.round(x0 + b * u * u); for (let j = 0; j < w; j++) P.set((x + j + 96) % 96, 39 - k, c); } } return texOf(P.done()); })();
