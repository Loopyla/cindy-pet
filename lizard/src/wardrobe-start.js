// Opened from the right-click menu: an interactive view that stores through the plugin's own tool.
var bridge = kn(
    !1,
    (visible, locale) => {
      (wardrobe.language(locale), wardrobe.visible(visible));
    },
    () => {},
  ),
  wardrobe = openWardrobe({ read: () => bridge.store.read(), write: (patch) => bridge.store.write(patch) });
bridge.connect().then(() => wardrobe.load(), () => wardrobe.load());
