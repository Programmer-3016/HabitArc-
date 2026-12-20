// The clock tower: a stone tower whose window board is the week, seven days across and five habits down.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow } from './px.js';
import { mat, mesh, box } from './kit.js';

export function bricks(cols, seed = 3, bw = 12, bh = 6) { const P = new PX(96, 96), R = ramp(cols); P.fill((x, y) => { const r = Math.floor(y / bh), X = (x + (r % 2) * (bw >> 1)) % 96, u = X % bw, v = y % bh; if (v === bh - 1 || u === bw - 1) return R(.06, x, y); return R(.42 + h2(Math.floor(X / bw), r, seed) * .34 + (v === 0 ? .14 : 0) + (u === 0 ? .06 : 0) + (fbm(x * .2, y * .2, seed) - .5) * .16, x, y); }); return mat(P.done()); }

let stone, panes; const INK = '#1c1533';
export function clockTower({ put, add, K, MM, rk, board, light, at = [0, 0, 0] }) {
  const [x, y, z] = at, b = (w, h, d, m, a, c, e, o) => put(box(w, h, d, m, o), x + a, y + c, z + e);
  stone ??= bricks(['#2b2350', '#4b4380', '#6c64a6', '#8f87c6', '#b4ade0'], 5);
  // body, corner stones and the belts that split it into floors
  b(6.2, .9, 4.9, rk, 0, 0, -.4); b(5.2, 9.6, 4, stone, 0, 0, -.4); for (const s of [-1, 1]) for (const d of [1.5, -2.3]) for (let i = 0; i < 12; i++) b(i % 2 ? .62 : .46, .78, i % 2 ? .46 : .62, K.tiles, s * 2.5, i * .8, d);
  b(5.9, .3, 4.7, K.tiles, 0, 6.35, -.4); b(6.1, .34, 4.9, K.tiles, 0, 9.5, -.4);
  // the window board: plain lit panes, so they stay clear from far away
  if (!panes) { const pane = (a, c, d, e) => { const P = new PX(8, 12); P.fill((i, j) => hex(i === 0 || j === 0 ? a : i === 7 || j === 11 ? d : i + j < 7 ? a : c)); const t = texOf(P.done(), { mip: true }); return new THREE.MeshLambertMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: e }); }; panes = [pane('#e8fff1', '#86f0b4', '#4cc98a', .62), pane('#5a5296', '#3d3674', '#2a2456', .2)]; }
  b(4.72, 4.72, .16, K.dark, 0, 1.2, 1.56); b(5, .16, .4, K.tiles, 0, 1.06, 1.62); b(5, .16, .4, K.tiles, 0, 5.9, 1.62);
  for (let k = 0; k < 5; k++) { if (k) b(4.5, .07, .14, K.tiles, 0, 1.33 + k * .91 - .115, 1.66, { cast: false }); for (let d = 0; d < 7; d++) { const off = d === 4 && k === 3 || d === 6 && k === 1, m = new THREE.Mesh(new THREE.BoxGeometry(.5, .7, .1), panes[off ? 1 : 0]); put(m, x + (d - 3) * .64, y + 1.35 + .35 + k * .91, z + 1.67); } }
  // the clock
  const C = new PX(72, 72); C.ellipse(36, 36, 35, 35, '#fff4d8'); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, q = k % 3 ? 3 : 5; C.rect(Math.round(36 + Math.sin(a) * 27 - q / 2), Math.round(36 - Math.cos(a) * 27 - q / 2), q, q, '#571f6b'); } const ct = texOf(C.done()), face = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshLambertMaterial({ map: ct, alphaTest: .5, emissive: '#ffffff', emissiveMap: ct, emissiveIntensity: .42 })); face.position.set(x, y + 8.08, z + 1.66); add(face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.26, .13, 6, 28), K.tiles); rim.position.set(x, y + 8.08, z + 1.66); put(rim, x, y + 8.08, z + 1.66); const hands = []; for (const [l, t] of [[.62, .13], [.92, .09]]) { const h = new THREE.Mesh(new THREE.PlaneGeometry(t, l).translate(0, l / 2 - .06, 0), new THREE.MeshBasicMaterial({ color: INK, fog: false })); h.position.set(x, y + 8.08, z + 1.7); add(h); hands.push(h); }
  // an open belfry under the roof
  for (const s of [-1, 1]) for (const d of [1.35, -2.15]) b(.6, 1.9, .6, stone, s * 2.1, 9.84, d); b(4.5, .24, 4, K.tiles, 0, 9.84, -.4); const bell = new THREE.MeshLambertMaterial({ color: '#e0a94a', emissive: '#8a5a1c', emissiveIntensity: .5 }), q = new THREE.CylinderGeometry(.28, .66, .9, 10).translate(0, .45, 0); put(new THREE.Mesh(q, bell), x, y + 10.42, z - .4); b(.14, .6, .14, MM.beam, 0, 11.25, -.4); const hl = glow('#ffce7a', 3.4, 1); hl.material.opacity = .5; hl.position.set(x, y + 10.8, z + .8); add(hl);
  b(5.7, .3, 4.9, K.tiles, 0, 11.7, -.4); const cg = new THREE.ConeGeometry(4, 3.8, 4, 1).rotateY(Math.PI / 4).scale(1, 1, .86); cg.translate(0, 1.9, 0); put(mesh(cg, MM.roof), x, y + 11.98, z - .4); b(.12, 1.5, .12, K.dark, 0, 15.6, -.4);
  board('CLOCK TOWER', 3.1, x, y + 6.62, z + 1.98); light(new THREE.Vector3(x, y + 7.6, z + 4.2), '#ffe2b0', 7, 1, { halo: .1, op: 0, range: 8 }); return hands;
}
