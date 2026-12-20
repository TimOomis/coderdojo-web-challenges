---
number: 14
title: The broken lamp
summary: Robin has a new lamp. But it won't switch on.
difficulty: 3
answer: 8f398886c326b5f8f07b20ac250c87de6723e062474465273fe1524f2b9092fa
answerCheck: sha256
hints:
  - The code has CSS that makes the lamp yellow. But it doesn't do anything. How come?
  - A CSS rule only works if the name before the <code>{</code> is exactly the same as the <code>id</code> in the HTML.
  - Look closely at <code>#lmap</code>. Change it into <code>#lamp</code> and click <strong>Run</strong>.
---

Robin has a new lamp, but it stays grey. Can you fix his code?

<div class="widget playground" id="lamp" data-src="page.en.html" data-done="#note" data-label-code="The code of the page" data-label-preview="This is what the page looks like" data-run="Run" data-reset="Start over" data-solved="The lamp is on! Now you can read the note." data-error="The code couldn't be loaded. Reload the page and try again.">
<p class="widget__title">Playground</p>
</div>
