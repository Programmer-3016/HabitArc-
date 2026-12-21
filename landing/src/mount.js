// The castle's mountain, alive: moonlit green ledges, azalea and fern, two sheer rock faces, blossom on every shelf, a few homes, mist and surf at its foot.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf } from './px.js';
import { particles } from './fx.js';
import { glow } from './px.js';
import { mountain, village } from './land.js';
import { Mason, lay } from './keep.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const skins = () => { const N = 128, R = ramp(['#1d1946', '#3a326e', '#5d5196', '#8d7dc0', '#cdbbe8'], .3), P = new PX(N, N), w = (f, x, y) => { const a = cl((x - 104) / 24), b = cl((y - 104) / 24), q = v => f(x, v) * (1 - a) + f(x - N, v) * a; return q(y) * (1 - b) + q(y - N) * b; };
  const A = (x, y) => w((x, y) => fbm(x * .05, y * .10, 4, 3), x, y), B = (x, y) => w((x, y) => fbm(x * .15, y * .06, 9, 3), x, y);
  P.fill((x, y) => { const u = A(x, y), c = B(x, y), s = (y + (u * 26 | 0)) % 21, moss = u > .64 && s < 5; if (moss) { const G = ramp(['#1c3a52', '#2b5a62', '#47836f', '#7db08a'], .4); return G(.35 + (1 - s / 7) * .5 + (h2(x, y, 3) - .5) * .3, x, y); } const v = Math.floor(c * 9) / 9; return R(.44 + (v - .5) * 1.5 + (u - .5) * .3 - (Math.abs(c * 9 % 1 - .5) < .09 ? .26 : 0) + (s < 1 ? .12 : 0), x, y); });
  const Q = new PX(N, N), G = ramp(['#16304c', '#1f4759', '#2f6664', '#4d8a70', '#86b888'], .35); Q.fill((x, y) => { const a = A(x, y); return G(.40 + (a - .5) * .9 + (h2(x, y, 2) > .95 ? .16 : 0), x, y); });
  for (let i = 0; i < 900; i++) { const x = h2(i, 1) * N | 0, y = h2(i, 2) * N | 0, c = i % 6 === 0 ? [238, 160, 196] : i % 11 === 0 ? [246, 214, 236] : G(.6 + h2(i, 5) * .4, x, y); for (let k = 0; k < (i % 6 ? 3 : 1); k++) Q.set(x, (y - k + N) % N, c); }
  return { rock: texOf(P.done(), { repeat: [1, 1], mip: true }), grass: texOf(Q.done(), { repeat: [1, 1], mip: true }) }; };
function bushes() {   // four plants on one sheet: azalea, dark shrub, fern, reed
  const P = new PX(128, 28), leaf = [ramp(['#4a1e52', '#8c3a78', '#d06a9c', '#ffb6cc'], .3), ramp(['#12243f', '#1e4456', '#357064', '#6fa684'], .3), ramp(['#1a2f52', '#2a5a68', '#4e9080', '#a6d3a4'], .3)];
  for (let b = 0; b < 2; b++) for (let i = 0; i < 46; i++) { const a = h2(i, b, 1) * Math.PI, r = Math.sqrt(h2(i, b, 2)) * 12, x = 16 + b * 32 + Math.cos(a) * r * 1.05, y = 26 - Math.sin(a) * r * .9 - 1; for (let v = -3; v <= 3; v++) for (let u = -3; u <= 3; u++) if (u * u + v * v < 8.5 && y + v < 28) P.set(x + u | 0, y + v | 0, leaf[b](.55 - (v + u * .5) * .13 + (12 - (26 - y)) * -.018 + (h2(x + u | 0, y + v | 0, 4) - .5) * .25, x + u | 0, y + v | 0)); }
  for (let i = 0; i < 26; i++) { const a = (i / 25 - .5) * 2.5, l = 14 + h2(i, 7) * 9; for (let k = 0; k < l; k++) { const u = k / l, x = 80 + Math.sin(a) * k * .8, y = 27 - Math.cos(a * (1 + u * .7)) * k; P.set(x | 0, y | 0, leaf[2](.25 + u * .6, x | 0, y | 0)); if (k % 2) P.set((x + 1) | 0, y | 0, leaf[2](.2 + u * .5, x | 0, y | 0)); } }
  for (let i = 0; i < 20; i++) { const x0 = 101 + h2(i, 8) * 22, l = 12 + h2(i, 9) * 13, d = (h2(i, 10) - .5) * 8; for (let k = 0; k < l; k++) P.set(x0 + d * (k / l) ** 2 | 0, 27 - k | 0, k > l - 4 ? [240, 190, 210] : leaf[2](.2 + k / l * .5, k, i)); }
  return texOf(P.done()); }
