/*
 * Challenge "De toverspreuk": this script makes a function called openSesame.
 * A function is a piece of code with a name. It waits until you call it:
 * type its name with brackets after it, like this: openSesame()
 */
(function () {
  "use strict";

  var cave = document.getElementById("cave");
  if (!cave) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("Z291ZGtsb21w"),
    en: atob("bnVnZ2V0")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // window.openSesame makes the function reachable from the Console.
  window.openSesame = function () {
    var text = cave.dataset.open + " " + secrets[lang];
    window.code013.solve(cave, true, text);
    return text;
  };
})();
