---
number: 2
title: The locked door
summary: The answer is behind this button. But the button won't budge.
difficulty: 1
answer: 2c70e12b7a0646f92279f427c7b38e7334d8e5389cff167a1dc30e73f826b683
answerCheck: sha256
devtools: [console, elements, edit]
scripts:
  - door.js
hints:
  - The button isn't broken. Someone switched it off on purpose, in the page's HTML.
  - Open the DevTools and find the button in the <strong>Elements</strong> tab. You can also point at it with the arrow.
  - Do you see <code>disabled</code> in the button? Double-click it, delete it, press <kbd>Enter</kbd> and try the button again.
---

The answer is behind this button. Only... nothing happens when you click it.

This page lives on your computer. Who's the boss there, really?

<div class="widget" id="door" data-reveal="The door is open! The answer is:">
<p class="widget__title">The door</p>
<button class="button button--primary" type="button" disabled>Open the door</button>
<p class="widget__output" aria-live="polite"></p>
</div>
