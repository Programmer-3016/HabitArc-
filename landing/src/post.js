// Real-time lens for the diorama: depth of field and tilt-shift in one signed blur radius, bloom, grade, filmic tone.
// Our own copy: solid things marked by pixel.js are first gathered into real square pixels, with dark edges and stepped shades; figures and trees keep their own drawing.
import * as THREE from 'three';
const VS = `out vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
const pass = (fs, u, o = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: `precision highp float; in vec3 position; ${VS}`, fragmentShader: `precision highp float; in vec2 v; out vec4 o; ${fs}`, uniforms: u, depthTest: false, depthWrite: false, ...o });
const U = x => ({ value: x });

export function makePost(r, o = {}) {
  const half = { type: THREE.HalfFloatType, depthBuffer: false }, scene = new THREE.Scene(), cam = new THREE.Camera(), tri = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), null); tri.frustumCulled = false; scene.add(tri);
  const main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: o.samples ?? 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), A = new THREE.WebGLRenderTarget(4, 4, half), B = new THREE.WebGLRenderTarget(4, 4, half), down = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, half)), up = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(4, 4, half));
  const P = new THREE.WebGLRenderTarget(4, 4, half), grid = new THREE.Vector3();
  const block = pass(`uniform sampler2D tC, tD; uniform float near, far, B0, Bf, zf; uniform vec2 org; ivec2 S;
    float Z(vec2 p){ float d = texelFetch(tD, clamp(ivec2(p), ivec2(0), S - 1), 0).x; return near * far / (far - d * (far - near)); } vec4 C(vec2 p){ return texelFetch(tC, clamp(ivec2(p), ivec2(0), S - 1), 0); }
    float bay(ivec2 c){ int x = c.x & 3, y = c.y & 3, q = x ^ y; return float(((q & 1) << 3) | ((y & 1) << 2) | (q & 2) | ((y & 2) >> 1)) / 16. + .03; }
    void main(){ S = textureSize(tC, 0); vec2 p = gl_FragCoord.xy; float B = B0; vec2 c = floor((p - org) / B), m = (c + .5) * B + org; vec4 a = C(p), b = C(m); float za = Z(p), zb = Z(m); if (min(za, zb) > zf) { B = Bf; c = floor((p - org) / B); m = (c + .5) * B + org; b = C(m); zb = Z(m); } bool ma = a.a > 8., mb = b.a > 8.;
      if (mb && (ma || za > zb * 1.003)) { vec3 k = b.rgb; float n = 1.; for (int i = 0; i < 4; i++) { vec2 q = m + vec2(i < 2 ? -1. : 1., (i & 1) == 0 ? -1. : 1.) * (B * .5 - .5); vec4 e = C(q); if (e.a > 8.) { k += min(e.rgb, vec3(6.)); n += 1.; } } k /= n;
        float l = pow(max(max(k.r, max(k.g, k.b)), 1e-4), .4545), N = 13., s = (floor(l * N + bay(ivec2(c)) * .8 + .1) + .15) / N; if (l < 1.05) k *= pow(max(s, .02) / l, 2.2);
        float t = zb * 1.035 + .35, up = step(t, Z(m + vec2(0., B))), sd = max(step(t, Z(m - vec2(B, 0.))), step(t, Z(m + vec2(B, 0.)))), dn = step(t, Z(m - vec2(0., B))); k = up > .5 ? k * 1.28 + vec3(.012, .012, .03) : max(sd, dn) > .5 ? k * .5 : k; o = vec4(k, zb); }
      else if (ma && !mb && zb > za) o = vec4(b.rgb, zb); else o = vec4(a.rgb, za); }`, { tC: U(main.texture), tD: U(main.depthTexture), near: U(1), far: U(100), B0: U(3), Bf: U(2), zf: U(34), org: U(new THREE.Vector2()) });
  const lens = { focus: 12, aper: 60, maxCoc: 11, tilt: 8, tiltC: .5, tiltW: .13, tiltF: .42 }, look = { bloom: .5, expo: 1.12, sat: 1.0, vig: .5, lift: new THREE.Vector3(.012, .006, .03), fade: 0 };
  const coc = pass(`uniform sampler2D tC, tD; uniform float near, far, focus, aper, maxC, tilt, tC0, tW, tF; uniform vec2 px;
    void main(){ float z = texture(tC, v).a; float c = clamp(aper * (1. / focus - 1. / z), -maxC, maxC);
      float dy = v.y - tC0, t = min(maxC, tilt * smoothstep(tW, tW + tF, abs(dy))); if (t > abs(c)) c = dy > 0. ? t : -t; vec3 k = texture(tC, v).rgb; o = vec4(min(k, vec3(14.)), c); }`, { tC: U(P.texture), tD: U(main.depthTexture), near: U(1), far: U(100), focus: U(1), aper: U(1), maxC: U(1), tilt: U(0), tC0: U(.5), tW: U(.1), tF: U(.3), px: U(new THREE.Vector2()) });
  const gather = pass(`uniform sampler2D t; uniform vec2 px; uniform float maxC; const int N = ${o.taps ?? 40};
    void main(){ vec4 c = texture(t, v); float a = abs(c.a); float w0 = 1. / (a * a + 1.); vec3 s = c.rgb * w0; float W = w0, near = 0.; for (int i = 0; i < N; i++) { float r = maxC * sqrt((float(i) + .5) / float(N)), th = float(i) * 2.39996; vec4 q = texture(t, v + vec2(cos(th), sin(th)) * r * px); float b = abs(q.a); if (q.a > c.a) b = min(b, a); float w = smoothstep(r - 1.2, r + .6, b) / (b * b + 1.); s += q.rgb * w; W += w; if (q.a < 0.) near = max(near, smoothstep(r - 1.2, r + .6, b) * -q.a); } o = vec4(s / W, max(a, near)); }`, { t: U(A.texture), px: U(new THREE.Vector2()), maxC: U(11) });
  const dn = pass(`uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c = texture(t, v).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i < 2 ? -1. : 1., (i & 1) == 0 ? -1. : 1.); c += texture(t, v + d * px).rgb; } c /= 8.; if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 1.5, l); } o = vec4(c, 1.); }`, { t: U(null), px: U(new THREE.Vector2()), first: U(0) });
  const us = pass(`uniform sampler2D t, add; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; c += texture(t, v + vec2(cos(a), sin(a)) * px * 1.6).rgb; } o = vec4(c / 8. + texture(add, v).rgb, 1.); }`, { t: U(null), add: U(null), px: U(new THREE.Vector2()) });
  const end = pass(`uniform sampler2D tC, tB, tG; uniform float bloom, expo, sat, vig, fade; uniform vec3 lift; uniform vec2 res;
    vec3 aces(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){ vec4 b = texture(tB, v); vec3 c = mix(texture(tC, v).rgb, b.rgb, smoothstep(.35, 1.5, b.a)); c += texture(tG, v).rgb * bloom; c = aces(c * expo * .8 + lift); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, sat);
      vec2 q = (v - .5) * vec2(1., .92); c *= 1. - vig * smoothstep(.22, .86, dot(q, q) * 2.2); c *= 1. - fade; c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)); o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.2))) * 43758.5) - .5) / 255., 1.); }`, { tC: U(P.texture), tB: U(B.texture), tG: U(up[0].texture), bloom: U(.5), expo: U(1), sat: U(1), vig: U(.4), fade: U(0), lift: U(look.lift), res: U(new THREE.Vector2()) });
  const run = (m, t) => { tri.material = m; r.setRenderTarget(t); r.render(scene, cam); };
  return {
    lens, look,
    size(w, h) { main.setSize(w, h); P.setSize(w, h); this.h = h; block.uniforms.B0.value = this.cell = Math.max(2, Math.round(h / (o.rows ?? 300))); const a = w >> 1, b = h >> 1; A.setSize(a, b); B.setSize(a, b); down.forEach((t, i) => t.setSize(Math.max(2, a >> i + 1), Math.max(2, b >> i + 1))); up.forEach((t, i) => t.setSize(Math.max(2, a >> i + 1), Math.max(2, b >> i + 1))); gather.uniforms.px.value.set(1 / a, 1 / b); coc.uniforms.px.value.set(1 / w, 1 / h); this.k = h / 900; },
    render(S, C, at, want) {   // want: how many picture dots one drawn pixel of a figure covers
      if (want) { const top = Math.max(2, Math.round(this.h / 270)); if (Math.abs(want - this.cell) > .62) this.cell = Math.min(top, Math.max(2, Math.round(want))); block.uniforms.B0.value = this.cell; block.uniforms.Bf.value = Math.max(2, Math.round(this.h / 620)); }
      r.setRenderTarget(main); r.clear(); r.render(S, C); const u = coc.uniforms, k = this.k / 2; u.near.value = C.near; u.far.value = C.far; u.focus.value = lens.focus; u.aper.value = lens.aper * k; u.maxC.value = gather.uniforms.maxC.value = Math.max(1, lens.maxCoc * k * 2 * .75); u.tilt.value = lens.tilt * k * 1.5; u.tC0.value = lens.tiltC; u.tW.value = lens.tiltW; u.tF.value = lens.tiltF;
      { const q = block.uniforms, b = q.B0.value; q.near.value = C.near; q.far.value = C.far; if (at) { grid.copy(at).project(C); const f = (v, n) => { const x = Math.round((v * .5 + .5) * n); return Number.isFinite(x) ? ((x % b) + b) % b : 0; }; q.org.value.set(f(grid.x, main.width), f(grid.y, main.height)); } run(block, P); }
      run(coc, A); run(gather, B); let src = B; down.forEach((t, i) => { dn.uniforms.t.value = src.texture; dn.uniforms.px.value.set(1 / src.width, 1 / src.height); dn.uniforms.first.value = i ? 0 : 1; run(dn, t); src = t; });
      for (let i = 2; i >= 0; i--) { us.uniforms.t.value = src.texture; us.uniforms.add.value = down[i].texture; us.uniforms.px.value.set(1 / src.width, 1 / src.height); run(us, up[i]); src = up[i]; }
      for (const k2 of ['bloom', 'expo', 'sat', 'vig', 'fade']) end.uniforms[k2].value = look[k2]; run(end, null);
    }
  };
}
