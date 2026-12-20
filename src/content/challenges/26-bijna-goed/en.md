---
number: 26
title: Almost right
summary: This code almost does what it should.
difficulty: 5
answer: b370de14e94142d4a108a79df6d0e265a0ba3fa2e10f57c4b3a892b74c9f84aa
answerCheck: sha256
hints:
  - Count the numbers in <code>codes</code>, and count the letters that end up on the page. Do they match?
  - The <code>for</code> loop walks past all the codes. But computers start counting at <strong>0</strong>, not at 1.
  - Change <code>var i = 1</code> into <code>var i = 0</code> and click <strong>Run</strong>.
---

This code should show the secret word. It almost works... but almost right is still wrong.

<div class="widget playground" id="almost" data-src="page.en.html" data-done="#word.complete" data-label-code="The code of the page" data-label-preview="This is what the page looks like" data-run="Run" data-reset="Start over" data-solved="All the letters are there! That's the secret word." data-error="The code couldn't be loaded. Reload the page and try again.">
<p class="widget__title">Playground</p>
</div>
