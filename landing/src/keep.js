// The great castle as a solid building: battered stone base, five storeys, curved tiled roofs with gables, two side towers. It can be walked round, and its windows wake floor by floor.
import * as THREE from 'three';
import { PX, ramp, h2, texOf, cobbles } from './px.js';
import { pixelize } from './pixel.js';
const mix = (a, b, k) => a + (b - a) * k;

// ── a small mason: collects faces by material, then lays them as one mesh each ──
export class Mason {
  constructor() { this.m = {}; this.w = []; }
  face(k, A, B, C, D, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) { const e = this.m[k] ??= { p: [], u: [] }; for (const [P, q] of [[A, 0], [B, 1], [C, 2], [A, 0], [C, 2], [D, 3]]) { e.p.push(...P); e.u.push(...uv[q]); } }
  box(k, x, y, z, w, h, d, s = 3.2) { const a = w / 2, c = d / 2, X = [x - a, x + a], Y = [y, y + h], Z = [z - c, z + c], q = (l, m) => [[0, 0], [l / s, 0], [l / s, m / s], [0, m / s]];
    this.face(k, [X[0], Y[0], Z[1]], [X[1], Y[0], Z[1]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]], q(w, h)); this.face(k, [X[1], Y[0], Z[0]], [X[0], Y[0], Z[0]], [X[0], Y[1], Z[0]], [X[1], Y[1], Z[0]], q(w, h));
    this.face(k, [X[1], Y[0], Z[1]], [X[1], Y[0], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]], q(d, h)); this.face(k, [X[0], Y[0], Z[0]], [X[0], Y[0], Z[1]], [X[0], Y[1], Z[1]], [X[0], Y[1], Z[0]], q(d, h));
    this.face(k, [X[0], Y[1], Z[1]], [X[1], Y[1], Z[1]], [X[1], Y[1], Z[0]], [X[0], Y[1], Z[0]], q(w, d)); }
  sides(f) { for (const [i, [c, s]] of [[1, 0], [0, 1], [-1, 0], [0, -1]].entries()) f((a, y, o) => [a * c + o * s, y, -a * s + o * c], i % 2); }   // four sides seen from in front: a runs along, o points out
  walls(x, y, z, w, d, h, k = 'wall') { this.sides((P, t) => { const l = (t ? d : w) / 2, o = (t ? w : d) / 2, q = (...p) => { const v = P(...p); return [v[0] + x, v[1], v[2] + z]; }; this.face(k, q(-l, y, o), q(l, y, o), q(l, y + h, o), q(-l, y + h, o), [[0, 0], [l * 2 / 6.4, 0], [l * 2 / 6.4, 1], [0, 1]]); }); }
  stone(x, y, z, w0, d0, w1, d1, h, n = 6) { const cur = k => 1 - (1 - k) ** 1.9; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; this.sides((P, t) => { const L = k => mix(t ? d0 : w0, t ? d1 : w1, cur(k)) / 2, O = k => mix(t ? w0 : d0, t ? w1 : d1, cur(k)) / 2, q = (s, k) => { const v = P(s * L(k), y + h * k, O(k)); return [v[0] + x, v[1], v[2] + z]; }; this.face('stone', q(-1, a), q(1, a), q(1, b), q(-1, b), [[-L(a) / 9.6, a * h / 9.6], [L(a) / 9.6, a * h / 9.6], [L(b) / 9.6, b * h / 9.6], [-L(b) / 9.6, b * h / 9.6]]); }); } this.box('edge', x, y + h - .3, z, w1 + .5, .3, d1 + .5); }
  // a hipped roof: steep at the top, nearly flat at the eave, corners swept up. inner and outer are half sizes
  roof(x, y, z, a, b, A, B, h, lift = .9, n = 6, m = 10) {
    const Y = (s, u) => y + h * (1 - u) ** 1.7 + lift * u * u * Math.abs(s) ** 5;
    this.sides((P, t) => { const l = u => mix(t ? b : a, t ? B : A, u), o = u => mix(t ? a : b, t ? A : B, u), q = (s, u, dy = 0, i = 0) => { const v = P(s * l(u), Y(s, u) + dy, o(u) - i); return [v[0] + x, v[1], v[2] + z]; }, T = (s, u) => [s * l(u) / 3.2, -u * (h + o(1) - o(0)) / 3.2];
      for (let i = 0; i < m; i++) { const s0 = i / m * 2 - 1, s1 = (i + 1) / m * 2 - 1; for (let j = 0; j < n; j++) { const u0 = j / n, u1 = (j + 1) / n; this.face('roof', q(s0, u1), q(s1, u1), q(s1, u0), q(s0, u0), [T(s0, u1), T(s1, u1), T(s1, u0), T(s0, u0)]); }
        this.face('eave', q(s0, 1, -.42), q(s1, 1, -.42), q(s1, 1, .06), q(s0, 1, .06), [[s0 * l(1) / 1.6, 0], [s1 * l(1) / 1.6, 0], [s1 * l(1) / 1.6, 1], [s0 * l(1) / 1.6, 1]]); this.face('under', q(s0, .12, -h * .72), q(s1, .12, -h * .72), q(s1, 1, -.42), q(s0, 1, -.42)); }
      for (let j = 0; j < n; j++) { const u0 = j / n, u1 = (j + 1) / n, r = .3; for (const e of [-1, 1]) { const k = (u, i) => { const v = q(e, u, .28 + (u === 1 ? .25 : 0)); return i ? [v[0], v[1] - .34, v[2]] : v; }, g = (u, w) => { const p = P(e * (l(u) - w), Y(e, u) + .02, o(u)); return [p[0] + x, p[1], p[2] + z]; }; if (e > 0) this.face('edge', g(u1, r), k(u1), k(u0), g(u0, r)); else this.face('edge', k(u1), g(u1, r), g(u0, r), k(u0)); } } }); }
  // a gable standing out of a roof. turn: which way it looks. bow: the round, bell-shaped kind
  gable(x, y, z, w, h, depth, turn = 0, bow = false, tr = 1) {   // tr: how heavy the bands are
    const c = Math.cos(turn), s = Math.sin(turn), q = (a, b, o) => [x + a * c + o * s, y + b, z - a * s + o * c], n = 7, f = t => bow ? h * (.5 + .5 * Math.cos(Math.PI * Math.min(1, t * 1.02))) : h * (1 - t) ** 1.28, W = w / 2;
    for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n; for (const e of [-1, 1]) { const O = e > 0 ? [t0, t1] : [t1, t0], [a, b] = O, X = t => e * t * W * 1.16; this.face('roof', q(X(a), f(a) + .3, .55), q(X(b), f(b) + .3, .55), q(X(b), f(b) + .3, -depth), q(X(a), f(a) + .3, -depth), [[0, a * W / 3.2], [0, b * W / 3.2], [depth / 3.2, b * W / 3.2], [depth / 3.2, a * W / 3.2]].map(([u, v]) => [v * 1, u])); this.face('gold', q(X(a), f(a) + .3 - .46 * tr, .58), q(X(b), f(b) + .3 - .46 * tr, .58), q(X(b), f(b) + .3 + .04 * tr, .58), q(X(a), f(a) + .3 + .04 * tr, .58)); this.face('ink', q(X(a) * .97, f(a) + .3 - .92 * tr, .5), q(X(b) * .97, f(b) + .3 - .92 * tr, .5), q(X(b) * .97, f(b) + .3 - .4 * tr, .5), q(X(a) * .97, f(a) + .3 - .4 * tr, .5)); this.face('gablew', q(X(a) * .95, 0, .2), q(X(b) * .95, 0, .2), q(X(b) * .95, f(b), .2), q(X(a) * .95, f(a), .2), [[X(a) / 3.2, 0], [X(b) / 3.2, 0], [X(b) / 3.2, f(b) / 3.2], [X(a) / 3.2, f(a) / 3.2]]); } }
    this.box('edge', ...(() => { const p = q(0, h + .2, -depth / 2 + .3); return p; })(), Math.abs(s) > .5 ? depth + .7 : .42, .42, Math.abs(s) > .5 ? .42 : depth + .7); const p = q(0, h * .34, .72); this.box('gold', p[0], p[1], p[2], Math.abs(s) > .5 ? .1 : w * .10, h * .26, Math.abs(s) > .5 ? w * .10 : .1); }
  window(x, y, z, w, h, turn, lv) { this.w.push([x, y, z, w, h, turn, lv]); }
  // a row of windows on the four sides of a storey
  lights(x, y, z, w, d, W, H, n, nd, skip) { this.sides((P, t) => { const c = t ? nd : n, l = t ? d : w, o = (t ? w : d) / 2 + .06, i0 = this.si = ((this.si ?? -1) + 1) % 4; for (let i = 0; i < c; i++) { const a = (i + .5) / c * l * .86 - l * .43; if (skip && !t && Math.abs(a) < skip) continue; const v = P(a, y, o); this.window(v[0] + x, v[1], v[2] + z, W, H, i0 * Math.PI / 2); } }); }
}

