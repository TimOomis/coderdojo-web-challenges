---
number: 21
title: The forgotten button
summary: The button of this safe is gone. The code behind it isn't.
difficulty: 4
answer: c26e57ce338c5af38f838e36fc6a398368b4dcd4fdc69993634345f602552a75
answerCheck: sha256
devtools: [console, resources, sources]
scripts:
  - safe.js
hints:
  - A button usually calls a function. When the button is gone, the function is often still there.
  - Read <code>safe.js</code>. You'll find it in <strong>Resources</strong>, under <strong>Script</strong>. Which function opens the safe?
  - Type <code>openSafe()</code> in the Console and click <strong>Execute</strong>.
---

This safe had a button to open it. Someone took the button off the page, but the code behind it was left behind.

<div class="widget" id="safe" data-open="💎 The safe is open! The answer is:" style="border-style: solid;">
<p class="widget__title">The safe</p>
<p>🔐 <em>(there was a button here)</em></p>
<p class="widget__output" aria-live="polite"></p>
</div>
