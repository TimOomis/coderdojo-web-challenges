---
number: 23
title: The password
summary: Only members of the secret club may come in.
difficulty: 4
answer: e4dc22d10676bc3e1d7568784a3bfe4038b784a266828a9b90334274c56d3dcf
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - login.js
hints:
  - The page checks the password itself, with JavaScript. So the page knows the password.
  - 'Read <code>login.js</code>. You''ll find it in <strong>Resources</strong>, under <strong>Script</strong>. Look for <code>password</code>: it changes a few times.'
  - 'The old password doesn''t count any more. Follow <code>password</code> line by line: <code>"dra"</code>, then <code>"gon"</code> goes on the end, and then <code>"fire"</code>.'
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
