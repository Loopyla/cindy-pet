// Derived from Cindy Pet 0.4.0 (cindy-official-plugins/cindy-pet, commit ceead535), Copyright 2026 X.D. Network Inc., Apache-2.0.
// Reformatted from the published bundle and modified for Little Lizard. See ../plugin/NOTICE.
var za = matchMedia("(prefers-color-scheme: dark)");
function oa() {
  let e = getComputedStyle(document.documentElement).colorScheme;
  return e === "dark" || (e !== "light" && za.matches);
}
function En(e) {
  let a = oa(),
    t = () => {
      let o = oa();
      o !== a && e((a = o));
    },
    n = new MutationObserver(t);
  (n.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }),
    za.addEventListener("change", t));
  let r = document.body.classList.contains("detail") ? window.setInterval(t, 750) : void 0;
  return () => {
    (window.clearInterval(r), n.disconnect(), za.removeEventListener("change", t));
  };
}
function Fa(e) {
  let a = (t) => {
    let n = parseInt(e.slice(t, t + 2), 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * a(1) + 0.7152 * a(3) + 0.0722 * a(5);
}
function E0(e, a) {
  let t = Fa(e),
    n = Fa(a);
  return (Math.max(t, n) + 0.05) / (Math.min(t, n) + 0.05);
}
var Vt = (e) => (Fa(e) > 0.19 ? "#19171e" : "#fbf9f4"),
  Cn = "#db8a47",
  sa = "#423844";
var te = Math.PI / 180,
  be = (e, a) => e + (a - e) * Math.random(),
  ke = (e, a, t) => Math.max(a, Math.min(t, e)),
  p0 = (e, a, t) => {
    let n = ke((t - e) / (a - e), 0, 1);
    return n * n * (3 - 2 * n);
  },
  B0 = (e) => e - Math.round(e / (2 * Math.PI)) * 2 * Math.PI,
  Oe = (e, a) => [e[0] * a, e[1] * a, e[2] * a],
  ye = (e, a, t = 1) => [e[0] + a[0] * t, e[1] + a[1] * t, e[2] + a[2] * t],
  et = (e, a, t) => ye(Oe(e, 1 - t), a, t),
  j0 = (e, a) => e[0] * a[0] + e[1] * a[1] + e[2] * a[2],
  ut = (e, a) => [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]],
  L0 = (e) => Math.sqrt(j0(e, e)),
  yt = (e) => Oe(e, 1 / (L0(e) || 1));
var w0 = (e) => Array.from({ length: e }, (a, t) => t),
  Z = (e) => ({ ear: e, otherEar: e.map(([a, ...t]) => [a + 40, ...t]) }),
  O0 = (e, a, t, n, r = 0) => {
    let o = (i) => [
      ...w0(a)
        .filter((l) => l % 2 === i)
        .flatMap((l) => [
          [e + l * t, 0, 0],
          [e + (l + 0.5) * t, 1, -n, 0, 0, r],
          [e + (l + 1) * t, 0, 0],
        ]),
      [e + a * t + 120, 0, 0],
    ];
    return { paw: o(0), otherPaw: o(1) };
  };
var Ue = (e) => [1, 3, 5].map((a) => parseInt(e.slice(a, a + 2), 16) / 255),
  Ia = (e, a, t) => e.map((n, r) => n + (a[r] - n) * t);
