/*
 * Challenge "Escape room": the room you're locked in.
 * Look around, and every clue leads you to the next one. You'll need everything:
 * the HTML, functions, variables, text, localStorage, a cookie and the Network tab.
 * The clues are part of the puzzle, so they live here, in both languages.
 */
(function () {
  "use strict";

  var room = document.getElementById("escape");
  if (!room) return;

  var lang = document.documentElement.lang === "en" ? "en" : "nl";
  // Where this script lives: the room's other files are in the same folder.
  var folder = document.currentScript.src;

  var clues = {
    nl: {
      look: "👀 Je kijkt goed rond... Aan de muur hangt een kluis met een stroommeter. De meter staat op power = 1, maar de kluis heeft minstens 3 nodig. Daarna kun je openSafe() proberen.",
      lowPower: "⚡ Te weinig stroom! power staat nu op ",
      safeOpen: "🔓 De kluis gaat open! Er ligt een half codewoord in: de variabele code is nu \"esc\". Op een papiertje staat de rest: \"ape\". Plak het erachter en probeer dan tryCode().",
      noCode: "🤔 Je hebt nog geen code. Is de kluis al open?",
      wrongCode: "❌ Dat klopt niet. code is nu: ",
      rightCode: "✅ Klik! Er valt een briefje uit de muur. Je bewaart het in de Local Storage van deze pagina.",
      note: "De deur gaat alleen open voor wie het koekje door=open heeft. Probeer daarna de deur.",
      locked: "🔒 De deur zit op slot.",
      opened: "📨 De deur kraakt open... en er komt een bericht binnen. Je ziet het hier niet, maar je browser heeft het wel ontvangen."
    },
    en: {
      look: "👀 You look around carefully... On the wall hangs a safe with a power meter. The meter says power = 1, but the safe needs at least 3. Then you can try openSafe().",
      lowPower: "⚡ Not enough power! power is now ",
      safeOpen: "🔓 The safe opens! Inside is half a code word: the variable code is now \"esc\". A scrap of paper has the rest: \"ape\". Stick it on the end, then try tryCode().",
      noCode: "🤔 You don't have a code yet. Is the safe open?",
      wrongCode: "❌ That's not right. code is now: ",
      rightCode: "✅ Click! A note falls out of the wall. You keep it in this page's Local Storage.",
      note: "The door only opens for whoever has the cookie door=open. Then try the door.",
      locked: "🔒 The door is locked.",
      opened: "📨 The door creaks open... and a message comes in. You can't see it here, but your browser did receive it."
    }
  }[lang];

  // Step 1: the comment in the room's HTML points here.
  window.lookAround = function () {
    return clues.look;
  };

  // Step 2: a variable to change in the Console.
  window.power = 1;

  window.openSafe = function () {
    if (Number(window.power) < 3) {
      return clues.lowPower + window.power;
    }
    // Step 3: half a code word, to finish with a piece of text.
    window.code = "esc";
    return clues.safeOpen;
  };

  window.tryCode = function () {
    if (typeof window.code !== "string") return clues.noCode;
    if (window.code !== "esc" + "ape") return clues.wrongCode + window.code;
    // Step 4: a note in localStorage.
    localStorage.setItem("escape-note", clues.note);
    return clues.rightCode;
  };

  // Reads one cookie. document.cookie looks like "door=open; other=thing".
  function readCookie(name) {
    var parts = document.cookie.split("; ");
    for (var i = 0; i < parts.length; i++) {
      var equals = parts[i].indexOf("=");
      if (parts[i].slice(0, equals) === name) return parts[i].slice(equals + 1);
    }
    return null;
  }

  // Step 5: the door checks for a cookie. Step 6: what it fetches shows up in Network.
  room.querySelector("button").addEventListener("click", function () {
    if (readCookie("door") !== "open") {
      window.code013.solve(room, false, clues.locked);
      return;
    }
    var file = new URL("exit-" + (7000 + 391) + ".json", folder);
    fetch(file).then(function () {
      window.code013.solve(room, true, clues.opened);
    });
  });

  // The way out: a big party when the code word is right.
  var escaped = document.getElementById("escaped");
  document.addEventListener("code013:solved", function () {
    if (escaped) {
      escaped.hidden = false;
      escaped.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    var spots = [escaped, room, document.querySelector(".banner"), escaped, room, escaped];
    spots.forEach(function (spot, i) {
      setTimeout(function () {
        window.code013.celebrate(spot);
      }, 400 + i * 500);
    });
  });
})();
