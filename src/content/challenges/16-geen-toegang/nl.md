---
number: 16
title: Geen toegang
summary: Deze kamer is alleen voor de baas.
difficulty: 3
answer: af596cc92b2096afc8ac5d96c865459928d00196a7cabcad6bc92c9a93a9f3d9
answerCheck: sha256
devtools: [console, resources, sources]
scripts:
  - access.js
hints:
  - De pagina onthoudt ergens of jij de baas bent. Lees het script van de pagina.
  - In <strong>Resources</strong> staat onder <strong>Script</strong> het bestand <code>access.js</code>. Klik erop. Zie je <code>isAdmin</code>? Lees dan de tip in de <strong>Console</strong>.
  - Typ <code>isAdmin = true</code> in de Console, klik op <strong>Execute</strong> en klik dan weer op de knop.
---

Achter deze deur zit het antwoord. Maar de deur gaat alleen open voor de baas van de website.

<div class="widget" id="access" data-tip="💡 Tip: in de Console kun je een variabele een nieuwe waarde geven, met =. Bijvoorbeeld: score = 10" data-denied="⛔ Geen toegang! Alleen de baas mag hier naar binnen." data-welcome="👑 Welkom, baas! Het antwoord is:">
<p class="widget__title">De geheime kamer</p>
<button class="button button--primary" type="button">Naar binnen</button>
<p class="widget__output" aria-live="polite"></p>
</div>
