---
number: 19
title: Mail!
summary: Something was delivered. But what?
difficulty: 4
answer: e0afcdbf6ad4adf566c572d7f7c34d4dfb85e5122bba750d6a3a5842f915d39b
answerCheck: sha256
devtools: [console, network]
scripts:
  - mail.js
hints:
  - Look in the console first. The page says something arrived.
  - Everything a page fetches shows up in the <strong>Network</strong> tab.
  - In <strong>Network</strong>, click <code>message.json</code> and look at what's inside.
---

Just as you opened this page, the postman came by. The page took in the parcel, but it refuses to open it.

"You don't read other people's mail!", says the page. Too bad, because the answer is inside.

<div id="mail" data-arrived="📬 Mail has arrived!" data-refuse="But I don't read other people's mail. You'll have to go after it yourself."></div>
