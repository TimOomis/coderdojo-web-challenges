/*
 * Challenge "Vervalst koekje": the admin panel checks the "session" cookie.
 * This time the cookie isn't simply "admin" or "guest": it holds a little
 * object with your name and whether you're an admin, in a code, so nobody can change it.
 * Right?
 */
(function () {
  "use strict";

  var widget = document.getElementById("panel");
  if (!widget) return;

  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("Z2VoZWltYWdlbnQ="),
    en: atob("c3B5")
  };

  // Reads one cookie. document.cookie looks like "session=abc123; other=thing".
  function readCookie(name) {
    var parts = document.cookie.split("; ");
    for (var i = 0; i < parts.length; i++) {
      var equals = parts[i].indexOf("=");
      if (parts[i].slice(0, equals) === name) return parts[i].slice(equals + 1);
    }
    return null;
  }

  // New visitors get a guest session.
  if (readCookie("session") === null) {
    var guest = { name: "guest", admin: false };
    // JSON.stringify turns the object into text, btoa turns that text into base64.
    document.cookie = "session=" + btoa(JSON.stringify(guest));
  }

  widget.querySelector("button").addEventListener("click", function () {
    var session;
    try {
      // The other way round: atob turns base64 back into text, JSON.parse makes it an object again.
      session = JSON.parse(atob(readCookie("session")));
    } catch (error) {
      window.code013.solve(widget, false, widget.dataset.broken);
      return;
    }
    if (session.admin === true) {
      window.code013.solve(widget, true, widget.dataset.open + " " + secrets[lang]);
    } else {
      window.code013.solve(widget, false, widget.dataset.closed);
    }
  });
})();
