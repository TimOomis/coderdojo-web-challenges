---
number: 8
title: Het gordijn
summary: De show kan beginnen. Maar het gordijn blijft dicht.
difficulty: 2
answer: c85c2f96f034181a4ba936ebadb288cc96dfc80aad8d1a123f09a4bcabb5afdf
answerCheck: sha256
devtools: [elements, edit]
styles:
  - curtain.css
scripts:
  - stage.js
hints:
  - Het gordijn is gewoon een stukje van de pagina dat over het antwoord heen ligt.
  - Zoek het gordijn in <strong>Elements</strong>. Het is een <code>div</code> met <code>class="curtain"</code>.
  - Dubbelklik in Elements op <code>class</code> van het gordijn, maak het leeg en druk op <kbd>Enter</kbd>.
---

Achter dit gordijn staat het antwoord op het podium. Alleen gaat het gordijn niet open.

<div class="widget">
<p class="widget__title">Het podium</p>
<div class="stage">
<p id="show" data-text="Het antwoord is:"></p>
<div class="curtain"></div>
</div>
</div>
