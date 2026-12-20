---
number: 17
title: The magic spell
summary: The cave only opens with the right spell.
difficulty: 3
answer: c9f400894a45846e0efba3a5172a28d2899f72c90dbfa9a1b5b45aba709fcf7b
answerCheck: sha256
devtools: [console]
scripts:
  - spell.js
hints:
  - Open the DevTools and choose the <strong>Console</strong> tab.
  - A magic spell in JavaScript is called a <strong>function</strong>. It only does something when you put brackets <code>()</code> after its name.
  - Type exactly <code>openSesame()</code> in the Console and click <strong>Execute</strong>. Then look at the cave.
---

The page knows a magic spell that opens the cave. Type <code>openSesame()</code> in the Console, with the brackets, and click **Execute**.

<div class="widget" id="cave" data-open="✨ The cave opens! The answer is:">
<p class="widget__title">The cave</p>
<p class="widget__output" aria-live="polite">🪨🪨🪨</p>
</div>
