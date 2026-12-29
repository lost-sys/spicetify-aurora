// @name Aurora
// @description Couleurs dynamiques tirées de la pochette, mode focus et annonce du titre.
// @author lost-sys
// @version 1.0.0
(function Aurora() {
  "use strict";

  if (!window.Spicetify || !Spicetify.Player || !Spicetify.Keyboard) {
    setTimeout(Aurora, 300);
    return;
  }

  const root = document.documentElement;
  const FOCUS_CLASS = "aurora-focus";
  const FOCUS_KEYS = ["CTRL", "SHIFT", "F"];
  const SETTINGS_KEY = "aurora:settings";

  const settings = Object.assign(
    { dynamicColors: true, announce: true },
    JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}")
  );

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  // Convertit "#rrggbb" en "r, g, b" pour pouvoir utiliser rgba() dans le CSS.
  function toRgbTriplet(hex) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  // Assombrit une couleur pour le fond des panneaux.
  function darken(hex, amount) {
    const h = hex.replace("#", "");
    const n = parseInt(h, 16);
    const f = (v) => Math.max(0, Math.round(v * (1 - amount)));
    const r = f((n >> 16) & 255), g = f((n >> 8) & 255), b = f(n & 255);
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  let lastUri = null;

  async function applyAccentFromTrack() {
    if (!settings.dynamicColors) return;
    const item = Spicetify.Player.data && Spicetify.Player.data.item;
    if (!item || !item.uri || item.uri === lastUri) return;
    lastUri = item.uri;

    try {
      const colors = await Spicetify.colorExtractor(item.uri);
      const accent = colors.VIBRANT_NON_ALARMING || colors.VIBRANT || colors.PROMINENT;
      if (!accent) return;
      root.style.setProperty("--aurora-accent", accent);
      root.style.setProperty("--aurora-accent-rgb", toRgbTriplet(accent));
      root.style.setProperty("--aurora-accent-dark", darken(accent, 0.55));
    } catch (e) {
      // Pas de pochette ou erreur réseau : on garde la couleur précédente.
    }
  }

  function announce() {
    if (!settings.announce) return;
    const item = Spicetify.Player.data && Spicetify.Player.data.item;
    if (!item) return;
    const artists = (item.artists || []).map((a) => a.name).join(", ");
    Spicetify.showNotification(`♪ ${item.name}${artists ? " — " + artists : ""}`, false, 2500);
  }

  function toggleFocus() {
    const on = document.body.classList.toggle(FOCUS_CLASS);
    Spicetify.showNotification(on ? "Aurora : mode focus activé" : "Aurora : mode focus désactivé", false, 1500);
  }

  function addMenuToggles() {
    // Réglages accessibles depuis le menu Profil quand Spicetify.Menu est disponible.
    if (!Spicetify.Menu || !Spicetify.Menu.Item) return;
    new Spicetify.Menu.Item(
      `Aurora : couleurs dynamiques ${settings.dynamicColors ? "(activé)" : "(désactivé)"}`,
      false,
      () => {
        settings.dynamicColors = !settings.dynamicColors;
        saveSettings();
        if (!settings.dynamicColors) {
          ["--aurora-accent", "--aurora-accent-rgb", "--aurora-accent-dark"].forEach((p) => root.style.removeProperty(p));
        }
        Spicetify.showNotification(settings.dynamicColors ? "Couleurs dynamiques activées" : "Couleurs dynamiques désactivées");
      }
    ).register();
  }

  Spicetify.Player.addEventListener("songchange", () => {
    applyAccentFromTrack();
    announce();
  });

  Spicetify.Keyboard.registerShortcut(FOCUS_KEYS, toggleFocus);

  applyAccentFromTrack();
  addMenuToggles();
  console.log("[Aurora] chargé");
})();
