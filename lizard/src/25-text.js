// Names kept from the engine, pointed at the lizard's own profile and strings.
var $e = DEFAULTS,
  yn = normalizeProfile,
  Ot = COLLARS,
  Ra = (e) => e.collar,
  STRINGS = {
    "zh-CN": { offline: "小蜥蜴暂时离线", openSettings: "请从插件页打开" },
    en: { offline: "Little Lizard is offline", openSettings: "Open it from the plugin page" },
    ja: { offline: "ちびトカゲはオフラインです", openSettings: "プラグインページから開いてください" },
    ko: { offline: "꼬마 도마뱀이 오프라인입니다", openSettings: "플러그인 페이지에서 열어 주세요" },
  };
function xn(e) {
  let t = (typeof e == "string" ? e : "").toLowerCase();
  return t.startsWith("zh") ? "zh-CN" : t.startsWith("ja") ? "ja" : t.startsWith("ko") ? "ko" : "en";
}
function La(e) {
  return STRINGS[e];
}
