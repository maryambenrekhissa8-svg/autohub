// Messages courts après une action (ajout aux favoris…) :
// – affichés à l'écran dans une petite notification (toast) ;
// – lus par les lecteurs d'écran grâce à une zone aria-live.

// La zone aria-live doit exister AVANT d'y écrire, sinon le lecteur d'écran ne lit rien.
const zone = document.createElement("div");
zone.className = "visually-hidden";
zone.setAttribute("role", "status");
zone.setAttribute("aria-live", "polite");
document.body.append(zone);

const toast = document.createElement("div");
toast.className = "toast";
toast.setAttribute("aria-hidden", "true"); // déjà lu via la zone aria-live
document.body.append(toast);

let minuteur;

export function annoncer(message) {
  zone.textContent = "";
  // petit délai : le lecteur d'écran détecte mieux un changement de texte
  setTimeout(() => {
    zone.textContent = message;
  }, 50);

  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(minuteur);
  minuteur = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}
