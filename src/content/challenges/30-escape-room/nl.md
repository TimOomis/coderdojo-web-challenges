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
  - Elke aanwijzing brengt je naar de volgende. Je hebt alles al eens gedaan, in de challenges hiervoor.
  - Zoek in <strong>Elements</strong> het commentaar in de kamer. Typ dan <code>lookAround()</code> in de Console, kijk in Resources bij Local Storage naar <code>escape-note</code>, en open het adres dat daar staat.
---

De deur is op slot en de sleutel is weg. Alles wat je in de challenges hiervoor hebt geleerd, heb je hier nodig. Het codewoord van de deur is het antwoord.

<div class="widget" id="escape" data-found="👀 Je kijkt goed rond... Onder het tapijt ligt een briefje! Je bewaart het in de Local Storage van deze pagina." data-note="Het codewoord van de deur zit in dit bestand:">
<p class="widget__title">De kamer</p>
<!-- Psst... wie in deze kamer goed rondkijkt, vindt een aanwijzing: lookAround() -->
<p>🚪🔒 🛋️ 🪴 🖼️ 🧶</p>
</div>
