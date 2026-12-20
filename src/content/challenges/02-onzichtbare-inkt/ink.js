/*
 * Challenge "Onzichtbare inkt": this script writes the answer on the note.
 * The note is white, and so is the ink (see the style in the page)...
 */
(function () {
  "use strict";

  var note = document.getElementById("note");
  if (!note) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("Y2l0cm9lbg=="),
    en: atob("bGVtb24=")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  note.textContent = note.dataset.text + " " + secrets[lang];
})();
