// In the plugin's details: same-origin storage, no bridge.
(async () => {
  let load = async () => {
      let response = await fetch("/kv", { cache: "no-store" });
      if (!response.ok) throw Error("Read failed");
      return response.json();
    },
    page = openWardrobe({
      read: load,
      async write(patch) {
        let response = await fetch("/kv", { method: "PUT", body: JSON.stringify({ ...(await load()), ...patch }) });
        if (!response.ok) throw Error("Write failed");
      },
    }),
    language = async () => {
      let { context } = await (await fetch("/app-context", { cache: "no-store" })).json();
      page.language(context.uiLocale ?? context.locale);
    };
  await language().catch(() => {});
  await page.load();
  window.addEventListener("focus", () => language().catch(() => {}));
})();
