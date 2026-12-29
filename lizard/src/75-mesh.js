// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
function wt(e, a, t = (n) => n) {
  let n = (i, l) => {
      let f = (l / a) * Math.PI * 2,
        S = (i / e) * Math.PI;
      return t([Math.sin(S) * Math.sin(f), Math.cos(S), Math.sin(S) * Math.cos(f)]);
    },
    r = [];
  for (let i = 0; i <= e; i++)
    for (let l = 0; l <= a; l++) {
      let f = ke(i, 0.03, e - 0.03),
        S = n(f, l);
      r.push(...S, ...yt(ut(ye(n(f + 0.03 / 2, l), S, -1), ye(n(f, l + 0.03 / 2), S, -1))));
    }
  return { data: Float32Array.from(r), rows: e + 1, columns: a + 1 };
}
var ls = 0,
  cs = 2,
  Da = 3,
  us = 4,
  ps = 5,
  Yn = 7,
  Xn = 8,
  ms = 10,
  ds = 11,
  fs = 9,
  Et = wt(9, 14),
  Qn = (...e) => e.map((a) => [Math.sin(a * te), Math.max(0.001, Math.cos(a * te))]),
  $n = Qn(25, 55, 90),
  Zn = Qn(12, 24, 36, 48, 60, 75, 90),
  gs = {},
  bs = (e) =>
    (gs[e] ??= Array.from({ length: e + 1 }, (a, t) => [
      Math.cos((t / e) * Math.PI * 2),
      Math.sin((t / e) * Math.PI * 2),
    ]));
