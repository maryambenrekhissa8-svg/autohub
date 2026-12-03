// Comparateur : le tableau se met à jour dès qu'on change une voiture.
// Les voitures choisies sont mémorisées (boutons ⇄ des cartes).
import { chargerVehicules, formatNombre, formatPrix, formatConso, nomComplet, echapper } from "../modules/data.js";
import { getComparateur, setComparateur } from "../modules/store.js";

const formulaire = document.querySelector("[data-comparateur-form]");
const tableau = document.querySelector("[data-comparatif]");

// Pour chaque ligne : libellé, valeur affichée, valeur comparée et sens du « meilleur »
const LIGNES = [
  { titre: "Catégorie", texte: (v) => v.categorie },
  { titre: "Énergie", texte: (v) => v.energie },
  { titre: "Prix", texte: formatPrix, valeur: (v) => v.prix, meilleur: "min" },
  { titre: "Puissance", texte: (v) => `${v.puissance} ch`, valeur: (v) => v.puissance, meilleur: "max" },
  { titre: "0 à 100 km/h", texte: (v) => `${formatNombre(v.acceleration)} s`, valeur: (v) => v.acceleration, meilleur: "min" },
  { titre: "Vitesse maximale", texte: (v) => `${v.vitesseMax} km/h`, valeur: (v) => v.vitesseMax, meilleur: "max" },
  { titre: "Consommation / autonomie", texte: formatConso, valeur: (v) => v.consommation, meilleur: "min" },
  { titre: "Boîte de vitesses", texte: (v) => v.boite },
  { titre: "Places", texte: (v) => v.places },
  { titre: "Coffre", texte: (v) => `${v.coffre} L`, valeur: (v) => v.coffre, meilleur: "max" },
];

function image(id) {
  const base = `assets/img/vehicules/${id}`;
  return `<picture>
    <source type="image/avif" srcset="${base}-600.avif 600w, ${base}-1200.avif 1200w" sizes="12rem">
    <source type="image/webp" srcset="${base}-600.webp 600w, ${base}-1200.webp 1200w" sizes="12rem">
    <img src="${base}.png" alt="" width="1200" height="750" loading="lazy" decoding="async">
  </picture>`;
}

function afficher(choix) {
  if (choix.length === 0) {
    tableau.innerHTML = '<caption id="comparatif-titre">Choisissez au moins une voiture à comparer.</caption>';
    return;
  }

  const entete = choix
    .map((v) => `<th scope="col">${image(v.id)}<a href="vehicule.html?id=${v.id}">${echapper(nomComplet(v))}</a></th>`)
    .join("");

  const lignes = LIGNES.map((ligne) => {
    // Indices des voitures qui ont la meilleure valeur (seulement s'il y en a au moins 2)
    let meilleurs = [];
    if (ligne.meilleur && choix.length > 1) {
      const valeurs = choix.map(ligne.valeur);
      const connues = valeurs.filter((x) => x !== null && x !== undefined);
      if (connues.length > 1) {
        const cible = ligne.meilleur === "min" ? Math.min(...connues) : Math.max(...connues);
        meilleurs = valeurs.map((x, i) => (x === cible ? i : -1)).filter((i) => i >= 0);
      }
    }
    const cellules = choix
      .map((v, i) => {
        const best = meilleurs.includes(i);
        const badge = best ? ' <span class="badge badge--success compare-table__best">Meilleur</span>' : "";
        return `<td${best ? ' class="is-best"' : ""}>${echapper(ligne.texte(v))}${badge}</td>`;
      })
      .join("");
    return `<tr><th scope="row">${ligne.titre}</th>${cellules}</tr>`;
  }).join("");

  tableau.innerHTML = `
    <caption id="comparatif-titre">Comparatif : ${echapper(choix.map(nomComplet).join(", "))}</caption>
    <thead><tr><td></td>${entete}</tr></thead>
    <tbody>${lignes}</tbody>`;
}

async function init() {
  if (!formulaire || !tableau) return;
  const { vehicules } = await chargerVehicules();
  const parId = new Map(vehicules.map((v) => [v.id, v]));
  const listes = [...formulaire.querySelectorAll("select")];

  // Le tableau se met à jour tout seul : le bouton « Comparer » ne sert plus
  formulaire.querySelector('[type="submit"]').hidden = true;

  // Choix de départ : l'adresse (?v1=…), sinon les voitures mémorisées, sinon le HTML
  const params = new URLSearchParams(location.search);
  const depuisAdresse = ["v1", "v2", "v3"].map((n) => params.get(n)).filter((id) => parId.has(id));
  const memorises = getComparateur().filter((id) => parId.has(id));
  const depart = depuisAdresse.length ? depuisAdresse : memorises;
  if (depart.length) listes.forEach((liste, i) => { liste.value = depart[i] || ""; });

  function mettreAJour() {
    const ids = [...new Set(listes.map((l) => l.value).filter(Boolean))];
    afficher(ids.map((id) => parId.get(id)));
    setComparateur(ids);
    const p = new URLSearchParams();
    ids.forEach((id, i) => p.set(`v${i + 1}`, id));
    history.replaceState(null, "", ids.length ? `?${p}` : location.pathname);
  }

  formulaire.addEventListener("change", mettreAJour);
  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    mettreAJour();
  });
  mettreAJour();
}

init().catch((erreur) => console.error(erreur));
