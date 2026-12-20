---
number: 9
title: Shuffled
summary: The letters of the answer have been shuffled.
difficulty: 2
answer: d4fba09b856cc0aa0f2b643f7d9ca20d309dc89b5e562f1229809c51f1e20dcc
answerCheck: sha256
devtools: [elements]
styles:
  - shuffle.css
scripts:
  - shuffle.js
hints:
  - What you see on the screen might be in a different order in the HTML.
  - Find the letters in <strong>Elements</strong>. Each letter is a <code>span</code> of its own.
  - In Elements, open the <code>span</code>s one by one with the little triangle, and read the letters from top to bottom.
---

Someone shuffled the letters of the answer. But the page still knows exactly how they go.

<div class="widget">
<p class="widget__title">The letters</p>
<p id="letters" class="letters"></p>
</div>
