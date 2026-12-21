// Two more places in the same night: a path through tall cedars, and wet stone steps up a hill in the rain.
// Each is one stretch, baked and laid three times end to end, moved along as the walker goes, so the way never ends.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PX, ramp, h2, fbm, texOf, billboard, glow, blob, mulberry, ground, cobbles } from './px.js';
import { mat, mesh, box } from './kit.js';
import { terrain, meadowMat, fence, post, bladesTex } from './land.js';
import { tree, bush, grass } from './art.js';

export const FOREST = { x: 200, px: 48, py: 0 }, STAIRS = { x: 600, run: .345, rise: .1725, n: 60 }; STAIRS.px = STAIRS.run * STAIRS.n; STAIRS.py = STAIRS.rise * STAIRS.n;
// the path winds; it closes on itself every 48 m so the stretches join
export const pathZ = x => Math.sin(x * Math.PI / 12) * .6 + Math.sin(x * Math.PI / 24 + 1) * .42 + .35;
export const climbY = x => STAIRS.rise * ((x - STAIRS.x) / STAIRS.run - .5);

function woodFloor(L, z0, z1) {   // dirt with fallen leaves along the path, moss on both sides
  const W = L * 32, H = Math.round((z1 - z0) * 32), P = new PX(W, H), G = ramp(['#0c1626', '#13263a', '#1d3a44', '#2c564e', '#437656'], .3), D = ramp(['#150f1e', '#251a28', '#3a2a34', '#523d40', '#6b5350'], .3), A = ramp(['#4a1c1c', '#7a3520', '#a8562a', '#cf8038'], .3);
  const lap = f => (x, y) => { const k = Math.max(0, (x - (L - 3) * 32) / 96); return k ? f(x, y) * (1 - k) + f(x - W, y) * k : f(x, y); }, e1 = lap((x, y) => fbm(x * .025, y * .025, 21)), n1 = lap((x, y) => fbm(x * .22, y * .22, 23, 3)), n2 = lap((x, y) => fbm(x * .06, y * .06, 25, 3)), n3 = lap((x, y) => fbm(x * .5, y * .5, 29, 2));
  P.fill((x, y) => { const wx = x / 32 - L / 2, d = Math.abs(z0 + y / 32 - pathZ(wx)), e = 1.05 + (e1(x, y) - .5) * .9, n = n1(x, y); if (d < e) { if (h2(x, y, 28) > .988 || n3(x, y) > .68 && h2(x, y, 21) > .62) return A(h2(x >> 1, y >> 1, 3), x, y); return D(.32 + n * .5 - d / e * .15 + (h2(x, y, 22) > .97 ? .35 : 0), x, y); } return h2(x, y, 31) > .9975 ? A(h2(x, y, 4), x, y) : G(.2 + n * .6 + (n2(x, y) - .5) * .45 + (h2(x, y, 24) > .94 ? .2 : 0), x, y); });
  return P.done();
}
function barkTex() {
  const P = new PX(96, 192), R = ramp(['#0d0a1a', '#1d1830', '#332a48', '#4d4060', '#6b5a78']), M = ramp(['#0f2430', '#1c4040', '#2f6450', '#58905e']);
  P.fill((x, y) => { const u = x * Math.PI * 2 / 96, w = Math.sin(u * 5 + fbm(x * .05, y * .04, 3) * 5) * .5 + Math.sin(u * 11 + y * .09) * .3; let v = .42 + w * .3 + (h2(x >> 1, y >> 3, 5) - .5) * .3; if (Math.abs(w) < .06) v = .05; return fbm(Math.cos(u) * 3 + 5, y * .05, 8) > .6 ? M(v * .8 + .1, x, y) : R(v, x, y); });
  return P.done();
}
function mushTex() { const P = new PX(20, 18), E = new PX(20, 18), C = ramp(['#1a5a7a', '#39b0c8', '#a8fff0'], .5); for (const [cx, cy, r] of [[7, 7, 5], [14, 11, 3.4]]) { for (let y = cy; y < 18; y++) P.rect(cx - 1, y, 2, 1, '#8fb0b8'); for (let y = -r; y <= 0; y++) for (let x = -r; x <= r; x++) if (x * x + y * y * 1.9 <= r * r) { const c = C(.55 - y / r * .5, cx + x, cy + y); P.set(cx + x, cy + y, c); E.set(cx + x, cy + y, c); } } return [texOf(P.done()), texOf(E.done())]; }

