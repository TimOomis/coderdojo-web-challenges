/*
 * Challenge "Het wachtwoord": the login of the secret club.
 */
(function () {
  "use strict";

  var widget = document.getElementById("login");
  if (!widget) return;

  var input = widget.querySelector("input");
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The password, in two pieces, so nobody can find it by searching for the whole word.
  var passwords = {
    nl: "dra" + "ak",
    en: "dra" + "gon"
  };

  widget.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    if (input.value.trim().toLowerCase() === passwords[lang]) {
      window.code013.solve(widget, true, widget.dataset.welcome);
    } else {
      window.code013.solve(widget, false, widget.dataset.wrong);
    }
  });
})();
