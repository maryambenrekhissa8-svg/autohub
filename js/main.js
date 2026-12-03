// AutoHub – point d'entrée JavaScript, chargé sur toutes les pages.
import "./modules/announcer.js";
import { initNav } from "./modules/nav.js";
import { initTheme } from "./modules/theme.js";
import { initBoutons } from "./modules/store.js";

// Les éléments marqués data-js-only sont cachés dans le HTML :
// ils ne servent à rien sans JavaScript. On les affiche maintenant.
document.querySelectorAll("[data-js-only]").forEach((element) => {
  element.hidden = false;
});

initNav();
initTheme();
initBoutons();
