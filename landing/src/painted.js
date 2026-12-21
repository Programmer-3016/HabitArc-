// Pieces cut from our own painted scenes (promo/pixel-art/cutouts.py), given depth so they stand in the world instead of hanging in it.
import * as THREE from 'three';
import { texOf, glow } from './px.js';
import { sakuraKit } from './sakura.js';
import { keep } from './keep.js';

// a glow that stays flat against the wall it lights, so it never cuts through it
export const flat = q => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: q.material.map, color: q.material.color, transparent: true, opacity: q.material.opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.scale.copy(q.scale); return m; };
export const card = (tex, w, h, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), new THREE.MeshBasicMaterial({ map: tex, transparent: !!o.soft, alphaTest: o.soft ? .02 : .5, fog: o.fog ?? true, color: new THREE.Color().setScalar(o.k ?? 1), side: THREE.DoubleSide })); return m; };

export function painted(A) {   // A: trees, great, greatLit, gate, gateLit, brazier
  const sakura = sakuraKit(A.trees);
  // the great castle, solid all round; its windows wake from the bottom up as level runs from 0 to 1
  function great(h, o = {}) {
    const g = new THREE.Group(), K = keep(h, { fog: o.fog ?? true }), hw = glow('#ff9a52', h * 1.5, .5); hw.position.set(0, h * .5, -h * .42); g.add(hw, K); g.userData.keep = K;
    g.userData.set = (k, t = 0) => { K.userData.set(k, t); hw.visible = k > .02; hw.material.opacity = k * .55; }; g.userData.set(0); g.userData.h = h; return g;
  }
  const farCastle = h => great(h);
  return { sakura, great, farCastle, A, texOf };
}
