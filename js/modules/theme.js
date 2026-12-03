// Mode clair / sombre : bouton dans l'en-tête, choix mémorisé dans le navigateur.
const CLE = "autohub-theme";
const racine = document.documentElement;
const preferenceSombre = window.matchMedia("(prefers-color-scheme: dark)");

// Thème réellement affiché : celui choisi avec le bouton, sinon celui de l'appareil
function themeActuel() {
  return racine.dataset.theme || (preferenceSombre.matches ? "dark" : "light");
}

function mettreAJourBouton(bouton) {
  const sombre = themeActuel() === "dark";
  bouton.setAttribute("aria-label", sombre ? "Activer le mode clair" : "Activer le mode sombre");
  bouton.querySelector("use")?.setAttribute("href", `assets/icons/sprite.svg#${sombre ? "sun" : "moon"}`);
}

export function initTheme() {
  const bouton = document.querySelector("[data-theme-toggle]");
  if (!bouton) return;
  bouton.hidden = false;
  mettreAJourBouton(bouton);

  bouton.addEventListener("click", () => {
    const nouveau = themeActuel() === "dark" ? "light" : "dark";
    racine.dataset.theme = nouveau;
    try {
      localStorage.setItem(CLE, nouveau);
    } catch (erreur) {
      // Pas grave : le thème change quand même, il ne sera juste pas mémorisé.
    }
    mettreAJourBouton(bouton);
  });

  // Si l'utilisateur change le thème de son appareil, l'icône suit
  preferenceSombre.addEventListener("change", () => mettreAJourBouton(bouton));
}
