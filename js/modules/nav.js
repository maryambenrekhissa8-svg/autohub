// Menu mobile : ouvrir / fermer avec le bouton, la touche Échap ou un clic sur un lien.
export function initNav() {
  const bouton = document.querySelector("[data-nav-toggle]");
  const menu = document.getElementById("menu");
  if (!bouton || !menu) return;

  function ouvrir(ouvert) {
    menu.classList.toggle("is-open", ouvert);
    bouton.setAttribute("aria-expanded", String(ouvert));
    bouton.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    bouton.querySelector("use")?.setAttribute("href", `assets/icons/sprite.svg#${ouvert ? "x" : "menu"}`);
  }

  bouton.addEventListener("click", () => {
    ouvrir(bouton.getAttribute("aria-expanded") !== "true");
  });

  // Échap ferme le menu et remet le focus sur le bouton
  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && menu.classList.contains("is-open")) {
      ouvrir(false);
      bouton.focus();
    }
  });

  // Un clic sur un lien du menu le referme
  menu.addEventListener("click", (evenement) => {
    if (evenement.target.closest("a")) ouvrir(false);
  });
}
