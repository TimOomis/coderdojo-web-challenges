/*
 * Challenge "Het rekenslot": the lock on an old sea chest, with a secret number code.
 */
(function () {
  "use strict";

  var widget = document.getElementById("code-lock");
  if (!widget) return;

  var input = widget.querySelector("input");
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // What's behind the lock, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("dmVycmVraWprZXI="),
    en: atob("Ymlub2N1bGFycw==")
  };

  widget.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    var code = Number(input.value);

    // The secret code. Nobody will ever work this out!
    if (code === 3 * 7 + 4) {
      window.code013.solve(widget, true, widget.dataset.open + " " + secrets[lang]);
    } else {
      window.code013.solve(widget, false, widget.dataset.wrong);
    }
  });
})();
