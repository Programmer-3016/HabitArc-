// Street houses of the night country: white plaster in dark timber, deep violet tiles with swept-up corners, gold on the ridges.
import * as THREE from 'three';
import { PX, ramp, h2, texOf, hex } from './px.js';
import { Mason, lay } from './keep.js';

const U = 24;   // pixels to one unit, close to the figures' own grain
let SK; export function skin() {
  if (SK) return SK; const T = (w, h, f) => { const p = new PX(w, h); p.fill(f); return texOf(p.done(), { repeat: [1, 1], mip: true }); };
  const tile = c => ramp(c, .3), vio = tile(['#120d2c', '#251c50', '#43377f', '#6a5bb4', '#a495e6']), teal = tile(['#0d1530', '#1a2a58', '#2d4a86', '#4a77b4', '#86b7e2']);
  const pl = ramp(['#544a72', '#8a80a8', '#bdb4d0', '#e4dcea', '#f6f0f2'], .35), wd = ramp(['#130b18', '#25142a', '#3d2238', '#5c3548', '#7f4c58'], .4), dk = ramp(['#1e1020', '#3a2030', '#5e3440', '#86504e', '#ae7460'], .4), st = ramp(['#1c1a34', '#36335a', '#56527c', '#7c78a0'], .4);
  // round tiles in columns, each row lapping the next
  const roof = R => T(64, 60, (x, y) => { const c = x % 8, r = y % 10, k = [.10, .34, .62, .88, .96, .72, .44, .18][c]; return R(k * (r > 7 ? .55 : r < 2 ? 1.12 : 1) - (c === 0 ? .1 : 0) + (h2(x >> 3, y / 10 | 0, 2) - .5) * .2, x, y); });
  const timber = (x, y) => wd(.62 + (h2(x >> 1, y >> 3, 6) - .5) * .3, x, y), paint = (x, y, k) => pl(k - (h2(x >> 1, y >> 1, 4) > .9 ? .12 : 0) - (h2(x >> 4, y >> 3, 8) > .7 ? .05 : 0), x, y);
  return SK = {
    roof: { map: roof(vio), w: .10 }, roofb: { map: roof(teal), w: .10 },
    // y counts down from the top of the wall
    low: { map: T(96, 66, (x, y) => { if (y < 4) return y === 3 ? [226, 172, 84] : timber(x, y); if (x % 48 < 4 || y === 4 || (y > 34 && y < 38)) return timber(x, y); if (y < 35) return paint(x, y, .9 - Math.max(0, 11 - y) * .045); if (y > 62) return st(.5, x, y); return x % 4 === 0 ? wd(.06, x, y) : wd(.44 + (h2(x >> 2, y >> 4, 5) - .5) * .34 - (y - 38) * .006, x, y); }), w: .16 },
    up: { map: T(96, 50, (x, y) => { if (y < 3 || y > 46 || x % 32 < 3 || (y > 33 && y < 36)) return timber(x, y); return paint(x, y, .88 - Math.max(0, 13 - y) * .05 - (y > 35 ? .12 : 0)); }), w: .16 },
    gablew: { map: T(48, 48, (x, y) => x % 12 < 2 || y % 16 < 2 ? timber(x, y) : paint(x, y, .74)), w: .14 },
    eave: { map: T(32, 10, (x, y) => { const d = Math.hypot(x % 8 - 3.5, y - 3.5); return y > 6 ? (x % 4 < 2 ? [58, 32, 48] : [20, 13, 30]) : d < 1.6 ? [246, 200, 110] : d < 3.4 ? [150, 134, 206] : [44, 34, 84]; }), w: .3 },
    edge: { color: '#8f80d4', w: .08 }, wood: { color: '#4a2a40', w: .22 }, deck: { map: T(48, 24, (x, y) => y % 6 === 0 ? dk(.05, x, y) : dk(.6 + (h2(x >> 3, y / 6 | 0, 3) - .5) * .4, x, y)), w: .1 }, red: { color: '#a8324a', w: .25, e: .06 }, plinth: { map: T(48, 24, (x, y) => y % 8 === 0 || (x + (y >> 3) * 7) % 16 === 0 ? st(.08, x, y) : st(.6 + (h2(x >> 4, y >> 3, 7) - .5) * .5, x, y)), w: .1 },
    under: { color: '#2a1a34', w: .95 }, gold: { color: '#ecb65a', w: .4, e: .2 }, ink: { color: '#1b1230', w: .2 }
  };
}

