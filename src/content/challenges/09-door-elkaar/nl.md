---
number: 9
title: Door elkaar
summary: De letters van het antwoord zijn door elkaar gehusseld.
difficulty: 2
answer: cb3ae634eb203d73e890f95632b6abc8359312ad87e94860e18d9aa2fd09dfe3
answerCheck: sha256
devtools: [elements]
styles:
  - shuffle.css
scripts:
  - shuffle.js
hints:
  - Wat je op het scherm ziet, staat in de HTML misschien in een andere volgorde.
  - Zoek de letters in <strong>Elements</strong>. Elke letter is een eigen <code>span</code>.
  - Klap in Elements de <code>span</code>s één voor één open met het driehoekje, en lees de letters van boven naar beneden.
---

Iemand heeft de letters van het antwoord door elkaar gehusseld. Maar de pagina weet nog precies hoe het hoort.

<div class="widget">
<p class="widget__title">De letters</p>
<p id="letters" class="letters"></p>
</div>
