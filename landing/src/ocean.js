// The ocean seen from the castle: swell that rolls in, the sky lying on the water, a broken path of moonlight, surf along the shore. Drawn in rows of square pixels.
import * as THREE from 'three';
export function ocean({ y, z0, z1, w, moon }) {   // moon: which way the moon stands, as x over depth
  const u = { t: { value: 0 }, cam: { value: new THREE.Vector3() }, moon: { value: moon }, y: { value: y }, shore: { value: z0 }, lit: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: `varying vec3 vW; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vW = vec3(position.x, p.y, p.z); gl_Position = projectionMatrix * viewMatrix * p; }`, fragmentShader: `
    varying vec3 vW; uniform float t, moon, y, shore, lit; uniform vec3 cam;
    float h(vec2 p){ p = mod(p, 517.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    const float K = 480.;
    void main(){
      float H = max(6., cam.y - y), D = max(1., cam.z - vW.z), row = H * K / D, ax = (vW.x - cam.x) / D;
      vec2 G = floor(vec2(ax * K, row)); row = G.y + .5; ax = (G.x + .5) / K; D = H * K / row; float X = (cam.x * .2 + ax * D) * K / D;   // back from the square pixel to the water
      float far0 = H * K / 760., near0 = H * K / max(1., cam.z - shore), k = clamp((row - far0) / (near0 - far0), 0., 1.);
      // three swells, long ones slow and short ones quick, all rolling towards the shore
      float a = n(vec2(X * .030 + t * .10, row * .34 - t * .55)), b = n(vec2(X * .075 - t * .16 + 7., row * .62 - t * .85)), c = n(vec2(X * .19 + t * .3, row * 1.0 - t * 1.1)), w = a * .46 + b * .34 + c * .2, set = n(vec2(X * .011 - t * .03, row * .11 - t * .12));
      vec3 col = mix(vec3(.50, .28, .56), vec3(.22, .20, .52), smoothstep(0., .22, k)); col = mix(col, vec3(.135, .165, .43), smoothstep(.12, .62, k)); col = mix(col, vec3(.10, .135, .37), smoothstep(.6, 1., k));
      col *= .86 + .30 * set; col = mix(col, col * .70, 1. - smoothstep(.34, .42, w)); col = mix(col, mix(vec3(.55, .42, .74), vec3(.30, .38, .80), smoothstep(0., .4, k)), smoothstep(.60, .65, w) * .5); col = mix(col, vec3(.62, .66, .98), step(.725, w) * (.2 + .45 * k));
      // the moon on the water: solid far out, breaking into dashes as it comes near
      float gw = mix(.030, .088, k) * (1. + .5 * (b - .5)), g = exp(-pow((ax - moon) / gw, 2.)), br = n(vec2(X * .11 + 3., row * .95 - t * 1.0)) * .6 + c * .4;
      col = mix(col, vec3(.98, .60, .70), smoothstep(.98 - g * .62, 1.02 - g * .62, br + .12) * min(1., g * 1.5) * .85); col = mix(col, vec3(1.12, .90, .90), step(1.04 - g * .66, br + .08) * step(.12, g)); col += vec3(.50, .20, .32) * g * .22;
      // glints, and the lamps of the quay in the near water
      col += vec3(.9, .8, 1.) * step(.9965, h(G + floor(t * 5.))) * step(.5, w) * .8; float q = step(.66, n(vec2(X * .085, 3.))) * smoothstep(.80, 1., k) * step(.47, n(vec2(X * .3, row * .8 - t * 1.4))); col += vec3(1.15, .58, .22) * q * .75 * lit;
      // surf
      float d = shore - vW.z, s1 = 2.2 + 2.4 * sin(t * .55 + n(vec2(vW.x * .05, 1.)) * 7.), s2 = 8. + 5. * fract(-t * .10 + n(vec2(vW.x * .03, 9.)) * 2.); float foam = step(abs(d - s1), 1.1) + step(abs(d - s2), .9) * step(.42, n(vec2(X * .12, t * .3))) + step(d, .9); col = mix(col, vec3(.86, .84, 1.), clamp(foam, 0., 1.) * .8);
      gl_FragColor = vec4(pow(max(col, 0.), vec3(2.1)), 1.);
    }` });
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, z0 - z1).rotateX(-Math.PI / 2), m); me.position.set(0, y, (z0 + z1) / 2); me.frustumCulled = false; return { mesh: me, u };
}
