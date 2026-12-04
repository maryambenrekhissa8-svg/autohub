// Crée le HTML d'une carte voiture, identique aux cartes écrites dans les pages HTML.
// Utilisé quand JavaScript doit afficher des cartes (favoris, véhicules similaires).
import { formatNombre, nomComplet, echapper } from "./data.js";

const icone = (nom) => `<svg class="icon" aria-hidden="true"><use href="assets/icons/sprite.svg#${nom}"></use></svg>`;

function image(id) {
  const base = `assets/img/vehicules/${id}`;
  const sizes = "(min-width: 80em) 17rem, (min-width: 64em) 24rem, (min-width: 48em) 46vw, 92vw";
  return `<picture>
      <source type="image/avif" srcset="${base}-600.avif 600w, ${base}-1200.avif 1200w" sizes="${sizes}">
      <source type="image/webp" srcset="${base}-600.webp 600w, ${base}-1200.webp 1200w" sizes="${sizes}">
      <img src="${base}.png" alt="" width="1200" height="750" loading="lazy" decoding="async">
    </picture>`;
}

export function creerCarte(v, niveauTitre = "h3") {
  const nom = echapper(nomComplet(v));
  const badgeEnergie = v.energie === "Électrique"
    ? `<span class="badge badge--accent">${v.energie}</span>`
    : `<span class="badge">${v.energie}</span>`;
  const badgeDispo = v.disponibleTunisie
    ? '<span class="badge badge--success">Disponible en Tunisie</span>'
    : '<span class="badge badge--muted">Non commercialisée</span>';
  const conso = v.autonomie !== null
    ? `${icone("battery-charging")}${formatNombre(v.autonomie)} km`
    : `${icone("fuel")}${formatNombre(v.consommation)} L/100 km`;
  const prix = v.disponibleTunisie
    ? `<p class="car-card__price">${formatNombre(v.prix)} <small>DT</small></p>`
    : '<p class="car-card__price car-card__price--na">Non commercialisée en Tunisie</p>';
  const boite = v.boite.startsWith("Manuelle") ? "Manuelle" : "Automatique";

  return `<article class="car-card" data-id="${v.id}">
  <div class="car-card__inner">
    <div class="car-card__media">
      ${image(v.id)}
    </div>
    <div class="car-card__body">
      <div>
        <p class="car-card__brand">${echapper(v.marque)}</p>
        <${niveauTitre} class="car-card__title"><a href="vehicule.html?id=${v.id}">${echapper(v.modele)}</a></${niveauTitre}>
      </div>
      <p class="car-card__badges">
        <span class="badge">${v.categorie}</span>
        ${badgeEnergie}
        ${badgeDispo}
      </p>
      <ul class="car-card__specs" role="list">
        <li>${icone("gauge")}${v.puissance} ch</li>
        <li>${conso}</li>
        <li>${icone("cog")}${boite}</li>
      </ul>
      <div class="car-card__footer">
        ${prix}
        <div class="car-card__actions">
          <button class="btn btn--secondary btn--icon btn--small" type="button" aria-label="Favori : ${nom}" aria-pressed="false" data-favori="${v.id}">${icone("heart")}</button>
          <button class="btn btn--secondary btn--icon btn--small" type="button" aria-label="Comparer : ${nom}" aria-pressed="false" data-comparer="${v.id}">${icone("arrow-left-right")}</button>
        </div>
      </div>
    </div>
  </div>
</article>`;
}
