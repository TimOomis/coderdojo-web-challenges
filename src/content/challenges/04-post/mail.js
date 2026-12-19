/*
 * Challenge "Post!": when the page opens, this script fetches a file
 * (message.json) from the server, just like a real website fetches data.
 * It doesn't show what's inside... but the browser saw it arrive.
 */
(function () {
  "use strict";

  var box = document.getElementById("mail");
  if (!box) return;

  // message.json lives next to this script, in the same folder.
  var url = new URL("message.json", document.currentScript.src);

  // fetch() asks the server for a file. The answer arrives a little later.
  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function () {
      console.log(box.dataset.arrived);
      console.log(box.dataset.refuse);
    });
})();
