---
number: 30
title: Escape room
summary: Je zit opgesloten. Kom jij eruit?
difficulty: 5
finale: true
answer: 759109626673bb3eabbd2a8e969992b3b19d425a184ddd863eae5ee3ffe96ba7
answerCheck: sha256
devtools: [console, elements, sources, resources, network, info]
scripts:
  - escape.js
hints:
  - Begin bij de HTML van de kamer. Daar staat iets dat je niet op het scherm ziet.
  - 'Elke aanwijzing brengt je naar de volgende: een functie, een variabele, een stukje tekst, de Local Storage, een koekje en tot slot <strong>Network</strong>.'
  - 'De volgorde: <code>lookAround()</code>, <code>power = 3</code>, <code>openSafe()</code>, <code>code = code + "ape"</code>, <code>tryCode()</code>, lees <code>escape-note</code> in Resources, <code>document.cookie = "door=open"</code>, klik op de deur en lees het bestand in Network.'
---

De deur is op slot en de sleutel is weg. Elke aanwijzing brengt je bij de volgende, en je hebt alles nodig wat je in de levels hebt geleerd. Het codewoord van de deur is het antwoord.

<div class="widget" id="escape">
<p class="widget__title">De kamer</p>
<!-- Psst... wie in deze kamer goed rondkijkt, vindt een aanwijzing: lookAround() -->
<p>🛋️ 🪴 🖼️ 🧶 🔐</p>
<button class="button button--primary" type="button">🚪 Probeer de deur</button>
<p class="widget__output" aria-live="polite"></p>
</div>

<div class="finale" id="escaped" hidden>
<p class="finale__label">✨ Finale ✨</p>
<p class="finale__title">🎉 Je bent ontsnapt! 🎉</p>
<p class="finale__lead">Commentaar, functies, variabelen, tekst, Local Storage, koekjes en Network: je hebt ze allemaal gebruikt. Jij bent een echte programmeur!</p>
</div>
