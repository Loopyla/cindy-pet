// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
var Gt = new Map(),
  Rt = null,
  hr = (e, [a, t]) => e.wear(lizard, a, t);
function gr(e) {
  let a = fr(e, lizard);
  return (Gt.set(e, a), Rt && hr(a, Rt), a);
}
var ft = (e) => Gt.get(e);
function br(e, a) {
  Rt = [e, a];
  for (let t of Gt.values()) hr(t, Rt);
}
function yr() {
  for (let e of Gt.values()) e.dispose();
  Gt.clear();
}
function wr() {
  let e = $e,
    a = (n) => br((e = n), oa()),
    t = En(() => a(e));
  return {
    wear: a,
    remove() {
      (t(), yr());
    },
  };
}
function xr(e) {
  let { earAt: a, tailAt: t, hangs: n } = ft(e);
  return { pose() {}, reach() {}, still() {}, earAt: a, tailAt: t, hangs: n };
}
function vr(e) {
  let a = ft(e);
  function t() {
    (delete e.dataset.greeting, a.stopGreeting());
  }
  return {
    stop: t,
    play(n, r) {
      (t(),
        (e.dataset.greeting = r),
        a.greet(r, n, () => {
          e.dataset.greeting === r && delete e.dataset.greeting;
        }));
    },
  };
}
var Ua = (e, a) => ({ stage: a });
function kr(e) {
  let a = ft(e);
  function t() {
    (delete e.dataset.reaction, a.stopReaction());
  }
  return {
    cancel: t,
    play(n, r = 1, o) {
      (t(),
        !e.matches("[data-reduced],[data-paused]") &&
          ((e.dataset.reaction = n),
          a.react(n, r, o?.stage, () => {
            e.dataset.reaction === n && delete e.dataset.reaction;
          })));
    },
  };
}
function Mr(e) {
  let a,
    t,
    n,
    r = 0,
    o = 0,
    i = () => {
      ((t = a = n = void 0), (r = 0));
    };
  return {
    reset: i,
    restart() {
      (i(), (o = 0));
    },
    move(l, f, S) {
      if (Math.abs(l) > 66 || f < -64 || f > 13 || S < o) return (i(), !1);
      if (!t || S - t.at > 320 || Math.hypot(l - t.x, f - t.y) > 55)
        return (i(), (a = { x: l, y: f }), (t = { x: l, y: f, at: S }), !1);
      if (Math.hypot(l - t.x, f - t.y) < 1.2 || !a) return !1;
      t = { x: l, y: f, at: S };
      let B = l - a.x,
        G = f - a.y,
        N = Math.hypot(B, G);
      if ((!n && N >= 9 && (n = { x: B / N, y: G / N }), n)) {
        let O = B * n.x + G * n.y;
        ((r = Math.max(r, O)),
          r - O >= 6 &&
            (e(Math.max(-1, Math.min(1, l / 35)), Math.max(0, Math.min(1, (12 - f) / 48))), (o = S + 960), i()));
      }
      return !0;
    },
  };
}
var ya = () => new Date().getHours(),
  wa = () => ya() >= 23 || ya() < 5,
  Pr = () => ya() >= 5 && ya() < 11,
  Wa = () => new Date().toDateString();
var Tr = (e) => (e === "running" || e === "waiting" || e === "failed" ? e : "idle");
function Er() {
  let e = "idle",
    a = null;
  return {
    get activity() {
      return e;
    },
    change(t, n, r = !0) {
      let o = e;
      return t === o
        ? null
        : ((e = t),
          o === "running" && a && ((a.worked += n - a.since), (a.since = n)),
          t === "running"
            ? a
              ? ((a.since = n), null)
              : ((a = { worked: 0, since: n, whole: r }), "begin")
            : t === "waiting"
              ? null
              : t === "idle" && o === "running"
                ? "end"
                : ((a = null), null));
    },
    unseen(t) {
      (e === "idle" && (a = null),
        a && (e === "running" && ((a.worked += t - a.since), (a.since = t)), (a.whole = !1)));
    },
    seen(t) {
      a && (a.since = t);
    },
    settle() {
      let { worked: t, whole: n } = a ?? { worked: 0, whole: !1 };
      return ((a = null), t >= 3e5 ? "triumph" : n && t < 1e4 ? "noted" : "done");
    },
    forget() {
      a = null;
    },
  };
}
var Bs = ["task-start", "task-done", "typing", "affection", "wake-stretch", "listening", "yawn", "context-menu"],
  Os = 450,
  Cr = 1200,
  Vs = 15e3,
  Ga = ["chase", "belly", "hug", "laze", "upright"];
