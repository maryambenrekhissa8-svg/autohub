// Catalogue : recherche, filtres et tri, sans recharger la page.
// Les 14 cartes sont déjà dans le HTML : on les cache, on les montre et on les réordonne.
import { chargerVehicules } from "../modules/data.js";

const formulaire = document.querySelector("[data-filtres]");
const liste = document.querySelector("[data-resultats]");
const compteur = document.querySelector("[data-resultats-compteur]");
const messageVide = document.querySelector("[data-resultats-vide]");

// « Électrique » → « electrique » : la recherche ignore les accents et les majuscules
const normaliser = (texte) => texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

async function init() {
  if (!formulaire || !liste) return;
  const { vehicules } = await chargerVehicules();
  const parId = new Map(vehicules.map((v) => [v.id, v]));
  // Les <li> du HTML, dans l'ordre du catalogue
  const elements = [...liste.children];
  const ordreInitial = new Map(elements.map((li, index) => [li, index]));

  // Le filtrage est instantané : le bouton « Appliquer » ne sert plus
  formulaire.querySelector('[type="submit"]').hidden = true;

  // Remplit le formulaire avec les paramètres de l'adresse (ex. : catalogue.html?categorie=SUV)
  const params = new URLSearchParams(location.search);
  for (const [nom, valeur] of params) {
    const champ = formulaire.elements[nom];
    if (!champ) continue;
    if (champ.type === "checkbox") champ.checked = valeur === "1";
    else champ.value = valeur;
  }

  function appliquer() {
    const f = formulaire.elements;
    const recherche = normaliser(f.q.value);
    const categorie = f.categorie.value;
    const energie = f.energie.value;
    const budget = Number(f.budget.value) || 0;
    const disponible = f.disponible.checked;
    const tri = f.tri.value;

    const visibles = elements.filter((li) => {
      const v = parId.get(li.querySelector("[data-id]").dataset.id);
      if (recherche && !normaliser(`${v.marque} ${v.modele}`).includes(recherche)) return false;
      if (categorie && v.categorie !== categorie) return false;
      if (energie && v.energie !== energie) return false;
      if (disponible && !v.disponibleTunisie) return false;
      if (budget && (v.prix === null || v.prix > budget)) return false;
      return true;
    });

    // Tri : les voitures sans prix vont à la fin
    const valeur = (li, cle) => parId.get(li.querySelector("[data-id]").dataset.id)[cle];
    const trie = [...visibles].sort((a, b) => {
      if (tri === "prix-asc" || tri === "prix-desc") {
        const pa = valeur(a, "prix") ?? Infinity;
        const pb = valeur(b, "prix") ?? Infinity;
        if (pa === Infinity || pb === Infinity) return pa === pb ? 0 : pa === Infinity ? 1 : -1;
        return tri === "prix-asc" ? pa - pb : pb - pa;
      }
      if (tri === "puissance-desc") return valeur(b, "puissance") - valeur(a, "puissance");
      return ordreInitial.get(a) - ordreInitial.get(b);
    });

    elements.forEach((li) => {
      li.hidden = !visibles.includes(li);
    });
    trie.forEach((li) => liste.append(li)); // déplace les cartes dans le bon ordre

    const n = visibles.length;
    compteur.innerHTML = `<strong>${n}</strong> modèle${n > 1 ? "s" : ""}`;
    messageVide.hidden = n > 0;

    // Met à jour l'adresse : on peut partager ou recharger la recherche
    const nouveauxParams = new URLSearchParams();
    for (const [nom, val] of new FormData(formulaire)) if (val) nouveauxParams.set(nom, val);
    const adresse = nouveauxParams.toString();
    history.replaceState(null, "", adresse ? `?${adresse}` : location.pathname);
  }

  // Recherche texte : on attend 200 ms après la dernière frappe
  let attente;
  formulaire.addEventListener("input", (evenement) => {
    clearTimeout(attente);
    attente = setTimeout(appliquer, evenement.target.type === "search" ? 200 : 0);
  });
  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    appliquer();
  });

  // « Réinitialiser » vide les filtres sans recharger la page
  document.querySelectorAll('a[href="catalogue.html"]').forEach((lien) => {
    if (!formulaire.contains(lien) && !messageVide.contains(lien)) return;
    lien.addEventListener("click", (evenement) => {
      evenement.preventDefault();
      formulaire.reset();
      appliquer();
      formulaire.elements.q.focus();
    });
  });

  appliquer();
}

init().catch((erreur) => console.error(erreur));
