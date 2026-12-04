// Favoris et comparateur, enregistrés dans le navigateur (localStorage).
// Les boutons ♥ (data-favori) et ⇄ (data-comparer) de toutes les pages sont gérés ici.
import { annoncer } from "./announcer.js";

const CLE_FAVORIS = "autohub-favoris";
const CLE_COMPARATEUR = "autohub-comparateur";
export const MAX_COMPARAISON = 3;

function lire(cle) {
  try {
    const valeur = JSON.parse(localStorage.getItem(cle));
    return Array.isArray(valeur) ? valeur : [];
  } catch (erreur) {
    return [];
  }
}

function ecrire(cle, liste) {
  try {
    localStorage.setItem(cle, JSON.stringify(liste));
  } catch (erreur) {
    annoncer("Impossible d'enregistrer : le stockage du navigateur est indisponible.");
  }
  // Prévient les autres scripts de la page (compteur, page favoris…)
  document.dispatchEvent(new CustomEvent("autohub:store", { detail: { cle } }));
}

// ---------- Favoris ----------
export const getFavoris = () => lire(CLE_FAVORIS);
export const estFavori = (id) => getFavoris().includes(id);

export function basculerFavori(id) {
  const liste = getFavoris();
  const ajoute = !liste.includes(id);
  ecrire(CLE_FAVORIS, ajoute ? [...liste, id] : liste.filter((x) => x !== id));
  return ajoute;
}

export function retirerFavori(id) {
  ecrire(CLE_FAVORIS, getFavoris().filter((x) => x !== id));
}

// ---------- Comparateur (3 voitures maximum) ----------
export const getComparateur = () => lire(CLE_COMPARATEUR);

export function setComparateur(ids) {
  ecrire(CLE_COMPARATEUR, ids.filter(Boolean).slice(0, MAX_COMPARAISON));
}

export function basculerComparaison(id) {
  const liste = getComparateur();
  if (liste.includes(id)) {
    ecrire(CLE_COMPARATEUR, liste.filter((x) => x !== id));
    return "retire";
  }
  if (liste.length >= MAX_COMPARAISON) return "plein";
  ecrire(CLE_COMPARATEUR, [...liste, id]);
  return "ajoute";
}

// ---------- Boutons et compteur ----------
function nomDuBouton(bouton) {
  return (bouton.getAttribute("aria-label") || "").split(" : ")[1] || "Cette voiture";
}

// Met à jour l'état (enfoncé ou non) de tous les boutons et le compteur du menu
export function synchroniser() {
  const favoris = getFavoris();
  const comparateur = getComparateur();
  document.querySelectorAll("[data-favori]").forEach((b) => {
    b.setAttribute("aria-pressed", String(favoris.includes(b.dataset.favori)));
  });
  document.querySelectorAll("[data-comparer]").forEach((b) => {
    b.setAttribute("aria-pressed", String(comparateur.includes(b.dataset.comparer)));
  });
  document.querySelectorAll("[data-favoris-compteur]").forEach((compteur) => {
    compteur.textContent = favoris.length;
    compteur.hidden = favoris.length === 0;
  });
}

export function initBoutons() {
  synchroniser();

  // Un seul écouteur pour toute la page (délégation) : il fonctionne aussi
  // pour les cartes ajoutées plus tard par JavaScript.
  document.addEventListener("click", (evenement) => {
    const favori = evenement.target.closest("[data-favori]");
    if (favori) {
      const ajoute = basculerFavori(favori.dataset.favori);
      annoncer(ajoute ? `${nomDuBouton(favori)} ajoutée aux favoris.` : `${nomDuBouton(favori)} retirée des favoris.`);
      return;
    }
    const comparer = evenement.target.closest("[data-comparer]");
    if (comparer) {
      const resultat = basculerComparaison(comparer.dataset.comparer);
      const nom = nomDuBouton(comparer);
      if (resultat === "plein") {
        annoncer(`Le comparateur est plein (${MAX_COMPARAISON} voitures maximum). Retirez-en une d'abord.`);
      } else {
        annoncer(resultat === "ajoute" ? `${nom} ajoutée au comparateur.` : `${nom} retirée du comparateur.`);
      }
    }
  });

  document.addEventListener("autohub:store", synchroniser);
  // Si les favoris changent dans un autre onglet
  window.addEventListener("storage", synchroniser);
}
