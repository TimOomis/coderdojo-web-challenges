/*
 * Challenge "Escape room": the room you're locked in.
 * Look around, and every clue leads you to the next one.
 */
(function () {
  "use strict";

  var room = document.getElementById("escape");
  if (!room) return;

  // Where this script lives: the room's other files are in the same folder.
  var folder = document.currentScript.src;

  // Looking around finds a note under the carpet, and keeps it in localStorage.
  window.lookAround = function () {
    var file = new URL("exit-" + (7000 + 391) + ".json", folder).href;
    localStorage.setItem("escape-note", room.dataset.note + " " + file);
    return room.dataset.found;
  };
})();
