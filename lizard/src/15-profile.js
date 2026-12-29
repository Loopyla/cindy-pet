// What a lizard can look like, shared by the pet page, the settings page and main.js.
var SKINS = {
    // skin, markings, belly, spike, eyelids. The first one is the character this pet was made for.
    sage: ["#a2ab74", "#79854f", "#adb681", "#8c9660", "#4e7680"],
    reef: ["#55bfae", "#23899a", "#74cebc", "#ee8b3e", "#e58a45"],
    coral: ["#ea7d52", "#bd5433", "#f0946c", "#cb5f3c", "#4d7488"],
    berry: ["#dd8fab", "#b4557f", "#e8a6bc", "#a864a8", "#7d62b0"],
    lemon: ["#ecc65a", "#c78f2e", "#f3d57d", "#dd8a3f", "#5a9a8c"],
    night: ["#5a66ae", "#363d80", "#6d79bd", "#434c96", "#e0a94c"],
  },
  SKIN_IDS = Object.keys(SKINS),
  PATTERNS = ["plain", "spots", "stripes"],
  COLLARS = ["none", "bell", "bow", "scarf"],
  DEFAULTS = { nickname: "", skin: "sage", pattern: "plain", collar: "none" };
function normalizeProfile(input) {
  if (!input || typeof input != "object" || Array.isArray(input)) throw new Error("Missing lizard settings");
  let pick = (list, value, fallback) => (list.includes(value) ? value : fallback);
  return {
    nickname: typeof input.nickname == "string" ? input.nickname.replace(/[\r\n\t]/g, " ").trim().slice(0, 24) : "",
    skin: pick(SKIN_IDS, input.skin, DEFAULTS.skin),
    pattern: pick(PATTERNS, input.pattern, DEFAULTS.pattern),
    collar: pick(COLLARS, input.collar, DEFAULTS.collar),
  };
}
