// Where each joint lives in a pose array (derived from Cindy Pet; the tail has more joints so that it can coil).
var Oa = 18, // tail joints in a pose
  mt = 30, // tail segments in the simulation
  F0 = 0,
  V0 = 4,
  _0 = 8,
  q0 = 12,
  at = 16,
  H0 = 19,
  r0 = 27,
  z0 = 33,
  I0 = 41,
  g0 = 49,
  dt = 55,
  Y0 = dt + Oa * 3,
  MAX_VERTS = 14000,
  EYE_X = 12.6,
  EYE_Y = 7.4,
  EYE_Z = 6.6,
  EYE_R = 10.3,
  BALL = 12.9;
// Poses are written for a cat's build; the lizard is slighter all over, most of all at the neck.
var SLIM = { hip: 0.85, mid: 0.8, chest: 0.78, neck: 0.64, shoulder: 0.72, joint: 0.74, knee: 0.68 };
function We(e) {
  let a = new Float64Array(Y0);
  e = { ...e };
  for (let part in SLIM) e[part] = e[part].map((n, i, all) => (i === all.length - 1 ? n * SLIM[part] : n));
  for (let [t, n] of [
    [F0, e.hip],
    [V0, e.mid],
    [_0, e.chest],
    [q0, e.neck],
  ])
    a.set([0, ...n], t);
  a.set([0, ...e.head], at);
  for (let t of [0, 1]) {
    let n = t ? 1 : -1,
      r = (o, i) => {
        (a.set(i, o), (a[o] *= n));
      };
    (r(H0 + t * 4, e.shoulder),
      r(r0 + t * 3, e.paw),
      r(z0 + t * 4, e.joint),
      r(I0 + t * 4, e.knee),
      r(g0 + t * 3, e.foot));
  }
  return (e.tail.forEach((t, n) => a.set(t, dt + n * 3)), a);
}
