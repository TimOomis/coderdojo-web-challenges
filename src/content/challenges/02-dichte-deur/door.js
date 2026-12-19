/*
 * Challenge "De dichte deur": the button shows the answer when you click it...
 * but in the HTML it has the "disabled" attribute, so you can't click it. Or can you?
 */
(function () {
  "use strict";

  var widget = document.getElementById("door");
  if (!widget) return;

  // The answer, disguised with base64 so it's not right there in plain text.
  var secrets = {
    nl: atob("c2xldXRlbA=="),
    en: atob("a2V5")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  var button = widget.querySelector("button");

  button.addEventListener("click", function () {
    window.code013.solve(widget, true, widget.dataset.reveal + " " + secrets[lang]);
  });
})();
