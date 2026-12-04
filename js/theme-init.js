// AutoHub – exécuté tout de suite, avant l'affichage de la page (script classique, pas un module).
// 1. Ajoute la classe « js » : le CSS sait alors que JavaScript fonctionne (menu mobile repliable…).
// 2. Applique le thème mémorisé, pour éviter un « flash » clair avant de passer en sombre.
(function () {
  var racine = document.documentElement;
  racine.classList.add("js");
  try {
    var theme = localStorage.getItem("autohub-theme");
    if (theme === "light" || theme === "dark") {
      racine.dataset.theme = theme;
    }
  } catch (erreur) {
    // localStorage peut être bloqué (navigation privée) : on garde le thème de l'appareil.
  }
})();
