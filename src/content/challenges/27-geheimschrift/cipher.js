/*
 * Challenge "Geheimschrift": a secret message, and the machine that decodes it.
 * Every letter of the message was moved a few places further in the alphabet.
 * To decode it, decode() moves every letter back by the same number of places.
 */

// The shift we agreed on: every letter moved this many places.
var shift = 7;

// The secret message, in code.
var secret = document.documentElement.lang === "en"
  ? "aol zljyla dvyk pz zuvdthu"
  : "ola nlolptl dvvyk pz zullbdwvw";

// Moves every letter in text back by "places" places in the alphabet (a-z).
function decode(text, places) {
  var result = "";
  for (var i = 0; i < text.length; i++) {
    var code = text.charCodeAt(i);
    if (code >= 97 && code <= 122) {
      // 97 is "a". The % 26 makes the alphabet go round: before "a" comes "z".
      code = ((code - 97 - places + 26) % 26) + 97;
    }
    result = result + String.fromCharCode(code);
  }
  return result;
}

// Show the decoded message on the page.
document.getElementById("message").textContent = decode(secret, 4);
