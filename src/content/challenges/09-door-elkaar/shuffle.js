/*
 * Challenge "Door elkaar": this script puts the letters of the answer on the page,
 * one <span> per letter, in the right order.
 * Then it gives every letter an "order". In a flex row, order decides where
 * something is shown on the screen, whatever its place in the HTML.
 */
(function () {
  "use strict";

  var row = document.getElementById("letters");
  if (!row) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("c3BpZWdlbA=="),
    en: atob("cHV6emxl")
  };
  // Where each letter is shown: the first letter at place 4, the second at place 1, ...
  var places = {
    nl: [4, 1, 6, 0, 5, 3, 2],
    en: [3, 5, 0, 4, 1, 2]
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  secrets[lang].split("").forEach(function (letter, i) {
    var tile = document.createElement("span");
    tile.textContent = letter;
    tile.style.order = places[lang][i];
    row.appendChild(tile);
  });
})();
