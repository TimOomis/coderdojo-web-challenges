---
number: 12
title: The treasure chest
summary: Captain Code made a page for his treasure chest. But where is the chest?
difficulty: 2
answer: d1068beeb96a6a79937661d5cc9f290dddaa5730e64b7ab2b238078a1194c614
answerCheck: sha256
hints:
  - 'A big part of the code never makes it onto the page. Look closely at where that part starts.'
  - 'It starts with <code>&lt;!--</code>. That is an <strong>HTML comment</strong>: everything up to <code>--&gt;</code> is ignored.'
  - 'Put <code>--&gt;</code> after the line <em>Note to self: the treasure chest goes below</em> and click <strong>Run</strong>.'
---

Captain Code made a web page for his treasure chest. The page should show the chest, with the treasure inside. But when you look... no chest!

Below is the code of his page. Can you fix it?

<div class="widget playground" id="chest" data-src="page.en.html" data-done="#treasure" data-label-code="The code of the page" data-label-preview="This is what the page looks like" data-run="Run" data-reset="Start over" data-solved="It works! Look at what's inside the chest." data-error="The code couldn't be loaded. Reload the page and try again.">
<p class="widget__title">Playground</p>
</div>
