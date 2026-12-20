/*
 * Challenge "Geheime ingang": the website's back door, for its developers only.
 * It opens when the address of the page asks for the right "mode".
 */
(function () {
  "use strict";

  var widget = document.getElementById("entrance");
  if (!widget) return;

  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("YWNodGVyZGV1cg=="),
    en: atob("YmFja2Rvb3I=")
  };

  // location.search is the part of the address after the "?", e.g. "?colour=red".
  var params = new URLSearchParams(location.search);

  // The developers' secret mode, written backwards so nobody can guess it.
  var secretMode = "repoleved".split("").reverse().join("");

  if (params.get("mode") === secretMode) {
    window.code013.solve(widget, true, widget.dataset.open + " " + secrets[lang]);
  } else {
    window.code013.solve(widget, false, widget.dataset.closed);
  }
})();
