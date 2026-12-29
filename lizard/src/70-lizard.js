// The lizard itself: head and its spike, coiling tail, proportions, poses and colours.
var MAT = { body: 0, face: 1, spike: 2, leg: 3, tail: 4, tongue: 13 };

// A cone with a closed root and a soft point: the spike.
var thorn = wt(8, 9, ([x, y, z]) => {
  let t = (y + 1) / 2,
    round = Math.sqrt(Math.max(1e-6, 1 - y * y)),
    r = Math.min(round * 1.7, (1 - t) * 1.1 + 0.06 * round) / round;
  return [x * r, t, z * r];
});

// Head in its own space: x across, y up, z towards the viewer. Mostly two eyeballs; the skull is a small wedge that holds them.
var skullShell = wt(30, 44, (e) => {
    let k = (Math.abs(e[0]) ** 2.4 + Math.abs(e[1]) ** 2.4 + Math.abs(e[2]) ** 2.4) ** (-1 / 2.4),
      [x, y, z] = [e[0] * k, e[1] * k, e[2] * k],
      wide = 1 - 0.05 * p0(-0.5, -1, y) - 0.1 * p0(0.1, 1, y),
      snout = Math.max(0, z) ** 0.8 * Math.exp(-((x / 0.5) ** 2) - ((y + 0.55) / 0.42) ** 2) * 6;
    return [x * 24.2 * wide, -3.4 + (y > 0 ? y * 13 : y * 12.4), z * 14 * (1 - 0.42 * p0(-0.1, 0.8, y)) + snout];
  }),
  // They share the face's coordinates, so the face paints across them.
  socketShell = (side) => wt(20, 30, ([x, y, z]) => [side * EYE_X + x * BALL, EYE_Y + y * BALL, EYE_Z + z * BALL]);

// One spike behind the head; the back is smooth.
var crownSpikes = [{ at: [0, -1, -11.5], tip: [0, 4.6, -24], r: 5 }];

// The tail in its own plane: u runs backwards from the body, v up. It leaves the rump, bends up and rolls into a spiral.
// heading: where it sets off; base: straight-ish length; rise: turn before the spiral; turns, r0, r1: the spiral.
function tailCurve({ y, z, heading = -14, base = 16, rise = 62, bend = 20, turns = 1.12, r0: outer = 10.4, r1: inner = 3.6, x = 0, out = 13 }) {
  let path = [[0, 0]],
    angle = heading * te,
    u = 0,
    v = 0,
    step = 0.5,
    go = (length, turn) => {
      let n = Math.max(1, Math.round(length / step));
      for (let i = 0; i < n; i++) {
        ((angle += (typeof turn == "function" ? turn(i / n) : turn) * step),
          (u += Math.cos(angle) * step),
          (v += Math.sin(angle) * step),
          path.push([u, v]));
      }
    };
  (go(base, (-heading * te) / Math.max(1, base)), go(bend, (rise * te) / bend));
  let total = turns * 2 * Math.PI,
    length = (total * (outer + inner)) / 2;
  go(length, (t) => {
    // Radius falls evenly with the angle, so the coil stays open all the way in.
    let r = Math.sqrt(outer * outer + (inner * inner - outer * outer) * t);
    return 1 / r;
  });
  // Joints are packed more closely where the curve is tight.
  let weight = [0];
  for (let i = 1; i < path.length; i++) {
    let s = i / path.length;
    weight.push(weight[i - 1] + 1 + 1.5 * p0(0.35, 1, s));
  }
  let end = weight.at(-1);
  return Array.from({ length: Oa }, (_, i) => {
    let goal = (end * i) / (Oa - 1),
      j = weight.findIndex((w) => w >= goal),
      [pu, pv] = path[Math.max(0, j)];
    return [x + out * p0(0.45, 1, i / (Oa - 1)), y + pv, z - pu];
  });
}
// The coil is meant to be seen, so the tail swings to the side sooner than the body turns.
var tailYaw = (yaw) => yaw + 40 * te * Math.sin(2 * yaw);

