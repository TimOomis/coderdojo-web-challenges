---
number: 18
title: The colour lock
summary: This lock only opens with the right colour.
difficulty: 3
answer: a095c7713e337faa7c397ce5fc77edf4b5fad49409b53ef54f382ac3b5b60a03
answerCheck: sha256
devtools: [console]
styles:
  - lock.css
scripts:
  - lock.js
hints:
  - Look in the <strong>Console</strong>. It says which function opens the lock.
  - Between the brackets of <code>unlock()</code> you put the colour of the lock, in quotes.
  - Type <code>unlock("blue")</code> in the Console and click <strong>Execute</strong>.
---

This lock has no keyhole, only a colour. The Console knows how to open it.

<div class="widget" id="lock" data-tip="🔒 The colour lock opens with: unlock(colour)" data-wrong="That's not the colour of the lock." data-open="🔓 Click! The lock is open. The answer is:">
<p class="widget__title">The lock</p>
<div class="color-lock">🔒</div>
<p class="widget__output" aria-live="polite"></p>
</div>
