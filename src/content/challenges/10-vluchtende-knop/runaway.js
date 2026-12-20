/*
 * Challenge "De vluchtende knop": the button jumps away as soon as the mouse comes near.
 * If you do manage to press it, it shows the answer.
 */
(function () {
  "use strict";

  var widget = document.getElementById("runaway");
  if (!widget) return;

  var field = widget.querySelector(".runaway");
  var button = field.querySelector("button");

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("a29uaWpu"),
    en: atob("cmFiYml0")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // Jump to a random spot in the field, far enough from where the button is now.
  function runAway() {
    var maxLeft = field.clientWidth - button.offsetWidth;
    var maxTop = field.clientHeight - button.offsetHeight;
    var left, top;
    do {
      left = Math.random() * maxLeft;
      top = Math.random() * maxTop;
    } while (Math.abs(left - button.offsetLeft) + Math.abs(top - button.offsetTop) < 120);
    button.style.left = left + "px";
    button.style.top = top + "px";
  }

  // A mouse (or a finger) coming near the button scares it away.
  button.addEventListener("pointerenter", runAway);
  button.addEventListener("pointerdown", runAway);

  button.addEventListener("click", function (event) {
    // event.detail counts mouse clicks. It's 0 when the button was pressed another way.
    if (event.detail > 0) {
      runAway();
      return;
    }
    window.code013.solve(widget, true, widget.dataset.reveal + " " + secrets[lang]);
  });
})();
