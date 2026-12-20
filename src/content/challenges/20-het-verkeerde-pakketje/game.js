/*
 * Challenge "Het verkeerde pakketje": a game that fetches its levels from the server,
 * one file per level: level1.json, level2.json, ...
 * Level 3 isn't finished yet, so the game doesn't fetch it. Or is it finished?
 */
(function () {
  "use strict";

  var widget = document.getElementById("game");
  if (!widget) return;

  var list = widget.querySelector("ol");
  var lang = document.documentElement.lang === "en" ? "en" : "nl";
  // Where this script lives: the level files are in the same folder.
  var folder = document.currentScript.src;

  // The levels that are ready to play.
  var ready = [1, 2];

  ready.forEach(function (number) {
    // Each level is a file next to this script.
    var url = new URL("level" + number + ".json", folder);
    fetch(url)
      .then(function (response) {
        return response.json();
      })
      .then(function (level) {
        list.children[level.level - 1].textContent = "✅ " + level.name[lang];
        console.log(widget.dataset.loaded + " " + level.level);
      });
  });
})();
