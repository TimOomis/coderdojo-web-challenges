/*
 * Challenge "Geen toegang": only the boss (the admin) may enter the secret room.
 */

// Is the visitor the boss of the website? Normal visitors aren't.
// This variable lives on window, so the whole page (and the Console) can see it.
var isAdmin = false;

(function () {
  "use strict";

  var widget = document.getElementById("access");
  if (!widget) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("a3Jvb24="),
    en: atob("Y3Jvd24=")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // A tip for whoever opens the Console.
  console.log(widget.dataset.tip);

  widget.querySelector("button").addEventListener("click", function () {
    // The button checks isAdmin every time you click it.
    if (window.isAdmin === true) {
      window.code013.solve(widget, true, widget.dataset.welcome + " " + secrets[lang]);
    } else {
      window.code013.solve(widget, false, widget.dataset.denied);
    }
  });
})();
