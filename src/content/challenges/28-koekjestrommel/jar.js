/*
 * Challenge "Koekjestrommel": the cookie jar only opens for admins.
 * The page remembers who you are in a cookie called "role".
 */
(function () {
  "use strict";

  var widget = document.getElementById("jar");
  if (!widget) return;

  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // What's in the jar, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("c3Ryb29wd2FmZWw="),
    en: atob("YnJvd25pZQ==")
  };

  // Reads one cookie. document.cookie looks like "role=guest; other=thing".
  function readCookie(name) {
    var parts = document.cookie.split("; ");
    for (var i = 0; i < parts.length; i++) {
      var equals = parts[i].indexOf("=");
      if (parts[i].slice(0, equals) === name) return parts[i].slice(equals + 1);
    }
    return null;
  }

  // New visitors are guests.
  if (readCookie("role") === null) {
    document.cookie = "role=guest";
  }

  widget.querySelector("button").addEventListener("click", function () {
    var role = readCookie("role");
    if (role === "admin") {
      window.code013.solve(widget, true, widget.dataset.open + " " + secrets[lang]);
    } else {
      window.code013.solve(widget, false, widget.dataset.closed + " " + role);
    }
  });
})();
