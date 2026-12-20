---
number: 20
title: Het verkeerde pakketje
summary: Deze game heeft drie levels. Maar je kunt er maar twee spelen.
difficulty: 4
answer: 633ec21c0d8e51e106d65424049ef0ed80c5e3b3ec77ced76bdb4cd787329903
answerCheck: sha256
devtools: [console, network]
scripts:
  - game.js
hints:
  - De game haalt elk level op als een los bestand. Waar zie je wat een pagina ophaalt?
  - Kijk in <strong>Network</strong>. Hoe heten de bestanden van level 1 en level 2? Hoe zou level 3 dan heten?
  - Klik in Network op <code>level2.json</code> en kopieer het adres. Open dat adres in een nieuw tabblad, maar maak van de <code>2</code> een <code>3</code>.
---

Deze game heeft drie levels, maar level 3 is "nog niet klaar". Volgens de makers dan. Is dat wel zo?

<div class="widget" id="game" data-loaded="🎮 Level geladen:">
<p class="widget__title">De game</p>
<ol>
<li>⏳ Laden...</li>
<li>⏳ Laden...</li>
<li>🔒 Nog niet klaar</li>
</ol>
</div>
