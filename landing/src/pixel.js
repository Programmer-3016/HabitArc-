// Marks solid things (houses, castle, rock, boats) so that the lens draws them as true pixels. The mark travels in the picture's alpha.
export function pixelize(m) {
  if (m.userData.px) return m; m.userData.px = 1; const f = m.onBeforeCompile, k = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a = 64.;'); }; m.customProgramCacheKey = () => 'px' + k; m.needsUpdate = true; return m;
}
export const MOONLIT = { value: 1 };
export function belong(m, { lo = .16, hi = 1.05, dx = 1 / 896, dy = 1 / 1000, foot = 0, tall = 1 } = {}) {
  m.onBeforeCompile = s => { s.uniforms.uMoonlit = MOONLIT; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uMoonlit;').replace('#include <opaque_fragment>', `
    vec3 fL = min(max(outgoingLight, diffuseColor.rgb * ${lo.toFixed(3)}), diffuseColor.rgb * ${hi.toFixed(3)}); float fl = dot(fL, vec3(.3, .59, .11));
    fL = mix(fL, fl * vec3(.98, .84, 1.42), .26);
    float eg = 1. - texture2D(map, vMapUv + vec2(${(-dx).toFixed(6)}, 0.)).a * texture2D(map, vMapUv + vec2(0., ${dy.toFixed(6)})).a; fL += eg * vec3(.10, .11, .26) * uMoonlit;
    outgoingLight = max(fL, vec3(.010, .007, .030));
    #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'fig' + [lo, hi, dx, dy]; return m;
}
export const pixelizeAll = g => g.traverse(o => { const m = o.material; if (o.isMesh && m && !Array.isArray(m) && m.isMeshLambertMaterial && !m.alphaTest && !m.transparent && !o.customDepthMaterial) pixelize(m); });
