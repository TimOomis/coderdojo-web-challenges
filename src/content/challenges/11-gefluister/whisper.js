/*
 * Challenge "Gefluister": this script adds a comment to the page.
 * A comment is part of the HTML, but the browser never shows it on the screen.
 */
(function () {
  "use strict";

  var room = document.getElementById("room");
  if (!room) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("dmxlZXJtdWlz"),
    en: atob("YmF0")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // This makes <!-- Psst... the answer is: ... --> inside the room.
  room.appendChild(document.createComment(" " + room.dataset.whisper + " " + secrets[lang] + " "));
})();
