---
number: 24
title: Highscore
summary: Score 1000 points to win the secret prize.
difficulty: 4
answer: d14a7310bdf55b8ffeb7b8462d1f1e3bc6c79a7d80a90e70eae4ef36f223847f
answerCheck: sha256
devtools: [console, resources]
scripts:
  - clicker.js
hints:
  - The page remembers your highscore, even when you reload it. Where does a page keep something like that?
  - In <strong>Resources</strong>, under <strong>Local Storage</strong>, you can see the highscore. You can't change it there, but you can in the Console.
  - Type <code>localStorage.setItem("highscore", 1000)</code> in the Console, click <strong>Execute</strong> and reload the page.
---

Every click is a point. Get a highscore of 1000 and you win the secret prize. Good luck clicking... or do you know something smarter?

<div class="widget" id="clicker" data-prize="🏆 New record! Your prize is the word:">
<p class="widget__title">Clicking game</p>
<p>Score: <strong data-score>0</strong> · Highscore: <strong data-highscore>0</strong></p>
<button class="button button--primary" type="button">Click! +1</button>
<p class="widget__output" aria-live="polite"></p>
</div>
