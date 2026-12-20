---
number: 21
title: De vergeten knop
summary: De knop van deze kluis is weg. De code erachter niet.
difficulty: 4
answer: 8548e7d19852495e5a4397ae15fc133e14e4be084f0eecb4eb17388aa09e7d78
answerCheck: sha256
devtools: [console, resources, sources]
scripts:
  - safe.js
hints:
  - Een knop roept meestal een functie aan. Is die knop weg, dan bestaat de functie vaak nog wel.
  - Lees <code>safe.js</code>. Je vindt het in <strong>Resources</strong>, onder <strong>Script</strong>. Welke functie opent de kluis?
  - Typ <code>openSafe()</code> in de Console en klik op <strong>Execute</strong>.
---

Deze kluis had een knop om hem open te maken. Iemand heeft de knop van de pagina gehaald, maar de code erachter is blijven staan.

<div class="widget" id="safe" data-open="💎 De kluis is open! Het antwoord is:" style="border-style: solid;">
<p class="widget__title">De kluis</p>
<p>🔐 <em>(hier zat een knop)</em></p>
<p class="widget__output" aria-live="polite"></p>
</div>
