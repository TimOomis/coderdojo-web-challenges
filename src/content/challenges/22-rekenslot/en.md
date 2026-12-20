---
number: 22
title: The maths lock
summary: This lock has a secret number code.
difficulty: 4
answer: 0fbccedd61528383fcf15a836bea22491d2af4064931de4231f46ea23e75bfcc
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - code-lock.js
hints:
  - The lock checks your code with JavaScript. You can simply read that script.
  - In <strong>Resources</strong>, under <strong>Script</strong>, open the file <code>code-lock.js</code>. Look for <code>if</code>.
  - The code is <code>3 * 7 + 4</code>. Work it out (times first, then plus) and type the result into the lock.
---

This lock opens with a secret number code. It isn't anywhere on the page. But the lock itself has to know what's right, doesn't it?

<div class="widget" id="code-lock" data-open="🔓 Open! Behind the lock is:" data-wrong="❌ Wrong code.">
<p class="widget__title">The lock</p>
<form class="field-row">
<input class="field__input" type="text" inputmode="numeric" aria-label="Code" placeholder="Code">
<button class="button button--primary" type="submit">Open</button>
</form>
<p class="widget__output" aria-live="polite"></p>
</div>
