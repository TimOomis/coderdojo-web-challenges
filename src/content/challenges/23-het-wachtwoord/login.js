/*
 * Challenge "Het wachtwoord": the login of the secret club.
 */
(function () {
  "use strict";

  var widget = document.getElementById("login");
  if (!widget) return;

  var input = widget.querySelector("input");
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The club's password, built in a few steps, so nobody can find it by searching for the whole word.
  var password = "welkom123"; // the old password, from last year

  if (lang === "en") {
    password = "dra";
    password = password + "gon";
    password += "fire"; // += sticks a piece onto the end, just like password = password + "fire"
  } else {
    password = "dra";
    password = password + "ken";
    password += "vuur"; // += sticks a piece onto the end, just like password = password + "vuur"
  }

  widget.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    if (input.value.trim().toLowerCase() === password) {
      window.code013.solve(widget, true, widget.dataset.welcome);
    } else {
      window.code013.solve(widget, false, widget.dataset.wrong);
    }
  });
})();