// walls whose picture is drawn to size, not stretched
function walls(M, k, x, y, z, w, d, h) { M.sides((P, t) => { const l = (t ? d : w) / 2, o = (t ? w : d) / 2, q = (a, b) => { const v = P(a, b, o); return [v[0] + x, v[1], v[2] + z]; }, n = Math.max(1, Math.round(l * 2 / 2)) * (k === 'up' ? 2 / 3 : 1) / 2; M.face(k, q(-l, y), q(l, y), q(l, y + h), q(-l, y + h), [[0, 0], [n, 0], [n, 1], [0, 1]]); }); }
const roofs = (M, f, b) => { const s = M.m.roof; M.m.roof = M.m[b] ? M.m[b] : undefined; if (!M.m.roof) delete M.m.roof; f(); M.m[b] = M.m.roof; if (s) M.m.roof = s; else delete M.m.roof; };
function horn(M, x, y, z, s) { M.box('edge', x, y - .02, z, .3, .42, .52); M.box('gold', x + s * .2, y + .2, z, .16, .34, .3); M.box('gold', x + s * .3, y + .5, z, .14, .26, .2); }

// one house; o.low: a single storey. Returns the places its windows, cloth and lanterns go
export function home(M, x, z, w, o = {}) {
  const d = 4, F = z + d / 2, s = o.seed ?? Math.abs(Math.round(x * 7)) % 97, door = x - w * .22, win = x + w * .23, at = { door, win, F, y2: 0, z2: 0 };
  const body = () => {
    M.box('plinth', x, 0, z, w + .24, .26, d + .34, 2); walls(M, 'low', x, 0, z, w, d, 2.75);
    for (const e of [-1, 1]) { M.box('wood', x + e * w / 2, 0, F, .2, 2.75, .2); M.box('wood', door + e * .92, 0, F + .06, .15, 2.45, .16); }
    M.box('wood', door, 2.32, F + .08, 2.1, .2, .18); M.box('deck', win, .26, F + .42, w * .5, .14, .9, 2); for (const e of [-1, 0, 1]) M.box('wood', win + e * w * .22, 0, F + .74, .12, .28, .12); M.box('plinth', door, 0, F + .42, 1.7, .16, .7, 2);
    for (const e of [-1, 1]) { M.box('wood', x + e * (w / 2 - .06), 0, F + .98, .15, 2.72, .15); M.box('plinth', x + e * (w / 2 - .06), 0, F + .98, .3, .16, .3, 2); } M.box('wood', x, 2.62, F + .98, w + .1, .15, .15);
    if (o.low) {
      M.roof(x, 2.86, z, w * .3, .12, w / 2 + .42, d / 2 + 1.34, 2.35, .62, 6, 10); const y = 5.16; M.box('edge', x, y, z, w * .6 + .3, .3, .36); M.box('gold', x, y + .28, z, w * .6, .07, .2); for (const e of [-1, 1]) { horn(M, x + e * w * .3, y + .1, z, e); M.gable(x + e * w * .29, 3.98, z, 1.9, 1.15, 1, e * Math.PI / 2, false, .4); }
      if (s % 2) M.gable(door, 3.02, F + .98, 2.7, .95, 1.6, 0, true, .4); else M.gable(win, 3.3, F + .42, 2.9, 1.35, 1.9, 0, false, .4);
    } else {
      const W = w - .9, D = d - 1, y1 = 3.62, h = 2.08, zf = z - .1 + D / 2; at.y2 = y1; at.z2 = zf; at.w2 = W;
      M.roof(x, 2.86, z - .05, W / 2 - .05, D / 2 - .05, w / 2 + .36, d / 2 + 1.32, .92, .44, 4, 10); walls(M, 'up', x, y1 - .1, z - .1, W, D, h + .1); for (const e of [-1, 1]) M.box('wood', x + e * W / 2, y1 - .1, zf, .17, h + .1, .17);
      M.box('deck', x, y1 + .02, zf + .28, W * .94, .1, .56, 2); for (let i = 0; i <= 8; i++) M.box(o.rail ?? 'red', x - W * .46 + i * W * .115, y1 + .1, zf + .5, .08, .52, .08); for (const q of [.3, .58]) M.box(o.rail ?? 'red', x, y1 + q, zf + .5, W * .96, .08, .1);
      M.roof(x, y1 + h - .02, z - .1, W * .3, .12, W / 2 + .7, D / 2 + 1.0, 2.05, .66, 6, 10); const y = y1 + h + 1.98; M.box('edge', x, y, z - .1, W * .6 + .3, .3, .36); M.box('gold', x, y + .28, z - .1, W * .6, .07, .2); for (const e of [-1, 1]) { horn(M, x + e * W * .3, y + .1, z - .1, e); M.gable(x + e * W * .3, y1 + h + .95, z - .1, 1.8, 1.05, 1, e * Math.PI / 2, false, .4); }
      if (s % 3) M.gable(x, y1 + h + .22, zf + .62, 2.6, .92, 1.5, 0, true, .4); if (s % 2) M.gable(door, 3.0, F + 1.0, 2.5, .72, 1.3, 0, true, .4);
    }
  };
  o.tile === 'b' ? roofs(M, body, 'roofb') : roofs(M, body, 'roofa'); return at;
}
export function street(M) { const S = skin(), g = lay(M, { top: 60, skin: { ...S, roofa: S.roof } }); g.userData.set(1.1, 0); g.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); return g; }
export const mason = () => new Mason();

