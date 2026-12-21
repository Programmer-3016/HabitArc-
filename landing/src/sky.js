// One painted night sky, wide enough that its edge is never seen: stars, long clouds, three rows of hills in the haze.
import * as THREE from 'three';
import { texOf, h2, mulberry, glow } from './px.js';
const mix = (a, b, k) => a + (b - a) * k, hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const HORIZON = 300;   // the row where the farthest hills begin
export function panorama({ W = 1200, H = 430, seed = 3, stops = [[0, '#15153c'], [.34, '#252358'], [.62, '#403578'], [.8, '#67458c'], [.92, '#985694'], [1, '#c06c94']] } = {}) {
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d'), S = mulberry(seed), rgb = a => `rgb(${a.map(Math.round)})`, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const at = k => { let i = 1; while (i < stops.length - 1 && k > stops[i][0]) i++; const [a, p] = stops[i - 1], [b, q] = stops[i], u = Math.max(0, Math.min(1, (k - a) / (b - a))), P = hex(p), Q = hex(q); return P.map((v, j) => mix(v, Q[j], u)); };
  const bands = 34, col = Array.from({ length: bands + 1 }, (_, i) => rgb(at(i / bands)));
  for (let y = 0; y < HORIZON + 40; y++) { const v = Math.min(1, y / HORIZON) * bands, i = Math.floor(v), f = v - i; g.fillStyle = col[Math.min(bands, i)]; g.fillRect(0, y, W, 1); if (f > .72) { g.fillStyle = col[Math.min(bands, i + 1)]; for (let x = 0; x < W; x++) if (B[(y & 3) * 4 + (x & 3)] / 16 < (f - .72) * 2.6) g.fillRect(x, y, 1, 1); } }
  for (let i = 0; i < W * .32; i++) { const x = S() * W | 0, y = S() ** 1.4 * HORIZON * .8 | 0, l = S(); g.fillStyle = l > .93 ? '#fff3d6' : l > .7 ? '#c9c0f0' : '#7d74c0'; g.fillRect(x, y, 1, 1); if (l > .975) { g.fillStyle = '#a79de0'; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); g.fillStyle = '#fff'; g.fillRect(x, y, 1, 1); } }
  for (let i = 0; i < W / 40; i++) {   // long flat clouds, lit from below
    const x = S() * W, y = HORIZON * (.34 + S() * .58), l = 50 + S() * 130, k = y / HORIZON, up = at(k + .10), dn = at(Math.max(0, k - .13)); for (let r = 0; r < 5; r++) { const w = l * [.42, .78, 1, .7, .34][r], o = (S() - .5) * 22; g.fillStyle = rgb(r < 2 ? up : r === 2 ? at(k + .05) : dn); g.fillRect(Math.round(x + o - w / 2), Math.round(y + r), Math.round(w), 1); } }
  for (const [base, amp, n, ph, a, b] of [[-14, 26, .011, 0, '#6d4a86', '#a0669c'], [6, 20, .018, 2, '#4c3a74', '#74528c'], [26, 15, .028, 4, '#372f60', '#54457c'], [46, 9, .046, 1, '#28244e', '#3a3364']]) for (let x = 0; x < W; x++) {
    const u = x / W * Math.PI * 2, y = HORIZON + base - amp * (Math.sin(x * n + ph) + .55 * Math.sin(x * n * 2.3 + ph * 3) + .3 * Math.abs(Math.sin(x * n * 5.1 + ph)) + .12 * h2(x >> 1, base)) | 0; g.fillStyle = a; g.fillRect(x, y, 1, H); g.fillStyle = b; g.fillRect(x, y, 1, 1); if (h2(x, y, 4) > .5) g.fillRect(x, y + 1, 1, 1); }
  { const G = g.createLinearGradient(0, HORIZON + 10, 0, H); G.addColorStop(0, 'rgba(27,24,72,0)'); G.addColorStop(1, 'rgba(24,22,66,1)'); g.fillStyle = G; g.fillRect(0, HORIZON + 10, W, H); }
  return c;
}
// the sky as a picture always at the same distance, whichever way the camera drifts
export function skyPlate(canvas, { dist = 230, px = .62, turn = 0, moon, moonAt = [0, 0], moonSize = 34 }) {
  const g = new THREE.Group(), w = canvas.width * px, h = canvas.height * px, p = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, HORIZON * px - h / 2, 0), new THREE.MeshBasicMaterial({ map: texOf(canvas), fog: false, depthWrite: false })); p.renderOrder = -9; g.add(p);
  if (moon) { const m = moon(moonSize), a = glow('#ff8fae', moonSize * 2.3, .30), b = glow('#c98ae0', moonSize * 4, .16); m.renderOrder = -7; m.material.depthWrite = false; for (const q of [a, b]) q.renderOrder = -8; m.position.set(moonAt[0], moonAt[1], 1); a.position.set(moonAt[0], moonAt[1], .6); b.position.set(moonAt[0], moonAt[1], .4); g.add(b, a, m); g.userData.lift = y => { for (const q of [a, b, m]) q.position.y = moonAt[1] + y; }; }
  const d = new THREE.Vector3(Math.sin(turn), 0, -Math.cos(turn)); g.rotation.y = -turn; g.userData.follow = (cam, drop = 6) => { g.position.set(cam.position.x + d.x * dist, cam.position.y - drop, cam.position.z + d.z * dist); }; g.userData.tint = p.material.color; return g;
}
