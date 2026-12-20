---
number: 30
title: Escape room
summary: You're locked in. Can you get out?
difficulty: 5
finale: true
answer: 13b1f7ec5beaefc781e43a3b344371cd49923a8a05edd71844b92f56f6a08d38
answerCheck: sha256
devtools: [console, elements, sources, resources, network, info]
scripts:
  - escape.js
hints:
  - Start with the HTML of the room. There's something in it you can't see on the screen.
  - 'Every clue leads you to the next one: a function, a variable, a piece of text, Local Storage, a cookie and finally <strong>Network</strong>.'
  - 'The order: <code>lookAround()</code>, <code>power = 3</code>, <code>openSafe()</code>, <code>code = code + "ape"</code>, <code>tryCode()</code>, read <code>escape-note</code> in Resources, <code>document.cookie = "door=open"</code>, click the door and read the file in Network.'
---

The door is locked and the key is gone. Every clue leads you to the next one, and you'll need everything you learned in the levels. The door's code word is the answer.

<div class="widget" id="escape">
<p class="widget__title">The room</p>
<!-- Psst... whoever looks around this room carefully finds a clue: lookAround() -->
<p>🛋️ 🪴 🖼️ 🧶 🔐</p>
<button class="button button--primary" type="button">🚪 Try the door</button>
<p class="widget__output" aria-live="polite"></p>
</div>

<div class="finale" id="escaped" hidden>
<p class="finale__label">✨ Finale ✨</p>
<p class="finale__title">🎉 You escaped! 🎉</p>
<p class="finale__lead">Comments, functions, variables, text, Local Storage, cookies and Network: you used them all. You're a real developer!</p>
</div>
