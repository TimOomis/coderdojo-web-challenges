---
number: 29
title: The forged cookie
summary: This time the cookie is protected. Or so they say.
difficulty: 5
answer: 57d4aa377250296d19d9f55f132db4bc2725c657672b0c3e54467839e6c05356
answerCheck: sha256
devtools: [console, resources]
scripts:
  - session.js
hints:
  - Look at the <code>session</code> cookie. Those odd letters are a well-known encoding, not a secret code.
  - It's <strong>base64</strong>. In the Console, <code>atob("…")</code> turns it into normal text, and <code>btoa("…")</code> turns text back into base64.
  - Type <code>document.cookie = "session=" + btoa('{"name":"guest","admin":true}')</code> in the Console, click <strong>Execute</strong> and try the panel again.
---

After the cookie jar, the website got smarter. The admin panel's cookie is now "protected". Can you forge one anyway?

<div class="widget" id="panel" data-open="🕵️ Welcome to the admin panel! Today's password is:" data-closed="🔒 No admin, no entry." data-broken="💥 This cookie is broken. I can't read it.">
<p class="widget__title">Admin panel</p>
<button class="button button--primary" type="button">Open the panel</button>
<p class="widget__output" aria-live="polite"></p>
</div>
