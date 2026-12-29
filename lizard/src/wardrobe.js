// The outfit page, shared by the plugin's details (stores through /kv) and the right-click menu (stores through the bridge).
var WARDROBE_TEXT = {
  "zh-CN": {
    title: "小蜥蜴的装扮", name: "名字", namePlaceholder: "给它起个名字", colour: "颜色", pattern: "花纹", collar: "配饰",
    saved: "已保存", failed: "没存上，再点一次试试", offline: "读不到装扮，请关掉重开", poke: "点它一下", reset: "恢复默认",
    skins: { sage: "橄榄绿", reef: "湖水青", coral: "橘红", berry: "莓粉", lemon: "柠檬黄", night: "夜蓝" },
    patterns: { plain: "纯色", spots: "斑点", stripes: "条纹" }, collars: { none: "不戴", bell: "铃铛", bow: "蝴蝶结", scarf: "围巾" },
  },
  en: {
    title: "Little Lizard’s outfit", name: "Name", namePlaceholder: "Give it a name", colour: "Colour", pattern: "Pattern", collar: "Wears",
    saved: "Saved", failed: "Not saved. Try again.", offline: "Couldn’t load the outfit. Reopen this page.", poke: "Poke it", reset: "Reset",
    skins: { sage: "Sage", reef: "Reef", coral: "Coral", berry: "Berry", lemon: "Lemon", night: "Night" },
    patterns: { plain: "Plain", spots: "Spots", stripes: "Stripes" }, collars: { none: "Nothing", bell: "Bell", bow: "Bow", scarf: "Scarf" },
  },
  ja: {
    title: "ちびトカゲの着せ替え", name: "名前", namePlaceholder: "名前をつける", colour: "色", pattern: "模様", collar: "アクセサリー",
    saved: "保存しました", failed: "保存できませんでした", offline: "読み込めません。開き直してください", poke: "つつく", reset: "元に戻す",
    skins: { sage: "セージ", reef: "リーフ", coral: "コーラル", berry: "ベリー", lemon: "レモン", night: "ナイト" },
    patterns: { plain: "無地", spots: "水玉", stripes: "しま" }, collars: { none: "なし", bell: "鈴", bow: "リボン", scarf: "マフラー" },
  },
  ko: {
    title: "꼬마 도마뱀 꾸미기", name: "이름", namePlaceholder: "이름 지어 주기", colour: "색", pattern: "무늬", collar: "장식",
    saved: "저장됨", failed: "저장하지 못했어요", offline: "불러오지 못했어요. 다시 열어 주세요", poke: "톡 건드리기", reset: "기본값",
    skins: { sage: "세이지", reef: "리프", coral: "코랄", berry: "베리", lemon: "레몬", night: "나이트" },
    patterns: { plain: "민무늬", spots: "점무늬", stripes: "줄무늬" }, collars: { none: "없음", bell: "방울", bow: "리본", scarf: "목도리" },
  },
};
function openWardrobe({ read, write }) {
  let make = (tag, props = {}, ...children) => {
      let node = Object.assign(document.createElement(tag), props);
      node.append(...children);
      return node;
    },
    profile = { ...DEFAULTS },
    text = WARDROBE_TEXT.en,
    root = document.getElementById("app"),
    body = make("div", { className: "winter-mascot" }),
    label = make("b"),
    stage = make("button", { type: "button", className: "stage" }, make("span", { className: "sill" }), body, label),
    form = make("div", { className: "form" }),
    status = make("small", { role: "status" }),
    reset = make("button", { type: "button", className: "ghost" }),
    heading = make("h1");
  body.dataset.show = "";
  root.replaceChildren(make("main", {}, heading, make("div", { className: "layout" }, stage, form), make("footer", {}, status, reset)));
  let pet = fr(body, lizard),
    calm = matchMedia("(prefers-reduced-motion: reduce)"),
    shown = () => pet.visible(!document.hidden),
    dress = () => {
      pet.wear(lizard, profile, oa());
      label.textContent = profile.nickname;
      for (let button of form.querySelectorAll("[data-value]"))
        button.setAttribute("aria-pressed", String(profile[button.dataset.key] === button.dataset.value));
    };
  En(dress);
  pet.motion(calm.matches);
  calm.addEventListener("change", () => pet.motion(calm.matches));
  document.addEventListener("visibilitychange", shown);

  let tricks = ["tongue", "wander", "unroll", "nod"],
    turn = 0;
  stage.onclick = () => calm.matches || pet.act(lizardMoves.reactions[tricks[turn++ % tricks.length]](), 1);

  let saving = Promise.resolve(),
    note = (message, bad = !1) => {
      ((status.textContent = message), status.classList.toggle("error", bad));
    };
  function change(patch) {
    ((profile = normalizeProfile({ ...profile, ...patch })), dress());
    saving = saving.then(() => write(patch)).then(
      () => note(text.saved),
      () => note(text.failed, !0),
    );
  }
  reset.onclick = () => {
    let { nickname, ...look } = DEFAULTS;
    change(look);
  };
  function fill() {
    let choice = (key, values, names, look) =>
        make(
          "div",
          { className: look ? "swatches" : "options", role: "group", ariaLabel: text[key === "skin" ? "colour" : key] },
          ...values.map((value) => {
            let button = make("button", { type: "button", onclick: () => change({ [key]: value }) }, look ? look(value) : names[value]);
            ((button.dataset.key = key), (button.dataset.value = value));
            if (look) button.append(make("span", { textContent: names[value] }));
            return button;
          }),
        ),
      field = (title, control) => make("div", { className: "field" }, make("span", { textContent: title }), control),
      swatch = (id) => {
        let dot = make("i");
        dot.style.background = `linear-gradient(135deg, ${SKINS[id][0]} 0 58%, ${SKINS[id][4]} 58%)`;
        return dot;
      },
      name = make("input", { id: "nickname", value: profile.nickname, maxLength: 24, placeholder: text.namePlaceholder, autocomplete: "off" });
    name.setAttribute("aria-label", text.name);
    name.onchange = () => {
      let nickname = normalizeProfile({ nickname: name.value }).nickname;
      ((name.value = nickname), change({ nickname }));
    };
    form.replaceChildren(
      field(text.name, name),
      field(text.colour, choice("skin", SKIN_IDS, text.skins, swatch)),
      field(text.pattern, choice("pattern", PATTERNS, text.patterns)),
      field(text.collar, choice("collar", COLLARS, text.collars)),
    );
    ((heading.textContent = text.title), (reset.textContent = text.reset), stage.setAttribute("aria-label", text.poke), (stage.title = text.poke));
    dress();
  }
  (fill(), shown());
  return {
    language(locale) {
      let next = WARDROBE_TEXT[xn(locale)];
      next !== text && ((text = next), (document.documentElement.lang = xn(locale)), fill());
    },
    async load() {
      try {
        ((profile = normalizeProfile(await read())), fill(), note(""));
      } catch {
        note(text.offline, !0);
      }
    },
    visible: (on) => pet.visible(on && !document.hidden),
  };
}
