// Fewer drawings for each picture: what looks the same and never moves is drawn at once. This is what keeps a phone fast.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const plain = THREE.Material.prototype.onBeforeCompile;
// flat cut-out pictures (trees, bushes, grass) that share one image
export function fuse(g, live = []) {
  g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), by = new Map(), skip = new Set(live);
  g.traverse(o => { const m = o.material; if (!o.isMesh || o.isInstancedMesh || !o.customDepthMaterial || skip.has(o) || o.userData.live || o.userData.keep || o.renderOrder || o.children.length || !m.isMeshLambertMaterial || !m.map || m.transparent || m.side !== THREE.DoubleSide || m.onBeforeCompile !== plain || o.matrixWorld.determinant() < 0) return;
    const c = m.color, k = [m.map.uuid, m.emissiveMap?.uuid, c.r, c.g, c.b, m.emissive.getHex(), m.emissiveIntensity, m.alphaTest, o.castShadow, o.receiveShadow].join(), e = by.get(k) ?? { o, l: [], gone: [] }, q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.applyMatrix4(o.matrixWorld).applyMatrix4(inv); e.l.push(q); e.gone.push(o); by.set(k, e); });
  for (const { o, l, gone } of by.values()) { if (l.length < 2) continue; const n = new THREE.Mesh(mergeGeometries(l), o.material); n.castShadow = o.castShadow; n.receiveShadow = o.receiveShadow; n.customDepthMaterial = o.customDepthMaterial; n.customDistanceMaterial = o.customDistanceMaterial; gone.forEach(q => q.removeFromParent()); g.add(n); }
  return g;
}
// soft lights around lamps: one drawing for all of them. Gives back, for each, a handle that can still change its strength
export function halos(g, list) {
  if (!list.length) return []; g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), n = list.length, P = new Float32Array(n * 3), Z = new Float32Array(n * 2), C = new Float32Array(n * 4), v = new THREE.Vector3(), q = new THREE.PlaneGeometry(1, 1), b = new THREE.InstancedBufferGeometry(); b.index = q.index; b.setAttribute('position', q.attributes.position); b.setAttribute('uv', q.attributes.uv);
  list.forEach((s, i) => { v.setFromMatrixPosition(s.matrixWorld).applyMatrix4(inv); P.set([v.x, v.y, v.z], i * 3); Z.set([s.scale.x, s.scale.y], i * 2); const c = s.material.color; C.set([c.r, c.g, c.b, s.material.opacity], i * 4); s.removeFromParent(); });
  b.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 3)); b.setAttribute('aZ', new THREE.InstancedBufferAttribute(Z, 2)); const A = new THREE.InstancedBufferAttribute(C, 4); b.setAttribute('aC', A); b.instanceCount = n;
  const m = new THREE.Mesh(b, new THREE.ShaderMaterial({ uniforms: { map: { value: list[0].material.map } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec3 aP; attribute vec2 aZ; attribute vec4 aC; varying vec2 u; varying vec4 c; void main(){ u = uv; c = aC; vec4 p = modelViewMatrix * vec4(aP, 1.); p.xy += position.xy * aZ; gl_Position = projectionMatrix * p; }', fragmentShader: 'uniform sampler2D map; varying vec2 u; varying vec4 c; void main(){ vec4 t = texture2D(map, u); gl_FragColor = vec4(t.rgb * c.rgb, t.a * c.a); }' }));
  m.frustumCulled = false; m.userData.live = m.userData.keep = 1; g.add(m); return list.map((s, i) => ({ still: 1, position: v, material: { set opacity(k) { if (C[i * 4 + 3] !== k) { C[i * 4 + 3] = k; A.needsUpdate = true; } } } }));
}
