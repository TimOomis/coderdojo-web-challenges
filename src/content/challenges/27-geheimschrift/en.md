---
number: 27
title: Secret code
summary: The decoding machine only spits out nonsense.
difficulty: 5
answer: 4ac134964872c4b0e2027c2be20aa440fa4e699ba9c5b9f1929bdab52824e424
answerCheck: sha256
devtools: [console, resources, sources]
scripts:
  - cipher.js
hints:
  - The machine isn't broken. It's just being used wrong. Read the script.
  - In <code>cipher.js</code> (Resources, Script) there's <code>decode(text, places)</code>. Which number is it called with at the bottom? And which number was agreed?
  - Type <code>decode(secret, 7)</code> in the Console and click <strong>Execute</strong>.
---

This page has a secret message and a machine to decode it. Yet all that comes out is nonsense.

<div class="widget">
<p class="widget__title">The decoding machine</p>
<p class="widget__output" id="message"></p>
</div>
