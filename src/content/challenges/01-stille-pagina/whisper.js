/*
 * Challenge "Stille pagina": this script writes messages to the console.
 * The texts come from the data-lines attribute in the page (nl.md or en.md),
 * separated by a | sign.
 */
(function () {
  "use strict";

  var box = document.getElementById("whisper");
  if (!box) return;

  var lines = box.dataset.lines.split("|");

  // console.log() writes a message in the console, not on the page.
  lines.forEach(function (line) {
    console.log(line);
  });
})();
