---
number: 10
title: The runaway button
summary: The answer is behind a button. A rather jumpy button.
difficulty: 2
answer: d37d96b42ad43384915e4513505c30c0b1c4e7c765b5577eda25b5dbd7f26d89
answerCheck: sha256
devtools: [console]
styles:
  - runaway.css
scripts:
  - runaway.js
hints:
  - The mouse won't do it. How else can you control a computer?
  - You can also walk through a page with the keyboard, using the <kbd>Tab</kbd> key.
  - Press <kbd>Tab</kbd> a few times, until the button gets an outline. Then press <kbd>Enter</kbd>.
---

Click the button and you get the answer. If you can catch it, that is.

<div class="widget" id="runaway" data-reveal="Got it! The answer is:">
<p class="widget__title">Catch the button</p>
<div class="runaway">
<button class="button button--primary" type="button">Click me!</button>
</div>
<p class="widget__output" aria-live="polite"></p>
</div>