// paper windows: a lattice, or the round moon window
const lit = (P, E, w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: texOf(P.done()), emissiveMap: texOf(E.done()), emissive: new THREE.Color('#ffffff'), emissiveIntensity: .5, alphaTest: .5 }));
const PAP = ramp(['#a8502a', '#e2903e', '#ffc56e', '#ffe4a6', '#fff4d2'], .5), FR = ramp(['#160c18', '#321c2c', '#583446'], .4);
const PAPERS = {};
export function paper(w, h, seed, round = false) {   // three of each size are enough, so that a whole street of them is drawn at once
  seed = Math.abs(Math.round(seed)) % 3; const id = [w, h, seed, round].join(), o = PAPERS[id] ??= sheet(w, h, seed, round); return new THREE.Mesh(o.geometry, o.material);
}
function sheet(w, h, seed, round) {
  const W = Math.round(w * U), H = Math.round(h * U), P = new PX(W, H), E = new PX(W, H), cx = (W - 1) / 2, cy = (H - 1) / 2, R = Math.min(W, H) / 2, br = [[.2, 1, .9, .25], [.45, .6, .7, .1], [.55, .42, .3, .2]];
  P.fill((x, y) => { const d = Math.hypot(x - cx, y - cy); if (round) { if (d > R) return null; if (d > R - 2.4) return d > R - 1 ? [226, 172, 84] : FR(.5, x, y); } else if (x < 2 || y < 2 || x > W - 3 || y > H - 3) return FR(.75, x, y);
    // on the moon window the shadow of a blossom branch, on the others the lattice
    if (round) { const u = x / W, v = y / H, tw = Math.abs(v - (.78 - u * .5 + Math.sin(u * 7) * .06)) < .025 || (u > .4 && Math.abs(v - (.2 + (u - .4) * .55)) < .02), fl = h2(x >> 1, y >> 1, seed) > .87 && Math.abs(v - (.72 - u * .45)) < .16; if (tw) return FR(.35, x, y); if (fl) return [206, 104, 132]; } else if (x % 8 === 0 || y % 10 === 0) return FR(.3, x, y);
    const c = PAP(.62 + (1 - y / H) * .22 - Math.abs(x / W - .5) * .34 + (h2(x >> 2, y >> 2, seed) - .5) * .1, x, y); E.set(x, y, c); return c; });
  return lit(P, E, w, h);
}
const CLOTHS = {};
export const cloth = c => CLOTHS[c] ??= weave(c);
function weave(c) {   // the split curtain over the door, with the arc from the app's own mark
  const P = new PX(44, 17), C = hex(c); P.fill((x, y) => { if (y < 2) return [38, 22, 36]; if (x % 15 === 14 && y > 3) return null; if (y > 15 && (x + y) % 3) return null; const d = Math.hypot(x % 15 - 7, y - 10); if (d < 5.2 && d > 3.4 && y < 11 || d < 1.4) return [246, 232, 226]; const n = .84 + .28 * h2(x >> 1, y >> 2, 4) - y * .012 + (x % 15 < 3 ? -.12 : 0); return C.map(v => Math.min(255, v * n)); }); return texOf(P.done());
}
// a tall banner on a pole
let BN = {}; export function banner(g, x, y, z, c, h = 3.6) {
  const m = BN[c] ??= (() => { const P = new PX(16, 62), C = hex(c); P.fill((x, y) => { if (y < 1) return [38, 22, 36]; if (y > 56 && Math.abs(x - 7.5) < (y - 56) * 1.3) return null; if (x < 1 || x > 14) return [236, 182, 90]; const d = Math.hypot(x - 7.5, y - 14); if (d < 5.4 && d > 3.4 && y < 15 || d < 1.5) return [250, 238, 230]; if (y > 27 && y < 52 && Math.abs(x - 7.5) < 3 && h2(x >> 1, y >> 1, 9) > .42 && (y - 27) % 9 < 7) return [226, 214, 236]; const n = .86 + .24 * h2(x >> 1, y >> 3, 3) - (x > 10 ? .1 : 0); return C.map(v => Math.min(255, v * n)); }); return new THREE.MeshLambertMaterial({ map: texOf(P.done()), side: THREE.DoubleSide, alphaTest: .5, emissive: c, emissiveIntensity: .12 }); })();
  const wood = banner.w ??= new THREE.MeshLambertMaterial({ color: '#3a2034' }), a = new THREE.Mesh(new THREE.BoxGeometry(.09, h + .5, .09).translate(0, (h + .5) / 2, 0), wood), b = new THREE.Mesh(new THREE.BoxGeometry(.95, .07, .07), wood), f = new THREE.Mesh(new THREE.PlaneGeometry(.78, h - .7).translate(0, -(h - .7) / 2, 0), m), q = new THREE.Group(); b.position.set(.4, h + .3, 0); f.position.set(.46, h + .28, .02); f.castShadow = a.castShadow = true; f.userData.keep = 1; q.add(a, b, f); q.position.set(x, y, z); q.userData.flag = f; g.add(q); return q;
}
