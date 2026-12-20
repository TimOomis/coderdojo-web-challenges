---
number: 3
title: Het naamkaartje
summary: Dit is onze nieuwe robot. Hoe heet hij?
difficulty: 1
answer: f72dc993922af7b2341161e9c258c064d3a4f9b8bb332df638b88ef169a77b9b
answerCheck: sha256
devtools: [elements]
scripts:
  - name-tag.js
hints:
  - Een plaatje heeft vaak ook een tekst, voor mensen die het plaatje niet kunnen zien.
  - Open de DevTools en zoek het plaatje (<code>&lt;img&gt;</code>) in <strong>Elements</strong>. Met het pijltje kun je de robot ook aanwijzen.
  - Kijk bij het plaatje naar <code>alt="…"</code>. Daar staat de naam van de robot.
---

Dit is onze nieuwe robot. Zijn naamkaartje is kwijt, maar de pagina weet hoe hij heet.

<div class="widget">
<p class="widget__title">Onze robot</p>
<img id="robot" width="160" height="160" data-alt="Onze robot heet">
</div>
