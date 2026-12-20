/*
 * Challenge "Wat zit er in de doos?": this script makes a variable called "box".
 * A variable is a box with a name, and you can put something in it.
 * Type its name in the Console, and the Console shows what's inside.
 */
(function () {
  "use strict";

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("a25pa2tlcg=="),
    en: atob("bWFyYmxl")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // window.box makes the variable reachable from the Console.
  window.box = secrets[lang];
})();
