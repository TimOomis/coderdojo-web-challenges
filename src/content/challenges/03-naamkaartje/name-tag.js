/*
 * Challenge "Het naamkaartje": this script puts the picture of the robot on the page.
 * Every picture gets an "alt" text too: the text for people who can't see the picture.
 */
(function () {
  "use strict";

  var robot = document.getElementById("robot");
  if (!robot) return;

  // The robot's name, disguised with base64 so it's not right here in plain text.
  var names = {
    nl: atob("QmxpZXA="),
    en: atob("QmxlZXA=")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // robot.svg lives next to this script, in the same folder.
  robot.src = new URL("robot.svg", document.currentScript.src);
  robot.alt = robot.dataset.alt + " " + names[lang];
})();
