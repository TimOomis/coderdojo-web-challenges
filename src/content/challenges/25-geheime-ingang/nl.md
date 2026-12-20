---
number: 25
title: Geheime ingang
summary: De developers van deze website hebben een eigen ingang.
difficulty: 5
answer: 0622f61c769c18408dc089f5a0ec7628e5d323671010b9475e902bcdf1ac8398
answerCheck: sha256
devtools: [info, resources, sources]
scripts:
  - entrance.js
hints:
  - De pagina kijkt naar iets in het adres van de pagina. Het script verraadt waarnaar.
  - Lees <code>entrance.js</code> (Resources, Script). Zoek <code>location.search</code> en <code>mode</code>. Het woord dat <code>mode</code> moet zijn, staat achterstevoren.
  - Zet <code>?mode=developer</code> achter het adres van deze pagina en druk op <kbd>Enter</kbd>.
---

De developers van deze website hebben een geheime ingang, zodat ze altijd binnen kunnen. Je komt er alleen in met het goede adres.

<div class="widget" id="entrance" data-open="🚪 Welkom, developer! Het antwoord is:" data-closed="🚫 Deze ingang is dicht.">
<p class="widget__title">De ingang</p>
<p class="widget__output" aria-live="polite"></p>
</div>
