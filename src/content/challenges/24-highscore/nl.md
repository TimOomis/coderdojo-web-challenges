---
number: 24
title: Highscore
summary: Wie 1000 punten haalt, wint de geheime prijs.
difficulty: 4
answer: cf7205f02fe81ce120ed3a8600539c211c0a2b68a4d729ba87b353159eba72c0
answerCheck: sha256
devtools: [console, resources]
scripts:
  - clicker.js
hints:
  - De pagina onthoudt je highscore, ook als je hem opnieuw laadt. Waar bewaart een pagina zoiets?
  - In <strong>Resources</strong>, bij <strong>Local Storage</strong>, zie je de highscore staan. Daar kun je hem niet veranderen, maar in de Console wel.
  - Typ <code>localStorage.setItem("highscore", 1000)</code> in de Console, klik op <strong>Execute</strong> en laad de pagina opnieuw.
---

Elke klik is een punt. Haal een highscore van 1000 en je wint de geheime prijs. Succes met klikken... of weet jij iets slimmers?

<div class="widget" id="clicker" data-prize="🏆 Nieuw record! Je prijs is het woord:">
<p class="widget__title">Klikspel</p>
<p>Score: <strong data-score>0</strong> · Highscore: <strong data-highscore>0</strong></p>
<button class="button button--primary" type="button">Klik! +1</button>
<p class="widget__output" aria-live="polite"></p>
</div>
