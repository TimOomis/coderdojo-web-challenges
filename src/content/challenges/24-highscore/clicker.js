/*
 * Challenge "Highscore": a clicking game. Every click is one point.
 * Your best score (the highscore) is kept in localStorage, so the page
 * still remembers it after you reload. Reach 1000 for the secret prize!
 */
(function () {
  "use strict";

  var widget = document.getElementById("clicker");
  if (!widget) return;

  var scoreText = widget.querySelector("[data-score]");
  var highscoreText = widget.querySelector("[data-highscore]");
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // The prize, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("a2FtcGlvZW4="),
    en: atob("Y2hhbXBpb24=")
  };

  var PRIZE_SCORE = 1000;
  var score = 0;
  var won = false;

  // The first time you visit, there's already a highscore: 12, by the computer.
  if (localStorage.getItem("highscore") === null) {
    localStorage.setItem("highscore", 12);
  }

  function show() {
    var highscore = Number(localStorage.getItem("highscore"));
    scoreText.textContent = score;
    highscoreText.textContent = highscore;
    if (highscore >= PRIZE_SCORE && !won) {
      won = true;
      window.code013.solve(widget, true, widget.dataset.prize + " " + secrets[lang]);
    }
  }

  widget.querySelector("button").addEventListener("click", function () {
    score = score + 1;
    // A new record? Then save it as the new highscore.
    if (score > Number(localStorage.getItem("highscore"))) {
      localStorage.setItem("highscore", score);
    }
    show();
  });

  show();
})();