function bake(g) {   // everything that never moves becomes one mesh per material
  g.updateMatrixWorld(true); const by = new Map(), gone = [];
  g.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.customDepthMaterial || o.userData.keep) return; const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const k of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k); q.applyMatrix4(o.matrixWorld); const e = by.get(o.material) || { l: [], c: o.castShadow }; e.l.push(q); by.set(o.material, e); gone.push(o); });
  gone.forEach(o => o.removeFromParent()); for (const [m, e] of by) { const o = new THREE.Mesh(mergeGeometries(e.l), m); o.castShadow = e.c; o.receiveShadow = true; g.add(o); } return g;
}
// the same for a whole place, leaving alone whatever moves, glows, mirrors or lights up by itself
export function settle(g, live) {
  g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), by = new Map(), skip = new Set(live), walk = o => { if (skip.has(o) || o.userData.live) return; for (const c of [...o.children]) walk(c); const m = o.material, q = o.geometry; if (!o.isMesh || o.isInstancedMesh || o.userData.keep || o.customDepthMaterial || o.renderOrder || o.children.length || !o.visible || Array.isArray(m) || m.isShaderMaterial || m.transparent || !q.attributes.uv || !q.attributes.normal || Object.keys(q.attributes).length > 3) return; const k = m.uuid + o.castShadow + o.receiveShadow, e = by.get(k) || { m, o, l: [], gone: [] }; const a = q.index ? q.toNonIndexed() : q.clone(); if (o.matrixWorld.determinant() < 0) return; a.applyMatrix4(o.matrixWorld).applyMatrix4(inv); e.l.push(a); e.gone.push(o); by.set(k, e); };
  for (const c of [...g.children]) walk(c); for (const e of by.values()) { if (e.l.length < 2) continue; const o = new THREE.Mesh(mergeGeometries(e.l), e.m); o.castShadow = e.o.castShadow; o.receiveShadow = e.o.receiveShadow; e.gone.forEach(q => q.removeFromParent()); g.add(o); }
}
function thrice(g, dest) {   // three copies; a copy keeps the cut-out shadows of the first
  return [0, 1, 2].map(k => { const c = k ? g.clone(true) : g; if (k) { const a = [], b = []; g.traverse(o => a.push(o)); c.traverse(o => b.push(o)); a.forEach((o, i) => { b[i].customDepthMaterial = o.customDepthMaterial; b[i].customDistanceMaterial = o.customDistanceMaterial; }); } dest.add(c); return c; });
}
const many = (geo, m, list, tint, cast = true) => { const I = new THREE.InstancedMesh(geo, m, list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(); list.forEach((e, i) => { M.compose(new THREE.Vector3(e[0], e[1], e[2]), Q.setFromEuler(E.set(0, e[6] ?? 0, e[7] ?? 0)), new THREE.Vector3(e[3], e[4], e[5])); I.setMatrixAt(i, M); I.setColorAt(i, C.setScalar(tint ? tint(e, i) : 1)); }); I.castShadow = cast; I.receiveShadow = true; I.frustumCulled = false; return I; };
const plane = (tex, w, h, o = {}) => [new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshLambertMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide, color: o.color ?? '#ffffff' })];

function stoneLamp(g, x, y, z, stone, s = 1) {
  for (const [w, h, yy] of [[.62, .18, 0], [.28, .62, .18], [.66, .14, .8], [.82, .16, 1.32], [.42, .14, 1.48]]) { const b = box(w * s, h * s, w * s, stone); b.position.set(x, y + yy * s, z); g.add(b); }
  const f = new THREE.Mesh(new THREE.BoxGeometry(.42 * s, .38 * s, .42 * s), stoneLamp.m ??= new THREE.MeshBasicMaterial({ color: new THREE.Color(1.75, 1.05, .45), fog: false })); f.position.set(x, y + 1.13 * s, z); g.add(f); const h = glow('#ffab50', 1.9 * s, .5); h.position.set(x, y + 1.13 * s, z + .3); g.add(h); return [x, y + 1.15 * s, z + .5];
}

