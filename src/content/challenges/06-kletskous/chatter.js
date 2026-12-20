/*
 * Challenge "De kletskous": this script writes lots and lots of messages to the console.
 * The chatter comes from the hidden list in the page (nl.md or en.md).
 * Only one message matters...
 */
(function () {
  "use strict";

  var box = document.getElementById("chatter");
  if (!box) return;

  var lines = Array.prototype.map.call(box.querySelectorAll("li"), function (item) {
    return item.textContent;
  });

  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("cGFwZWdhYWk="),
    en: atob("cGFycm90")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  var total = 150;
  var secretAt = 60 + Math.floor(Math.random() * 60); // somewhere in the middle

  for (var i = 0; i < total; i++) {
    if (i === secretAt) {
      console.log(box.dataset.label + " " + secrets[lang]);
    } else {
      console.log(lines[Math.floor(Math.random() * lines.length)]);
    }
  }
})();
