// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
var $0 = 38 / 86,
  Ha = 41 * $0,
  St = -40 * te,
  lr = -9 * te,
  cr = -50 * te,
  ur = 4800,
  zs = 15,
  X0 = (e = 0) => ({ x: e, v: 0 }),
  Fs = Ue("#f6efdf"),
  _s = Ue("#887f82"),
  Is = Ue("#63575d"),
  mr = (() => {
    let e = (t, n, r) => 3 * t * r * (1 - r) ** 2 + 3 * n * r * r * (1 - r) + r ** 3,
      a = Float32Array.from({ length: 65 }, (t, n) => {
        let r = 0,
          o = 1;
        for (let i = 0; i < 22; i++) {
          let l = (r + o) / 2;
          e(0.2, 0.24, l) < n / 64 ? (r = l) : (o = l);
        }
        return e(0.82, 1, r);
      });
    return (t) => {
      let n = ke(t, 0, 1) * 64,
        r = Math.min(63, Math.floor(n));
      return a[r] + (a[r + 1] - a[r]) * (n - r);
    };
  })();
function dr(e, a) {
  let t = 0;
  for (; t < e.length && e[t][0] <= a;) t++;
  return [e[t - 1], e[t]];
}
function je(e, a, t, n = 0) {
  if (!e) return n;
  let [r, o] = dr(e, a),
    i = r?.[t] ?? n;
  if (!o) return i;
  let l = o[t] ?? n,
    f = r?.[0] ?? 0;
  return i === l ? i : i + (l - i) * mr((a - f) / Math.max(1, o[0] - f));
}
function At(e, a, t, n) {
  if (!e || a <= e.at || a >= e.at + e.ms) return 0;
  let r = a - e.at,
    o = r / e.ms;
  return Math.sin((r / 1e3) * Math.PI * 2 * e.hz) * e.power * p0(0, t, o) * (1 - p0(n, 1, o));
}
function Wt(e, a) {
  return e?.filter(([t]) => a >= t).at(-1)?.[1];
}
function pr(e, a) {
  let t = e.ms,
    n = (r) => {
      r > a && r < t && (t = r);
    };
  for (let r of [
    e.head,
    e.back,
    e.ear,
    e.otherEar,
    e.paw,
    e.otherPaw,
    e.foot,
    e.pads,
    e.otherPads,
    e.tail,
    e.curl,
    e.raise,
    e.eyes,
    e.worry,
    e.flick,
    e.stray,
  ]) {
    let [o, i] = r ? dr(r, a) : [];
    if (i) {
      if (i.some((l, f) => f && (l ?? 0) !== (o?.[f] ?? (r === e.back && f > 3 ? 1 : 0)))) return 0;
      n(i[0]);
    }
  }
  for (let r of [e.face, e.near, e.far, e.pose, e.turn, e.lead, e.tongue]) for (let [o] of r ?? []) n(o);
  e.own?.forEach(n);
  for (let [r, o] of [
    ...[e.shake, e.kick, e.wag, e.swish, e.scratch].map((i) => i && [i.at, i.ms]),
    ...(e.hop ?? []),
    e.shed && [e.shed[0], 1200 * e.shed[2]],
  ].filter((i) => !!i)) {
    if (a >= r && a < r + o) return 0;
    n(r);
  }
  return (e.charm && n(e.charm[0]), t);
}
var F = {
  hx: 0,
  hy: 1,
  hr: 2,
  hyaw: 3,
  hpitch: 4,
  bx: 5,
  broll: 6,
  bw: 7,
  bh: 8,
  earL: 9,
  foldL: 10,
  earR: 11,
  foldR: 12,
  pawL: 13,
  pawR: 16,
  padL: 19,
  padR: 20,
  tail: 21,
  curl: 22,
  ex: 23,
  ey: 24,
  shake: 25,
  raise: 26,
  kick: 27,
  wag: 28,
  hop: 29,
  swish: 30,
  worry: 31,
  footL: 32,
  footR: 35,
  flick: 38,
  flickTo: 39,
  stray: 40, // left x, y, right x, y: each eye on its own
  size: 44,
};
function fr(e, a = lizard) {
  let { poses: t, moves: n } = a,
    r = null,
    o = null,
    i = !1,
    l = "show" in e.dataset,
    f = Va(a),
    S = a.look($e, !1),
    B = Ot.indexOf(Ra($e)),
    G = !1,
    N = !1,
    O = 0,
    we = 0,
    R = !0,
    Se = Float64Array.from(t.sit),
    Re = new Float64Array(Y0),
    xe = new Float64Array(Y0),
    m = new Float64Array(Y0),
    h = new Float64Array(Y0);
  for (let [s, d] of [
    [F0, 0.8],
    [V0, 0.9],
    [_0, 1.04],
    [q0, 1.08],
    [at, 1.02],
    [H0, 1.05],
    [r0, 1.12],
    [z0, 0.84],
    [I0, 0.9],
    [g0, 0.98],
    [dt, 0.82],
  ])
    h.fill(d, s);
  let v = [],
    y = new Float64Array(F.size),
    b = new Float64Array(F.size),
    L = new Float64Array(F.size),
    w = !1,
    g = new Float64Array(4).fill(St),
    H = [null, null, null, null],
    A = X0(St),
    J = X0(St),
    _ = { yaw: X0(lr), pitch: X0() },
    re = St,
    U = 0,
    Y = 1,
    I = X0(),
    K = !1,
    oe = !1,
    de = 0,
    W = X0(),
    X = X0(),
    le = X0(),
    he = X0(),
    me = X0(),
    Le = [la.open.slice(), la.open.slice()],
    Ne = { x: 0, y: 0 },
    ve = { uLid: new Float32Array(8), uIris: new Float32Array(8), uArc: new Float32Array(2), uTongue: 0, uFacing: 0 },
    Ae = null,
    M = null,
    V = 0,
    T = !1,
    $ = 0,
    ie = 0,
    fe = 1,
    Pe = 0,
    Te = { x: 0, y: 0 },
    ze = !1,
    Ve = !1,
    Me = null,
    qe = { x: 0, y: 0 },
    o0 = 0,
    Je = !1,
    Qe = [],
    l0 = 0,
    ce = !1,
    ae = null,
    Fe = { x: 0, y: 43.5 },
    ue = [],
    _e = null,
    Ie = () => performance.now(),
    ge = (s) => e.hasAttribute("data-" + s),
    Xe = (s) => parseFloat(e.style.getPropertyValue(s)) || 0,
    y0 = () => parseFloat(e.style.marginBottom) || 0,
    Ke = (s) => ({ x: (s.x - Ha) / $0, y: (37 - s.y) / $0 }),
    T0 = (s) => [s.x - (Ha + Fe.x * $0), s.y - (37 - Fe.y * $0)];
  function Ge(s, d, u, j) {
    return (c0(s, d, u, j), e0(), s.ms);
  }
  function c0(s, d, u, j) {
    v = v.filter((p) => p.slot !== u);
    let ee = { clip: s, side: d < 0 ? -1 : 1, start: Ie(), from: re, slot: u, done: j };
    if (s.bat && ae) {
      let { x: p, y: P } = Ke(ae);
      ee.reach = [ke(p * ee.side - 3, 15, 24) / 20, ke(P, 24, 44) / 34];
    }
    (v.push(ee), (w = R = !0));
  }
  function k0(s, d, u) {
    let { clip: j, side: ee } = n.party(u);
    return Ge(j, ee, s, d);
  }
  function s0(s) {
    return k0(
      "reaction",
      () => {
        let { clip: d, side: u } = n.party("big");
        c0(d, u, "reaction", s);
      },
      "big",
    );
  }
  let Ye = null,
    d0 = 0;
  function S0(s) {
    let d = e.dataset.task ?? null,
      u =
        ge("carry") ||
        ge("napping") ||
        v.some((P) => P.slot === "reaction" || P.slot === "greeting") ||
        (d !== "running" && ge("affection")),
      j = u ? null : d;
    if (j === Ye) return;
    let ee = Ye;
    if (((Ye = j), window.clearTimeout(W0.knock), !j)) {
      ee === "failed" && !u && !N ? c0(n.recover(), 1, "task") : ((v = v.filter((P) => P.slot !== "task")), (w = !0));
      return;
    }
    let p = ge("knock");
    (p && (e.removeAttribute("data-knock"), (d0 = 0)),
      c0(n.stance(j, p ? 2 : 0), 1, "task"),
      N ? (v.at(-1).start = s - 1e6) : N0());
  }
  function N0() {
    let s = n.patience(Ye, d0);
    s < 1 / 0 && J0("knock", s, it);
  }
  function it() {
    !Ye || !G || (Ge(n.stance(Ye, 1, !0), 1, "task"), d0++, N0());
  }
  function u0(s) {
    v.some((d) => d.slot === s) && ((v = v.filter((d) => d.slot !== s)), (w = !0), e0());
  }
  let W0 = { next: 0, blink: 0, work: 0, retry: 0, knock: 0, fidget: 0 };
  function J0(s, d, u) {
    (window.clearTimeout(W0[s]), (W0[s] = window.setTimeout(u, d)));
  }
  function Jt() {
    (cancelAnimationFrame(O), (O = 0), Object.values(W0).forEach((s) => window.clearTimeout(s)));
  }
  function e0() {
    ((R = !0), !(!G || i || O) && (window.clearTimeout(W0.next), (O = requestAnimationFrame(Qt))));
  }
  function Qt(s) {
    if (((O = 0), !G || i || ze)) return;
    if ((we && s - we < 1e3 / 75) || ea(s)) {
      O = requestAnimationFrame(Qt);
      return;
    }
    if (Je && !N) {
      J0("next", 1e3 / zs, e0);
      return;
    }
    we = 0;
    let d = Math.min(...v.map((u) => u.start + pr(u.clip, s - u.start)), ...[Pe, V].filter((u) => u > s));
    d < 1 / 0 && J0("next", d - s + 8, e0);
  }
  function It() {
    Ve ||
      ((Ve = !0),
      queueMicrotask(() => {
        ((Ve = !1), G && !i && ze && ea(Ie()));
      }));
  }
  function Mt() {
    (window.clearTimeout(W0.blink),
      !(!G || N) &&
        J0("blink", 3600 + Math.random() * 2600, () => {
          (!ge("napping") &&
            !v.some((s) => s.clip.face && s.slot !== "task") &&
            Ge(
              Ye
                ? { ms: 110, face: [[0, "rest"]] }
                : {
                    ms: 190,
                    face: [
                      [0, "rest"],
                      [95, "rest"],
                      [110, "open"],
                    ],
                  },
              1,
              "blink",
            ),
            Mt());
        }));
  }
  // Between blinks it breathes, looks two ways at once, tastes the air or rolls its tail, then lets the canvas rest again.
  function fidget() {
    (window.clearTimeout(W0.fidget),
      G &&
        !N &&
        J0("fidget", 5200 + Math.random() * 5200, () => {
          let pulses = n.pulses,
            roll = Math.random();
          (!v.length &&
            !e.matches("[data-carry],[data-napping],[data-reaction],[data-greeting],[data-play],[data-task],[data-typing]") &&
            Ge(roll < 0.4 ? pulses.breathe : roll < 0.65 ? pulses.wander : roll < 0.83 ? pulses.unroll : pulses.taste, Math.random() < 0.5 ? -1 : 1, "ambient"),
            fidget());
        }));
  }
  function Nt() {
    (window.clearTimeout(W0.work),
      !(!G || N || !ge("paw-at-status")) &&
        (e.matches(
          "[data-play],[data-greeting],[data-carry],[data-napping],[data-reaction],[data-task=waiting],[data-task=failed]",
        ) || Ge(n.pulses.work, -1, "ambient"),
        J0("work", 8200, Nt)));
  }
  function Ta(s) {
    let d = ge("held"),
      u = ge("grip"),
      j = ge("falling") && !u,
      ee = ge("napping"),
      p = d ? "held" : u ? "grip" : j ? "fall" : ee ? "sleep" : "sit",
      P = null,
      k = null,
      E = !1,
      z = !1;
    if (p === "sit" || ee)
      for (let { clip: se, side: D, start: q, from: ne } of v) {
        p = Wt(se.pose, s - q) ?? p;
        let pe = Wt(se.turn, s - q);
        (pe !== void 0 && (P = pe === null ? pe : pe * (se.oneWay ? 1 : D) * te + (se.spin ? ne : 0)),
          (k = Wt(se.lead, s - q) ?? null),
          k !== null && se.spin && (k *= D),
          (E ||= !!se.caret),
          (z ||= !!se.own && s - q >= se.own[0] && s - q < se.own[1]));
      }
    return {
      held: d,
      gripping: u,
      falling: j,
      napping: ee,
      name: p,
      turn: P,
      lead: k,
      reading: E,
      own: z,
      air: d || u || j,
      sleeping: p === "sleep",
      lying: p === "belly" || p === "hug",
    };
  }
  function M0(s, d, u, j, ee) {
    if (N) {
      ((s.x = d), (s.v = 0));
      return;
    }
    let p = Math.max(1, Math.ceil(ee / 0.008)),
      P = ee / p;
    for (let k = 0; k < p; k++) ((s.v += ((d - s.x) * u * u - 2 * j * u * s.v) * P), (s.x += s.v * P));
  }
  function ea(s) {
    let d = we ? ke((s - we) / 1e3, 0.0020833333333333333, 0.1) : 0.016666666666666666;
    ((we = s), (R = !1), N && (v = v.filter((He) => He.slot === "task")), S0(s));
    let u = Ta(s),
      { air: j, sleeping: ee } = u,
      p = Math.max(A0(d, u), lt(s, d), c(d), x(s, d, u), ta(d, j));
    Ea(s, d, u);
    let P = (j && parseFloat(e.style.rotate)) || 0,
      [k, E = 0] = (e.style.translate || "0px 0px").split(" ").map((He) => parseFloat(He) || 0),
      [z, se = 0.5] =
        j && e.style.transformOrigin
          ? e.style.transformOrigin.split(" ").map((He) => parseFloat(He) / 100)
          : [0.5, 0.5],
      D = {
        chest: I.x + A.x + he.x + b[F.hyaw] * te * 0.16,
        hip: I.x + J.x + he.x * 0.8 - b[F.swish] * 1.6 * te,
        feet: g.map((He) => I.x + He),
        x: k / $0,
        y: (y0() / (_e?.k ?? 1) - E) / $0 + Math.max(0, b[F.hop]),
        roll: -P,
        px: z * 86 - 41,
        py: 84 - se * 84,
        sway: le.x + b[F.wag],
        shake: b[F.shake],
        tail: (b[F.tail] * 1.15 - (j ? Xe("--tail-swish") : 0)) * te,
        curl: b[F.curl],
        raise: ke(b[F.raise], 0, 1),
        drift: N ? { x: 0, y: 0 } : qe,
      };
    qe = { x: 0, y: 0 };
    let q = Math.max(35 * te, Math.abs(_.yaw.x)),
      ne = (u.napping ? 0.1 : ge("falling") ? 0.22 : 0) + Math.abs(b[F.shake]) * 0.012,
      { swing: pe = 1 } = a.ear,
      Ee = a.ear.folded ? b[F.shake] * 0.028 : 0,
      t0 = {
        yaw: I.x + ke(_.yaw.x + (b[F.hx] * 1.7 + b[F.hyaw]) * te, -q, q) + he.x * 0.6,
        pitch: _.pitch.x + (-b[F.hy] * 0.7 + b[F.hpitch]) * te,
        roll: me.x - (b[F.hr] + b[F.shake] * 1.15 + b[F.swish] * 0.9) * te,
        ears: [b[F.earL] * te * pe + ne + Ee, b[F.foldL] * pe, b[F.earR] * te * pe + ne - Ee, b[F.foldR] * pe],
      },
      h0 = u.held ? 0.35 : 0,
      Ce = f.build(
        m,
        D,
        t0,
        {
          collar: B,
          bell: W.x - P * 0.4,
          bow: -Math.abs(W.x) * 0.35 + W.x * 0.15,
          scarf: W.x * 1.2 - P * 0.5,
          pads: [b[F.padL], b[F.padR], h0, h0],
          flick: b[F.flick],
          flickTo: b[F.flickTo],
        },
        N ? 0 : d,
        j ? 0.55 : ee ? 0.35 : 0,
      );
    return (
      (Fe = { x: Ce.head[0], y: Ce.head[1] }),
      (ue = Ce.tail),
      (p = Math.max(p, Ce.energy * 0.07, De(s, d, u, Ce.axes))),
      D0(s, Ce, u, D),
      (Je = ee && (Je || (p < 0.35 && !v.length && s - o0 > 2600))),
      N
        ? !1
        : v.some((He) => !pr(He.clip, s - He.start)) || (!Je && (Qe.length > 0 || p > 0.045 || H.some((He) => He) || R))
    );
  }
  function A0(s, d) {
    let u = t[d.name];
    if (d.held) {
      let E = ke(((Xe("--body-y") || 1) - 1) / 0.4, 0, 1.12);
      for (let z = 0; z < Y0; z++) xe[z] = t.fall[z] + (t.held[z] - t.fall[z]) * E;
    } else {
      let E = d.name === "sit" ? U : 0;
      for (let z = 0; z < Y0; z++) xe[z] = u[z] + (t.stand[z] - u[z]) * E * (z < dt ? 0.62 : 0.2);
    }
    if (d.name === "sit") {
      let E = a.arch * p0(0.7, 0.97, Math.abs(Math.sin(I.x + J.x)));
      ((xe[V0 + 1] -= 3 * E), (xe[V0 + 2] -= 2 * E), (xe[F0 + 1] += E), (xe[F0 + 2] += 0.5 * E));
    }
    if (d.name === "hug" && ae) {
      let E = Ke(ae),
        z = ke(E.x, -16, 14),
        se = ke(E.y, 16, 40);
      ((xe[r0] = z - 2), (xe[r0 + 1] = se - 5), (xe[r0 + 3] = z + 2), (xe[r0 + 4] = se + 6));
    }
    if (N) return (Se.set(xe), Re.fill(0), 0);
    let j = d.held
        ? 17
        : d.gripping
          ? 24
          : d.falling
            ? 22
            : d.sleeping
              ? 3.4
              : d.name === "crouch"
                ? 17
                : d.name === "sit"
                  ? 14
                  : 13,
      ee = d.sleeping ? 0.92 : d.held ? 0.62 : 0.56,
      p = Math.max(1, Math.ceil(s / 0.008)),
      P = s / p,
      k = 0;
    for (let E = 0; E < Y0; E++) {
      let z = j * h[E],
        se = z * z,
        D = 2 * ee * z,
        q = Se[E],
        ne = Re[E];
      for (let pe = 0; pe < p; pe++) ((ne += ((xe[E] - q) * se - ne * D) * P), (q += ne * P));
      ((Se[E] = q), (Re[E] = ne), (k = Math.max(k, Math.abs(ne) * 0.12 + Math.abs(xe[E] - q))));
    }
    return k;
  }
  function lt(s, d) {
    y.fill(0);
    let u = v.filter((p) => s - p.start >= p.clip.ms);
    u.length && ((v = v.filter((p) => !u.includes(p))), (w = !0));
    for (let p of v) {
      let P = p.clip,
        k = s - p.start,
        E = p.side;
      ((y[F.hx] += je(P.head, k, 1) * E),
        (y[F.hy] += je(P.head, k, 2)),
        (y[F.hr] += je(P.head, k, 3) * E),
        (y[F.hyaw] += je(P.head, k, 4) * E),
        (y[F.hpitch] += je(P.head, k, 5)),
        (y[F.bx] += je(P.back, k, 1) * E),
        (y[F.broll] -= je(P.back, k, 3) * E),
        (y[F.bw] += je(P.back, k, 4, 1) - 1),
        (y[F.bh] += je(P.back, k, 5, 1) - 1),
        (y[F.tail] += je(P.tail, k, 1) * E),
        (y[F.curl] += je(P.curl, k, 1)),
        (y[F.raise] += je(P.raise, k, 1)),
        (y[F.ex] += je(P.eyes, k, 1) * E),
        (y[F.ey] += je(P.eyes, k, 2)),
        (y[F.worry] += je(P.worry, k, 1)),
        (y[F.flick] += je(P.flick, k, 1)),
        (y[F.flickTo] += je(P.flick, k, 2) * E));
      if (P.stray)
        for (let eye of [0, 1]) {
          let from = (E > 0 ? eye : 1 - eye) * 2;
          ((y[F.stray + eye * 2] += je(P.stray, k, from + 1) * E), (y[F.stray + eye * 2 + 1] += je(P.stray, k, from + 2)));
        }
      for (let [z, se, D, q, ne] of [
        [E, P.ear, P.paw, P.pads, P.foot],
        [-E, P.otherEar, P.otherPaw, P.otherPads, void 0],
      ]) {
        let [pe, Ee, t0, h0] = z < 0 ? [F.earL, F.pawL, F.padL, F.footL] : [F.earR, F.pawR, F.padR, F.footR],
          Ce = -je(D, k, 2),
          [n0, He] = p.reach ?? [1, 1];
        if (
          ((y[pe] += je(se, k, 1)),
          (y[pe + 1] += je(se, k, 2)),
          (y[Ee] += je(D, k, 1) * z * n0),
          (y[Ee + 1] += Ce * He),
          (y[Ee + 2] += je(D, k, 5) + Math.max(0, Ce) * 0.16),
          (y[t0] += je(q, k, 1)),
          ne)
        ) {
          let ct = At(P.scratch, k, 0.1, 0.85);
          ((y[h0] += je(ne, k, 1) * z), (y[h0 + 1] += ct - je(ne, k, 2)), (y[h0 + 2] += je(ne, k, 5) + ct * 0.6));
        }
      }
      if (
        ((y[F.shake] += At(P.shake, k, 0.16, 0.45)),
        (y[F.kick] += At(P.kick, k, 0.12, 0.85)),
        (y[F.wag] += At(P.wag, k, 0.12, 0.85) * E),
        P.swish)
      ) {
        y[F.swish] += At(P.swish, k, 0.16, 0.72) * E;
        let z = 10 * At(P.swish, k - 50, 0.16, 0.72) * E;
        y[F.tail] -= z < 0 ? z * (a.tail.inward ?? 1) : z;
      }
      for (let [z, se, D] of P.hop ?? [])
        if (k > z && k < z + se) {
          let q = (k - z) / se;
          y[F.hop] += 4 * q * (1 - q) * D;
        }
      P.charm && k >= P.charm[0] && !p.rung && ((p.rung = !0), (W.v += 9 * P.charm[1] * E));
    }
    for (let p of u) p.done?.();
    let j = 0,
      ee = N ? 0 : Math.exp(-d / 0.085);
    for (let p = 0; p < F.size; p++)
      ((L[p] = (w ? b[p] - y[p] : L[p]) * ee),
        (b[p] = y[p] + L[p]),
        Math.abs(L[p]) > 0.02 && (j = Math.max(j, Math.abs(L[p]))));
    return ((w = !1), j);
  }
  function ta(s, d) {
    (M0(W, 0, 14, 0.16, s), M0(X, 0, 20, 0.34, s));
    let u = d ? 1 : 0.35;
    return (
      N || ((le.v -= qe.x * 9 * u), (W.v -= qe.x * 0.05), (he.v += qe.x * 0.055 * u)),
      M0(le, 0, 9.5, 0.3, s),
      M0(he, 0, 7, 0.42, s),
      (le.x = ke(le.x, -13, 13)),
      (he.x = ke(he.x, -1.15, 1.15)),
      Math.max(
        Math.abs(W.x) * 3,
        Math.abs(W.v) * 0.2,
        Math.abs(X.x) * 8,
        Math.abs(le.x),
        Math.abs(le.v) * 0.1,
        Math.abs(he.x) * 6,
      )
    );
  }
  function Ea(s, d, u) {
    m.set(Se);
    let j = 1 + b[F.bw] - X.x * 0.35,
      ee = 1 + b[F.bh] + X.x * 0.8,
      p = (1 + ee) / 2,
      P = b[F.hx],
      k = -b[F.hy];
    for (let [D, q, ne] of [
      [F0, 0, ee],
      [V0, 0.35, ee],
      [_0, 0.75, ee],
      [q0, 1, p],
    ])
      ((m[D + 1] *= ne), (m[D + 3] *= j), (m[D] += b[F.bx] * q + b[F.broll] * te * m[D + 1]));
    ((m[at] += P + b[F.bx]),
      (m[at + 1] += k + Se[q0 + 1] * (p - 1) * 0.8),
      (m[q0] += P * 0.5),
      (m[q0 + 1] += k * 0.5),
      (m[_0] += P * 0.18),
      (m[_0 + 1] += Math.min(0, k) * 0.22));
    for (let D of [0, 4]) ((m[H0 + D] += b[F.bx] * 0.7 + P * 0.18), (m[H0 + D + 1] *= ee), (m[z0 + D + 1] *= ee));
    let E = s - o0 - 2850;
    if (u.sleeping && !N && E > 0) {
      let D = (E % ur) / ur,
        q = D < 0.39 ? p0(0, 0.39, D) : 1 - p0(0.39, 0.94, D);
      for (let [ne, pe] of [
        [F0, 0.75],
        [V0, 1],
      ])
        ((m[ne + 1] += 2.3 * q * pe), (m[ne + 3] += 0.75 * q * pe));
      ((m[_0 + 1] += 0.7 * q), (m[z0 + 1] += 0.8 * q), (m[z0 + 5] += 0.8 * q));
    }
    C(s, d, u);
    for (let [D, q] of [
      [0, F.footL],
      [1, F.footR],
    ])
      for (let ne of [0, 1, 2])
        b[q + ne] && ((m[g0 + D * 3 + ne] += b[q + ne]), (m[I0 + D * 4 + ne] += b[q + ne] * 0.55));
    let z = b[F.kick];
    if (z)
      for (let [D, q] of [
        [0, z],
        [1, -z],
      ])
        ((m[g0 + D * 3] += q * 7), (m[g0 + D * 3 + 2] += q * 3), (m[I0 + D * 4] += q * 3));
    let se = b[F.swish];
    if (se) {
      for (let [D, q] of [
        [F0, 1],
        [V0, 0.55],
        [_0, -0.15],
        [q0, -0.25],
        [at, -0.35],
        [z0, 0.9],
        [z0 + 4, 0.9],
        [I0, 0.45],
        [I0 + 4, 0.45],
      ])
        m[D] += se * q;
      for (let D = dt; D < Y0; D += 3) m[D] += se;
    }
    if (a.paddle && u.air && !N) {
      let D = (s / 1e3) * Math.PI * 2 * (u.held ? 2.5 : 4),
        q = a.paddle * (u.held ? 0.35 + 0.65 * p0(-0.2, 0.6, Math.sin(s / 780)) : 1);
      for (let [ne, pe] of [
        [0, 0],
        [1, Math.PI],
      ])
        for (let [Ee, t0] of [
          [r0 + ne * 3, 0],
          [g0 + ne * 3, 2],
        ]) {
          let h0 = D + pe + t0;
          ((m[Ee + 1] += Math.max(0, Math.sin(h0)) * 7 * q), (m[Ee + 2] += u.gripping ? 0 : Math.cos(h0) * 6 * q));
        }
    }
    if (u.held || u.falling) {
      let D = (Ee) => parseFloat(e.style.getPropertyValue(Ee).split(" ")[1]) || 0,
        q = u.held ? ke((D("--hind-r") - D("--hind-l")) / 4, -1, 1) : 0,
        ne = Math.max(0, q),
        pe = Math.max(0, -q);
      ((m[r0] += q * 2.2),
        (m[r0 + 3] += q * 2.2),
        (m[r0 + 1] -= ne * 5),
        (m[r0 + 4] -= pe * 5),
        (m[g0 + 1] += ne * 7),
        (m[g0 + 4] += pe * 7),
        (m[g0 + 2] += q * 6),
        (m[g0 + 5] -= q * 6),
        (m[I0 + 1] += ne * 4),
        (m[I0 + 5] += pe * 4));
    }
    if (u.gripping) {
      let D = Xe("--grip-l"),
        q = Xe("--grip-r");
      ((m[r0 + 4] -= D * 1.1),
        (m[r0 + 1] -= q * 1.1),
        (m[H0 + 5] -= D * 0.5),
        (m[H0 + 1] -= q * 0.5),
        (m[_0] += (q - D) * 0.28),
        (m[F0] += (D - q) * 0.5),
        (m[g0 + 1] -= D * 0.8),
        (m[g0 + 4] -= q * 0.8));
    }
  }
  function c(s) {
    return K
      ? 0
      : ((I.x = B0(I.x)),
        oe || (Math.abs(I.v) < 1 && Math.abs(I.x) < 16 * te)
          ? (M0(I, 0, 9, 1, s), Math.max(Math.abs(I.x) * 20, Math.abs(I.v) * 2))
          : ((I.v *= Math.exp(-s / 0.28)), (I.x += I.v * s), Math.abs(I.v) * 2));
  }
  function x(s, d, u) {
    let j = s < V ? M : Ae,
      ee = ge("carry"),
      p = Math.abs(B0(A.x)),
      P = p > 110 * te && s - ie > 1100,
      k = lr,
      E = 0,
      z = St,
      se = !1;
    if (((Pe = 0), u.held || u.falling))
      ((z = (-14 + Te.x * 16) * te), (k = z * 0.5 + Te.x * 34 * te), (E = -Math.max(0, Te.y) * 13 * te));
    else if (u.gripping) {
      let Ce = A.x < 0 ? -1 : 1;
      ((z = Math.PI * Ce), (k = z - Ce * (98 + Te.x * 8) * te), (E = -0.3 * Te.y - 0.02));
    } else if (u.sleeping) ((z = cr), (k = cr + 20 * te), (E = -5 * te));
    else if (u.lying) ((z = 0), (k = 6 * te), (E = -0.04));
    else if (u.reading && M) {
      let Ce = Math.atan2(T0(M)[0], 34);
      ((z = ke(Ce, -52 * te, 52 * te)), (k = ke(Ce, -62 * te, 62 * te)), (E = -15 * te));
    } else if (u.own) (j && !l && (z = ke(B0(re), -60 * te, 60 * te)), (k = (u.turn ?? z) * 0.225), l && (k -= I.x));
    else if (j && !N && !u.napping) {
      let [Ce, n0] = T0(j);
      l ? (T = !1) : (T ? n0 > -20 : n0 < -32 && Math.abs(Ce) > 26 && p > 40 * te) && (T = !T);
      let He = T ? Math.max(-120, 26 + (n0 + 20) * 1.35) : l ? 90 : 34;
      ((k = Math.atan2(Ce, He)),
        (E = ke(Math.atan2(-n0, Math.hypot(Ce, Math.max(30, Math.abs(He)))), -34 * te, 40 * te) * (T ? 0.35 : 1)),
        (z = k - Math.sign(B0(k)) * 20 * te),
        (se = !l),
        l && ((z = St), (k = ke(k, -30 * te, 30 * te) - I.x)),
        P ? ((k = A.x + fe * 98 * te), (E = 0.04)) : T && (Pe = ie + 1150));
    }
    (u.turn !== null && (z = u.turn),
      (Y = N || !j ? 1 : u.own ? 0 : Y > 0.98 ? 1 : Y + (1 - Y) * (1 - Math.exp(-d / 0.28))),
      u.lead !== null && (k = z + u.lead * te),
      M0(me, u.lying ? 64 * te : 0, u.lying ? 12 : 14, 0.62, d));
    let D = Math.abs(B0(k - A.x)),
      q = () => {
        re = A.x + B0(z - A.x);
      };
    if (
      (!se || u.turn !== null || ee
        ? (q(), ($ = 0))
        : D > 58 * te && !P
          ? (($ ||= s), s - $ > 130 ? q() : (Pe = Math.max(Pe, $ + 140)))
          : D < 40 * te && ($ = 0),
      N)
    ) {
      for (let [Ce, n0] of [
        [A, re],
        [J, re],
        [_.yaw, k],
        [_.pitch, E],
      ])
        M0(Ce, n0, 0, 0, d);
      return (g.fill(re), 0);
    }
    let ne = u.gripping ? 24 : u.falling ? 20 : u.lead !== null ? 13 : u.held ? 7 : u.sleeping ? 2.8 : 8.2;
    (M0(A, re, ne, u.falling || u.gripping ? 0.9 : 0.74, d), M0(J, A.x, ne * 1.35, 0.78, d));
    let pe = ke((Math.abs(re - J.x) - 0.3) * 1.5, 0, 1);
    U += (pe - U) * (1 - Math.exp(-d * (pe > U ? 14 : 5)));
    let Ee = A.x + ke(B0(k - A.x), -102 * te, 102 * te),
      t0 = u.sleeping ? 3 : u.gripping || u.lead !== null ? 20 : ee ? 9 : u.own ? 8 : 4 + 9 * Y;
    (M0(_.yaw, Ee, t0, 0.7, d), M0(_.pitch, E, t0, 0.72, d), (_.yaw.x = A.x + ke(_.yaw.x - A.x, -112 * te, 112 * te)));
    let h0 = Math.max(
      Math.abs(re - J.x) * 14,
      Math.abs(A.v) * 3,
      Math.abs(Ee - _.yaw.x) * 12,
      Math.abs(_.yaw.v) * 2,
      Math.abs(E - _.pitch.x) * 12,
      Math.abs(_.pitch.v) * 2,
      Math.abs(me.v) * 3,
      U > 0.01 ? U * 4 : 0,
    );
    if (Math.abs(A.x) > 2 * Math.PI && Math.abs(A.v) < 0.4) {
      let Ce = A.x - B0(A.x);
      for (let n0 of [A, J, _.yaw]) n0.x -= Ce;
      ((re -= Ce),
        g.forEach((n0, He) => {
          g[He] -= Ce;
        }));
      for (let n0 of H) n0 && ((n0.from -= Ce), (n0.to -= Ce));
    }
    return h0;
  }
  function C(s, d, u) {
    let j = [0, 0, 0, 0],
      ee = v.some((p) => p.clip.spin && s - p.start < p.clip.turn.at(-1)[0]);
    for (let p = 0; p < 4; p++) {
      let P = p < 2 ? A.x : J.x,
        k = u.name === "bow" && p < 2;
      if (u.air || u.sleeping || u.lying || k || N) {
        ((g[p] += (P - g[p]) * (N ? 1 : 1 - Math.exp(-d * (u.air ? 22 : k ? 12 : 6)))), (H[p] = null));
        continue;
      }
      let E = P * 0.7 + re * 0.3,
        z = Math.abs(re - J.x) > 0.12;
      if (a.trots && ee) {
        ((g[p] += (P - g[p]) * (1 - Math.exp(-d * 34))),
          (H[p] = null),
          (j[p] = Math.max(0, Math.sin(s / 62 + (p === 0 || p === 3 ? 0 : Math.PI))) * 6));
        continue;
      }
      !H[p] &&
        Math.abs(E - g[p]) > (z ? 0.36 : 0.07) &&
        !H.some((ne, pe) => ne && pe !== p && pe !== 3 - p) &&
        (H[p] = { from: g[p], to: E, at: s });
      let se = H[p];
      if (!se) continue;
      let D = ke((s - se.at) / 165, 0, 1),
        q = se.to - se.from;
      ((g[p] = se.from + q * p0(0, 1, D)),
        (j[p] = Math.sin(D * Math.PI) * Math.min(7, 2 + Math.abs(q) * 7)),
        D >= 1 && (H[p] = null));
    }
    for (let p of [0, 1]) {
      let P = r0 + p * 3,
        k = p ? F.pawR : F.pawL,
        E = ke(b[k + 1], 0, 40);
      ((m[P] += b[k]),
        (m[P + 1] += b[k + 1] + j[p]),
        (m[P + 2] += b[k + 2] + j[p] * 0.25),
        (m[g0 + p * 3 + 1] += j[2 + p]),
        (m[I0 + p * 4 + 1] += j[2 + p] * 0.5),
        (m[H0 + p * 4 + 1] += E * 0.16),
        (m[H0 + p * 4 + 2] += E * 0.1));
    }
    Qe = Qe.filter((p) => s - p.at < 170);
    for (let p of Qe) {
      let P = (s - p.at) / 170,
        k = r0 + p.side * 3,
        E = Math.sin(P * Math.PI);
      ((m[k + 1] += 11 * (P < 0.45 ? p0(0, 0.45, P) : 1 - p0(0.45, 0.8, P))),
        (m[k + 2] += 6 * E),
        (m[at + 1] -= 2.4 * E),
        (m[_0] += 1.5 * (p.side ? -1 : 1) * E));
    }
  }
  function Q(s, d, u) {
    let j = d.napping ? "rest" : d.air ? "alert" : ge("typing") ? "track" : "open",
      ee = -1 / 0;
    for (let p of v)
      for (let P of [p.clip.face, u === p.side ? p.clip.near : p.clip.far]) {
        let k = Wt(P, s - p.start),
          E = p.start + (p.slot === "reaction" ? 1e6 : p.slot === "greeting" ? 5e5 : 0);
        k && E > ee && ((ee = E), (j = k));
      }
    return j;
  }
  function De(s, d, u, j) {
    let ee = (Ee) => (N ? 1 : 1 - Math.exp(-d / Ee)),
      p = s < V || u.reading ? M : Ae,
      P = [0, 0, 1];
    if (ge("carry")) P = [Te.x * 0.9, -Te.y * 0.5, 0.8];
    else if (p && !N && !u.napping && !u.own) {
      let [Ee, t0] = T0(p);
      P = [Ee, -t0, T ? -40 : 30];
    }
    let [k, E] = j.map((Ee) => j0(Ee, P) / (L0(P) || 1)),
      z = Math.hypot(k, E) || 1,
      se = Math.min(1, z * 1.5) / z,
      D = k * se * 3 + b[F.ex] * 1.1,
      q = E * se * 2.7 - b[F.ey] * 1.1;
    ((Ne.x += (D - Ne.x) * ee(0.034)), (Ne.y += (q - Ne.y) * ee(0.034)));
    let ne = Math.max(Math.abs(D - Ne.x), Math.abs(q - Ne.y)),
      pe = 0;
    a.shader && (ve.uWorry = ke(b[F.worry], 0, 1));
    let facing = Math.atan2(j[2][0], j[2][2]),
      away = Math.abs(facing);
    ve.uFacing = Math.sign(facing) * 0.95 * p0(0.12, 1.5, away) * (1 - p0(1.9, 2.7, away));
    for (let Ee of v) pe = Wt(Ee.clip.tongue, s - Ee.start) ?? pe;
    if (a.shader || pe < 0 || ve.uTongue < 0) {
      pe >= 2 && ve.uTongue < 2
        ? (ve.uTongue = 2)
        : pe < 2 && ve.uTongue > 2.04
          ? (pe = 2)
          : ve.uTongue >= 2 && pe < 2 && (ve.uTongue = 0);
      let Ee = a.shader ? pe : Math.min(0, pe),
        t0 = Ee - ve.uTongue;
      ((ve.uTongue = Math.abs(t0) < 0.02 ? Ee : ve.uTongue + t0 * ee(a.shader ? 0.045 : 0.075)),
        (ne = Math.max(ne, Math.abs(t0))));
    } else ve.uTongue = pe;
    return (
      Le.forEach((Ee, t0) => {
        let h0 = Q(s, u, t0 ? 1 : -1),
          Ce = la[h0];
        Ce.forEach((po, Sa) => {
          let hn = po - Ee[Sa];
          ((Ee[Sa] += hn * ee(Sa < 4 ? 0.03 : 0.055)), (ne = Math.max(ne, Math.abs(hn))));
        });
        let [n0, He, ct, Ca, G0, Pt] = a.eye(Ee);
        (Ce[3] || (ve.uArc[t0] = h0 === "smile" ? -1 : 1), ve.uLid.set([n0 * 1.12, He * 1.12, ct * 1.12, Ca], t0 * 4));
        let lo = Math.max(0.6, He - Pt * 0.35),
          co = Math.max(0.6, ct - Pt * 0.35),
          uo = (Math.min(He, 7.8) - Math.min(ct, 7.8)) * 0.5;
        ve.uIris.set([Ne.x * 1.05 + b[F.stray + t0 * 2], ke(Ne.y * 1.05 + b[F.stray + t0 * 2 + 1] + uo * 0.5, -co, lo), G0 * 1.14, Pt * 1.14], t0 * 4);
      }),
      ne
    );
  }
  let R0 = (s, d, u, j, ee = 1, p = s, P = d, k = 0) => ({ uSeg: [s, d, p, P], uR: u, uSoft: k, uTint: [...j, ee] });
  function D0(s, d, u, j) {
    if (!r || !o) return;
    let ee = [],
      p = [];
    if (!u.air) {
      let E = u.lying ? 24 : u.sleeping || u.name === "bow" || u.name === "peer" ? 15 : 11.5,
        z = j.x + 3;
      ee.push(R0(z - E, -0.5, 17, [0, 0, 0], 0.3, z + E, -0.5, 4.6));
    }
    if (u.gripping) {
      let E = S.edge.uRimB.map((q) => q * 0.9 + 0.1),
        z = Xe("--scrape") * 1.4,
        se = t.grip[r0 + 3],
        D = t.grip[r0 + 1] + 11;
      for (let q of [-se, se])
        for (let ne of [-1, 0, 1]) {
          let pe = j.x + q + ne * 3.4;
          p.push(R0(pe, D, 0.7, E, z, pe, D + (ne ? 9 : 13)));
        }
    }
    for (let { clip: E, side: z, start: se } of v)
      if (E.shed) {
        let [D, q, ne, pe] = E.shed,
          Ee = s - se - D;
        for (let [t0, h0, Ce, n0, He, ct, Ca] of [
          [-1, 0, 25, 23, 16, 640, 1.7],
          [1, 118, 29, 18, 16, 590, 1.4],
          [-1, 288, 22, 13, 26, 790, 1.52],
        ].slice(0, q)) {
          let G0 = (Ee - h0 * ne) / (ct * pe),
            Pt = t0 * z;
          G0 <= 0 ||
            G0 >= 1 ||
            p.push(
              R0(
                (Pt > 0 ? 24 : -26) + Pt * Ce * ne * mr(G0 * 1.1),
                34 + (n0 * Math.sin(Math.min(1, G0 * 1.5) * Math.PI * 0.62) - He * G0 * G0 * 1.5) * ne,
                Ca,
                S.fur,
                0.8 * p0(0, 0.12, G0) * (1 - p0(0.62, 1, G0)),
              ),
            );
        }
      }
    if (ce && !u.air && !u.lying) {
      for (let [E, z, se, D] of [
        [-27, 72, 1.5, -27],
        [-32, 78, 2.6, -32],
        [-45, 88, 7, -37],
      ])
        p.push(R0(E, z, se + 1.2, _s, 1, D), R0(E, z, se, Fs, 1, D));
      for (let E of [-45, -41, -37]) p.push(R0(E, 88, 1.35, Is));
    }
    if (!_e) {
      let E = r.clientWidth || innerWidth,
        z = r.clientHeight || innerHeight,
        se = e.offsetWidth / 38 || 1;
      _e = { w: E, h: z, x: e.offsetLeft + Ha * se, y: z - e.offsetTop - e.offsetHeight - y0(), k: se };
    }
    let P = window.devicePixelRatio || 1,
      k = (E) => Math.max(1, Math.round(E * P));
    o.draw(d.mesh, d.verts, d.indices, S, ve, k(_e.w), k(_e.h), P, $0 * P * _e.k, _e.x * P, _e.y * P, ee, p);
  }
  let Be = {
    held() {},
    falling() {},
    grip() {},
    carry() {},
    task() {},
    napping(s) {
      ((Je = !1), s ? ((o0 = Ie()), n.bed && !N && Ge(n.bed(), 1, "ambient")) : u0("ambient"));
    },
    thinking(s) {
      ce = s;
    },
    "paw-at-status": Nt,
    landed(s) {
      s && (X.v -= 5.5);
    },
    play(s) {
      s && !ge("feather") && Ge(n.pulses.stalk, e.dataset.play === "left" ? -1 : 1, "ambient");
    },
    brushed(s) {
      s && !ge("petted") && Ge(n.pulses.brushed, e.dataset.brushed === "left" ? -1 : 1, "ear");
    },
    bored(s) {
      s ? Ge(n.pulses.bored, 1, "ambient") : u0("ambient");
    },
    typing(s) {
      s && !v.some((d) => d.clip === n.pulses.typing) && Ge(n.pulses.typing, 1, "ambient");
    },
    listening(s) {
      s && Ge(n.pulses.listening, e.dataset.listen === "right" ? 1 : -1, "ambient");
    },
    affection(s) {
      s && Ge(n.pulses.affection, Xe("--rub") || 1, "ambient");
    },
  };
  for (let s of ["yawn", "context-menu"])
    Be[s] = (d) => {
      d && Ge(n.pulses[s], 1, "ambient");
    };
  let f0 = new MutationObserver((s) => {
    for (let d of new Set(s.map((u) => u.attributeName.slice(5)))) Be[d](ge(d));
    e0();
  });
  f0.observe(e, { attributes: !0, attributeFilter: Object.keys(Be).map((s) => "data-" + s) });
  let Q0 = new AbortController(),
    { signal: aa } = Q0,
    dn = () => {
      ((_e = null), e0());
    };
  (matchMedia("(resolution: 1dppx)").addEventListener("change", dn, { signal: aa }),
    window.addEventListener("resize", dn, { signal: aa }));
  let io = 3e3;
  function na() {
    let s = document.createElement("canvas"),
      d = () => {
        try {
          o = On(s, a.shader);
        } catch (u) {
          ((o = null), !i && !s.getContext("webgl2")?.isContextLost() && console.warn(u));
        }
        return (o && (window.clearTimeout(W0.retry), (_e = null), ra(!0)), !!o);
      };
    return d()
      ? ((s.className = "cat3d"),
        s.setAttribute("aria-hidden", "true"),
        s.addEventListener(
          "webglcontextlost",
          (u) => {
            (u.preventDefault(), s === r && ((o = null), fn()));
          },
          { signal: aa },
        ),
        s.addEventListener(
          "webglcontextrestored",
          () => {
            s === r && d();
          },
          { signal: aa },
        ),
        r?.remove(),
        (r = s),
        e.after(s),
        !0)
      : !1;
  }
  let fn = () => {
    G &&
      J0("retry", io, () => {
        na() || ra(!1);
      });
  };
  function ra(s) {
    (i === s && ((i = !s), e.toggleAttribute("data-absent", i), e.dispatchEvent(new Event("presence"))), e0());
  }
  return (
    na() || ra(!1),
    {
      wear(s, d, u) {
        if (s !== a) {
          let ee = s.moves !== n;
          if (((a = s), ({ poses: t, moves: n } = s), (f = Va(s)), ee)) {
            let p = v;
            ((v = []),
              (Ye = null),
              (Je = !1),
              b.fill(0),
              L.fill(0),
              Re.fill(0),
              Se.set(t[ge("napping") ? "sleep" : "sit"]));
            for (let P of p) P.done?.();
            (delete ve.uWorry, o?.dispose(), (o = null), na() || ra(!1));
          }
        }
        let j = Ot.indexOf(Ra(d));
        (j !== B && (W.v += 7), (S = a.look(d, u)), (B = j), e0());
      },
      front() {
        ((oe = !0), e0());
      },
      turn(s) {
        let d = Ie();
        ((K = s !== void 0),
          (oe = !1),
          s !== void 0
            ? ((I.x += s), (I.v = ke(s / Math.max(0.008, (d - de) / 1e3), -9, 9)), (de = d))
            : (N || d - de > 60) && (I.v = 0),
          e0());
      },
      visible(s) {
        s !== G &&
          ((G = s),
          s
            ? (f.rest(), Mt(), fidget(), Nt(), e0(), o || (i ? na() : fn()))
            : (Jt(), (v = []), (Ye = null), (Qe = []), (Ae = M = null), (w = !0), (we = 0)));
      },
      motion(s) {
        (s !== N && ((v = []), (Ye = null)), (N = s), s && (Ae = null), Mt(), fidget(), e0());
      },
      react(s, d, u, j) {
        if (s === "done") return k0("reaction", j, "small");
        if (s === "triumph") return s0(j);
        ((s === "soft" || s === "firm") && (X.v -= s === "firm" ? 7 : 3),
          s === "belly" && (oe = !0),
          s === "extend" && (d = B0(re) > 0 ? -1 : 1));
        let ee = n.reactions[s](u, Ye === "failed");
        return Ge(ee, s === "return" ? -1 : d, "reaction", j);
      },
      act(s, d = 1, u) {
        return Ge(s, d, "reaction", u);
      },
      stopReaction() {
        u0("reaction");
      },
      greet(s, d, u) {
        return s === "delighted" ? k0("greeting", u) : Ge(n.greetings[s], d, "greeting", u);
      },
      stopGreeting() {
        u0("greeting");
      },
      touched(s) {
        ae = s;
      },
      earAt(s, d) {
        let { x: u, y: j } = Ke({ x: s, y: d });
        return ["left", "right"].find((ee, p) => a.ear.hit(u - Fe.x, j - Fe.y, p ? 1 : -1, _.yaw.x)) ?? null;
      },
      hangs: () => !!a.ear.folded,
      climbs: () => !!a.climbs,
      tailAt(s, d) {
        let { x: u, y: j } = Ke({ x: s, y: d });
        return ue.some((ee) => Math.hypot(ee[0] - u, ee[1] - j) < 10);
      },
      point(s, d) {
        ge("napping") ||
          N ||
          ((!Ae || Math.hypot(Ae.x - s, Ae.y - d) > 1) && ((ie = Ie()), (fe = B0(A.x) > 0 ? -1 : 1)),
          (Ae = { x: s, y: d }),
          e0());
      },
      leave() {
        ((Ae = null), (T = !1), e0());
      },
      typed(s) {
        if (N) return;
        let d = Ie(),
          u = Qe.at(-1);
        (s && ((M = s), (V = d + 720)),
          (!ge("reaction") || e.dataset.reaction === "keys") &&
            (!u || d - u.at > 88) &&
            Qe.push({ at: d, side: (l0 = 1 - l0) }),
          e0());
      },
      carryLook(s, d) {
        Te = { x: s, y: d };
      },
      carry(s, d) {
        (ze || ((ze = !0), cancelAnimationFrame(O), (O = 0), (Me = null)),
          Me && ((qe.x += ke((s - Me.x) / $0, -26, 26)), (qe.y -= ke((d - Me.y) / $0, -26, 26))),
          (Me = { x: s, y: d }),
          It());
      },
      drop() {
        ((ze = !1), (Me = null), (T = !1), e0());
      },
      dispose() {
        (Q0.abort(), f0.disconnect(), (G = !1), Jt(), o?.dispose(), (o = null), r?.remove());
      },
    }
  );
}
