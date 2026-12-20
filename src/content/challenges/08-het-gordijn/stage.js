/*
 * Challenge "Het gordijn": this script puts the answer on the stage.
 */
(function () {
  "use strict";

  var show = document.getElementById("show");
  if (!show) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("YXBwbGF1cw=="),
    en: atob("YnJhdm8=")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  show.textContent = show.dataset.text + " " + secrets[lang];
})();
