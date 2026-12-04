// Chargement du fichier JSON des voitures + fonctions de mise en forme communes.
let promesse;

// Le fichier n'est téléchargé qu'une seule fois, même si plusieurs scripts le demandent.
export function chargerVehicules() {
  if (!promesse) {
    const url = new URL("../../data/vehicules.json", import.meta.url);
    promesse = fetch(url).then((reponse) => {
      if (!reponse.ok) throw new Error(`Impossible de charger les voitures (${reponse.status})`);
      return reponse.json();
    });
  }
  return promesse;
}

const nombre = new Intl.NumberFormat("fr-FR");

// 63400 → « 63 400 »
export function formatNombre(valeur) {
  return nombre.format(valeur);
}

// 63400 → « 63 400 DT » ; null → « Non commercialisée en Tunisie »
export function formatPrix(vehicule) {
  return vehicule.prix === null ? "Non commercialisée en Tunisie" : `${formatNombre(vehicule.prix)} DT`;
}

// Consommation (L/100 km) ou autonomie (km) pour les électriques
export function formatConso(vehicule) {
  return vehicule.autonomie !== null
    ? `${formatNombre(vehicule.autonomie)} km d'autonomie`
    : `${formatNombre(vehicule.consommation)} L/100 km`;
}

export function nomComplet(vehicule) {
  return `${vehicule.marque} ${vehicule.modele}`;
}

// Protège le texte avant de l'insérer dans du HTML
export function echapper(texte) {
  return String(texte).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
