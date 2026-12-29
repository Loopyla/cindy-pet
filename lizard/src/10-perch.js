// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
function gn(e) {
  if (!e || typeof e != "object") return null;
  let { ratio: a, at: t } = e;
  return Number.isFinite(a) && a >= 0 && a <= 1 && Number.isSafeInteger(t) && t > 0 ? { ratio: a, at: t } : null;
}
function bn(e, a) {
  let t = null,
    n = 0,
    r = 0,
    o = !1,
    i = !0,
    l = "idle",
    f = null,
    S = !1,
    B = null,
    G = !1;
  function N() {
    if (!i || !o || l !== "idle" || !t || !n) return;
    i = !1;
    let R = t.ratio * n;
    Math.abs(r - R) < 0.01 || ((r = R), e(R));
  }
  async function O() {
    if (G || !B || !o) return;
    let R = B;
    G = !0;
    try {
      (await a(R), B === R && (B = null));
    } catch {
    } finally {
      ((G = !1), B && B !== R && O());
    }
  }
  function we() {
    return l !== "dragging" ? !1 : ((l = "dropping"), (S = n > 0), (f = null), !0);
  }
  return {
    visible(R, Se = !1) {
      if (((o = R), R)) (N(), O());
      else {
        if (Se && l === "dropping") return;
        ((l = "idle"), (n = 0), (f = null), (i = !0));
      }
    },
    layout(R, Se, Re = 0) {
      ((r = R),
        (n = Number.isFinite(Se) && Se > 0 ? Se : 0),
        Re !== 0 && l === "idle" && ((l = "cancelled"), (i = !1)),
        n || (i = !0),
        N());
    },
    sync(R) {
      o && (R && (!t || R.at > t.at) && ((B = null), (t = R), (i = !0)), N(), O());
    },
    press(R) {
      (l === "idle" && Math.abs(R - r) > 0.5 && (i = !0), (l = "pressed"), (r = R), (f = null));
    },
    drag() {
      ((l = "dragging"), (f = null), (i = !1));
    },
    up() {
      return l === "pressed" ? ((l = "idle"), N(), !1) : we();
    },
    drop: we,
    expect(R) {
      l === "dropping" && (f = R);
    },
    cancel() {
      ((l = "cancelled"), (f = null), (i = !1));
    },
    land(R, Se = !1) {
      if (!o || !Number.isFinite(R)) return !1;
      if (l === "cancelled") return ((r = R), !0);
      if (l !== "dropping" || (n && (R < 0 || R > n)) || (!Se && n && f !== null && Math.abs(R - Math.min(f, n)) > 0.5))
        return !1;
      if (((l = "idle"), (f = null), (r = R), !S || !n)) return ((i = !0), N(), !0);
      i = !1;
      let Re = R / n;
      return (t?.ratio !== Re && ((t = B = { ratio: Re, at: Math.max(Date.now(), (t?.at ?? 0) + 1) }), O()), !0);
    },
  };
}
