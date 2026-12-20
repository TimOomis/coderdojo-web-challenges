/*
 * Challenge "De vergeten knop": the code of the safe.
 * The safe used to have three buttons: paint, count and open.
 * Someone removed the buttons from the page... but not the functions behind them.
 */

// Gives the safe a new colour.
function paintSafe(colour) {
  document.getElementById("safe").style.borderColor = colour;
  return "🎨";
}

// Counts the coins in the safe (without opening it).
function countCoins() {
  return 3 * 100 + 42;
}

// Opens the safe and shows what's inside.
function openSafe() {
  var widget = document.getElementById("safe");
  // The answer, disguised with base64 so it's not right here in plain text.
  var secrets = {
    nl: atob("ZGlhbWFudA=="),
    en: atob("ZW1lcmFsZA==")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";
  var text = widget.dataset.open + " " + secrets[lang];
  window.code013.solve(widget, true, text);
  return text;
}
