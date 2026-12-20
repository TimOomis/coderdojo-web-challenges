/*
 * Challenge "Te klein": this script writes the answer on the page.
 * Nice and big? Look at the style of the text in the page...
 */
(function () {
  "use strict";

  var text = document.getElementById("tiny");
  if (!text) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("dmVyZ3Jvb3RnbGFz"),
    en: atob("bWFnbmlmaWVy")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  text.textContent = text.dataset.text + " " + secrets[lang];
})();
