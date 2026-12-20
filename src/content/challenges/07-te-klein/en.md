---
number: 7
title: Too small
summary: The answer really is there. You just have to look closely.
difficulty: 2
answer: f378d1a3147eeb81fc05adc511ec3fd0a4bc421872dbfb11221af8959dfb75f8
answerCheck: sha256
devtools: [elements, edit]
scripts:
  - tiny.js
hints:
  - The text is there, it's just far too small. Can you make it bigger?
  - Find the tiny bit of text in <strong>Elements</strong>. Look at its <code>style</code>.
  - In Elements, double-click <code>style</code>, change <code>4px</code> into <code>40px</code> and press <kbd>Enter</kbd>.
---

The answer is below. Very small. Really very, very small.

<div class="widget">
<p class="widget__title">The answer</p>
<p id="tiny" data-text="The answer is:" style="font-size: 4px;"></p>
</div>
