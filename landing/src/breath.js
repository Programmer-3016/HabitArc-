// The strikes: every companion's sword leaves its own element in the air, painted like an old woodblock print:
// one flowing brush stroke with an ink outline, flat bands of colour, streaks that run along it and an edge that licks, curls or splinters.
import { h2 } from './px.js';
export const BW = 256, BH = 176, BX = 128, BY = 156;   // where the ground under the one who is struck lies in the picture
const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), out = k => 1 - (1 - cl(k)) ** 3, sm = k => { k = cl(k); return k * k * (3 - 2 * k); };
const C = s => { const n = parseInt(s.slice(1), 16); return (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0; }, L = (...a) => a.map(C);
const INK = C('#0b0a20');
const LOOK = {   // from the inner edge to the outer one, then the streaks
  beam: L('#0f4a3c', '#1f8a5c', '#4fd992', '#b9ffd0', '#fffbe0', '#ffd66a'), winky: L('#5c0a1c', '#b3182a', '#f04a26', '#ff9a34', '#ffe08a', '#fff6d0'), nova: L('#0c2a6a', '#1656ac', '#2b8fd8', '#7fd6f4', '#ffffff', '#d4f6ff'),
  shades: L('#160a34', '#36187a', '#6a34c4', '#b06cff', '#ecd0ff', '#ffffff'), locked: L('#1b4a9c', '#3b8ce0', '#86d0fa', '#d2f4ff', '#ffffff', '#ffffff'), zen: L('#33093f', '#8c1658', '#f0325a', '#ffc42e', '#fff6b0', '#ffffff') };

function brush(buf) {   // whole pixels into plain memory: quick enough for a phone
  const put = (x, y, c) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < BW && y < BH) buf[y * BW + x] = c; };
  const dot = (x, y, r, c, ink) => { x = Math.round(x); y = Math.round(y); const R = Math.ceil(r); if (ink) dot(x, y, r + 1.2, INK); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (i * i + j * j <= r * r + .3) put(x + i, y + j, c); };
  // one stroke along a path. k0..k1: the part that is there now; w: half width; edge(s): how far the outer side licks out
  const stroke = (path, k0, k1, w, P, t, o = {}) => {
    if (k1 - k0 < .015) return; const n = Math.ceil((o.len ?? 230) * (k1 - k0) * 1.7), pts = []; for (let i = 0; i <= n; i++) { const s = k0 + (k1 - k0) * i / n, [x, y] = path(s), [X, Y] = path(s + .004), l = Math.hypot(X - x, Y - y) || 1, u = i / n; pts.push([x, y, (Y - y) / l, -(X - x) / l, w * Math.min(1, (u / .5) ** .75) * Math.min(1, ((1 - u) / (o.head ?? .12)) ** .6), s]); }
    const fade = o.fade ?? 0, edge = o.edge ?? (() => 0), lay = (ink) => { for (const [x, y, nx, ny, q, s] of pts) { if (q < .35) continue; const up = q + edge(s, q), lo = -q * (o.thin ?? .8), a = lo - (ink ? 1.5 : 0), b = up + (ink ? 1.5 : 0); for (let j = a; j <= b; j += .7) { const v = cl((j - lo) / (up - lo)), X = Math.round(x + nx * j), Y = Math.round(y + ny * j); if (fade && h2(X >> 1, Y >> 1, 5) < fade * (1.25 - v * .5)) continue; if (ink) { put(X, Y, INK); continue; }
      const row = Math.floor(v * 7), run = h2(row, Math.floor(s * (o.dash ?? 16) - t * (o.flow ?? 9) + h2(row, 3) * 9), 2); put(X, Y, v > .86 ? P[4] : run > .74 && v > .16 ? P[Math.min(5, 2 + Math.floor(v * 3.6))] : run < .13 && v < .8 ? P[0] : P[v < .2 ? 0 : v < .44 ? 1 : v < .68 ? 2 : 3]); } } };
    lay(true); lay(false);
  };
  return { put, dot, stroke };
}
const arc = (cx, cy, rx, ry, a0, a1, grow = 0) => s => { const a = a0 + (a1 - a0) * s, g = 1 + grow * s; return [BX + cx + Math.cos(a) * rx * g, BY + cy + Math.sin(a) * ry * g]; };
// q: 0 to 1 through the strike. f: before the figure, b: behind it
const FORM = {
  beam(f, b, q, t, P) {   // a gale: one wide stroke from low behind to high in front, two thin ones that chase it
    const k = out(q / .42), z = sm((q - .34) / .6), fade = cl((q - .6) / .4); for (const [i, r, w, d] of [[0, 1, 11, 0], [1, 1.24, 4, .05], [2, .72, 4.5, .08]]) { const p = arc(-6, -38, 66 * r, 46 * r, 2.75, -1.35, .16); (i === 2 ? b : f).stroke(p, cl(z - d), cl(k - d), w, P, t, { len: 250 * r, fade, edge: s => 2.4 * Math.abs(Math.sin(s * 26 - t * 12)) * (i ? .4 : 1) }); }
    for (let i = 0; i < 22; i++) { const a = 2.6 - h2(i, 1) * 3.6, r = 40 + 50 * out(q * 1.2) * (.5 + h2(i, 2)), x = BX - 6 + Math.cos(a) * r + q * 26, y = BY - 38 + Math.sin(a) * r * .7; if (h2(i, 3) > fade * 1.1 && q > .12) for (let j = 0; j < 5; j++) f.put(x + j, y - j * .5, P[3 + i % 3]); }
  },
  winky(f, b, q, t, P) {   // a wheel of fire, over the head and down to the stones, its outer side all tongues
    const k = out(q / .4), z = sm((q - .36) / .58), fade = cl((q - .62) / .38), lick = s => { const u = (s * 11 + t * 2.2) % 1; return 11 * (1 - u) ** 1.6 * (.6 + .5 * h2(Math.floor(s * 11 + t * 2.2), 4)); }; f.stroke(arc(-10, -36, 60, 58, -2.95, .82, .1), z, k, 12, P, t, { len: 240, fade, edge: lick, dash: 22 }); b.stroke(arc(-14, -34, 42, 42, -2.6, .7), cl(z + .06), cl(k - .08), 6, P, t, { len: 170, fade, edge: s => lick(s + .3) * .6 });
    if (q > .3) { const g = cl((q - .3) / .6); for (let i = 0; i < 11; i++) { const x = BX + 22 + (i - 5) * 9 * (.5 + g * .6), h = (1 - g) * 26 * (.4 + h2(i, 6)) * (1 - Math.abs(i - 5) / 8); for (let j = 0; j < h; j++) { const w = (1 - j / h) * 4.2; for (let e = -w; e <= w; e++) f.put(x + e + Math.sin(j * .4 - t * 16 + i) * 2, BY - j, P[Math.abs(e) > w - 1 ? 1 : Math.abs(e) > w * .5 ? 3 : 4]); } } }
    for (let i = 0; i < 26; i++) { const g = cl(q * 1.3 - h2(i, 8) * .4); if (g > 0 && g < 1) f.dot(BX - 40 + h2(i, 1) * 110 + g * 20, BY - 20 - h2(i, 2) * 50 - g * 44, g < .5 ? 1.2 : .5, P[2 + i % 3]); }
  },
  nova(f, b, q, t, P) {   // the river: it winds round the one who is struck, foam on its back, claws of spray at its crest
    const k = out(q / .5), z = sm((q - .42) / .55), fade = cl((q - .68) / .32), p = s => { const a = -2.7 + s * 8.4, r = 1 - .22 * Math.cos(s * TAU); return [BX - 74 + s * 142 + Math.cos(a) * 34 * r, BY - 38 + Math.sin(a) * 30 * r - s * 14]; }, foam = s => 3.4 + 2.6 * Math.sin(s * 58 - t * 14) + (h2(Math.floor(s * 30), 1) > .6 ? 4 : 0);
    b.stroke(p, z, Math.min(k, .5), 12, P, t, { len: 330, fade, edge: foam, flow: 12 }); f.stroke(p, Math.max(z, .42), k, 14, P, t, { len: 330, fade, edge: foam, flow: 12 });
    if (k > .1 && fade < .9) { const [hx, hy] = p(k); for (let i = 0; i < 7; i++) { const a = -1.9 + i * .42 + Math.sin(t * 9 + i) * .15, r = 12 + 5 * h2(i, Math.floor(t * 12)); f.dot(hx + Math.cos(a) * r, hy + Math.sin(a) * r, 2.6 - i * .2, P[4], 1); } }
    for (let i = 0; i < 30; i++) { const g = cl(q * 1.25 - h2(i, 4) * .5) * 1.4; if (g > 0 && g < 1) f.dot(BX - 70 + h2(i, 1) * 150, BY - 34 - h2(i, 2) * 30 - g * 30 + g * g * 62, i % 3 ? .6 : 1.4, P[3 + i % 2], i % 3 === 0); }
  },
  shades(f, b, q, t, P) {   // new moons: six thin cuts from nowhere, small moons shed along each
    const D = [[-.52, 0, 92], [.42, .07, 86], [-.12, .13, 98], [1.12, .2, 70], [-1.0, .26, 76], [.12, .33, 104]]; D.forEach(([a, d, r], i) => { const u = (q - d) / .52; if (u <= 0 || u >= 1) return; const c = Math.cos(a), s = Math.sin(a), bow = i % 2 ? 15 : -15, p = k => { const x = (k - .5) * 2 * r, y = bow * (1 - (k * 2 - 1) ** 2); return [BX + 8 + x * c - y * s, BY - 36 + x * s + y * c]; }; (i % 3 === 2 ? b : f).stroke(p, sm((u - .3) / .7), out(u / .4), i === 5 ? 6.5 : 4.6, P, t, { len: r * 2, head: .5, thin: 1, fade: cl((u - .6) / .4) }); for (let j = 0; j < 3; j++) { const [x, y] = p(.2 + j * .3), g = cl(u * 1.4 - .2); if (g > 0 && g < 1) for (let e = 0; e < 13; e++) { const A = a + 1.2 + e * .2, R = 6 * (1 - g * .5); f.put(x + Math.cos(A) * R, y - g * 12 + Math.sin(A) * R, P[4]); f.put(x + Math.cos(A) * (R - 1), y - g * 12 + Math.sin(A) * (R - 1), P[3]); } } });
    for (let i = 0; i < 16; i++) { const g = (h2(i, 1) + q * 1.4) % 1, r = 5 * Math.sin(Math.PI * g) * (1 - q); if (r > .8) b.dot(BX - 60 + h2(i, 2) * 130, BY - 3 - g * 18, r, P[i % 2]); }
  },
  locked(f, b, q, t, P) {   // frost: a cold ribbon, and wherever it has passed, crystals and falling flakes
    const k = out(q / .46), z = sm((q - .46) / .52), fade = cl((q - .7) / .3), p = arc(-8, -32, 74, 40, 2.5, -1.15, .14); f.stroke(p, z, k, 8, P, t, { len: 240, fade, flow: 6, edge: s => { const u = (s * 17) % 1; return (h2(Math.floor(s * 17), 2) * 12 + 2) * (1 - Math.abs(u * 2 - 1)) ** 1.4; } }); b.stroke(s => { const [x, y] = p(s); return [x - 6, y + 11]; }, z, cl(k - .05), 3.4, P, t, { len: 240, fade });
    for (let i = 0; i < 9; i++) { const s = .08 + i * .105, g = out((k - s) * 3.2) * (1 - cl((q - .62 - i * .02) / .3)); if (g <= .05) continue; const x = BX - 62 + i * 16, h = (15 + 26 * h2(i, 3)) * g, l = (h2(i, 4) - .5) * .7; for (let j = 0; j < h; j++) { const v = j / h, w = 4.4 * (v < .72 ? 1 : (1 - v) / .28); for (let e = -w - 1; e <= w + 1; e++) (i % 3 ? b : f).put(x + e + j * l, BY - j, Math.abs(e) > w ? INK : P[e > w - 1.2 ? 4 : e > 0 ? 3 : e > -w * .5 ? 2 : 1]); } }
    for (let i = 0; i < 18; i++) { const g = cl(q * 1.2 - h2(i, 5) * .3), x = BX - 70 + h2(i, 6) * 150 + g * 14, y = BY - 78 + h2(i, 7) * 40 + g * 34; if (g > 0 && g < 1) { f.put(x, y, P[4]); if (i % 2) for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) f.put(x + a, y + c, P[3]); } }
  },
  zen(f, b, q, t, P) {   // thunder: the cleaver falls, the bolt runs down its back and out along the ground
    const k = out(q / .34), z = sm((q - .34) / .56), fade = cl((q - .58) / .42), zig = s => { const u = s * 13 + t * 3, i = Math.floor(u); return 13 * Math.abs((u % 1) * 2 - 1) * (.35 + h2(i, 6)); }; const ax = arc(-12, -34, 58, 62, -2.85, .95, .08), saw = s => { const [x, y] = ax(s), u = s * 8, w = (Math.abs((u % 1) * 2 - 1) - .5) * 15 * (Math.floor(u) % 2 ? 1 : .6); return [x + w, y - w * .7]; }; b.stroke(saw, cl(z - .05), cl(k - .06), 5, P, t, { len: 330, fade, flow: 18 }); f.stroke(ax, z, k, 11, P, t, { len: 240, fade, edge: zig, dash: 11, flow: 16 });
    if (q > .24) { const g = cl((q - .24) / .7), n = Math.floor(t * 20); for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { let x = BX + 26, y = BY - 3 - r * 2; const m = 4 + Math.floor(out(g) * 9); for (let i = 0; i < m; i++) { const X = x + s * (6 + h2(i, r, n) * 7), Y = Math.min(BH - 4, BY - 2 - (h2(i, r + 5, n) ** 2) * (r === 1 ? 34 : 12) * (1 - g)), l = Math.ceil(Math.hypot(X - x, Y - y)); if (h2(i, r, 9) > g * .9) for (let j = 0; j <= l; j++) { const a = x + (X - x) * j / l, c = y + (Y - y) * j / l; for (let e = -2; e <= 2; e++) f.put(a, c + e, Math.abs(e) === 2 ? INK : e ? P[3] : P[4]); } x = X; y = Y; } }
      for (let i = 0; i < 12; i++) { const h = out(g * 1.4) * (20 + 44 * h2(i, 2)) - g * g * 52, x = BX + 26 + (h2(i, 3) - .5) * (30 + 110 * g), s = 2 + Math.floor(h2(i, 4) * 5); if (h > 0) for (let a = -1; a <= s; a++) for (let c = -1; c <= s; c++) f.put(x + a, BY - h - c, a < 0 || c < 0 || a === s || c === s ? INK : c === s - 1 ? C('#c9805a') : C('#74404a')); } }
  }
};
export function paint(id, q, t, front, back) { front.fill(0); back.fill(0); const f = brush(front), b = brush(back), P = LOOK[id]; FORM[id](f, b, q, t, P);
  if (q > .1 && q < .3) for (let i = 0; i < 9; i++) { const y = BY - 8 - i * 8 - (h2(i, 1) * 5 | 0), x = BX - 100 + h2(i, 2) * 40, l = 40 + 90 * h2(i, 3); for (let j = 0; j < l; j++) b.put(x + j, y, j < l * .4 ? P[2] : P[4]); }   // the rush of the dash itself
}