function Sr(e) {
  let a = { matches: !1 },
    t = !1,
    n = Er(),
    r = !1,
    o = !1,
    i = -1 / 0,
    l,
    f,
    S,
    B = () => n.activity === "running",
    G = () => n.activity === "waiting" || (n.activity === "failed" && !r),
    N = () => B() || G() || ie,
    O = (...c) => c.some((x) => e.hasAttribute("data-" + x)),
    we = (...c) => c.includes(e.dataset.reaction),
    R = () => !N() && !O("reaction", "greeting", "play", "affection", "typing", "napping", "carry"),
    Se = () => t && !N() && !O("napping", "carry"),
    Re = () => performance.now() - i < Cr,
    xe = () => Pe || O("carry", "typing", "greeting", "affection") || we(...Ga),
    m = 0,
    h = xr(e),
    v = vr(e),
    y = kr(e),
    b = new Map();
  function L(c) {
    (window.clearTimeout(b.get(c)), b.delete(c));
  }
  function w(c, x, C) {
    (L(c),
      b.set(
        c,
        window.setTimeout(() => {
          (b.delete(c), t && !a.matches && C());
        }, x),
      ));
  }
  function g(c, x = 1, C) {
    !t || a.matches || (window.clearTimeout(o0), delete e.dataset.listening, delete e.dataset.brushed, y.play(c, x, C));
  }
  let H = 0,
    A = -1 / 0,
    J = -1 / 0,
    _ = 0,
    re = 0,
    U = 0,
    Y = -1 / 0,
    I = 0,
    K = null,
    oe = null,
    de = null,
    W = -1 / 0,
    X = 0,
    le = -1 / 0,
    he = null,
    me = 0,
    Le = "nod",
    Ne = -1 / 0,
    ve = !1,
    Ae = [],
    M = null,
    V = null,
    T = null,
    $ = () => {
      let c = M ?? V ?? (a.matches ? null : T);
      if (!c) {
        ((m = 0), h.pose(0, 0, 0));
        return;
      }
      let x = { left: 0, top: 0, width: 38, height: 37 },
        C = c.x - x.left - x.width / 2,
        Q = c.y - x.top - x.height * 0.52,
        De = !M && Math.abs(C) <= 66 && Q >= -81 && Q <= 0;
      if (M || V || c !== K || B() || fe || O("typing")) {
        ((m = 0), h.pose(Math.tanh(C / (De ? 57 : 110)), Math.tanh(C / (De ? 25 : 60)), Math.tanh(Q / (De ? 30 : 85))));
        return;
      }
      let R0 = 4.5,
        D0 = 2.5;
      Math.abs(Q) >= R0 ? (m = Q < 0 ? -1 : 1) : Q * m <= D0 && (m = 0);
      let Be = Math.max(0, Math.min(1, (2 - Q) / 9, (Q + 95) / 14, (78 - Math.abs(C)) / 12)),
        f0 = m * Math.min(1, (Math.abs(Q) - D0) / (15 + Math.max(0, Math.abs(C) - 28) * 0.5));
      h.pose(Math.tanh(C / (110 - 53 * Be)), Math.tanh(C / (60 - 35 * Be)), f0, f0);
    },
    ie = !1,
    fe = !1,
    Pe = !1,
    Te = null;
  function ze() {
    (e.toggleAttribute("data-thinking", !!M), e.toggleAttribute("data-paw-at-status", fe), $(), ae());
  }
  let Ve = new Map(),
    Me = (c, x) => {
      let C = Ve.get(c);
      (C !== void 0 && window.clearTimeout(C),
        e.setAttribute(`data-${c}`, ""),
        Ve.set(
          c,
          window.setTimeout(() => {
            (e.removeAttribute(`data-${c}`), Ve.delete(c));
          }, x),
        ));
    },
    qe = () => {
      for (let c of Ve.values()) window.clearTimeout(c);
      Ve.clear();
      for (let c of Bs) e.removeAttribute("data-" + c);
    },
    o0,
    Je,
    Qe,
    l0 = () => {
      (window.clearTimeout(Qe), (Qe = void 0), L("idle"), L("nest"), L("dream"), delete e.dataset.bored);
    };
  function ce(c = Le) {
    R() && (c === "lick" && it(!1), g(c, -1), (Le = c === "nod" ? "lick" : "nod"));
  }
  let ae = () => {
    Qe !== void 0 ||
      !Se() ||
      (Qe = window.setTimeout(
        () => {
          ((Qe = void 0),
            Se() &&
              (delete e.dataset.brushed,
              e.toggleAttribute("data-bored", !0),
              wa() && Me("yawn", 860),
              w("idle", 1300, ce),
              w("nest", 5500, () => {
                performance.now() - A < 16500 && g("nest");
              }),
              (Qe = window.setTimeout(
                () => {
                  ((Qe = void 0), Se() ? Fe() : delete e.dataset.bored);
                },
                wa() ? 3600 : 7200,
              ))));
        },
        wa() ? 3e3 : 4800,
      ));
  };
  function Fe(c = 0) {
    (u0(),
      l0(),
      delete e.dataset.bored,
      (H = performance.now() - c),
      Me("yawn", 860),
      e.toggleAttribute("data-napping", !0),
      w("dream", Math.max(0, 6900 - c), () => {
        O("napping") && g("dream", -1);
      }));
  }
  let ue = (c = 1, x = !1) => {
      let C = O("napping"),
        Q = C && x && !a.matches ? Ua(e, performance.now() - H >= 5500 ? "deep" : "light") : void 0;
      if (
        (C && (y.cancel(), delete e.dataset.yawn, L("dream"), (T = null), $()),
        l0(),
        e.removeAttribute("data-napping"),
        ae(),
        Q)
      ) {
        A = performance.now();
        let De = Q.stage === "deep";
        (Me("wake-stretch", De ? 2400 : 1230), g(De ? "shake" : "rouse", c, Q));
      }
    },
    _e,
    Ie,
    ge = !0,
    Xe = 0,
    y0 = ["playful", "cheek", "sniff", "knead"],
    Ke = () => {
      (window.clearTimeout(Ie), delete e.dataset.petted);
    },
    T0 = () => {
      (window.clearTimeout(_e), delete e.dataset.play, delete e.dataset.feather, (V = null));
    },
    Ge = (c, x, C = !1) => {
      if (!((!C && (M || e.dataset.greeting)) || a.matches || O("no-room") || e.dataset.play)) {
        if ((ue(), Ke(), C)) {
          let Q = { left: 0, top: 0, width: 38, height: 37 };
          ((V = { x: Q.left + Q.width * (c < 0 ? 0.08 : 0.92), y: Q.top + Q.height * 0.46 }),
            (e.dataset.feather = c < 0 ? "left" : "right"),
            $());
        }
        (h.reach(c, x),
          (e.dataset.play = c < 0 ? "left" : "right"),
          (_e = window.setTimeout(
            () => {
              (T0(), $());
            },
            C ? 1050 : 900,
          )));
      }
    },
    c0 = Mr((c) => {
      he ||
        !T ||
        (performance.now() < I && e.dataset.reaction === "miss") ||
        ((he = { ...T, at: performance.now(), side: c < 0 ? -1 : 1 }),
        g("spring", he.side),
        w("hunt", 380, () => {
          if (!he) return;
          let { x, y: C, side: Q } = he,
            De = T && Math.hypot(T.x - x, T.y - C) < 9 && C >= -9 && x >= -6 && x <= 44;
          ((he = null), g(De ? "caught" : "miss", Q), (I = performance.now() + 1500));
        }));
    }),
    k0,
    s0 = null,
    Ye = 0,
    d0 = 0,
    S0 = 0;
  function N0() {
    ((oe = de = null), L("curious"), window.clearTimeout(o0));
  }
  function it(c = !0) {
    if (c && t && K && !O("carry", "napping", "greeting", "play", "affection")) {
      let x = performance.now(),
        C = K.x < 19 ? -1 : 1;
      ((Y = x), !he && !N() && !e.dataset.reaction && Math.abs(K.x - 19) < 55 && g("search", C));
    }
    (N0(),
      (K = null),
      L("lean"),
      L("peek"),
      (m = 0),
      (me = 0),
      (s0 = T = null),
      delete e.dataset.brushed,
      delete e.dataset.listen,
      c0.reset(),
      $());
  }
  function u0(c = !1) {
    ((Pe = !1),
      (Te = null),
      c && ((S0 = d0 = I = U = 0), (J = A = -1 / 0), (Le = "nod"), c0.restart()),
      window.clearTimeout(k0),
      window.clearTimeout(Je),
      v.stop(),
      T0(),
      Ke(),
      qe(),
      it(!1),
      y.cancel());
    for (let x of b.values()) window.clearTimeout(x);
    (b.clear(), (he = null), (Y = W = le = -1 / 0), (X = 0), (m = 0));
  }
  function W0(c, x) {
    if (!t || Pe || a.matches || O("carry") || O("napping", "wake-stretch", "affection")) return;
    let C = performance.now(),
      Q = K,
      De = c < 19 ? -1 : 1;
    if (((K = { x: c, y: x, at: C }), (T = K), $(), he)) {
      if (C - he.at < 245 && Math.abs(c - he.x) > 16) {
        let Be = he.side;
        ((he = null), L("hunt"), g("brake", Be));
      }
      return;
    }
    if (
      (c >= 0 && c <= 38 && x >= 0 && x <= 37 && ue(),
      B() || ie || O("greeting", "play", "typing") || we("soft", "firm", ...Ga))
    )
      return;
    if (
      (we("nod", "nest", "lick") && y.cancel(),
      oe && Math.hypot(c - oe.x, x - oe.y) > 2.5 && ((oe = null), L("curious")),
      c > 4 && c < 29 && x > 8 && x < 19 && me && s0 && (c - s0.x) * me >= 8)
    ) {
      (L("peek"), L("lean"), (me = 0), (s0 = null), (d0 = C + 2400), g("trust", De));
      return;
    }
    if (c > 4 && c < 29 && x > 8 && x < 19) {
      (!s0 || C - Ye > 900) && ((s0 = { x: c, y: x }), (Ye = C));
      let Be = c - s0.x;
      if (C >= d0 && !me && Math.abs(Be) >= 4 && Math.abs(Be) < 9 && C - Ye > 55) {
        let f0 = Math.sign(Be);
        w("lean", 195, () => {
          ((me = f0),
            g("lean", f0),
            w("peek", 690, () => {
              ((me = 0), (s0 = null), g("peek", f0));
            }));
        });
      }
      if (C >= d0 && C - Ye >= 130 && Math.abs(Be) >= 9 && Math.abs(x - s0.y) < 5) {
        (L("lean"),
          L("peek"),
          (me = 0),
          y.cancel(),
          (U = 0),
          window.clearTimeout(o0),
          c0.reset(),
          (s0 = null),
          (d0 = C + 2700),
          e.style.setProperty("--rub", Be < 0 ? "-1" : "1"),
          Me("affection", 1650),
          lt());
        return;
      }
    } else ((s0 = null), L("lean"));
    if (G() || (x <= 8 && c0.move(c - 19, x, C) && ue(), x > 8 && c0.reset(), he || me || O("affection"))) return;
    if (C - Y < 1050 && Math.abs(c - 19) < 24 && Math.abs(x - 19) < 32) {
      ((Y = -1 / 0), (I = C + 1500), g("return", De));
      return;
    }
    if ((Math.abs(c - 19) <= 16 && x >= 9 && x <= 30 && (de = K), de && Math.abs(c - 19) >= 33)) {
      let Be = de;
      if (
        ((de = null),
        C >= I &&
          !e.dataset.reaction &&
          C - Be.at < 125 &&
          (Be.x - 19) * De >= -2 &&
          Math.abs(x - Be.y) < 16 &&
          (c - Be.x) * De >= 17)
      ) {
        ((Y = C), (I = C + 2300), g("farewell", De));
        return;
      }
    }
    let R0 = Math.abs(c - 19) < 34 && x > -10 && x < 44;
    if (Q && R0 && C >= I && C - Q.at < 170 && !e.dataset.reaction) {
      let Be = c - Q.x,
        f0 = Math.hypot(Be, x - Q.y);
      (f0 > 26 && (Q.x - 19) * (c - 19) < 0 && Math.abs(c - 19) > 12
        ? g("pass", De)
        : f0 > 21 && Math.abs(Q.x - 19) > 26
          ? g("startle", De)
          : x > 19 && Math.abs(Be) > 4 && (Q.x - 19) * Be > 0 && Math.abs(Q.x - 19) < 15 && g("hesitate", De),
        e.dataset.reaction && (I = C + 2400));
    }
    if (e.dataset.reaction) return;
    (window.clearTimeout(o0),
      c >= -26.6 && c <= 64.6 && x >= -25.9 && x <= 55.5
        ? ((e.dataset.listen = c < 19 ? "left" : "right"),
          x >= 25 && x <= 33 && Math.abs(c - 19) >= 10 && Math.abs(c - 19) <= 23 && C >= S0
            ? oe ||
              ((oe = { x: c, y: x }),
              w("curious", 690, () => {
                !oe || !T || !R() || ((S0 = performance.now() + 4500), g("curious", De));
              }))
            : C >= S0 &&
              !O("play") &&
              (o0 = window.setTimeout(() => {
                if (!(!t || !R())) {
                  if (((S0 = performance.now() + 4500), x > 33 && c < 15)) {
                    (ue(), g("extend"));
                    return;
                  }
                  if (x < -6 && Math.abs(c - 19) < 33) {
                    (ue(), g("stand", De));
                    return;
                  }
                  Me("listening", 1360);
                }
              }, 360)))
        : (delete e.dataset.listen, delete e.dataset.listening));
    let D0 = h.hangs()
      ? h.earAt(c, x)
      : x > 0 && x < 14.43
        ? c > 38 * 0.08 && c < 38 * 0.37
          ? "left"
          : c > 38 * 0.66 && c < 38 * 0.94
            ? "right"
            : ""
        : "";
    D0 ? (e.dataset.brushed = D0) : delete e.dataset.brushed;
  }
  function J0(c, x, C) {
    if (!t) return;
    let Q = c < 19 ? -1 : 1,
      De = performance.now();
    if (O("napping")) {
      ue(Q, !0);
      return;
    }
    let R0 = e.dataset.reaction === "flinch";
    (u0(), ue(), lt(), (T = { x: c, y: x }), $());
    let D0 = C === "tap" && h.earAt(c, x),
      Be = D0 && h.hangs(),
      f0 = c < 15.2 || (c <= 22.8 && ge);
    if (
      (C === "tap"
        ? ((U = De - J < 950 && Math.hypot(c - _, x - re) < 6 ? U + 1 : 1), (J = De), (_ = c), (re = x))
        : (U = 0),
      a.matches)
    )
      ((e.dataset.greeting = "delighted"),
        (k0 = window.setTimeout(() => {
          delete e.dataset.greeting;
        }, 1100)));
    else if (C === "tap" && U >= 3) ((U = 0), g("flinch", Q));
    else if (R0 && C === "pat") g("trust", Q);
    else if (C === "tap" && !Be && h.tailAt(c, x)) g("tail");
    else if (C === "tap" && !Be && c >= 26 && x >= 20) g("back");
    else if (C === "tap" && !Be && x >= 18 && x < 26 && (c < 13 || c > 21)) g("cheek", Q);
    else if (C === "tap" && x >= 30 && c < 26) g("groom", Q);
    else if (D0 || C === "pat") {
      let Q0 = D0 || "left";
      ((e.dataset.petted = Q0), v.play(Q0 === "left" ? -1 : 1, "nuzzle"), (Ie = window.setTimeout(Ke, 680)));
    } else if (C === "doubletap") v.play(ge ? -1 : 1, "delighted");
    else {
      let Q0 = C === "play" ? "playful" : y0[Xe];
      (C === "tap" && (Xe = (Xe + 1) % y0.length),
        (ge = !f0),
        Q0 === "knead" && (Le = "groom"),
        Q0 === "playful" && Ge(f0 ? -0.85 : 0.85, 0.65, !0),
        v.play(f0 ? -1 : 1, Q0));
    }
  }
  function Jt() {
    let c = performance.now();
    !R() || c - Ne < Vs || ((Ne = c), l0(), g("ponder"), w("ponder", 8e3, ae));
  }
  function e0(c, x, C) {
    w("next", x, () => {
      e.dataset.reaction === c && C();
    });
  }
  function Qt() {
    (u0(), ue(), lt(), l0(), (ve = !0), g("belly"), e0("belly", 3200, It));
  }
  function It(c = 1 + Math.floor(Math.random() * 3)) {
    (g("hug"), e0("hug", 1500 + Math.random() * 700, () => (c > 1 ? It(c - 1) : Mt())));
  }
  function Mt() {
    (g("laze"), e0("laze", 2400 + Math.random() * 2800, () => (Math.random() < 0.65 ? It() : Mt())));
  }
  function Nt() {
    (u0(), ue(), g("chase"), e0("chase", 2700, () => g("groom")));
  }
  function Ta(c, x) {
    let C = performance.now(),
      Q = Ae.at(-1);
    return (
      Q && C - Q.at > 950 && (Ae = []),
      !h.tailAt(c, x) && !(Ae.length && Math.hypot(c - Q.x, x - Q.y) < 6)
        ? ((Ae = []), !1)
        : (Ae.push({ x: c, y: x, at: C }), Ae.length < 3 ? !1 : ((Ae = []), !0))
    );
  }
  function M0(c, x) {
    let C = performance.now(),
      Q = c && c.x < 19 ? -1 : 1;
    (x && (N0(), y.cancel(), Me("typing", 580)),
      X >= 4 && C - le > 1600 && ((le = C), g("keys", Q)),
      w("pause", 680, () => {
        (X >= 3 && !N() && (g("pause", Q), c && w("ponder", 1900, Jt)), (X = 0));
      }),
      c &&
        (window.clearTimeout(Je),
        (T = c),
        $(),
        (Je = window.setTimeout(() => {
          T === c && ((T = K), $());
        }, 720))));
  }
  function ea(c) {
    let x = performance.now() - H,
      C = e.dataset.reaction === "dream" ? "dream" : x >= 5500 ? "deep" : x < 2820 ? "dozing" : "light",
      Q = Ua(e, C);
    (u0(),
      ue(),
      l0(),
      (A = W = performance.now()),
      (X = 1),
      (Te = c),
      (Pe = !0),
      y.play("keyWake", c && c.x < 19 ? -1 : 1, Q),
      w("keyWake", C === "dream" ? 1270 : C === "deep" ? 1210 : C === "light" ? 1100 : 1050, () => {
        ((Pe = !1), ze(), !ie && !B() && M0(Te, !1), (Te = null));
      }));
  }
  function A0() {
    !t || o || (!B() && !G()) ? delete e.dataset.task : e.dataset.task !== n.activity && (e.dataset.task = n.activity);
  }
  function lt() {
    n.activity !== "failed" || r || ((r = !0), window.clearTimeout(f), A0(), ae());
  }
  function ta() {
    G() &&
      ((o = !0),
      A0(),
      window.clearTimeout(S),
      (S = window.setTimeout(
        () => {
          ((o = !1), A0());
        },
        Math.max(0, i + Cr - performance.now()),
      )));
  }
  function Ea(c) {
    let x = n.settle();
    if ((A0(), !(!t || Re() || O("napping") || xe()))) {
      if (a.matches) {
        ((e.dataset.task = "done"), (l = window.setTimeout(A0, 2400)));
        return;
      }
      if ((u0(), ue(), c || x === "noted")) {
        g("noted");
        return;
      }
      (g(x), Me("task-done", 1260), Me("wake-stretch", 1120));
    }
  }
  return {
    rest: ze,
    pose: h.pose,
    move: W0,
    leave: it,
    reset: u0,
    wake: ue,
    // Picked from the right-click menu.
    trick(c) {
      t && !O("carry") && (u0(), ue(), lt(), T0(), g(c, Math.random() < 0.5 ? -1 : 1));
    },
    nap() {
      t && !O("carry", "napping") && !N() && (u0(), y.cancel(), lt(), T0(), Fe());
    },
    pulse: Me,
    sleep: Fe,
    idle: ce,
    carry(c) {
      (c === "lift" && (ue(), u0(), lt(), l0(), delete e.dataset.thinking, delete e.dataset.pawAtStatus),
        (c === "soft" || c === "firm") && ae(),
        g(c));
    },
    visible(c) {
      ((t = c),
        e.toggleAttribute("data-paused", !t),
        t
          ? (n.seen(performance.now()), A0(), ze())
          : (n.unseen(performance.now()),
            window.clearTimeout(l),
            window.clearTimeout(S),
            (o = !1),
            A0(),
            u0(!0),
            l0(),
            h.still()));
    },
    motion(c) {
      a.matches !== c && ((a.matches = c), e.toggleAttribute("data-reduced", c), u0(), ze());
    },
    tap(c, x = 19, C = 19) {
      if ((window.clearTimeout(k0), ve)) {
        ve = !1;
        return;
      }
      if (!(!t || O("carry"))) {
        if (c !== "play" && !a.matches && Ta(x, C)) {
          Nt();
          return;
        }
        c === "tap" ? (k0 = window.setTimeout(() => J0(x, C, c), 320)) : J0(x, C, c);
      }
    },
    press(c) {
      (L("hold"), c ? ((ve = !1), w("hold", Os, Qt)) : we("belly", "hug", "laze") && (g("upright"), ae()));
    },
    morning() {
      return !t || Pe || N() || O("reaction", "greeting", "play", "typing", "carry")
        ? !1
        : (u0(), ue(), g("extend"), !0);
    },
    typing(c) {
      if (!t || O("carry")) return;
      if ((Re() || lt(), (i = performance.now()), ta(), a.matches)) {
        ue();
        return;
      }
      if (Pe) {
        ((Te = c), X++, (W = performance.now()));
        return;
      }
      if (O("napping")) {
        ea(c);
        return;
      }
      if (O("play", "greeting", "affection", "wake-stretch")) return;
      ue();
      let x = performance.now();
      ((X = x - W > 680 || we(...Ga) ? 1 : X + 1), (W = x), M0(c, X === 1));
    },
    activity(c, x = !0, C = !1) {
      if (c === n.activity) return;
      let Q = n.change(c, performance.now(), x && t);
      if (
        (window.clearTimeout(l),
        window.clearTimeout(f),
        (r = !1),
        c === "failed" && (f = window.setTimeout(lt, 18e4)),
        !t || !x)
      ) {
        (Q === "end" && n.forget(), t && (G() && ue(), A0(), ae()));
        return;
      }
      if (Q === "end") {
        ((l = window.setTimeout(() => Ea(C), 300)), ae());
        return;
      }
      e.toggleAttribute("data-knock", G());
      let De = () => {
        (Q === "begin" && (u0(), ue(), g("begin"), Me("task-start", 1020)),
          G() && (Re() ? ta() : xe() || (u0(), ue()), l0()),
          A0(),
          ae());
      };
      Pe || O("carry") ? A0() : O("napping") && !a.matches ? w("activity", 100, De) : De();
    },
    status(c, x) {
      let C = c && !M;
      if (((ie = !!c || x), (M = c), (fe = x), !t || Pe || O("carry"))) return;
      let Q = () => {
        (M && (c0.reset(), T0()),
          ie && (N0(), ue()),
          C && M && !G() && !O("greeting") && g("wait", M.x < 19 ? -1 : 1),
          ze());
      };
      ie && O("napping") && !a.matches ? w("status", 100, Q) : (L("status"), Q());
    },
  };
}
function Ar(e) {
  let a = gr(e),
    t = Sr(e);
  return {
    ...t,
    pose(n, r, o) {
      a.carryLook(r, o);
    },
    tap(n, r, o) {
      (a.touched(n === "tap" && r !== void 0 && o !== void 0 ? { x: r, y: o } : null), t.tap(n, r, o));
    },
    press(n) {
      (n && a.touched(n), t.press(n));
    },
    move(n, r) {
      (t.move(n, r), a.point(n, r));
    },
    leave(n) {
      (t.leave(n), a.leave());
    },
    reset(n) {
      (t.reset(n), a.leave());
    },
    typing(n) {
      (t.typing(n), a.typed(n));
    },
    visible(n) {
      (t.visible(n), a.visible(n));
    },
    motion(n) {
      (t.motion(n), a.motion(n));
    },
  };
}
var qs = 0.3333333333333333,
  Rr = 8,
  jt = 38,
  xa = 37,
  Hs = 5.5,
  ja = 0.85,
  Lr = 9e3,
  Us = 0.35,
  zr = 0.6,
  Ws = 0.5,
  Gs = 0.2,
  js = 0.5,
  Ks = 0.6,
  Ys = 22,
  Xs = 18,
  $s = 0.35,
  Zs = 130,
  Js = 0.62,
  Qs = 930,
  Kt = 1180,
  Fr = 110,
  Ka = 0.018,
  ei = 320,
  ti = 0.24,
  ai = 420,
  ni = 0.28,
  ri = 1.45,
  _r = 0.82,
  Ir = 4.4,
  oi = 2.2,
  si = 34,
  ii = 16,
  li = 9,
  va = 4,
  ka = 1.3,
  ci = 22,
  Nr = 1.4,
  Dr = 1.18,
  ui = 0.05,
  pi = 170,
  mi = 0.42,
  di = 34,
  fi = 2,
  Br = 0.45,
  Ya = 45,
  Or = 30,
  hi = 20,
  gi = 54,
  Vr = 0.45,
  qr = 2.6,
  bi = 5,
  yi = 0.9,
  Hr = 0.95,
  wi = ["lx", "ly", "rx", "ry", "tail"],
  Xa = { lx: 0, ly: 0, rx: 0, ry: 0, tail: 0 },
  xi = { lx: 0, ly: 3, rx: 0, ry: 3, tail: 0 },
  Ur = { lx: -0.6, ly: 2.6, rx: 0.6, ry: 2.6, tail: -10 },
  Wr = (e, a, t, n, r = 1) => a + (-t * e - 2 * r * Math.sqrt(t) * a) * n;
