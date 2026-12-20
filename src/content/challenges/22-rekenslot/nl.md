---
number: 22
title: Het rekenslot
summary: Dit slot heeft een geheime cijfercode.
difficulty: 4
answer: 31c1702411fb40f80ec139c3b60cd7dc975119ee3cb60fa403159326912b10cb
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - code-lock.js
hints:
  - Het slot controleert jouw code met JavaScript. Dat script kun je gewoon lezen.
  - Open in <strong>Resources</strong>, onder <strong>Script</strong>, het bestand <code>code-lock.js</code>. Zoek naar <code>if</code>.
  - De code is <code>3 * 7 + 4</code>. Reken dat uit (eerst keer, dan plus) en typ de uitkomst in het slot.
---

Deze oude zeemanskist zit dicht met een slot met een geheime cijfercode. Die staat nergens op de pagina. Maar het slot moet zelf toch ook weten wat goed is?

<div class="widget" id="code-lock" data-open="🔓 Open! In de kist ligt een oude" data-wrong="❌ Verkeerde code.">
<p class="widget__title">De zeemanskist</p>
<form class="field-row">
<input class="field__input" type="text" inputmode="numeric" aria-label="Code" placeholder="Code">
<button class="button button--primary" type="submit">Open</button>
</form>
<p class="widget__output" aria-live="polite"></p>
</div>