var sitTail = tailCurve({ y: 9, z: -21, heading: -28, base: 19, rise: 78, bend: 24 }),
  highTail = tailCurve({ y: 22, z: -25, heading: 6, base: 12, rise: 66, bend: 24 }),
  raisedTail = tailCurve({ y: 9, z: -21, heading: -20, base: 15, rise: 88, bend: 34, turns: 1.35, r0: 11.4 }),
  // Lying on its back the body faces the viewer, so this one is laid out across the screen instead.
  sideTail = tailCurve({ y: 6, z: 0, heading: 0, base: 12, rise: 70, bend: 22 }).map(([, y, z]) => [30 - z * 0.92, y - 3, -8]);

// Lying on its back: the upright torso is tipped over, the tail is given as it should look.
function tipped(e) {
  let a = We(e),
    t = Math.sin(78 * te),
    n = Math.cos(78 * te);
  for (let o of [F0, V0, _0, q0, at, ...[0, 1].flatMap((i) => [H0 + i * 4, r0 + i * 3, z0 + i * 4, I0 + i * 4, g0 + i * 3])]) {
    let i = a[o],
      l = a[o + 1];
    ((a[o] = i * n - l * t + 17), (a[o + 1] = i * t + l * n + 14.5));
  }
  return a;
}

var lizardPoses = {
  sit: We({
    hip: [13.4, -13, 13.6],
    mid: [21, -7, 12.4],
    chest: [25.5, 2, 10.8],
    neck: [34, 5.5, 8.6],
    head: [44.5, 9],
    shoulder: [7.4, 23, 5.4, 4.9],
    paw: [9.6, 2, 15],
    joint: [8.6, 12, -9, 8.8],
    knee: [17, 10.4, -1, 6.4],
    foot: [17.4, 2.2, 8.6],
    tail: sitTail,
  }),
  stand: We({
    hip: [21, -15, 11.4],
    mid: [23, -5, 11],
    chest: [24, 7, 10.4],
    neck: [32.5, 13, 8.4],
    head: [43.5, 17],
    shoulder: [7.4, 21, 8.6, 4.9],
    paw: [10.6, 2, 13.6],
    joint: [7.6, 18.6, -15, 7.4],
    knee: [14.6, 12, -12, 5.2],
    foot: [13.4, 2.1, -15],
    tail: highTail,
  }),
  crouch: We({
    hip: [13, -15, 12.8],
    mid: [15, -4, 12],
    chest: [13.5, 8, 10.6],
    neck: [21, 14, 8.6],
    head: [31.5, 18],
    shoulder: [8.6, 14, 9, 4.9],
    paw: [12.4, 2, 17],
    joint: [9, 12, -13, 8.6],
    knee: [18, 9.6, -7, 5.8],
    foot: [17, 2.1, -5],
    tail: tailCurve({ y: 8, z: -23, heading: -20, base: 16, rise: 74, bend: 24 }),
  }),
  catch: We({
    hip: [13.4, -13, 13.6],
    mid: [20.5, -6.5, 12.4],
    chest: [24, 3, 10.8],
    neck: [32, 7, 8.6],
    head: [42.5, 11],
    shoulder: [7.4, 21, 7.4, 4.9],
    paw: [8, 11, 26],
    joint: [8.6, 12, -9, 8.8],
    knee: [17, 10.4, -1, 6.4],
    foot: [17.4, 2.2, 8.6],
    tail: sitTail,
  }),
  bow: We({
    hip: [24, -17, 11.4],
    mid: [19, -6, 11],
    chest: [11.8, 8, 10.2],
    neck: [16.5, 15.5, 8.2],
    head: [26.5, 21.5],
    shoulder: [8.4, 12, 10.4, 4.8],
    paw: [12, 2, 27],
    joint: [7.8, 22, -17, 7.4],
    knee: [15, 13.4, -14, 5.2],
    foot: [13.8, 2.1, -18],
    tail: tailCurve({ y: 25, z: -27, heading: 14, base: 12, rise: 64, bend: 24 }),
  }),
  peer: We({
    hip: [14, -17, 12.8],
    mid: [14.4, -6, 12],
    chest: [12.4, 7, 10.4],
    neck: [16, 15.6, 8.6],
    head: [23, 24],
    shoulder: [8.6, 12, 10, 4.8],
    paw: [12.4, 2, 23],
    joint: [9.2, 12, -15, 8.6],
    knee: [18.4, 9.4, -9, 5.8],
    foot: [17.6, 2.1, -6],
    tail: tailCurve({ y: 8, z: -25, heading: -18, base: 16, rise: 76, bend: 26 }),
  }),
  // Upright on its hind legs, hands together.
  ask: We({
    hip: [20, -11, 12.4],
    mid: [28, -7.6, 11.4],
    chest: [36.5, -2.4, 10],
    neck: [45, 1, 8.2],
    head: [55.5, 4.4],
    shoulder: [7.6, 33.5, 2, 4.8],
    paw: [5.6, 25, 15.5],
    joint: [8.4, 17, -8.6, 8.2],
    knee: [14.6, 11.6, 1, 5.8],
    foot: [13, 2.2, 5],
    tail: tailCurve({ y: 12, z: -19, heading: -24, base: 18, rise: 82, bend: 26 }),
  }),
  mope: We({
    hip: [11.4, -16, 12.8],
    mid: [12.4, -5, 12],
    chest: [10.8, 7.6, 10.2],
    neck: [12.6, 15, 8.4],
    head: [18.6, 23],
    shoulder: [9, 9.4, 11, 4.8],
    paw: [14, 1.7, 25],
    joint: [10, 10, -14, 8.6],
    knee: [19, 7.6, -7, 5.8],
    foot: [18.6, 2, 1],
    // Unrolled and flat on the ground.
    tail: tailCurve({ y: 7, z: -24, heading: -16, base: 26, rise: 30, bend: 18, turns: 0.72, r0: 9.4, r1: 5 }),
  }),
  belly: tipped({
    hip: [-4, 0, 12.8],
    mid: [9, -2, 12.4],
    chest: [21, -1, 10.6],
    neck: [31, 2, 8.6],
    head: [42, 7],
    shoulder: [8.6, 21, 4, 4.9],
    paw: [18.4, 22, 14],
    joint: [8.4, -3, 3, 8.2],
    knee: [18, -4, 9, 5.6],
    foot: [20.4, -14, 15],
    tail: sideTail,
  }),
  hug: tipped({
    hip: [-2, -1, 12.8],
    mid: [10, -4.6, 12.2],
    chest: [21, -2, 10.6],
    neck: [30, 3, 8.6],
    head: [40.5, 8.6],
    shoulder: [8.6, 21, 6, 4.9],
    paw: [6, 16, 25],
    joint: [8.4, -2, 4, 8.2],
    knee: [16.4, 2, 13, 5.8],
    foot: [10, -5, 23],
    tail: sideTail,
  }),
  sleep: We({
    hip: [12, -16, 13.4],
    mid: [14.4, -5, 12.8],
    chest: [12, 7, 10.8],
    neck: [13.4, 14.4, 8.8],
    head: [18.6, 21.5],
    shoulder: [9, 9.6, 11, 4.8],
    paw: [12.6, 1.7, 22],
    joint: [9.8, 10.6, -14, 8.8],
    knee: [18.6, 8, -7, 5.8],
    foot: [18, 2, 1.6],
    // Rolled up tight next to it.
    tail: tailCurve({ y: 7, z: -24, heading: -16, base: 17, rise: 66, bend: 18, turns: 1.6, r0: 11, r1: 2.4 }),
  }),
  held: We({
    hip: [-7, 1, 11],
    mid: [8, -2, 10.4],
    chest: [23.5, -1, 10],
    neck: [33.5, 2, 8.4],
    head: [44, 7.6],
    shoulder: [8, 24.5, 4, 4.9],
    paw: [13.4, 6.5, 12.5],
    joint: [7, -9, 1, 7.6],
    knee: [13, -16, 5, 5.2],
    foot: [12.4, -26, 5],
    tail: tailCurve({ y: -13, z: -7, heading: -78, base: 14, rise: 96, bend: 20, turns: 1.3, r0: 10.6 }),
  }),
  fall: We({
    hip: [17, -13, 11.6],
    mid: [22, -5, 11],
    chest: [23.5, 6, 10.4],
    neck: [31.5, 11, 8.4],
    head: [42, 14],
    shoulder: [8.6, 20, 7.6, 4.9],
    paw: [17.4, 4, 17],
    joint: [8.4, 15, -13, 7.8],
    knee: [16.6, 9, -9, 5.4],
    foot: [18.4, -1, -9],
    tail: tailCurve({ y: 17, z: -22, heading: 34, base: 14, rise: 66, bend: 22 }),
  }),
  // Climbing down backwards, hands high: seen from behind.
  grip: We({
    hip: [2, -2, 11.8],
    mid: [16, -3, 11],
    chest: [30, 0, 10.4],
    neck: [40, 3, 8.6],
    head: [50, 4],
    shoulder: [9, 35.6, 4, 5],
    paw: [18, 66, 13],
    joint: [8.6, 1, -1, 8],
    knee: [18, -1, 6, 5.6],
    foot: [18.6, -12, 13],
    tail: tailCurve({ y: -4, z: -11, heading: -64, base: 15, rise: 92, bend: 20, turns: 1.3, r0: 10.6 }),
  }),
};

