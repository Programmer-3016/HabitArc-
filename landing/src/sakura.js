// Pale pink sakura (promo/pixel-art/sakura.py): dark wood, flat tiers of blossom in layers that rustle pixel by pixel in the wind,
// and petals that let go of a real crown, tumble down and lie on the ground for a moment.
import * as THREE from 'three';
import { texOf } from './px.js';
import { particles } from './fx.js';

export const WIND = { value: 0 }, U = 1 / 27, SW = 176 * U, SH = 160 * U;
const leafy = (m, amp) => {   // the picture itself moves in whole pixels, each part of the crown in its own time
  const a = { value: amp }; m.onBeforeCompile = s => {
    s.uniforms.uWind = WIND; s.uniforms.uAmp = a;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSk; uniform float uWind;').replace('#include <begin_vertex>', '#include <begin_vertex>\n \n#ifdef USE_INSTANCING\n vec3 sk0 = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;\n#else\n vec3 sk0 = (modelMatrix * vec4(transformed, 1.)).xyz;\n#endif\n transformed.x += sin(uWind * .9 + sk0.x * .16) * .085 * uv.y * uv.y;').replace('#include <project_vertex>', '#include <project_vertex>\n vSk = sk0;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSk; uniform float uWind, uAmp; vec4 skT;').replace('#include <map_fragment>', `
      vec2 px = vec2(176., 160.), q = floor(vMapUv * px); float g = smoothstep(.30, .55, vMapUv.y) * uAmp, w = uWind;
      float n = sin(w * 1.7 + vSk.x * .55 + q.y * .11) + .7 * sin(w * 2.9 - q.x * .17 + q.y * .07 + vSk.x), v = sin(w * 2.2 + q.x * .13 + vSk.x * .4);
      skT = texture2D(map, vMapUv - floor(vec2(n * .62, v * .5) * g + .5) / px); diffuseColor *= skT;`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= skT.rgb;');
  }; m.customProgramCacheKey = () => 'sak' + (amp > 0); return m;
};
export function sakuraKit(P) {   // P: { a: [back, wood, near, nearer, whole], b: [...] }
  const M = {}, make = (k, i, amp, e, col, tag) => M[k + i + col + tag] ??= (() => { const map = P[k][i].tex ??= texOf(P[k][i]), m = leafy(new THREE.MeshLambertMaterial({ map, alphaTest: .5, side: THREE.DoubleSide, color: col, emissive: '#ffffff', emissiveIntensity: e }), amp); return { m, d: new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .5, side: THREE.DoubleSide }) }; })();
  // a whole grove at once: [x, y, z, size, turned?, tint]
  sakura.grove = (list, tag = 'grove', ry = 0, glow = .3) => { const g = new THREE.Group(), O = new THREE.Object3D(), C = new THREE.Color(); for (const k of ['a', 'b']) { const l = list.filter((e, i) => (i % 2 ? 'b' : 'a') === k); if (!l.length) continue; const q = make(k, 4, .8, glow, '#ffffff', tag), I = new THREE.InstancedMesh(new THREE.PlaneGeometry(SW, SH).translate(0, SH / 2, 0), q.m, l.length); l.forEach((e, i) => { O.position.set(e[0], e[1], e[2]); O.scale.setScalar(e[3]); O.rotation.y = ry + (e[4] ? Math.PI : 0); O.updateMatrix(); I.setMatrixAt(i, O.matrix); I.setColorAt(i, C.set(e[5] ?? '#ffffff')); }); I.frustumCulled = false; g.add(I); } return g; };
  function sakura(s = 1, flip = 1, far = false, tag = '') {
    const g = new THREE.Group(), k = Math.round(s * 100) % 2 ? 'b' : 'a', add = (i, z, sc, amp, e, col, shadow, x = 0, y = 0, turn = 1) => { const q = make(k, i, amp, e, col, tag), o = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH).translate(0, SH / 2, 0), q.m); o.scale.set(sc * turn, sc, 1); o.position.set(x, y - (sc - 1) * SH * .55, z); o.castShadow = !!shadow; if (shadow) o.customDepthMaterial = q.d; g.add(o); };
    if (far) { add(4, 0, 1, .8, .34, '#ffffff', false); add(0, -.7, 1.12, .8, .24, '#d9a8cc', false, .3, .15, -1); }
    else { add(0, -.95, 1.12, .8, .2, '#cf9cc4', false, -.25, .2, -1); add(0, -.45, 1, 1, .28, '#ffffff', false); add(1, 0, 1, 0, .16, '#ffffff', true); add(2, .3, 1, 1.2, .36, '#ffffff', true); add(3, .62, 1.02, 1.5, .4, '#ffffff', false, .05); }
    g.scale.set(s * flip, s, s); g.userData.crown = { h: SH * s, r: SW * s * .4 }; return g;
  } return sakura;
}
// crowns: { place: [[x, y of the ground, z, height, half width]] }; near(): the crowns in sight; floor(x, z): where a petal lands
export function petalFall(n, { near, floor, amount }) {
  const D = Array.from({ length: n }, () => ({ end: -1 })), R = Math.random; let seen = '', warm = 0;
  const p = particles(n, (i, t, p) => {
    const d = D[i]; if (t >= d.end) {
      const C = near(), c = C.length && C[Math.floor(R() * C.length)]; if (!c || i / n > amount()) { d.end = t + .3 + R(); d.c = null; p.a = 0; p.y = -99; return; }
      const a = R() * 6.283, q = Math.sqrt(R()); d.c = c; d.x = c[0] + Math.cos(a) * q * c[4]; d.y = c[1] + c[3] * (.42 + .42 * R()); d.z = c[2] + .7 + Math.sin(a) * q * 1.1 + R() * 1.6; d.v = .55 + R() * .5; d.w = .35 + R() * .75; d.g = floor(d.x, d.z); const T = Math.max(.5, (d.y - d.g) / d.v); d.t0 = t - (warm > 0 ? R() * T : 0); d.T = T; d.end = d.t0 + T + 2.2; d.f = 2 + R() * 2.5; d.o = R() * 6; d.k = R();
    }
    const k = t - d.t0, m = Math.min(k, d.T); p.x = d.x - d.w * m + Math.sin(m * d.f * .6 + d.o) * .28; p.y = Math.max(d.g + .03, d.y - d.v * m + Math.sin(m * d.f + d.o) * .07); p.z = d.z + Math.cos(m * d.f * .5 + d.o) * .2;
    const land = k > d.T; p.a = land ? Math.max(0, 1 - (k - d.T) / 2.2) : Math.min(1, k * 4); p.s = (land ? .13 : .10 + .09 * Math.abs(Math.sin(m * d.f * 1.3 + d.o))) * (p.userScale ?? 1); [p.r, p.g, p.b] = d.k > .6 ? [1.02, .80, .88] : d.k > .25 ? [.98, .62, .76] : [.82, .42, .60];
  }, { blend: THREE.NormalBlending });
  const up = p.userData.update; p.userData.update = (t, place) => { if (place !== seen) { seen = place; warm = 1; D.forEach(d => { d.end = -1; }); } up(t); warm = 0; }; return p;
}