let SKIN; function skins() {
  if (SKIN) return SKIN; const P = (w, h, f) => { const p = new PX(w, h); p.fill(f); return p.done(); }, T = (c, o = {}) => texOf(c, { repeat: [1, 1], mip: true, ...o });
  const tile = ramp(['#0d1030', '#1a2250', '#2b3a78', '#4460a8', '#6f8fd0'], .3), pl = ramp(['#4d4a78', '#8481ac', '#bdbbd8', '#e6e6f4'], .35), bd = ramp(['#0c0a1a', '#17142b', '#252142', '#3a3560'], .4);
  return SKIN = {
    roof: T(P(32, 32, (x, y) => { const c = x % 8, r = y % 8; return tile([.14, .42, .72, .92, .74, .5, .28, .06][c] - (r === 0 ? .32 : r === 7 ? -.1 : 0) + (h2(x >> 3, y >> 3, 2) - .5) * .16, x, y); })),
    wall: T(P(64, 48, (x, y) => { if (y < 3) return bd(.25, x, y); if (y < 23) { const s = y < 9 ? .5 : 0; return x % 32 < 2 ? bd(.7, x, y) : pl(.86 - s * (1 - (y - 3) / 6) - (h2(x >> 1, y >> 1, 4) > .86 ? .14 : 0), x, y); } if (y < 25) return [214, 160, 60]; if (y < 27) return bd(.1, x, y); return (y - 27) % 5 === 0 ? bd(.02, x, y) : x % 16 === 8 && (y - 27) % 5 === 2 ? [150, 112, 60] : bd(.42 + .22 * ((y - 27) % 5 === 1) + (h2(x >> 3, y, 5) - .5) * .2, x, y); })),
    stone: T(cobbles(96, 96, { seed: 31, cell: 13, cols: ['#15142c', '#2c2b4c', '#474768', '#676789', '#8d8dac'] })),
    gablew: T(P(32, 32, (x, y) => x % 5 === 0 || y % 8 === 0 ? bd(.5, x, y) : pl(.62, x, y))),
    eave: T(P(16, 8, (x, y) => y > 5 ? [16, 14, 34] : y > 2 ? (Math.hypot(x % 8 - 3.5, y - 4) < 1.7 ? [240, 186, 84] : [92, 88, 128]) : tile(.5, x, y))),
    win: T(P(16, 20, (x, y) => x < 1 || x > 14 || y < 1 || y > 18 ? [40, 26, 40] : x % 4 === 3 || y === 9 || y === 10 ? [96, 60, 50] : [255, 255, 255]))
  };
}
const shiny = `
  float up = smoothstep(vK, vK + .05, uLv * 1.12); vec3 toC = normalize(cameraPosition - vWq); float rim = pow(1. - abs(dot(normalize(vNq), toC)), 3.);
  outgoingLight += diffuseColor.rgb * (vec3(1., .52, .2) * up * WARM * (1. + .05 * sin(uT * 3. + vK * 40.)) + vec3(.36, .44, 1.) * rim * .5 * (1. - .5 * up));`;
