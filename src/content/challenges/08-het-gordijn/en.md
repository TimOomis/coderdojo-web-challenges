---
number: 8
title: The curtain
summary: The show can begin. But the curtain stays shut.
difficulty: 2
answer: f144a6907dc4284d1f9fe6a7d9b9ff53c02c1d07ba68f24d413d7ff7f757a782
answerCheck: sha256
devtools: [elements, edit]
styles:
  - curtain.css
scripts:
  - stage.js
hints:
  - The curtain is just a piece of the page lying on top of the answer.
  - Find the curtain in <strong>Elements</strong>. It's a <code>div</code> with <code>class="curtain"</code>.
  - In Elements, double-click the curtain's <code>class</code>, make it empty and press <kbd>Enter</kbd>.
---

The answer is on the stage, behind this curtain. Only the curtain won't open.

<div class="widget">
<p class="widget__title">The stage</p>
<div class="stage">
<p id="show" data-text="The answer is:"></p>
<div class="curtain"></div>
</div>
</div>
