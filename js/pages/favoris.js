// Page favoris : affiche les voitures enregistrées, vue grille ou liste,
// et demande confirmation avant de retirer un favori.
import { chargerVehicules } from "../modules/data.js";
import { creerCarte } from "../modules/carte.js";
import { getFavoris, retirerFavori, synchroniser } from "../modules/store.js";
import { annoncer } from "../modules/announcer.js";

const liste = document.querySelector("[data-favoris-liste]");
const vide = document.querySelector("[data-favoris-vide]");
const total = document.querySelector("[data-favoris-total]");
const barre = document.querySelector(".toolbar");
const dialogue = document.querySelector("[data-dialog-suppression]");
const CLE_VUE = "autohub-vue-favoris";

async function init() {
  if (!liste) return;
  const { vehicules } = await chargerVehicules();
  const parId = new Map(vehicules.map((v) => [v.id, v]));

  function afficher() {
    const favoris = getFavoris().map((id) => parId.get(id)).filter(Boolean);
    liste.innerHTML = favoris.map((v) => `<li>${creerCarte(v, "h2")}</li>`).join("");
    const n = favoris.length;
    total.innerHTML = `<strong>${n}</strong> favori${n > 1 ? "s" : ""}`;
    vide.hidden = n > 0;
    barre.hidden = n === 0;
    synchroniser();
  }

  // ---------- Vue grille / liste ----------
  const boutonsVue = document.querySelectorAll("[data-vue]");
  function choisirVue(vue) {
    liste.classList.toggle("grid--list", vue === "liste");
    boutonsVue.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vue === vue)));
    try { localStorage.setItem(CLE_VUE, vue); } catch (erreur) { /* sans importance */ }
  }
  boutonsVue.forEach((b) => b.addEventListener("click", () => choisirVue(b.dataset.vue)));
  let vueMemorisee = "grille";
  try { vueMemorisee = localStorage.getItem(CLE_VUE) || "grille"; } catch (erreur) { /* sans importance */ }
  choisirVue(vueMemorisee);

  // ---------- Retirer un favori, avec confirmation ----------
  // Cet écouteur est sur la liste : il passe AVANT celui de store.js (sur document)
  // et l'empêche de retirer le favori tout de suite.
  liste.addEventListener("click", (evenement) => {
    const bouton = evenement.target.closest("[data-favori]");
    if (!bouton) return;
    evenement.stopPropagation();
    const v = parId.get(bouton.dataset.favori);
    document.querySelector("[data-dialog-texte]").textContent =
      `${v.marque} ${v.modele} sera retirée de vos favoris.`;
    dialogue.returnValue = "";
    dialogue.showModal();

    dialogue.addEventListener("close", () => {
      if (dialogue.returnValue === "confirmer") {
        retirerFavori(v.id);
        annoncer(`${v.marque} ${v.modele} retirée des favoris.`);
        afficher();
        // Le focus revient sur un élément utile de la page
        (liste.querySelector("[data-favori]") || vide.querySelector("a")).focus();
      } else {
        bouton.focus();
      }
    }, { once: true });
  });

  // Si les favoris changent ailleurs (autre onglet), la liste se met à jour
  window.addEventListener("storage", afficher);
  afficher();
}

init().catch((erreur) => console.error(erreur));