function vi(e, a) {
  return Math.min(1.2, Math.max(0.12, (-a + Math.sqrt(a * a - 2 * 2600 * e)) / 2600));
}
function ki(e) {
  let a = e - ni;
  if (a <= 0) return { power: 0, phase: 0 };
  let t = a % ri;
  return { power: t < _r ? Math.sin((Math.PI * t) / _r) ** 0.6 : 0, phase: a };
}
function Gr(e, a) {
  let t = "rest",
    n = 0,
    r = 0,
    o = 0,
    i = 0,
    l = 0,
    f = 0,
    S = 0,
    B = 0,
    G = 0,
    N = 0,
    O = 0,
    we = 0,
    R = 0,
    Se = 0,
    Re = null,
    xe = null,
    m = 0,
    h = null,
    v = 0;
  function y() {
    ((h = null),
      (v = 0),
      e.style.removeProperty("--scrape"),
      e.removeAttribute("data-grip"),
      e.style.removeProperty("--grip-l"),
      e.style.removeProperty("--grip-r"));
  }
  let b = 0,
    L = 0,
    w = 0,
    g = 1,
    H = 0,
    A = 0,
    J = 0,
    _ = { ...Xa },
    re = new Map(),
    U,
    Y = (M, V) => {
      re.get(M) !== V && (re.set(M, V), e.style.setProperty(M, V));
    },
    I = () => {
      let M = e.style,
        V = t === "falling";
      a.position(n, r, V);
      let T = `${l.toFixed(4)}rad`;
      re.get("rotate") !== T && ((M.rotate = T), re.set("rotate", T));
      let $ = ((S / jt) * 100).toFixed(3) + "% " + ((B / xa) * 100).toFixed(3) + "%";
      re.get("transform-origin") !== $ && ((M.transformOrigin = $), re.set("transform-origin", $));
      let ie = Math.sin(2 * Math.PI * Ir * w) * L,
        fe = Math.sin(2 * Math.PI * oi * w) * L,
        Pe = Math.max(0, g - 1) * Br;
      (Y("--paw-l", `${(_.lx + (Ya - hi) * Pe - ka * ie).toFixed(2)}px ${(_.ly + va * Math.max(0, ie)).toFixed(2)}px`),
        Y(
          "--paw-r",
          `${(_.rx + (Ya - gi) * Pe + ka * ie).toFixed(2)}px ${(_.ry + va * Math.max(0, -ie)).toFixed(2)}px`,
        ),
        Y("--tail-swish", `${(_.tail + ci * fe).toFixed(2)}deg`));
      let Te = g - 1,
        ze = di * Te - fi,
        Ve = Math.max(0, Te) * Br,
        Me = (o0) => (Ya - o0) * Ve;
      (Y("--body-y", g.toFixed(4)),
        Y("--body-x", (1 - Ve).toFixed(4)),
        Y("--hind-show", Math.max(0, Math.min(1, Te / 0.1)).toFixed(3)),
        Y("--hind-l", `${(Me(Or) - ka * ie).toFixed(2)}px ${(ze - v + va * Math.max(0, -ie)).toFixed(2)}px`),
        Y("--hind-r", `${(-Me(Or) + ka * ie).toFixed(2)}px ${(ze + va * Math.max(0, ie)).toFixed(2)}px`),
        Y("--tail-drop", `0px ${ze.toFixed(2)}px`));
      let qe = `${A}|${J}`;
      qe !== U && (a.look(A * 0.7, A, J), (U = qe));
    },
    K = (M = !1) => {
      (y(), (t = "rest"), (Re = xe = null), (n = r = o = i = l = f = L = H = A = J = 0), (g = 1), Object.assign(_, Xa));
      for (let V of [
        "translate",
        "rotate",
        "transform-origin",
        "--paw-l",
        "--paw-r",
        "--tail-swish",
        "--body-x",
        "--body-y",
        "--hind-show",
        "--hind-l",
        "--hind-r",
        "--tail-drop",
      ])
        (e.style.removeProperty(V), re.delete(V));
      ((U = void 0),
        e.removeAttribute("data-carry"),
        e.removeAttribute("data-held"),
        e.removeAttribute("data-falling"),
        a.onSettle(M));
    },
    oe = () => {
      (e.removeAttribute("data-landed"),
        e.offsetWidth,
        e.toggleAttribute("data-landed", !0),
        window.clearTimeout(b),
        (b = window.setTimeout(() => e.removeAttribute("data-landed"), ai)));
    },
    de = (M, V, T) => {
      let $ = 1 - Math.exp(-ii * T);
      for (let ie of wi) _[ie] += (M[ie] - _[ie]) * $;
      ((L += (V - L) * (1 - Math.exp(-li * T))), (w += T));
    },
    W = (M, V, T) => {
      let $ = 1 - Math.exp(-bi * T);
      ((A += (Math.max(-1, Math.min(1, M)) - A) * $), (J += (V - J) * $));
    },
    X = (M, V) => {
      ((H = Wr(g - M, H, pi, V, mi)), (g += H * V));
    },
    le = (M, V) => {
      let T = S - M,
        $ = B - V,
        ie = Math.cos(l),
        fe = Math.sin(l);
      ((n += T - (T * ie - $ * fe)), (r += $ - (T * fe + $ * ie)), (S = M), (B = V));
    },
    he = (M, V) => {
      let T = 1 - Math.exp(-Ys * M);
      ((S += (jt * Ws - S) * T), (B += (xa * Gs - B) * T));
      let $ = G - S,
        ie = N - B,
        fe = 1 - Math.exp(-Xs * M),
        Pe = Math.max(-Lr, Math.min(Lr, ((($ - n) / M - o) * fe) / M));
      ((o += (($ - n) / M - o) * fe), (i += ((ie - r) / M - i) * fe), (n = $), (r = ie));
      let Te = (V - R) / 1e3,
        ze = Te < Vr ? 0 : (Te - Vr) % qr < qr / 2 ? -1 : 1;
      if (a.reduced()) {
        ((l = f = H = 0), (g = Nr), (A = ze), (J = Hr), de(xi, 0, M));
        return;
      }
      W(ze - l * yi, Hr, M);
      let { power: Ve, phase: Me } = ki(Te);
      de({ lx: 0, ly: 3.5, rx: 0, ry: 3.5, tail: 4 * Math.sin(Math.PI * Me) }, Ve, M);
      let qe = Math.sin(2 * Math.PI * Ir * w) * L;
      X(Nr + ui * qe, M);
      let o0 = Math.max(8, xa * 0.75 - B),
        Je = Math.max(0, Math.abs(l) - zr) / (ja - zr);
      ((f += ((-2600 * Math.sin(l) + Us * Pe * Math.cos(l)) / o0 + si * qe - (Hs + 40 * Je * Je) * f) * M),
        (l = Math.max(-ja, Math.min(ja, l + f * M))));
    };
  function me(M, V) {
    if (!h) return;
    let T = Math.min(1, Math.max(0, (V - h.start) / Kt)),
      $ = (Te, ze) => {
        let Ve = Math.max(0, Math.min(1, (T - Te) / (ze - Te)));
        return Ve * Ve * (3 - 2 * Ve);
      },
      ie = Math.max(0, 1 - T / 0.13);
    if (
      ((r = -h.height * ((1 - Ka) * (1 - T) + Ka * ie ** 3)),
      (n = h.x * (1 - $(0, 0.34))),
      (v = 7 * $(0, 0.1) * (1 - $(0.72, 0.9))),
      T >= 1 - Fr / Kt)
    ) {
      (h.bracing || ((h.bracing = !0), e.removeAttribute("data-grip"), a.gesture?.("brace")),
        de(Ur, 0, M),
        X(Dr, M),
        W(0, 1, M));
      return;
    }
    let fe = Math.sin(T * 4 * Math.PI) * $(0.02, 0.17) * (1 - $(0.7, 0.89)),
      Pe = $(0.1, 0.26) * (1 - $(0.75, 0.9)) * (0.18 + 0.25 * Math.abs(fe));
    (e.style.setProperty("--scrape", String(Pe)),
      e.style.setProperty("--grip-l", Math.max(0, fe) * 8 + "px"),
      e.style.setProperty("--grip-r", Math.max(0, -fe) * 8 + "px"),
      de({ lx: 0, ly: 0, rx: 0, ry: 0, tail: -13 * fe }, 0.23, M),
      X(1.28 + 0.14 * $(0.02, 0.14) - 0.18 * $(0.7, 0.9), M),
      W(fe * 0.7, T < 0.26 ? -0.96 : 1, M));
  }
  function Le(M, V) {
    let T = Math.max(65, Math.min(225, V * ti));
    ((xe = { start: M, height: T ** 2 / (2 * 2600), duration: Math.max(115, (2e3 * T) / 2600) }),
      (n = r = 0),
      (Re = null),
      y(),
      e.removeAttribute("data-falling"),
      oe(),
      a.gesture?.(V > ei ? "firm" : "soft"));
  }
  function Ne(M, V) {
    if (a.reduced()) return !0;
    if (((f = Wr(l, f, Zs, M, Js)), (l += f * M), xe)) {
      let fe = V - xe.start,
        Pe = Math.min(1, Math.max(0, (fe - 32) / xe.duration));
      return ((r = -4 * xe.height * Pe * (1 - Pe)), de(Xa, 0, M), X(1, M), W(0, 0, M), fe >= xe.duration + 90);
    }
    let T = Re,
      $ = Math.max(0, V - T.start),
      ie;
    if (T.catchAt && $ >= T.catchAt) {
      if (!h) {
        let fe = T.catchAt / T.duration;
        ((h = {
          start: T.start + T.catchAt,
          bracing: !1,
          x: T.x * (1 - fe),
          height: -T.y * (1 - fe) * (1 + fe * (1 - T.slope)),
        }),
          $ < T.catchAt + Kt - Fr && (e.toggleAttribute("data-grip", !0), a.gesture?.("grip")));
      }
      if ((me(M, V), V < h.start + Kt)) return !1;
      ie = (h.height * (1 - Ka) * 1e3) / Kt;
    } else {
      let fe = Math.min(1, $ / T.duration);
      if (
        ((n = T.x * (1 - fe)),
        (r = T.y * (1 - fe) * (1 + fe * (1 - T.slope))),
        de(Ur, 0, M),
        X(Dr, M),
        W(0, 1, M),
        fe < 1)
      )
        return !1;
      ie = (Math.max(0, -T.y) * (2 - T.slope) * 1e3) / T.duration;
    }
    return (a.deferredPosition && !T.sentContact ? (T.sentContact = !0) : Le(V, ie), !1);
  }
  function ve() {
    if (we) return;
    let M = m;
    we = requestAnimationFrame((V) => {
      if (M !== m) return;
      we = 0;
      let T = Math.min(1 / 30, Math.max(1 / 240, (V - O) / 1e3));
      if (((O = V), t === "held")) he(T, V);
      else if (t === "falling" && Ne(T, V)) {
        K(!0);
        return;
      }
      t !== "rest" && (I(), ve());
    });
  }
  function Ae() {
    (m++,
      cancelAnimationFrame(we),
      (we = 0),
      window.clearTimeout(b),
      e.removeAttribute("data-landed"),
      y(),
      (Re = xe = null),
      (U = void 0));
  }
  return {
    held: () => t === "held",
    busy: () => t !== "rest",
    grab(M, V, T, $) {
      (Ae(), a.gesture?.("lift"), (n = M), (r = V), (o = i = Se = 0));
      let ie = T - M,
        fe = $ - V;
      (t === "rest" ? ((S = ie), (B = fe)) : le(ie, fe),
        (G = T),
        (N = $),
        (t = "held"),
        (O = R = performance.now()),
        (w = 0),
        e.removeAttribute("data-falling"),
        e.toggleAttribute("data-carry", !0),
        e.toggleAttribute("data-held", !0),
        I(),
        ve());
    },
    point(M, V) {
      (Math.abs(M - G) > 0.5 && (Se = Math.sign(M - G)), (G = M), (N = V));
    },
    release(M, V, T) {
      if (t !== "held") return;
      if (((n = M), (r = V), e.removeAttribute("data-held"), a.reduced())) {
        (a.land(n), K());
        return;
      }
      le(jt * js, xa * Ks);
      let $ = Math.max(-180, Math.min(650, i)),
        ie = Math.min(Qs, 1e3 * vi(-Math.abs(r), $)),
        fe = r < 0 ? Math.max(0, Math.min(1.2, ($ * ie) / (-r * 1e3))) : 1,
        Pe = Se * o > 0 ? (o * $s * ie) / 1e3 : 0,
        Te = Math.max(M - jt, Math.min(M + jt, n + Pe)),
        ze = a.land(M),
        Me =
          (a.climbs?.() ?? !0) &&
          -V >= Rr &&
          -r >= Rr &&
          (!a.inBounds || (a.inBounds(M) && a.inBounds(Te))) &&
          (T ?? Math.random()) < qs
            ? Math.min(95, ie * 0.44)
            : 0;
      ((n -= ze),
        (O = performance.now()),
        (Re = { start: O, duration: ie, x: n, y: r, slope: fe, catchAt: Me }),
        e.toggleAttribute("data-falling", !0),
        (t = "falling"),
        a.gesture?.("brace"),
        I(),
        ve());
    },
    suspend() {
      return t !== "falling" ? !1 : (m++, cancelAnimationFrame(we), (we = 0), !0);
    },
    resume() {
      t === "falling" && ve();
    },
    landed() {
      t === "falling" &&
        (m++, cancelAnimationFrame(we), (we = 0), !xe && !a.reduced() && Le(performance.now(), 0), K());
    },
    stop() {
      (Ae(), t !== "rest" && K());
    },
  };
}
function jr(e, a) {
  let t = ft(e);
  return Gr(e, {
    ...a,
    climbs: t.climbs,
    position(n, r, o) {
      (a.position(n, r, o), t.carry(n, r));
    },
    onSettle(n) {
      (a.onSettle(n), t.drop());
    },
  });
}
var Zt = document.getElementById("app");
Zt.style.opacity = "0";
var Ja = !1,
  kt = 0,
  sn = !1;
