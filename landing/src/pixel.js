// Marks solid things (houses, castle, rock, boats) so that the lens draws them as true pixels. The mark travels in the picture's alpha.
export function pixelize(m) {
  if (m.userData.px) return m; m.userData.px = 1; const f = m.onBeforeCompile, k = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a = 64.;'); }; m.customProgramCacheKey = () => 'px' + k; m.needsUpdate = true; return m;
}
export const pixelizeAll = g => g.traverse(o => { const m = o.material; if (o.isMesh && m && !Array.isArray(m) && m.isMeshLambertMaterial && !m.alphaTest && !m.transparent && !o.customDepthMaterial) pixelize(m); });