export function lay(M, { scale = 1, top = 48, fog = true, key = (x, y) => y / top, skin = null } = {}) {   // every face of a mason in place, able to light up from the bottom
  const g = new THREE.Group(), S = skins(), LV = { value: 0 }, TT = { value: 0 }, mats = [];
  const K = { roof: { map: S.roof, w: .16 }, wall: { map: S.wall, w: .62 }, stone: { map: S.stone, w: .22 }, gablew: { map: S.gablew, w: .6 }, eave: { map: S.eave, w: .7 }, edge: { color: '#7c86b8', w: .2 }, under: { color: '#1b1730', w: 1.5 }, gold: { color: '#f0b448', w: .7, e: .16 }, ink: { color: '#17132a', w: .4 }, red: { color: '#b3262f', w: .5, e: .05 }, ...(skin ?? {}) };
  for (const [k, e] of Object.entries(M.m)) {
    const q = K[k], b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(e.p, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(e.u, 2)); b.computeVertexNormals(); { const a = new Float32Array(e.p.length / 3); for (let i = 0; i < a.length; i++) a[i] = key(e.p[i * 3], e.p[i * 3 + 1], e.p[i * 3 + 2]); b.setAttribute('aV', new THREE.BufferAttribute(a, 1)); }
    const m = new THREE.MeshLambertMaterial({ map: q.map ?? null, color: q.color ?? '#ffffff', fog, side: k === 'under' || k === 'gold' || k === 'ink' ? THREE.DoubleSide : THREE.FrontSide }); if (q.e) { m.emissive.set(q.color); m.emissiveIntensity = q.e; }
    m.onBeforeCompile = s => { s.uniforms.uLv = LV; s.uniforms.uT = TT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aV; varying float vK; varying vec3 vWq, vNq;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvK = aV; vWq = (modelMatrix * vec4(position, 1.)).xyz; vNq = mat3(modelMatrix) * normal;`); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK; varying vec3 vWq, vNq; uniform float uLv, uT;').replace('#include <opaque_fragment>', shiny.replace('WARM', q.w.toFixed(2)) + '\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'keep' + k + q.w; mats.push(m);
    pixelize(m); const o = new THREE.Mesh(b, m); o.frustumCulled = true; g.add(o);
  }
  if (M.w.length) { const p = [], u = [], a = []; M.w.forEach(([x, y, z, w, h, r], i) => { const c = Math.cos(r), s = Math.sin(r), q = (d, e) => [x + d * c, y + e, z - d * s], A = [q(-w / 2, 0), q(w / 2, 0), q(w / 2, h), q(-w / 2, h)], U = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const j of [0, 1, 2, 0, 2, 3]) { p.push(...A[j]); u.push(...U[j]); a.push(key(x, y, z) + (h2(i, 3) - .5) * .05, h2(i, 7)); } });
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); b.setAttribute('aK', new THREE.Float32BufferAttribute(a, 2)); const m = new THREE.MeshBasicMaterial({ map: S.win, fog });
    m.onBeforeCompile = s => { s.uniforms.uLv = LV; s.uniforms.uT = TT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aK; varying vec2 vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = aK;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vA; uniform float uLv, uT;').replace('#include <map_fragment>', '#include <map_fragment>\n float k = uLv * 1.12 - vA.x, on = k < 0. ? 0. : k < .05 ? step(.4, fract(k * 60. + vA.y)) : 1.; diffuseColor.rgb *= mix(vec3(.05, .05, .13), mix(vec3(1.9, 1.02, .36), vec3(2., 1.3, .62), vA.y) * (.9 + .1 * sin(uT * (2. + vA.y * 3.) + vA.y * 40.)) * (1. + .8 * smoothstep(.12, 0., k)), on);'); };
    m.customProgramCacheKey = () => 'keepwin'; pixelize(m); g.add(new THREE.Mesh(b, m)); }
  g.scale.setScalar(scale); g.userData.set = (k, t = 0) => { LV.value = k; TT.value = t; }; return g;
}

function fish(M, x, y, z, s) { M.box('gold', x, y, z, .9, .7, .6); M.box('gold', x + s * .35, y + .6, z, .7, .8, .5); M.box('gold', x + s * .15, y + 1.3, z, .5, .8, .4); M.box('gold', x - s * .3, y + 2, z, .9, .35, .3); M.box('gold', x - s * .1, y + 1.7, z, .45, .5, .35); }
function storey(M, x, y, z, w, d, h, n, nd, o = {}) { M.walls(x, y, z, w, d, h); M.lights(x, y + h * .53, z, w, d, o.ww ?? 1.05, h * .3, n, nd, o.skip); for (const s of [-1, 1]) for (const e of [-1, 1]) M.box('ink', x + s * w / 2, y, z + e * d / 2, .4, h, .4); }
let BUILT; export function mason() {
  if (BUILT) return BUILT; const M = new Mason();
  M.stone(0, 0, 0, 34, 28, 26.4, 20.4, 10.4);
  // y, width, depth, height of each storey, then how far its roof reaches
  const F = [[10.4, 24.6, 18.6, 4.9, 2.7, 2.5], [17.5, 20.4, 15.2, 4.4, 2.5, 2.4], [24, 16.4, 12.2, 4.1, 2.3, 2.3], [30.1, 12.8, 9.6, 3.9, 2.1, 2.2]];
  F.forEach(([y, w, d, h, o, r], i) => { storey(M, 0, y, 0, w, d, h, [9, 7, 6, 5][i], [6, 5, 4, 3][i]); const n = F[i + 1] ?? [36.1, 9.6, 7.4]; M.roof(0, y + h, 0, n[1] / 2 - .1, n[2] / 2 - .1, w / 2 + o, d / 2 + o, r, 1); });
  // gables, big and small, turn by turn
  M.gable(0, 15.1, 10.9, 9.4, 2.9, 5, 0, true); M.gable(0, 15.1, -10.9, 9.4, 2.9, 5, Math.PI, true); for (const s of [-1, 1]) { M.gable(s * 13.6, 15.2, 0, 7.6, 3.4, 4.4, s * Math.PI / 2); M.gable(s * 5.1, 21.7, 8.9, 6.4, 3.5, 4.4, 0); M.gable(s * 5.1, 21.7, -8.9, 6.4, 3.5, 4.4, Math.PI); M.gable(s * 9.3, 28, 0, 5.8, 3, 3.4, s * Math.PI / 2); }
  M.gable(0, 27.9, 7.2, 7.6, 3.9, 4.2, 0); M.gable(0, 27.9, -7.2, 7.6, 3.9, 4.2, Math.PI); M.gable(0, 33.9, 5.7, 5.4, 1.9, 3, 0, true); M.gable(0, 33.9, -5.7, 5.4, 1.9, 3, Math.PI, true);
  // the top floor: a red balcony all round, then the great roof with two golden fish
  const y = 36.1; M.box('ink', 0, y - .3, 0, 12, .3, 9.8); M.walls(0, y, 0, 9.4, 7.2, 4); M.lights(0, y + 1.1, 0, 9.4, 7.2, 1.35, 2, 4, 3); for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) { M.box('red', -5.8 + i * 1.45, y, s * 4.75, .16, 1.05, .16); if (i < 7) M.box('red', s * 5.85, y, -4.35 + i * 1.45, .16, 1.05, .16); } for (const q of [.5, .95]) for (const s of [-1, 1]) { M.box('red', 0, y + q, s * 4.75, 11.9, .13, .13); M.box('red', s * 5.85, y + q, 0, .13, .13, 9.6); }
  M.roof(0, y + 4, 0, 4.6, 2.5, 7.5, 6.2, 1.9, 1.25); for (const s of [-1, 1]) M.gable(s * 4.5, y + 5.6, 0, 5.4, 3.1, 4.7, s * Math.PI / 2); M.gable(0, y + 4.5, 5.1, 4.2, 1.5, 3, 0, true); M.box('edge', 0, y + 8.7, 0, 9.9, .7, .8); for (const s of [-1, 1]) fish(M, s * 4.6, y + 9.3, 0, -s);
  // two side towers, joined to the keep by long galleries
  for (const s of [-1, 1]) { const x = s * 25.5, z = 3; M.stone(x, 0, z, 15, 14, 11, 10, 7); storey(M, x, 7, z, 10, 9, 4, 4, 4); M.roof(x, 11, z, 3.5, 3, 7.1, 6.6, 2, .9); storey(M, x, 12.8, z, 7.2, 6.2, 3.6, 3, 3); M.roof(x, 16.4, z, 2.4, 1.2, 5.6, 5, 1.7, .9); M.gable(x + 2.3, 17.8, z, 2.8, 2, 2.4, Math.PI / 2); M.gable(x - 2.3, 17.8, z, 2.8, 2, 2.4, -Math.PI / 2); M.box('edge', x, 19.8, z, 5.2, .5, .6); M.gable(x, 11.4, z + 5.6, 4.6, 2.3, 3, 0);
    M.stone(s * 16.4, 0, 0, 10, 10, 9.6, 7, 6.4); M.walls(s * 16.6, 6.4, 0, 9, 5.6, 3.4); M.lights(s * 16.6, 8.1, 0, 9, 5.6, .8, 1, 4, 0); M.roof(s * 16.6, 9.8, 0, 4.5, .3, 5, 4, 1.7, .1); }
  return BUILT = M;
}
export const KEEP_H = 47;
export function keep(h, o = {}) { const g = lay(mason(), { scale: h / KEEP_H, top: KEEP_H, ...o }); g.userData.h = h; g.userData.set(0); return g; }

// the gate before it: two stone shoulders, a storey above, two heavy leaves that swing in
export function gatehouse() {
  const M = new Mason(), g = new THREE.Group(), DW = 3.1, DH = 6;
  for (const s of [-1, 1]) { M.stone(s * 7.2, 0, 0, 8.4, 6.6, 7.4, 5.4, 6.6); M.box('red', s * (DW + .35), 0, 1.6, .8, 6.6, .8); M.box('ink', s * (DW + .35), 0, 1.6, .95, .7, .95); }
  M.box('red', 0, 6.05, 1.6, 8.6, .75, .9); M.box('gold', 0, 6.25, 2.08, 1.5, .4, .06); M.box('ink', 0, 6.6, 0, 22.4, .5, 7); M.walls(0, 7.1, 0, 21, 5.4, 3.6); M.lights(0, 8.9, 0, 21, 5.4, 1.15, 1.2, 9, 2); M.roof(0, 10.7, 0, 9, 1.1, 13, 5.4, 3, 1.3); for (const s of [-1, 1]) M.gable(s * 8.8, 12.9, 0, 3.6, 2.2, 3, s * Math.PI / 2); M.box('edge', 0, 14.9, 0, 18.4, .6, .8); for (const s of [-1, 1]) fish(M, s * 9, 15.3, 0, -s); M.gable(0, 11.3, 4.7, 8.6, 2.6, 4.6, 0, true);
  // walls run away to both sides
  for (const s of [-1, 1]) { M.stone(s * 40, 0, 0, 58, 5, 57.4, 3.6, 3.4, 3); M.walls(s * 40, 3.4, 0, 56.6, 1.6, 3); M.roof(s * 40, 6.4, 0, 28.3, .15, 28.9, 2, 1.1, .1); M.stone(s * 34, 0, .4, 11, 10, 9, 8, 6, 4); storey(M, s * 34, 6, .4, 8.2, 7, 4, 4, 3); M.roof(s * 34, 10, .4, 3, 1.2, 6.2, 5.6, 2.4, 1); M.box('edge', s * 34, 12.3, .4, 6.2, .5, .6); }
  const body = lay(M, { top: 60, fog: true }); g.add(body);
  const P = new PX(48, 96), D = ramp(['#22070f', '#4b101b', '#7c1b26', '#a93034'], .4); P.fill((x, y) => { if (y < 3 || y > 92 || x < 2 || x > 45) return [22, 18, 34]; if ([14, 15, 47, 48, 80, 81].includes(y)) return x % 6 < 3 ? [240, 180, 74] : [92, 60, 40]; if (x % 12 === 0) return D(.05, x, y); return D(.62 - (h2(x >> 2, y >> 4, 3) - .5) * .3, x, y); }); const dm = new THREE.MeshLambertMaterial({ map: texOf(P.done()), side: THREE.DoubleSide }), ring = new THREE.MeshLambertMaterial({ color: '#f0b448', emissive: '#f0b448', emissiveIntensity: .2 });
  const leaf = s => { const p = new THREE.Group(), d = new THREE.Mesh(new THREE.BoxGeometry(DW, DH, .3).translate(-s * DW / 2, DH / 2, 0), dm), r = new THREE.Mesh(new THREE.TorusGeometry(.26, .06, 6, 12), ring); r.position.set(-s * (DW - .5), 2.6, .22); p.userData.live = 1; p.add(d, r); p.position.set(s * DW, 0, 1.3); g.add(p); return p; }, A = leaf(-1), B = leaf(1);
  // what is behind the leaves: a deep passage of warm light
  const v = document.createElement('canvas'); v.width = 62; v.height = 60; { const c = v.getContext('2d'); for (let y = 0; y < 60; y++) for (let x = 0; x < 62; x++) { const u = Math.max(Math.abs(x - 30.5) / 31, (30 - y) / 34, 0), k = Math.max(0, 1 - Math.floor(u * 7) / 7), q = k * k; c.fillStyle = `rgb(${40 + 215 * q | 0},${18 + 190 * q ** 1.4 | 0},${20 + 120 * q ** 2.2 | 0})`; c.fillRect(x, y, 1, 1); } }
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(DW * 2, DH).translate(0, DH / 2, 0), new THREE.MeshBasicMaterial({ map: texOf(v), fog: false })); inside.position.z = -2.4; inside.userData.keep = 1; g.add(inside); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(4, DH).rotateY(-s * Math.PI / 2).translate(s * DW, DH / 2, -.7), new THREE.MeshBasicMaterial({ color: '#8a4a22', fog: false })); g.add(w); } const fl = new THREE.Mesh(new THREE.PlaneGeometry(DW * 2, 4).rotateX(-Math.PI / 2).translate(0, .06, -.6), new THREE.MeshBasicMaterial({ color: '#d98a3e', fog: false })); g.add(fl);
  g.userData.open = k => { A.rotation.y = k * 1.5; B.rotation.y = -k * 1.5; }; g.userData.set = (k, t) => body.userData.set(k * .4, t); g.userData.inside = inside; g.userData.open(0); return g;
}
