---
number: 18
title: Het kleurenslot
summary: Dit slot gaat alleen open met de goede kleur.
difficulty: 3
answer: 212c26d1c5cfc7bcd435307fa4fee4c2dbf8c237930d9afa13b7e09c00e9b730
answerCheck: sha256
devtools: [console]
styles:
  - lock.css
scripts:
  - lock.js
hints:
  - Kijk in de <strong>Console</strong>. Daar staat welke functie het slot opent.
  - Tussen de haakjes van <code>unlock()</code> zet je de kleur van het slot, tussen aanhalingstekens.
  - Typ <code>unlock("blauw")</code> in de Console en klik op <strong>Execute</strong>.
---

Dit slot heeft geen sleutelgat, alleen een kleur. De Console weet hoe je het openmaakt.

<div class="widget" id="lock" data-tip="🔒 Het kleurenslot gaat open met: unlock(kleur)" data-wrong="Dat is niet de kleur van het slot." data-open="🔓 Klik! Het slot is open. Het antwoord is:">
<p class="widget__title">Het slot</p>
<div class="color-lock">🔒</div>
<p class="widget__output" aria-live="polite"></p>
</div>