export { stoneLamp };
// the ridge the steps climb: rolling near the steps, falling away on both sides into the haze; it repeats every stretch
const wave = (x, z, L) => { const u = x / L * Math.PI * 2; return Math.sin(u + z * .21) * .5 + Math.sin(u * 2 - z * .34 + 1) * .34 + Math.sin(u * 3 + z * .5 + 2) * .2; };
export const spurH = (x, z, L) => { const d = Math.abs(z), n = Math.min(1, Math.max(0, (d - 2.6) / 8)); return z < 0 ? -.04 + wave(x, z, L) * n * 1.5 + Math.min(.5, n) - Math.max(0, d - 17) ** 1.35 * .13 : -.42 - Math.max(0, d - 3) ** 1.2 * .19 + wave(x, z, L) * n * 1.2; };
function spur(L, y, m) {
  const nx = 46, Z = [-2.25, -3, -4, -5.2, -6.6, -8.2, -10, -12, -14.5, -17, -20, -24, -29, -35, -43, -54, -70], F = [2.18, 2.8, 3.6, 4.6, 5.8, 7.4, 9.4, 12, 15, 19, 24, 30, 38, 48, 62], side = zs => { const v = []; for (let i = 0; i < nx; i++) for (let k = 0; k < zs.length - 1; k++) { const x0 = -L / 2 + i / nx * L, x1 = x0 + L / nx, a = zs[k], b = zs[k + 1], q = (x, z) => [x, y(x) + spurH(x, z, L), z], A = q(x0, a), B = q(x1, a), C = q(x1, b), D = q(x0, b); v.push(...(a < 0 ? [A, B, D, B, C, D] : [A, D, B, B, D, C]).flat()); } return v; };
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...side(Z), ...side(F)], 3)); const o = mesh(g, m, { cast: false }), n = o.geometry.attributes.normal, p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const e = .05, H = (x, z) => y(x) + spurH(x, z, L), x = p.getX(i), z = p.getZ(i), a = (H(x + e, z) - H(x - e, z)) / (2 * e), b = (H(x, z + e) - H(x, z - e)) / (2 * e), l = Math.hypot(a, b, 1); n.setXYZ(i, -a / l, 1 / l, -b / l); const uv = o.geometry.attributes.uv; uv.setXY(i, x * 3 / L, z / 7); } return o;
}
const crownY = (x, z) => { const k = STAIRS.rise / STAIRS.run, w = Math.min(1, (Math.abs(z) + Math.max(0, x)) / 14); return (Math.sin(x * .4 + z * .3) * .25 + Math.sin(z * .5 - x * .2) * .2) * w - .12 - Math.max(0, z - 3) ** 1.2 * .19 - Math.max(0, -z - 24) ** 1.3 * .16 - Math.max(0, x - 38) ** 1.25 * .2 - (x < 0 ? -x * k + Math.min(1.1, -x * .5) : 0); };
function crownHill() { const v = [], n = 46, S = 92, q = (i, k) => { const x = -24 + i / n * S, z = -34 + k / n * S; return [x, crownY(x, z), z]; }; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const A = q(i, k), B = q(i + 1, k), C = q(i + 1, k + 1), D = q(i, k + 1); v.push(...A, ...D, ...B, ...B, ...D, ...C); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g; }
export function buildPlaces({ W, wetMat, stone, small, P }) {
  const R = mulberry(77), F = new THREE.Group(), S = new THREE.Group(), lamps = [], noMirror = []; W.add(F, S);
  const bark = mat(barkTex()), leafy = mat(ground(192, 192, { seed: 6, grass: ['#0c1626', '#13263a', '#1f3f46', '#336050', '#4f845c'], dirt: ['#120d1c', '#231a2c', '#3a2b3a', '#57424a'], mask: () => .74 }));
  const gT = [grass(3), grass(8)], bT = [bush(2, '#7ad0ff'), bush(5, '#ffd98a')], pine = tree('pine', 3), pine2 = tree('pine', 7), [mT, mE] = mushTex();

  // ── the forest ──
  { const t = new THREE.Group(), L = FOREST.px, x = () => (R() - .5) * L, trunks = [], roots = [], dim = [];
    const Z0 = -5.5, Z1 = 7.5, fm = wetMat(new THREE.MeshLambertMaterial({ map: texOf(woodFloor(L, Z0, Z1), { mip: true }) })), path = new THREE.Mesh(new THREE.PlaneGeometry(L, Z1 - Z0).rotateX(-Math.PI / 2), fm); path.receiveShadow = true; path.position.set(0, .01, (Z0 + Z1) / 2); t.add(path); path.userData.keep = 1; noMirror.push(path);
    for (const [z, d] of [[-13.5, 17], [11.5, 9]]) { const p = mesh(new THREE.PlaneGeometry(L, d).rotateX(-Math.PI / 2), leafy, { cast: false }); p.position.set(0, 0, z); t.add(p); }
    const tk = (a, z, r) => { trunks.push([a, -.2, z, r, 1, r, R() * 6, (R() - .5) * .05]); roots.push([a, -.1, z, r, 1, r, R() * 6]); };
    for (let i = 0; i < 12; i++) tk(-L / 2 + (i + .5) * L / 12 + (R() - .5) * 1.8, -2.9 - R() * 1.5, .24 + R() * .16); for (let i = 0; i < 22; i++) tk(-L / 2 + (i + R()) * L / 22, -6 - R() * 12, .26 + R() * .26); for (const a of [-14, 9.5]) tk(a, 6.2, .2);
    const cyl = new THREE.CylinderGeometry(.82, 1.1, 15, 10, 1).translate(0, 7.5, 0), cone = new THREE.CylinderGeometry(1.04, 1.85, .95, 9, 1).translate(0, .47, 0); t.add(many(cyl, new THREE.MeshLambertMaterial({ map: (() => { const q = bark.map.clone(); q.repeat.set(1, 3); q.needsUpdate = true; return q; })() }), trunks, (e, i) => e[2] > 4 ? .5 : 1.1 + R() * .7), many(cone, new THREE.MeshLambertMaterial({ map: bark.map }), roots, e => e[2] > 4 ? .5 : 1.4));
    for (let i = 0; i < 15; i++) { const b = billboard(R() > .5 ? pine : pine2, 5.25, 5.63), k = .7 + R() * .75, z = -5.4 - R() * 11; b.position.set(x(), -.1, z); b.scale.setScalar(k); b.material.color.setScalar(1.15); t.add(b); }
    for (let i = 0; i < 13; i++) { const b = billboard(R() > .5 ? pine : pine2, 7.4, 7.9, { shadow: false }); b.position.set(-L / 2 + (i + R()) * L / 13, 5.1 + R() * 1.6, -3.6 - R() * 5); b.material.color.setScalar(.95); t.add(b); }   // leaves overhead
    for (const T of gT) { const l = []; for (let i = 0; i < (small ? 70 : 120); i++) { const a = x(), c = pathZ(a), z = R() > .4 ? c - 1.35 - R() * 6.5 : c + 1.45 + R() * 4.2; l.push([a, -.02, z, .8 + R() * .8, (z > 0 ? .55 : .8) + R() * .8, 1]); } t.add(many(...plane(T, 1, .69), l, () => .7 + R() * .5, false)); }
    for (let i = 0; i < 16; i++) { const b = billboard(bT[i % 2], 1.8, 1.1); b.position.set(x(), -.03, -2.3 - R() * 4); b.scale.setScalar(.8 + R() * .7); t.add(b); }
    for (let i = 0; i < 9; i++) { const b = billboard(mT, .62, .56, { em: mE, emI: 1.5, shadow: false }), a = -L / 2 + (i + .3 + R() * .4) * L / 9, z = pathZ(a) + (i % 3 === 2 ? 1.7 : -1.6 - R() * .6); b.position.set(a, 0, z); t.add(b); const h = glow('#4fe0e8', 1.3, .3); h.position.set(a, .3, z + .1); t.add(h); if (i % 2 === 0) lamps.push({ place: 'forest', at: [a, .4, z + .4], col: '#4fd8e8', power: 2.6, range: 3.6 }); }
    { const log = mesh(new THREE.CylinderGeometry(.42, .46, 4.6, 10, 1).rotateZ(Math.PI / 2), bark); log.position.set(11.5, .36, -2.5); log.rotation.y = .22; t.add(log); }
    for (const a of [-13.4, 13.9]) lamps.push({ place: 'forest', at: stoneLamp(t, a, 0, -1.95, stone), col: '#ffab50', power: 9, range: 8 });
    for (let i = 0; i < 6; i++) { const g = new THREE.CylinderGeometry(.35, 1.5, 13, 18, 1, true); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'varying vec2 u; varying vec3 n, e; void main(){ u = uv; vec4 w = modelMatrix * vec4(position, 1.); n = normalize(mat3(modelMatrix) * normal); e = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'varying vec2 u; varying vec3 n, e; void main(){ float a = pow(abs(dot(normalize(n), normalize(e))), 2.); gl_FragColor = vec4(vec3(.42, .52, .95) * a * smoothstep(0., .75, u.y) * .085, 1.); }' })); const sx = -L / 2 + (i + .5) * L / 6 + R() * 2, sz = [-.6, -2.8, .9][i % 3]; m.position.set(sx, 5.3, sz); { const q = blob(2.3, .30, '#7f98ff'); q.material.blending = THREE.AdditiveBlending; q.position.set(sx + 2.55, .04, sz); q.scale.set(1.35, 1, 1); t.add(q); q.userData.keep = 1; noMirror.push(q); } m.rotation.z = -.42; m.userData.keep = 1; t.add(m); noMirror.push(m); }   // moonlight falling between the trees
    for (let i = 0; i < 10; i++) { const m = glow('#5a6cc4', 1, .11); m.position.set(x(), .7 + R() * .8, -3 - R() * 9); m.scale.set(11 + R() * 6, 2.2 + R() * 1.4, 1); t.add(m); }
    F.tiles = thrice(bake(t), F); F.tiles.forEach(c => c.traverse(o => { if (o.userData.keep && !noMirror.includes(o)) noMirror.push(o); })); }

  // ── the steps ──
  { const t = new THREE.Group(), { px: L, py: H, run, rise, n } = STAIRS, a = Math.atan2(rise, run), len = Math.hypot(L, H), list = [], y = x => rise * ((x + L / 2) / run - .5), slope = (w, z, m, dy) => { const p = mesh(new THREE.BoxGeometry(len + .06, .3, w), m, { cast: false }); p.rotation.z = a; p.position.set(0, H / 2 + dy - .1, z); t.add(p); };
    const wetStone = new THREE.MeshStandardMaterial({ map: texOf(cobbles(96, 96, { seed: 14, cell: 17, cols: ['#2c2946', '#4d4a6e', '#6d6a8e', '#8f8cae', '#b5b2cc'] }), { repeat: [1, 1], mip: true }), roughness: .96, metalness: 0 }); wetStone.userData.tile = 3;
    for (let i = 0; i < n; i++) list.push([-L / 2 + (i + .5) * run, i * rise - .25, 0, 1, 1, 1]); const st = mesh(new THREE.BoxGeometry(run + .035, .5, 3.7), wetStone); t.add(many(st.geometry, wetStone, list, () => .72 + R() * .4));
    const nose = new THREE.MeshStandardMaterial({ color: '#a9a6cc', roughness: .95 }); t.add(many(new THREE.BoxGeometry(.05, .035, 3.66), nose, list.map(e => [e[0] - run / 2 + .01, e[1] + .245, 0, 1, 1, 1]), () => .7 + R() * .4, false));
    slope(.42, -2.02, stone, .16); slope(.3, 2.02, stone, -.04); const mead = meadowMat(); mead.userData.tile = 3; t.add(spur(L, y, mead));
    { const p = []; for (let i = 0; i <= 10; i++) { const x = -L / 2 + i * L / 10; p.push([x, y(x) + spurH(x, -3.7, L) + .02, -3.7]); } const g = new THREE.Group(); fence(g, p); t.add(g); for (const k of [20, 50]) { const x = -L / 2 + (k + .5) * run; lamps.push({ place: 'stairs', at: post(g, x, y(x) + spurH(x, -3.15, L), -3.15, 1, 1), col: '#ffe0b0', power: 9, range: 8 }); }
      const l = []; for (let i = 0; i < 26; i++) { const x = (i + R()) / 26 * L - L / 2, z = 4.3 + (i % 3) * 1.1 + R() * .5; l.push([x, y(x) + spurH(x, z, L) - .15, z, 1, .8 + R() * .5, 1]); } const b = many(...plane(bladesTex(), 3.2, 1.35), l, () => .8 + R() * .3, false); b.material.emissive = new THREE.Color('#ffffff'); b.material.emissiveMap = bladesTex(); b.material.emissiveIntensity = .35; t.add(b); }
    for (const k of [6, 36]) { const x = -L / 2 + (k + .5) * run, b = y(x); for (const z of [-2.02, 2.02]) { for (const [w, h, yy, m] of [[.34, 3.55, 0, 'r'], [.5, .55, 0, 'k']]) { const q = box(w, h, w, m === 'r' ? RED : INK); q.position.set(x, b + yy, z); t.add(q); } } for (const [w, h, d, yy, m] of [[.28, .3, 4.9, 2.75, RED], [.42, .3, 5.5, 3.5, RED], [.6, .2, 6, 3.8, INK]]) { const q = box(w, h, d, m); q.position.set(x, b + yy, 0); t.add(q); } }
    for (const k of [13, 28, 43, 58]) { const x = -L / 2 + (k + .5) * run; lamps.push({ place: 'stairs', at: stoneLamp(t, x, y(x) - .05, -2.65, stone), col: '#ffab50', power: 11, range: 8 }); } for (const k of [3, 33]) { const x = -L / 2 + (k + .5) * run; lamps.push({ place: 'stairs', at: stoneLamp(t, x, y(x) + spurH(x, 3.1, L) - .06, 3.1, stone, .72), col: '#ffab50', power: 8, range: 7 }); }
    const X = i => -L / 2 + i * L, crowns = [], plant = (i, z, s, f, far) => { const b = P.sakura(s, f, far, 'st'), x = X(i), g = y(x) + spurH(x, z, L) - .12; b.position.set(x, g, z); t.add(b); crowns.push([x + L / 2, g, z, b.userData.crown.h, b.userData.crown.r]); }; S.crowns = crowns;
    for (const [i, z, s, f] of [[.07, -5.2, 1.02, 1], [.40, -6.6, 1.21, -1], [.72, -4.9, .94, 1]]) plant(i, z, s, f, false);
    {   // a whole wood of blossom on both flanks of the ridge
      const l = []; for (let i = 0; i < (small ? 46 : 74); i++) { const b = i % 5 < 3, k = h2(i, 41), x = (((i * .618) % 1) - .5) * L, z = b ? -9.5 - k ** 1.2 * 52 : 15 + k * 44, s = .95 + h2(i, 43) * .65 + Math.abs(z) * .006; l.push([x, y(x) + spurH(x, z, L) - .15, z, s, h2(i, 44) > .5, ['#ffffff', '#ffe3ea', '#f3cbe0', '#e6bfe2'][Math.floor(h2(i, 45) * 4)]]); if (b && z > -26) crowns.push([x + L / 2, y(x) + spurH(x, z, L), z, 5.9 * s, 2.6 * s]); } l.sort((a, b) => a[2] - b[2]); t.add(P.sakura.grove(l, 'st'));
      const q = []; for (let i = 0; i < 60; i++) { const x = (R() - .5) * L, z = i % 3 ? -6 - R() * 26 : 9 + R() * 26; q.push([x, y(x) + spurH(x, z, L) - .15, z, 1.2 + R() * 1.4, 1 + R() * .9, 1]); } t.add(many(...plane(bT[0], 1.8, 1.1), q, () => .8 + R() * .6, false)); }
    for (const T of gT) { const l = []; for (let i = 0; i < (small ? 50 : 90); i++) { const f = R() < .2, x = (R() - .5) * L; { const z = f ? 2.5 + R() * 3.4 : -2.5 - R() * 5.5; l.push([x, y(x) + spurH(x, z, L) - .1, z, .8 + R() * .7, .8 + R() * .8, 1]); } } t.add(many(...plane(T, 1, .69), l, () => .75 + R() * .45, false)); }
    for (let i = 0; i < 9; i++) { const x = X((i + R()) / 9), b = billboard(bT[i % 2], 1.8, 1.1); { const z = i % 3 ? -3 - R() * 2.6 : 4.4 + R() * 2; b.position.set(x, y(x) + spurH(x, z, L) - .1, z); } t.add(b); }
    for (let i = 0; i < 5; i++) { const x = X((i + .5) / 5), m = glow('#6272c8', 1, .12); m.position.set(x, y(x) + 1, -7); m.scale.set(12, 4, 1); t.add(m); }
    bake(t); S.clip = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 1e6); t.traverse(o => { if (!o.isMesh && !o.isSprite) return; const m = o.material; if (o.isSprite) { o.userData.far = 1; return; } const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; c.userData = m.userData; c.clippingPlanes = [S.clip]; o.material = c; }); S.tiles = thrice(t, S);
    // the top of the hill, seen only from far away: a broad court for the great castle, closing off the last steps
    S.summit = new THREE.Group(); S.summit.position.set(STAIRS.x + 33, climbY(STAIRS.x + 33), 0); const G = mesh(crownHill(), meadowMat({ color: '#c9c0e0' }), { cast: false }); S.summit.add(G); S.castle = P.great(38); S.castle.position.set(25, -.8, -19); S.castle.rotation.y = -.42; S.summit.add(S.castle);
    { const l = []; for (let i = 0; i < 120 && l.length < 74; i++) { const x = -22 + h2(i, 61) * 88, z = -32 + h2(i, 62) * 88; if (Math.abs(z) < 5 && x < 14 || Math.hypot((x - 25) / 25, (z + 19) / 15) < 1 || Math.abs(z - (x - 8) * -.1) < 3 && x < 26 && x > 0) continue; l.push([x, crownY(x, z) - .15, z, 1.15 + h2(i, 63) * .65, h2(i, 64) > .5, ['#ffffff', '#ffe3ea', '#f3cbe0'][i % 3]]); } l.sort((a, b) => a[2] - b[2]); S.summit.add(P.sakura.grove(l, 'top', -.3)); }
    for (const [x, z] of [[2.5, -3], [2.5, 2.6], [6.5, -3.6], [6.5, 1.6], [10.5, -4.2], [10.5, .6]]) stoneLamp(S.summit, x, crownY(x, z), z, stone, 1.25);
    for (const z of [-2.3, 2.3]) { const q = box(.4, 4.6, .4, RED); q.position.set(.3, -.1, z); S.summit.add(q); } for (const [w, h, d, yy, m] of [[.34, .36, 5.6, 3.5, RED], [.5, .36, 6.6, 4.45, RED], [.7, .24, 7.2, 4.8, INK]]) { const q = box(w, h, d, m); q.position.set(.3, yy, 0); S.summit.add(q); } S.summit.visible = false; S.add(S.summit); }
  return { F, S, lamps, noMirror };
}
const RED = new THREE.MeshLambertMaterial({ color: '#b3262f' }), INK = new THREE.MeshLambertMaterial({ color: '#1a1430' });
