/* v2/app/lab/sky1/plane-model.js (G-HOVER, Sky Command): his plane is the model of the plane he earned, not a repaint.
   Red Mail Plane: game-plane-2.glb (the first approved plane). Blue Sea Hawk: game-plane-hawk.glb (floats). Silver Storm Wing:
   game-plane-storm.glb (low swept wing, 3-blade prop). Gold Commander: game-plane-gold.glb (twin booms). All four are metres, face +z,
   wheels or floats touch y = 0, with a separate "prop" node at the hub (built by tools/game-art/models.js, handoff
   docs/v2-all/handoffs/sky-civilian-planes/README.md).
   One scale for all four (the red plane's 9.8 m wing = 6.5 game units), so a smaller plane looks smaller; the prop spins on its own hub. */
export const PLANE_FILE = { mail: 'game-plane-2', hawk: 'game-plane-hawk', storm: 'game-plane-storm', gold: 'game-plane-gold' };
/* REV-SKY-AV MUST-1: the build copies only model paths written out in full, so each earned plane's file is named here whole */
export const PLANE_URL = { mail: '/models/game-plane-2.glb', hawk: '/models/game-plane-hawk.glb', storm: '/models/game-plane-storm.glb', gold: '/models/game-plane-gold.glb' };
export const PLANE_SCALE = 6.5 / 9.8;
/* wrap the loaded model: a group whose origin is the plane's middle (it banks and pitches round its own middle);
   returns { g, prop, wheel } where wheel is how far below that middle the wheels or floats touch */
export function mountPlane(THREE, src, scale = PLANE_SCALE) {   /* scale: Valley and Relief use PLANE_SCALE; the race uses 3.4 / 9.8 (its red plane is 3.4 wide) */
  const g = new THREE.Group(); src.scale.setScalar(scale); src.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(src), mid = b.getCenter(new THREE.Vector3());
  src.position.y = -mid.y; g.add(src); g.rotation.order = 'YXZ';
  let prop = null; src.traverse((o) => { if (o.name === 'prop') prop = o; });
  const sz = b.getSize(new THREE.Vector3());
  return { g, prop, wheel: b.min.y - mid.y, size: Math.max(sz.x, sz.z) };
}
