/*
 * Challenge "Het kleurenslot": this script makes a function called unlock.
 * You give it a colour between its brackets. Only the colour of the lock opens it.
 */
(function () {
  "use strict";

  var lock = document.getElementById("lock");
  if (!lock) return;

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("cGF1dw=="),
    en: atob("cGVhY29jaw==")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The lock is blue. It understands Dutch and English.
  var colours = ["blue", "blauw"];

  // Colour names you can type in the Console as they are, without quotes:
  // each variable holds its own name as text, so blue is "blue".
  ["blue", "blauw", "red", "rood", "green", "groen", "yellow", "geel", "orange", "oranje", "purple", "paars"].forEach(
    function (name) {
      window[name] = name;
    }
  );

  console.log(lock.dataset.tip);

  // window.unlock makes the function reachable from the Console.
  window.unlock = function (colour) {
    var guess = String(colour).trim().toLowerCase();
    if (colours.indexOf(guess) === -1) {
      window.code013.solve(lock, false, lock.dataset.wrong);
      return lock.dataset.wrong;
    }
    var text = lock.dataset.open + " " + secrets[lang];
    window.code013.solve(lock, true, text);
    return text;
  };
})();
