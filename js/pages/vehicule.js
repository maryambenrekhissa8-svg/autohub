// Fiche détail : affiche la voiture demandée dans l'adresse (vehicule.html?id=mg4).
// Sans paramètre (ou sans JavaScript), la page montre la fiche écrite dans le HTML.
import { chargerVehicules, formatNombre, formatConso, nomComplet, echapper } from "../modules/data.js";
import { creerCarte } from "../modules/carte.js";
import { synchroniser } from "../modules/store.js";

const $ = (nom) => document.querySelector(`[data-v="${nom}"]`);
const icone = (nom) => `<svg class="icon" aria-hidden="true"><use href="assets/icons/sprite.svg#${nom}"></use></svg>`;

async function init() {
  const id = new URLSearchParams(location.search).get("id");
  if (!id) return;
  const { vehicules } = await chargerVehicules();
  const v = vehicules.find((x) => x.id === id);

  if (!v) {
    // Identifiant inconnu : message clair au lieu d'une fausse fiche
    document.querySelector(".vehicle").hidden = true;
    $("similaires-section").hidden = true;
    $("introuvable").hidden = false;
    document.title = "Véhicule introuvable – AutoHub";
    return;
  }

  const nom = nomComplet(v);
  document.title = `${nom} – AutoHub`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", `Fiche détaillée du ${nom} : prix, caractéristiques techniques et points forts.`);
  $("fil").textContent = nom;

  // Photo : on change les adresses des 3 formats
  const base = `assets/img/vehicules/${v.id}`;
  const media = $("media");
  media.querySelector('source[type="image/avif"]').srcset = `${base}-600.avif 600w, ${base}-1200.avif 1200w`;
  media.querySelector('source[type="image/webp"]').srcset = `${base}-600.webp 600w, ${base}-1200.webp 1200w`;
  const img = media.querySelector("img");
  img.src = `${base}.png`;
  img.alt = `${nom} vue de trois quarts avant`;

  $("marque").textContent = v.marque;
  $("modele").textContent = v.modele;
  $("badges").innerHTML = `
    <span class="badge">${v.categorie}</span>
    <span class="badge${v.energie === "Électrique" ? " badge--accent" : ""}">${v.energie}</span>
    ${v.disponibleTunisie ? '<span class="badge badge--success">Disponible en Tunisie</span>' : '<span class="badge badge--muted">Non commercialisée</span>'}`;

  if (v.disponibleTunisie) {
    $("prix").innerHTML = `${formatNombre(v.prix)} <small>DT</small>`;
    $("prix-note").textContent = "Prix de départ relevé sur automobile.tn le 02/12/2026.";
    $("essai").href = `contact.html?vehicule=${v.id}&sujet=essai`;
    $("essai").querySelector("span").textContent = "Demander un essai";
  } else {
    $("prix").textContent = "Non commercialisée en Tunisie";
    $("prix-note").textContent = "Ce modèle n'est pas vendu neuf en Tunisie : fiche technique du constructeur.";
    $("essai").href = `contact.html?vehicule=${v.id}&sujet=information`;
    $("essai").querySelector("span").textContent = "Demander des informations";
  }

  // Boutons favori et comparer de la fiche
  document.querySelectorAll(".vehicle__actions [data-favori]").forEach((b) => {
    b.dataset.favori = v.id;
    b.setAttribute("aria-label", `Favori : ${nom}`);
  });
  document.querySelectorAll(".vehicle__actions [data-comparer]").forEach((b) => {
    b.dataset.comparer = v.id;
    b.setAttribute("aria-label", `Comparer : ${nom}`);
  });

  $("description").textContent = v.description;
  $("atouts").innerHTML = v.atouts.map((a) => `<li>${icone("check")}${echapper(a)}</li>`).join("");

  const fiche = [
    ["Catégorie", v.categorie],
    ["Énergie", v.energie],
    ["Puissance", `${v.puissance} ch`],
    ["0 à 100 km/h", `${formatNombre(v.acceleration)} s`],
    ["Vitesse maximale", `${v.vitesseMax} km/h`],
    [v.autonomie !== null ? "Autonomie" : "Consommation", formatConso(v)],
    ["Boîte de vitesses", v.boite],
    ["Places", v.places],
    ["Coffre", `${v.coffre} L`],
  ];
  $("fiche").innerHTML = fiche
    .map(([cle, valeur]) => `<div class="spec-list__item"><dt>${cle}</dt><dd>${echapper(valeur)}</dd></div>`)
    .join("");

  // Véhicules similaires : même catégorie, complétés par d'autres si besoin (3 au total)
  const memes = vehicules.filter((x) => x.categorie === v.categorie && x.id !== v.id);
  const autres = vehicules.filter((x) => x.categorie !== v.categorie);
  const similaires = [...memes, ...autres].slice(0, 3);
  document.querySelector("[data-similaires]").innerHTML = similaires
    .map((x) => `<li>${creerCarte(x)}</li>`)
    .join("");

  synchroniser(); // met à jour l'état des boutons favori / comparer
}

init().catch((erreur) => console.error(erreur));
