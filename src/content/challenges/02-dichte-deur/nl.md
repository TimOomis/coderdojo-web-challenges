---
number: 2
title: De dichte deur
summary: Achter deze knop ligt het antwoord. Maar de knop wil niet.
difficulty: 2
answer: a85d7eef5626d9570f4c725aaf30c771d2c2587153d9dc16f298f061213a339a
answerCheck: sha256
devtools: [console, elements, edit]
scripts:
  - door.js
hints:
  - De knop is niet kapot. Iemand heeft hem met opzet uitgezet, in de HTML van de pagina.
  - Open de DevTools en zoek de knop in het tabblad <strong>Elements</strong>. Met het pijltje kun je hem ook gewoon aanwijzen.
  - Zie je <code>disabled</code> in de knop staan? Dubbelklik erop, haal het weg, druk op <kbd>Enter</kbd> en probeer de knop nog eens.
---

Het antwoord zit achter deze knop. Alleen... er gebeurt niets als je erop klikt.

De pagina staat op jouw computer. Wie is daar eigenlijk de baas?

<div class="widget" id="door" data-reveal="De deur is open! Het antwoord is:">
<p class="widget__title">De deur</p>
<button class="button button--primary" type="button" disabled>Open de deur</button>
<p class="widget__output" aria-live="polite"></p>
</div>
