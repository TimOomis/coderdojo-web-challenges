---
number: 23
title: The password
summary: Only members of the secret club may come in.
difficulty: 4
answer: a9c43be948c5cabd56ef2bacffb77cdaa5eec49dd5eb0cc4129cf3eda5f0e74c
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - login.js
hints:
  - The page checks the password itself, with JavaScript. So the page knows the password.
  - Read <code>login.js</code>. You'll find it in <strong>Resources</strong>, under <strong>Script</strong>. Look for <code>password</code>.
  - The password is written in two pieces, with a <code>+</code> in between. Stick the pieces together.
---

This is the entrance of the secret club. The club's password is also the answer to this challenge.

<div class="widget" id="login" data-welcome="✅ Welcome to the club! Enter this password below as well." data-wrong="❌ Wrong password.">
<p class="widget__title">Log in</p>
<form class="field-row">
<input class="field__input" type="password" aria-label="Password" placeholder="Password">
<button class="button button--primary" type="submit">Log in</button>
</form>
<p class="widget__output" aria-live="polite"></p>
</div>
