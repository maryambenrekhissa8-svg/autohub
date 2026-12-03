// Formulaire de contact : messages d'erreur clairs en français, liés à chaque champ,
// et confirmation après l'envoi (aucun envoi réel : pas de serveur).
import { annoncer } from "../modules/announcer.js";

const formulaire = document.querySelector("[data-contact-form]");

const REGLES = {
  nom: (champ) => (champ.value.trim().length >= 2 ? "" : "Saisissez votre nom (2 caractères minimum)."),
  email: (champ) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(champ.value.trim())
      ? ""
      : "Saisissez une adresse e-mail valide, par exemple nom@exemple.tn.",
  message: (champ) => {
    const n = champ.value.trim().length;
    return n >= 20 ? "" : `Votre message doit contenir au moins 20 caractères (actuellement ${n}).`;
  },
  consentement: (champ) => (champ.checked ? "" : "Cochez cette case pour que nous puissions vous répondre."),
};

function verifier(champ) {
  const erreur = REGLES[champ.name](champ);
  const zone = document.getElementById(`${champ.name}-erreur`);
  champ.setAttribute("aria-invalid", String(Boolean(erreur)));
  if (zone) zone.textContent = erreur;
  return !erreur;
}

function init() {
  if (!formulaire) return;
  // JavaScript prend le relais de la validation du navigateur
  formulaire.noValidate = true;

  // Pré-remplissage depuis la fiche d'une voiture (contact.html?vehicule=mg4&sujet=essai)
  const params = new URLSearchParams(location.search);
  const vehicule = formulaire.elements.vehicule;
  if (params.get("vehicule") && vehicule.querySelector(`option[value="${CSS.escape(params.get("vehicule"))}"]`)) {
    vehicule.value = params.get("vehicule");
  }
  if (["information", "essai", "autre"].includes(params.get("sujet"))) {
    formulaire.elements.sujet.value = params.get("sujet");
  }

  const champs = Object.keys(REGLES).map((nom) => formulaire.elements[nom]);

  // Un champ déjà en erreur est revérifié pendant la saisie : l'erreur disparaît dès qu'il est correct
  champs.forEach((champ) => {
    const evenement = champ.type === "checkbox" ? "change" : "input";
    champ.addEventListener(evenement, () => {
      if (champ.getAttribute("aria-invalid") === "true") verifier(champ);
    });
    champ.addEventListener("blur", () => {
      if (champ.value) verifier(champ);
    });
  });

  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    const invalides = champs.filter((champ) => !verifier(champ));
    if (invalides.length) {
      invalides[0].focus();
      annoncer(`Le formulaire contient ${invalides.length} erreur${invalides.length > 1 ? "s" : ""}.`);
      return;
    }
    const prenom = formulaire.elements.nom.value.trim().split(" ")[0];
    const succes = document.querySelector("[data-contact-succes]");
    succes.hidden = false;
    succes.textContent = `Merci ${prenom}, votre message a bien été pris en compte. (Projet étudiant : aucun message n'est réellement envoyé.)`;
    formulaire.reset();
    champs.forEach((champ) => champ.removeAttribute("aria-invalid"));
  });
}

init();