function Jn(e) {
  let a = (t, n) => t.map((r, o) => 2 * r - n[o]);
  return [a(e[0], e[1]), ...e, a(e.at(-1), e.at(-2))];
}
function Ba(e, a, t, n, r, o) {
  let [i, l, f, S] = [e[a], e[a + 1], e[a + 2], e[a + 3]],
    B = (G) => t * i[G] + n * l[G] + r * f[G] + o * S[G];
  return [B(0), B(1), B(2), B(3)];
}
function ys(e, a) {
  let t = ut(e, a),
    n = L0(t),
    r = j0(e, a),
    o = Math.atan2(n, r);
  return n < 0.05 && r < 0 ? ((t[2] += 0.05), Oe(t, o / L0(t))) : n > 1e-6 ? Oe(t, o / n) : t;
}
function Ct(e) {
  let a = Math.sin(e),
    t = Math.cos(e);
  return (n, r, o) => [t * n + a * o, r, t * o - a * n];
}
var Ze = (e, a = 0) => [e[a], e[a + 1], e[a + 2]];
function Va(e) {
  let a = new Float32Array(MAX_VERTS * 11),
    t = 0,
    n = [],
    r = "",
    o = new Uint16Array(0),
    i = [],
    l = [],
    f = 0,
    S = { x: 1, v: 0 },
    B = null;
  function G(m, h, v, y, b, L, w, g, H, A, J) {
    let _ = t++ * 11;
    ((a[_] = m),
      (a[_ + 1] = h),
      (a[_ + 2] = v),
      (a[_ + 3] = y),
      (a[_ + 4] = b),
      (a[_ + 5] = L),
      (a[_ + 6] = w),
      (a[_ + 7] = g),
      (a[_ + 8] = H),
      (a[_ + 9] = A),
      (a[_ + 10] = J));
  }
  function N(m, h, v, y, b, L = 0, w = 1, g = $n) {
    let H = Jn(m),
      A = m.length - 1,
      J = bs(v);
    for (let _ = -g.length; _ <= h + g.length; _++) {
      let re = ke(_ / h, 0, 1),
        U = Math.min(A - 1, Math.floor(re * A)),
        Y = re * A - U,
        I = Y * Y,
        K = I * Y,
        oe = Ba(H, U, -0.5 * K + I - 0.5 * Y, 1.5 * K - 2.5 * I + 1, -1.5 * K + 2 * I + 0.5 * Y, 0.5 * K - 0.5 * I),
        de = Ba(H, U, -1.5 * I + 2 * Y - 0.5, 4.5 * I - 5 * Y, -4.5 * I + 4 * Y + 0.5, 1.5 * I - Y),
        W = L0(Ze(de)) || 1,
        X = Oe(Ze(de), 1 / W);
      ((b = ye(b, X, -j0(b, X))), (b = yt(L0(b) < 0.001 ? [X[1], X[2], X[0]] : b)));
      let [le, he, me] = X,
        [Le, Ne, ve] = b,
        [Ae, M, V] = ut(X, b),
        T = _ < 0 ? -_ : _ - h,
        [$, ie] = T > 0 ? g[T - 1] : [0, 1],
        fe = _ < 0 ? -$ : $,
        Pe = Math.max(0.05, oe[3]),
        Te = ie * Pe,
        ze = fe * Pe,
        Ve = T > 0 ? fe / ie : -de[3] / W;
      for (let [Me, qe] of J) {
        let o0 = Me * w,
          Je = Me / w,
          Qe = Le * Je + Ae * qe + le * Ve,
          l0 = Ne * Je + M * qe + he * Ve,
          ce = ve * Je + V * qe + me * Ve,
          ae = 1 / (Math.sqrt(Qe * Qe + l0 * l0 + ce * ce) || 1);
        G(
          oe[0] + (Le * o0 + Ae * qe) * Te + le * ze,
          oe[1] + (Ne * o0 + M * qe) * Te + he * ze,
          oe[2] + (ve * o0 + V * qe) * Te + me * ze,
          Qe * ae,
          l0 * ae,
          ce * ae,
          re,
          qe,
          Me,
          y,
          L,
        );
      }
    }
    n.push([h + 1 + 2 * g.length, v + 1]);
  }
  // A spike from a to its tip; r is half its width, thin across its own plane.
  function spike(a, tip, r, side, mat = cs) {
    let axis = ye(tip, a, -1),
      across = yt(ye(side, axis, -j0(side, axis) / j0(axis, axis))),
      front = yt(ut(across, axis));
    O(thorn, a, Oe(across, r * 0.62), axis, Oe(front, r), mat, 1);
  }
  function O({ data: m, rows: h, columns: v }, y, b, L, w, g, H = 0, A) {
    let J = 1 / j0(b, b),
      _ = 1 / j0(L, L),
      re = 1 / j0(w, w);
    for (let U = 0; U < m.length; U += 6) {
      let Y = m[U],
        I = m[U + 1],
        K = m[U + 2],
        oe = m[U + 3] * J,
        de = m[U + 4] * _,
        W = m[U + 5] * re,
        X = b[0] * oe + L[0] * de + w[0] * W,
        le = b[1] * oe + L[1] * de + w[1] * W,
        he = b[2] * oe + L[2] * de + w[2] * W,
        me = 1 / Math.sqrt(X * X + le * le + he * he);
      G(
        y[0] + b[0] * Y + L[0] * I + w[0] * K,
        y[1] + b[1] * Y + L[1] * I + w[1] * K,
        y[2] + b[2] * Y + L[2] * I + w[2] * K,
        X * me,
        le * me,
        he * me,
        A ?? Y,
        I,
        K,
        g,
        H,
      );
    }
    n.push([h, v]);
  }
  function we(m, h, v, y, b) {
    let L = Math.min(1.1, Math.max(0, y) * 0.03 + v * 0.9),
      w = Math.cos(L),
      g = Math.sin(L),
      H = Ct(h),
      A = H(1, 0, 0),
      J = H(0, w, -g),
      _ = H(0, g, w),
      size = e.hand,
      re = ye(m, H(0, 0.2, 0.9));
    O(Et, re, Oe(A, size * 0.82), Oe(J, size * 0.66), Oe(_, size * 0.9), Da, 1, b);
    // Toes fan out, a little wider when the hand opens.
    for (let toe of [-1, 0, 1]) {
      let a = toe * (0.78 + v * 0.25),
        dir = ye(Oe(_, Math.cos(a)), A, Math.sin(a)),
        side = ye(Oe(A, Math.cos(a)), _, -Math.sin(a));
      O(Et, ye(ye(re, dir, size * 1.25), J, -0.4), Oe(side, size * 0.42), Oe(J, size * 0.42), Oe(dir, size * 1.1), Da, 1, b);
    }
  }
  function R(m, h, v, y) {
    let b = Jn(m),
      L = m.length - 1,
      w = [],
      g = [0],
      H = !i.length || v <= 0;
    for (let K = 0; K <= 64; K++) {
      let oe = (K / 64) * L,
        de = Math.min(L - 1, Math.floor(oe)),
        W = oe - de,
        X = 1 - W;
      (w.push(
        Ze(
          Ba(
            b,
            de,
            (X * X * X) / 6,
            (3 * W * W * W - 6 * W * W + 4) / 6,
            (-3 * W * W * W + 3 * W * W + 3 * W + 1) / 6,
            (W * W * W) / 6,
          ),
        ),
      ),
        K && g.push(g[K - 1] + L0(ye(w[K], w[K - 1], -1))));
    }
    let A = w[0],
      J = 0,
      _ = Array.from({ length: mt }, (K, oe) => {
        let de = (g[64] * (oe + 1)) / mt;
        for (; J < 63 && g[J + 1] < de;) J++;
        let W = et(w[J], w[J + 1], Math.min(1, (de - g[J]) / Math.max(1e-6, g[J + 1] - g[J]))),
          X = yt(ye(W, A, -1));
        return ((A = W), X);
      }),
      re = e.tail.long[y > 0.5 ? 1 : 0];
    f = H ? re : f + (re - f) * (1 - Math.exp(-v / 0.14));
    let U = 0;
    if (H) ((i = _), (l = _.map(() => [0, 0, 0])));
    else {
      let K = Math.max(1, Math.ceil(v / 0.008)),
        oe = v / K,
        de = (W, X) => et(W[Math.max(0, X - 1)], W[Math.min(mt - 1, X + 1)], 0.5);
      l = l.map((W, X) => ye(W, ut(i[X], [-h.x * 0.3, -h.y * 0.3, 0]), X / (mt - 1)));
      for (let W = 1; W <= K; W++) {
        let X = i.map((le, he) => ys(le, _[he]));
        for (let le = 0; le < mt; le++) {
          let he = le / (mt - 1),
            me = (27 - 14 * he) * (1 - y * 0.3),
            Le = 0.66 - 0.12 * he,
            Ne = et(X[le], de(X, le), 0.5),
            ve = ye(de(l, le), l[le], -1),
            Ae = ye(ye(Oe(l[le], 1 - 2 * Le * me * oe), Ne, me * me * oe), ve, 26 * oe),
            M = L0(Ae);
          ((l[le] = M > 24 ? Oe(Ae, 24 / M) : Ae),
            (i[le] = yt(ye(i[le], ut(l[le], i[le]), oe))),
            W === K && (U = Math.max(U, M * 2.2, L0(Ne) * 16)));
        }
      }
    }
    let Y = w[0],
      I = [Y, ...i.map((K) => (Y = ye(Y, K, f / mt)))];
    N(
        I.map(([K, oe, de], W) => {
          let X = W / mt,
            le = -34 + de * 0.158 - oe;
          return [K, le > 0 ? oe + le - 12.5 * (1 - Math.exp(-le / 12.5)) : oe, de, e.tail.radius(X)];
        }),
        78,
        12,
        us,
        [0, 1, 0.02],
      );
    return { energy: U, points: I };
  }
  function Se(m, h, v, y) {
    if (!B || y <= 0) S = { x: 1, v: 0 };
    else {
      S.v -= Math.abs(m - B.yaw) * 5 + Math.abs(v - B.roll) * 3 + Math.max(0, B.y - h) * 0.5;
      let b = Math.max(1, Math.ceil(y / 0.008)),
        L = y / b;
      for (let w = 0; w < b; w++) ((S.v += ((1 - S.x) * 190 - S.v * 9) * L), (S.x = ke(S.x + S.v * L, 0, 1.2)));
    }
    return ((B = { yaw: m, y: h, roll: v }), Math.max(Math.abs(S.v) * 3, Math.abs(1 - S.x) * 20));
  }
  function Re(m, h, v, y, b, L, w, { bell: g, bow: H, scarf: A }) {
    let _ = et(Ze(v), Ze(y), 0.22),
      re = yt(ye(Ze(y), Ze(v), -1)),
      U = Ct(b + ke(L - b, -0.7, 0.7) * 0.4),
      Y = U(1, 0, 0),
      I = U(0, 1, 0),
      K = U(0, 0, 1),
      oe = [K[0] * Math.cos(w), K[0] * Math.sin(w), K[2]],
      de = yt(ye(oe, re, -j0(oe, re))),
      W = ut(re, de),
      X = v[3] * (1 - 0.22) + y[3] * 0.22 + (h === 3 ? 0.6 : 0.2),
      le = (me, Le, Ne = 0) => ye(ye(ye(_, W, Math.sin(me) * Le), de, Math.cos(me) * Le), re, Ne);
    N(
      Array.from({ length: 13 }, (me, Le) => [...le((Le / 12) * Math.PI * 2 + Math.PI, X), h === 3 ? 3.5 : 2.3]),
      36,
      8,
      [ps, Xn, Yn][h - 1],
      re,
    );
    let he = le(0, X + 1.4, -1.6);
    if (h === 1) {
      let me = ye(he, U(Math.sin(g) * 4.4, -Math.cos(g) * 3.4, 1.2));
      ((me[1] = Math.max(me[1], m + 3.9)),
        O(Et, me, Oe(Y, 3.9), Oe(I, 3.9), Oe(K, 3.9), fs),
        O(Et, ye(me, U(0, -1.1, 2.7)), Oe(Y, 1.3), Oe(I, 1.3), Oe(K, 1.4), ms));
    } else if (h === 2) {
      for (let me of [-1, 1]) {
        let Le = Math.sin(0.34 * me),
          Ne = Math.cos(0.34 * me),
          ve = 4.8 * (1 + H);
        O(Et, ye(he, U(me * 6.4, -0.6, 1.4)), U(6.6 * Ne, 6.6 * Le, 0), U(-ve * Le, ve * Ne, 0), Oe(K, 2.6), ds);
      }
      O(Et, ye(he, U(0, -0.6, 2.2)), Oe(Y, 2.8), Oe(I, 2.8), Oe(K, 2.6), Xn);
    } else {
      let me = le(0.55, X + 1.2, -1);
      N(
        [0, 1, 2, 3].map((Le) => [
          ...ye(ye(me, U(Math.sin(A) * 5.2, -Math.cos(A) * 5.2, 0.5), Le), [Y[0], 0, 0], Le * 0.9),
          Le < 3 ? 4 : 4.4,
        ]),
        10,
        10,
        Yn,
        K,
        1,
        0.5,
      );
    }
  }
  // Bends every joint more (k > 0, rolls up) or less (k < 0, unrolls), most towards the tip.
  function coil(points, k) {
    let steps = points.slice(1).map((p, i) => ye(p, points[i], -1)),
      turned = [steps[0]],
      out = [points[0], points[1]];
    for (let i = 1; i < steps.length; i++) {
      let amount = Math.max(0, 1 + k * p0(0.15, 0.6, i / steps.length)),
        axis = ys(yt(steps[i - 1]), yt(steps[i])),
        angle = L0(axis) * amount,
        dir = yt(turned[i - 1]);
      if (angle > 1e-5) {
        let n = yt(axis),
          c = Math.cos(angle),
          s = Math.sin(angle);
        dir = ye(ye(Oe(dir, c), ut(n, dir), s), n, j0(n, dir) * (1 - c));
      }
      let step = Oe(dir, L0(steps[i]));
      (turned.push(step), out.push(ye(out[i], step)));
    }
    return out;
  }
  function xe(m, h, v, y, b, L) {
    ((t = 0), (n = []));
    let w = Math.cos(h.roll),
      g = Math.sin(h.roll),
      H = (ce, ae, Fe) => {
        let [ue, _e, Ie] = Ct(ae)(...ce),
          ge = h.shake * (Fe - 0.35),
          Xe = ue + h.sway * (1 - Fe) + ge * ce[1] * 0.05 - h.px,
          y0 = _e - ge * ce[0] * 0.05 - h.py;
        return [Xe * w - y0 * g + h.px + h.x, Xe * g + y0 * w + h.py + h.y, Ie];
      },
      A = [
        [F0, 0],
        [V0, 0.5],
        [_0, 1],
        [q0, 1],
      ].map(([ce, ae]) => [...H(Ze(m, ce), h.hip + (h.chest - h.hip) * ae, ae), m[ce + 3]]),
      [J, , _, re] = A,
      U = H(Ze(m, at), h.chest, 1);
    A.push([...et(Ze(re), U, 0.55), m[q0 + 3] * 0.92]);
    let [Y, I, K] = Ct(h.hip)(...ut(ye(Ze(m, V0), Ze(m, F0), -1), ye(Ze(m, z0 + 4), Ze(m, z0), -1)));
    N(A, 26, 20, ls, [Y * w - I * g, Y * g + I * w, K], 0, 1, Zn);
    let oe = Ct(h.chest),
      de = oe(0, 0, 1);
    for (let [ce, ae] of [
      [0, -1],
      [1, 1],
    ]) {
      let Fe = H0 + ce * 4,
        ue = r0 + ce * 3,
        _e = H(Ze(m, Fe), h.chest, 1),
        Ie = h.feet[ce],
        ge = H(Ze(m, ue), Ie, 1),
        Xe = ke((m[ue + 1] - 7) / 6, 0, 1),
        y0 = ye(ye(ge, U, -1), oe(ae * 2, 0, 0)),
        Ke = Math.hypot(y0[0] / 29, y0[1] / 24, y0[2] / 25);
      Xe && Ke < 1 && (ge = ye(ge, y0, (1 / Math.max(0.2, Ke) - 1) * Xe));
      let T0 = Math.sqrt(Math.max(0, 625 - L0(ye(_e, ge, -1)) ** 2)) * 0.3,
        Ge = ye(et(_e, ge, 0.5), oe(ae * 0.55, -0.12, -0.75), T0);
      (N(
        [
          [ge[0], ge[1] + 0.8, ge[2], e.wrist],
          [...Ge, m[Fe + 3] * 0.74],
          [..._e, m[Fe + 3]],
        ],
        12,
        12,
        Da,
        de,
      ),
        we(ge, Ie, y.pads[ce], m[ue + 1] - 2.6, 0.1));
      let c0 = z0 + ce * 4,
        k0 = I0 + ce * 4,
        s0 = g0 + ce * 3,
        Ye = h.feet[2 + ce],
        d0 = H(Ze(m, s0), Ye, 0),
        S0 = H(Ze(m, k0), (h.hip + Ye) / 2, 0),
        N0 = H(Ze(m, c0), h.hip, 0);
      (N(
        [
          [d0[0], d0[1] + 0.8, d0[2], e.wrist + 0.4],
          [...S0, m[k0 + 3]],
          [...N0, m[c0 + 3]],
        ],
        14,
        14,
        Da,
        de,
        -1,
      ),
        we(d0, Ye, y.pads[2 + ce], m[s0 + 1] - 2.6, 0.2));
    }
    let W = H(Ze(m, dt), h.hip, 0),
      X = [et(Ze(J), W, 0.5), W],
      swung = tailYaw(h.hip) - h.hip,
      joints = [];
    for (let ce = 0; ce < Oa; ce++) {
      let ae = ce / (Oa - 1),
        guide = et(Ze(m, dt + ce * 3), e.tail.raised[ce], h.raise);
      joints.push(ye(H(guide, h.hip + swung * p0(0, 0.16, ae), 0), W, -1));
    }
    if (Math.abs(h.curl) > 0.01) joints = coil(joints, Math.min(0.5, h.curl / 16));
    for (let ce = 1; ce < Oa; ce++) {
      let ae = ce / (Oa - 1),
        [Fe, ue, _e] = joints[ce],
        Ie = h.tail * ae * (2 - ae),
        ge = Math.sin(Ie),
        Xe = Math.cos(Ie);
      X.push(ye(W, [Fe * Xe - ue * ge, Fe * ge + ue * Xe, _e]));
    }
    let { energy: le, points: he } = R(X, h.drift, b, L),
      me = v.roll + h.roll + h.shake * 0.05,
      Le = Math.cos(me),
      Ne = Math.sin(me),
      ve = Math.cos(v.pitch),
      Ae = Math.sin(v.pitch),
      M = Ct(v.yaw),
      V = [
        [1, 0, 0],
        [0, ve, -Ae],
        [0, Ae, ve],
      ].map((ce) => {
        let [ae, Fe, ue] = M(...ce);
        return [ae * Le - Fe * Ne, ae * Ne + Fe * Le, ue];
      });
    if (e.size) for (let ce of V) for (let ae of [0, 1, 2]) ce[ae] *= e.size;
    let T = (ce) => V.reduce((ae, Fe, ue) => ye(ae, Fe, ce[ue]), U),
      $ = L > 0.5 ? -1 / 0 : h.y;
    for (let { shell: ce, mat: ae } of e.skull) O(ce, U, ...V, ae);
    for (let { at: root, tip, r } of e.ear.crown) spike(T(root), T(tip), r * (e.size ?? 1), V[0]);
    if (y.flick > 0.02) {
      // The tongue: out of the mouth, along an angle from straight down (0) round to the eye (about 140).
      let a = y.flickTo * te,
        side = Math.sin(a),
        down = -Math.cos(a),
        length = 17 * y.flick,
        at_ = (t) => [side * length * t, -10.4 + down * length * t - 2.2 * Math.sin(Math.PI * t), 19 + 5.5 * Math.sin(Math.PI * Math.min(1, t * 0.8))],
        end = at_(1),
        fork = 4.6 * Math.min(1, y.flick * 1.6);
      N([0, 0.3, 0.65, 1].map((t) => [...T(at_(t)), 1.75 - 0.35 * t]), 14, 8, MAT.tongue, V[2], 0, 0.75);
      for (let f of [-0.5, 0.5])
        N(
          [end, [end[0] + Math.sin(a + f) * fork, end[1] - Math.cos(a + f) * fork, end[2]]].map((q, i) => [...T(q), 1.35 - 0.75 * i]),
          4,
          7,
          MAT.tongue,
          V[2],
          0,
          0.8,
        );
    }
    y.collar && Re($, y.collar, _, re, h.chest, v.yaw, h.roll, y);
    let l0 = n.join(";");
    if (l0 !== r) {
      r = l0;
      let ce = [],
        ae = 0;
      for (let [Fe, ue] of n) {
        for (let _e = 0; _e < Fe - 1; _e++)
          for (let Ie = ae + _e * ue; Ie < ae + (_e + 1) * ue - 1; Ie++)
            ce.push(Ie, Ie + ue, Ie + 1, Ie + 1, Ie + ue, Ie + ue + 1);
        ae += Fe * ue;
      }
      o = new Uint16Array(ce);
    }
    return { mesh: a, verts: t, indices: o, energy: le, head: U, axes: V, tail: he };
  }
  return {
    build: xe,
    rest() {
      ((i = []), (B = null));
    },
  };
}
