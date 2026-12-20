---
number: 28
title: The cookie jar
summary: Only admins may open the cookie jar.
difficulty: 5
answer: e8fcac1e4876234c00fa1911528a5224f1d8dfa99622bd13474132e10428c262
answerCheck: sha256
devtools: [console, resources]
scripts:
  - jar.js
hints:
  - The jar doesn't ask who you are. The page already remembered that somewhere.
  - Look in <strong>Resources</strong>, under <strong>Cookie</strong>. You can't change it there, but you can in the Console, with <code>document.cookie</code>.
  - Type <code>document.cookie = "role=admin"</code> in the Console, click <strong>Execute</strong> and open the jar again.
---

There's something tasty in this jar, but it only opens for the website's admins. Are you one?

<div class="widget" id="jar" data-open="🍪 The jar is open! Inside is:" data-closed="🔒 Admins only. You are:">
<p class="widget__title">The cookie jar</p>
<button class="button button--primary" type="button">Open the jar</button>
<p class="widget__output" aria-live="polite"></p>
</div>