function Qa() {
  (cancelAnimationFrame(kt), (kt = 0), (sn = !1), Zt.style.removeProperty("opacity"));
}
function en() {
  if (!(!b0 || !U0 || !Ja || !Zt.style.opacity || kt)) {
    if (!sn) {
      Qa();
      return;
    }
    kt = requestAnimationFrame(() => {
      kt = requestAnimationFrame(Qa);
    });
  }
}
var C0 = document.createElement("span");
C0.className = "winter-mascot";
Zt.append(C0);
var ln = wr(C0);
ln.wear($e);
var ot = document.createElement("span");
ot.id = "pet-status";
document.body.append(ot);
var i0 = Ar(C0);
i0.visible(!1);
var ro = Tn(),
  Kr = $e,
  cn = "en",
  b0 = !1,
  Ma,
  oo = -1 / 0,
  Yr,
  U0,
  a0 = 0,
  v0 = 0,
  rt = 0,
  $a = 0,
  gt = !1,
  m0 = null,
  nt = null,
  st = !1,
  Ft = !1,
  Yt = !1,
  ht = null,
  Lt = 0,
  zt = 0,
  bt = 0,
  Xr = 0,
  $r = 0,
  Pa = !1,
  tn = 1800,
  an = matchMedia("(prefers-reduced-motion: reduce)"),
  Xt = 0,
  $t = 0,
  nn = 0,
  rn = 0,
  Mi = 120,
  Pi = 3e3,
  un = -1 / 0,
  Za = 60,
  Zr = 88,
  pn = !1;
