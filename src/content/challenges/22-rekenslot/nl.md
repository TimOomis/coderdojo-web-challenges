---
number: 22
title: Het rekenslot
summary: Dit slot heeft een geheime cijfercode.
difficulty: 4
answer: 495a82a830e3272da370c15e6baf3f6a7e00f1b499b53a9c7da924bdbb0a0661
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - code-lock.js
hints:
  - Het slot controleert jouw code met JavaScript. Dat script kun je gewoon lezen.
  - Open in <strong>Resources</strong>, onder <strong>Script</strong>, het bestand <code>code-lock.js</code>. Zoek naar <code>if</code>.
  - De code is <code>3 * 7 + 4</code>. Reken dat uit (eerst keer, dan plus) en typ de uitkomst in het slot.
---

Dit slot gaat open met een geheime cijfercode. Die staat nergens op de pagina. Maar het slot moet zelf toch ook weten wat goed is?

<div class="widget" id="code-lock" data-open="🔓 Open! Achter het slot ligt:" data-wrong="❌ Verkeerde code.">
<p class="widget__title">Het slot</p>
<form class="field-row">
<input class="field__input" type="text" inputmode="numeric" aria-label="Code" placeholder="Code">
<button class="button button--primary" type="submit">Open</button>
</form>
<p class="widget__output" aria-live="polite"></p>
</div>
