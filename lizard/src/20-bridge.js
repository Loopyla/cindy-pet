// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
var vn = "1.0.1",
  Eo = { timeout: 1e4, maxTotalTimeout: 1e4 };
function Co(e) {
  if (e.isError) throw new Error("Cindy rejected the request");
  let a = e.content?.find((n) => n.type === "text")?.text,
    t = e.structuredContent ?? (typeof a == "string" ? JSON.parse(a) : null);
  if (!t || t.ok === !1 || t.errorCode) throw new Error("Settings unavailable");
  return {
    value: yn(t.state?.value),
    perch: gn(t.state?.perch),
    morning: typeof t.state?.morning == "string" ? t.state.morning : null,
  };
}
function kn(e, a, t) {
  let n = new To({ name: "Little Lizard", version: vn }, {}, { autoResize: !e }),
    r = new AbortController(),
    o = { ...Eo, signal: r.signal },
    i = !1,
    l = !1,
    f,
    S,
    B;
  function G() {
    r.signal.aborted ||
      !i ||
      l ||
      ((l = !0),
      queueMicrotask(() => {
        if (((l = !1), r.signal.aborted || !i)) return;
        let R = n.getHostContext(),
          Se = R?.cindy;
        R?.theme && R.theme !== B && ((document.documentElement.style.colorScheme = R.theme), (B = R.theme));
        let Re = !document.hidden && Se?.window?.visible !== !1,
          xe = xn(R?.uiLocale ?? R?.locale);
        (Re !== f || xe !== S) && ((f = Re), (S = xe), a(Re, xe));
      }));
  }
  function N() {
    r.signal.aborted || (r.abort(), t());
  }
  ((n.onhostcontextchanged = G),
    (n.onteardown = () => (N(), {})),
    document.addEventListener("visibilitychange", G, { signal: r.signal }),
    window.addEventListener("pagehide", N, { signal: r.signal }));
  async function O(R) {
    return Co(await n.callServerTool({ name: "lizard_profile", arguments: R }, o));
  }
  let we = () => O({ operation: "get" });
  return {
    snapshot: we,
    async morning() {
      await O({ operation: "morning" });
    },
    async land(R) {
      await O({ operation: "land", ...R });
    },
    store: {
      read: async () => (await we()).value,
      write: async (R) => (await O({ operation: "update", patch: R })).value,
    },
    async open() {
      if ((await n.callServerTool({ name: "cindy.ui.open", arguments: { viewId: "wardrobe" } }, o)).isError)
        throw new Error("Wardrobe unavailable");
    },
    async connect() {
      try {
        (await n.connect(void 0, o), (i = !0), G());
      } catch (R) {
        if (r.signal.aborted) return;
        throw (await n.close().catch(() => {}), R);
      }
    },
    signal: r.signal,
  };
}
function Mn(...e) {
  let a = kn(...e);
  return {
    ...a,
    connect() {
      return (
        window.addEventListener(
          "message",
          (t) => {
            t.data?.type === "cindy:composer-pet" && t.stopImmediatePropagation();
          },
          { signal: a.signal },
        ),
        a.connect()
      );
    },
  };
}
var Pn = (e, a) => Object.keys($e).every((t) => e[t] === a[t]);
function Tn() {
  let e;
  function a() {
    e = void 0;
  }
  async function t(n, r, o) {
    if (e) return;
    let i = Symbol();
    e = i;
    let l;
    try {
      l = await n();
    } catch {
      if (e !== i) return;
      ((e = void 0), o?.());
      return;
    }
    e === i && ((e = void 0), r(l));
  }
  return { refresh: t, invalidate: a };
}
