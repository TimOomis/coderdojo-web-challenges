---
number: 16
title: Access denied
summary: This room is for the boss only.
difficulty: 3
answer: 0dcfafab5f8035e779d7bea495f8177b9b7c5b892b81d7a687df96410a0ba304
answerCheck: sha256
devtools: [console, resources, sources]
scripts:
  - access.js
hints:
  - The page remembers somewhere whether you're the boss. Read the page's script.
  - In <strong>Resources</strong>, under <strong>Script</strong>, there's the file <code>access.js</code>. Click it. Do you see <code>isAdmin</code>? Then read the tip in the <strong>Console</strong>.
  - Type <code>isAdmin = true</code> in the Console, click <strong>Execute</strong> and then click the button again.
---

The answer is behind this door. But the door only opens for the boss of the website.

<div class="widget" id="access" data-tip="💡 Tip: in the Console you can give a variable a new value, with =. For example: score = 10" data-denied="⛔ Access denied! Only the boss may come in." data-welcome="👑 Welcome, boss! The answer is:">
<p class="widget__title">The secret room</p>
<button class="button button--primary" type="button">Go in</button>
<p class="widget__output" aria-live="polite"></p>
</div>