function Jr(e) {
  i0.activity(Tr(e), pn, performance.now() - un < Pi);
}
var Z0 = (e, a, t) => Math.max(a, Math.min(t, e)),
  P0 = bn(
    (e) => {
      !b0 ||
        !U0 ||
        ((a0 = e),
        (sn = !!Zt.style.opacity),
        window.parent.postMessage({ type: "cindy:pet-position", left: e, lift: 0 }, U0));
    },
    (e) => _t.land(e),
  );
function on() {
  b0 &&
    ro.refresh(
      () => ((oo = performance.now()), _t.snapshot()),
      ({ value: e, perch: a, morning: t }) => {
        (P0.sync(a), (Ma = t));
        let n = Kr;
        ((Kr = e), Pn(n, e) || ln.wear(e), (Ja = !0), en());
      },
      () => {
        ((Ja = !0), en());
      },
    );
}
function Qr() {
  !Pr() || Ma === void 0 || Ma === Wa() || !i0.morning() || ((Ma = Wa()), _t.morning().catch(() => {}));
}
function eo(e, a, t = !1) {
  if (!b0 || !U0 || gt || an.matches || !Number.isFinite(e) || !Number.isFinite(a)) return;
  let n = Z0(-a, nn, rn);
  (n === 0 && (Pa = !1),
    window.parent.postMessage(
      { type: "cindy:pet-position", left: t ? Z0(e, 0, rt) : Z0(e, Xt, $t), lift: n, settled: t },
      U0,
    ));
}
var x0 = jr(C0, {
  look: i0.pose,
  gesture: i0.carry,
  deferredPosition: !0,
  reduced: () => gt,
  inBounds: (e) => e >= Xt && e <= $t,
  land() {
    return ((m0 = Z0(a0, 0, rt)), (Yt = m0 === a0), (Pa = v0 !== 0), m0);
  },
  position(e, a, t) {
    if (t && m0 !== null) {
      bt || ((bt = performance.now()), (Xr = m0 + e - a0), ($r = a + v0));
      let n = Math.max(0, 1 - (performance.now() - bt) / 85);
      ((Lt = Yt ? e : Xr * n), (zt = $r * n), eo(Yt ? m0 : m0 + e - Lt, a - zt));
    } else ((Lt = Z0(e - a0, -12, 12)), (zt = Z0(a + v0, -10, 0)));
    C0.style.translate = Lt + "px " + zt + "px";
  },
  onSettle(e) {
    if (e && m0 !== null) {
      let a = Z0(m0, 0, rt);
      (P0.expect(a), eo(a, 0, !0));
    }
    ((m0 = null), (Pa = !1), (Lt = zt = bt = 0), b0 && i0.rest());
  },
});
function vt() {
  ((st = Ft = !1), (nt = null), (ht = m0 = null), x0.stop());
}
function so() {
  !b0 ||
    !st ||
    !Ft ||
    ((st = Ft = !1),
    m0 !== null && v0 !== 0 && !gt && performance.now() - bt < tn && (!Yt || Math.abs(a0 - Z0(m0, Xt, $t)) < 0.5)
      ? x0.resume()
      : (P0.cancel(), vt()));
}
var to = !1;
function mn(e = !1) {
  let a = C0.hasAttribute("data-absent");
  !b0 ||
    !U0 ||
    (a === to && !(a && e)) ||
    ((to = a), window.parent.postMessage({ type: "cindy:pet-visibility", visible: !a }, U0));
}
C0.addEventListener("presence", () => mn());
function ao(e) {
  e !== b0 &&
    ((b0 = e),
    b0 || ((pn = !1), (un = -1 / 0), cancelAnimationFrame(kt), (kt = 0), (st = x0.suspend()), (Ft = !1)),
    P0.visible(b0, st),
    window.clearInterval(Yr),
    b0 || (ro.invalidate(), st || vt(), (ot.textContent = "")),
    i0.visible(b0),
    b0 && (mn(), so(), on(), (Yr = window.setInterval(on, 5e3))));
}
var _t = Mn(
  !0,
  (e, a) => {
    ((cn = a), ao(e));
  },
  () => {
    (ao(!1), vt(), ln.remove(), ot.remove());
  },
);
function no(e) {
  let a =
    e?.state === "waiting" && Number.isFinite(e.x) && Number.isFinite(e.y)
      ? { x: e.x - a0 - C0.offsetLeft, y: e.y + 37 + v0 }
      : null;
  i0.status(a, e?.state === "working");
}
window.addEventListener(
  "message",
  (e) => {
    let { source: a, data: t } = e;
    if (a !== window.parent || t?.type !== "cindy:composer-pet" || t.version !== 1) return;
    let n = t.event;
    if (!n || (U0 !== void 0 && e.origin !== U0)) return;
    if (n.kind === "layout") {
      if (
        !Number.isFinite(n.width) ||
        !Number.isFinite(n.height) ||
        n.width < 24 ||
        n.height < 24 ||
        !Number.isFinite(n.left)
      )
        return;
      ((U0 = e.origin),
        (a0 = n.left),
        (v0 = Number.isFinite(n.lift) ? n.lift : 0),
        (rt = Number.isFinite(n.maxLeft) ? Math.max(0, n.maxLeft) : 0),
        P0.layout(a0, rt, v0),
        (Xt = Number.isFinite(n.minDragLeft) ? n.minDragLeft : 0),
        ($t = Number.isFinite(n.maxDragLeft) ? n.maxDragLeft : rt),
        (nn = Number.isFinite(n.minLift) ? n.minLift : 0),
        (rn = Number.isFinite(n.maxLift) ? n.maxLift : 1 / 0),
        Pa && n.lift === 0 && rn > 0 && nn < 0 && !n.reducedMotion && (P0.cancel(), vt()),
        m0 !== null && Yt && rt > 0 && (m0 = Z0(m0, Xt, $t)),
        ($a = Number.isFinite(n.composerHeight) ? n.composerHeight : 0),
        (gt = n.reducedMotion === !0),
        st && (Ft = !0),
        so(),
        gt && !x0.held() && vt(),
        i0.motion(gt),
        (Za = n.height - (Number.isFinite(n.overhang) ? n.overhang : 0)),
        (Zr = n.width),
        Jr(n.activity),
        (pn = !0),
        no(n.status),
        en(),
        mn(!0));
      return;
    }
    if (n.kind === "activity") {
      Jr(n.state);
      return;
    }
    if (!U0 || !b0) return;
    if (n.kind === "land") {
      if (st && performance.now() - bt < tn - 50 && !an.matches) return;
      let i = x0.busy() && !x0.held() && (gt || an.matches || performance.now() - bt >= tn - 50);
      if ((x0.busy() && !i) || !P0.land(n.left, i)) return;
      ((st = Ft = !1), (a0 = n.left), (v0 = 0), x0.landed());
      return;
    }
    if (n.kind === "up" || n.kind === "drop") {
      if (!x0.held()) {
        n.kind === "up" && ((ht = null), P0.up(), i0.press(null));
        return;
      }
      if (
        !nt ||
        !Number.isFinite(n.left) ||
        !Number.isFinite(n.lift) ||
        Math.abs(n.left - nt.left) > 0.5 ||
        Math.abs(n.lift - nt.lift) > 0.5 ||
        ((ht = null), !(n.kind === "up" ? P0.up() : P0.drop()))
      )
        return;
      ((a0 = nt.left), (v0 = nt.lift), (nt = null), gt && P0.expect(Z0(a0, 0, rt)), x0.release(a0 + Lt, -v0 + zt));
      return;
    }
    if (n.kind === "drag" && !x0.held()) return;
    (Number.isFinite(n.left) && (a0 = n.left), Number.isFinite(n.lift) && (v0 = n.lift));
    let r = Number.isFinite(n.x) ? n.x - C0.offsetLeft : 19,
      o = Number.isFinite(n.y) ? n.y - C0.offsetTop : 19;
    switch (n.kind) {
      case "enter":
        (performance.now() - oo > 1e3 && on(), i0.move(r, o), Qr());
        break;
      case "pointer":
        (n.y >= Za && n.y <= Za + $a && a0 + n.x >= rt + Zr - Mi && (un = performance.now()), i0.move(r, o), Qr());
        break;
      case "exit":
        ot.textContent = "";
        break;
      case "cancel":
        (P0.cancel(), vt(), i0.reset());
        break;
      case "leave":
        ((ot.textContent = ""), x0.busy() || i0.leave());
        break;
      case "down":
        (Qa(),
          x0.busy() && vt(),
          P0.press(a0),
          (ht = { x: r, y: o }),
          C0.hasAttribute("data-napping") || i0.wake(),
          i0.press(ht));
        break;
      case "tap":
      case "doubletap":
        i0.tap(n.kind, r, o);
        break;
      case "contextmenu":
        i0.pulse("context-menu", 420);
        break;
      case "menu":
        n.id === "wardrobe"
          ? _t.open().catch(() => {
              b0 && (ot.textContent = La(cn).openSettings);
            })
          : n.id === "nap"
            ? i0.nap()
            : ["tongue", "unroll", "wander"].includes(n.id) && i0.trick(n.id);
        break;
      case "dragstart":
        ((nt = null),
          P0.drag(),
          (ot.textContent = ""),
          (m0 = null),
          (bt = 0),
          x0.grab(a0, -v0, a0 + (ht?.x ?? r), (ht?.y ?? o) - v0),
          (ht = null));
        break;
      case "drag":
        ((nt = { left: a0, lift: v0 }), x0.point(a0 + r, o - v0));
        break;
      case "typing":
        i0.typing(Number.isFinite(n.caret) ? { x: n.caret - a0 - C0.offsetLeft, y: 37 + $a * 0.25 } : null);
        break;
      case "status":
        no(n.status);
        break;
    }
  },
  { signal: _t.signal },
);
_t.connect().catch(() => {
  ot.textContent = La(cn).offline;
});