// its shape: a level crown for the castle, then two sheer rock faces with a green shelf between them, cut by gullies down to the sea
const PRO = [[0, 18], [.42, 18], [.485, 11.4], [.64, 9.0], [.71, 3.6], [.90, 1.4], [.97, -1.2], [1.12, -7]];
function peak(x, z) {
  const a = Math.atan2(z / 30, x / 44), u0 = Math.hypot(x / 44, z / 30), g = Math.abs(Math.sin(a * 6.5 + fbm(x * .05, z * .05, 4) * 5)), u = u0 * (1 + .09 * Math.sin(a * 3 + 3) + .05 * Math.sin(a * 7 + 6)) + (fbm(x * .11, z * .11, 7, 3) - .5) * .13 * cl((u0 - .38) * 8) + (1 - g) ** 3 * .10 * cl((u0 - .44) * 8);
  let i = 1; while (i < PRO.length - 1 && PRO[i][0] < u) i++; const [u1, y1] = PRO[i - 1], [u2, y2] = PRO[i], k = cl((u - u1) / (u2 - u1)); return mix(y1, y2, k) + (fbm(x * .3, z * .3, 11, 2) - .5) * 1.3 * cl((u0 - .4) * 6);
}
export function mount({ small, sea, grove, castleAt }) {
  const G = new THREE.Group(), MT = mountain({ r: 44, d: 30, h: 18, flat: .42, seed: 3, sea, glow: .36, skin: skins(), n: 72, shape: peak }), f = MT.userData.f; G.add(MT);
  // homes on the ledges, each with its light on
  const H = [[-27, 15.5], [26, 12.5], [-18, 13.2], [31, 4]].map(([x, z], i) => [x, f(x, z) + .5, z, 4.8, 3.6, i % 2 === 0]); G.add(village(H, [[-24, f(-24, 4) + .2, 4, .72]], { top: 40 }));
  // what grows there
  const free = (x, z, r) => !H.some(h => Math.abs(h[0] - x) < r + 2.6 && z > h[2] - 2.4 && z - h[2] < r + 2.6);
  const tint = ['#ffffff', '#ffdce8', '#eec4de', '#fff0f4'], tr = MT.userData.spread(small ? 74 : 122, .7, 1.22, .44, .97).filter(e => free(e[0], e[2], 1.3)).map((e, i) => [...e, tint[i % 4]]).sort((a, b) => a[2] - b[2]); G.add(grove(tr, 'mt', 0, .42));
  const list = MT.userData.spread(small ? 200 : 420, .75, 1.7, .4, 1.0).filter(e => free(e[0], e[2], .2)); const tx = bushes(); for (let k = 0; k < 4; k++) { const l = list.filter((e, i) => [0, 1, 2, 1, 0, 2, 3][i % 7] === k); if (!l.length) continue; const t = tx.clone(); t.repeat.set(.25, 1); t.offset.set(k / 4, 0); t.needsUpdate = true; const I = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6, 2.3).translate(0, 1.05, 0), new THREE.MeshLambertMaterial({ map: t, alphaTest: .5, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .34 }), l.length), O = new THREE.Object3D(); l.forEach((e, i) => { O.position.set(e[0], e[1] + .1, e[2]); O.scale.set(e[3] * (e[4] ? 1 : -1), e[3], 1); O.updateMatrix(); I.setMatrixAt(i, O.matrix); }); I.frustumCulled = false; G.add(I); }
  // fireflies in the leaves, mist lying on the water
  const bugs = particles(small ? 24 : 50, (i, t, o) => { const e = list[i * 3 % list.length]; o.x = e[0] + Math.sin(t * .4 + i) * 1.5; o.y = e[1] + 1.2 + Math.sin(t * .7 + i * 2) * .8; o.z = e[2] + 1; o.a = Math.max(0, Math.sin(t * 1.3 + i * 1.7)) * .9; o.s = .5; o.r = 1.2; o.g = 1.5; o.b = .7; }); G.add(bugs);
  const mist = [[-30, 30, 30], [2, 33, 36], [30, 30, 28], [-8, 20, 20]].map(([x, z, s], i) => { const m = glow('#b79cf0', s, .2); m.scale.set(s, s * .17, 1); m.position.set(x, sea + (i === 3 ? 9 : 1.6), z); G.add(m); return [m, x, i]; });
  return { G, MT, update(t) { bugs.userData.update(t); mist.forEach(([m, x, i]) => { m.position.x = x + Math.sin(t * .06 + i * 2) * 5; }); } };
}