// Colours for one lizard. The rim that sets it off from the chat, and its light and dark versions, are Cindy Pet's.
function lizardLook({ skin, pattern }, dark) {
  let [base, spots, belly, spikes, lids] = SKINS[skin],
    c = Ue(base),
    [N, O, we] = (dark ? ["#91c5e3", "#847888", "#efa397"] : ["#7891ad", "#5e555e", "#ac7b78"]).map(Ue);
  return {
    fur: Ue(spots),
    coat: {
      uPal: [
        c,
        Ue(belly),
        Ue(spots),
        Ue(spikes),
        Ue(lids),
        ...["#d83a43", "#d83a43", "#cf4d3c", "#8b67bd", "#e3e6ec", "#6b7280", "#bb98db"].map(Ue),
        Ue("#4a2432"),
        Ue("#d97a8c"),
      ].flat(),
      uPattern: PATTERNS.indexOf(pattern),
      uEye: Ue("#fffdf5"),
      uPupil: Ue("#17151a"),
      uShade: 0.83,
      uSheen: 0.02,
    },
    edge: { uRimA: N, uRimB: O, uRimC: we, uLine: Ia(c, Ue("#19171e"), 0.62) },
  };
}

var lizard = {
  look: lizardLook,
  shader: "#define LIZARD\n",
  poses: lizardPoses,
  moves: lizardMoves,
  climbs: !0,
  arch: 0.5,
  size: 1.04,
  hand: 3.7,
  wrist: 2.6,
  skull: [
    { shell: skullShell, mat: MAT.face },
    { shell: socketShell(-1), mat: MAT.face },
    { shell: socketShell(1), mat: MAT.face },
  ],
  // What answers to a touch where a cat has its ears: the top of either eye.
  ear: {
    root: [16, 8],
    swing: 0.55,
    crown: crownSpikes,
    hit: (x, y, side, yaw) => Math.hypot(x - side * EYE_X * Math.cos(yaw), y - EYE_Y) < 15 && y > 11,
  },
  tail: {
    raised: raisedTail,
    long: [104, 90],
    radius: (e) => 5.6 * (1 - e) ** 2.6 + 2.15 - 0.55 * e,
  },
  // Cindy Pet's moods, spread over a much bigger eye: how far the lids are from the middle, and slit to disc.
  eye: ([r, up, low, open, wide, tall]) => {
    let full = p0(2.3, 3.8, wide);
    return [r, (13 + (up - 7.8) * 2.8) / 1.12, (13 + (low - 7.8) * 2) / 1.12, open, (1.75 + 6.1 * full) / 1.14, (5.1 + 3.1 * full + (tall - 3.2) * 0.4) / 1.14];
  },
};
