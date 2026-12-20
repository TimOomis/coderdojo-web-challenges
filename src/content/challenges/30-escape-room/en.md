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
  - Every clue leads you to the next one. You've done all of it before, in the earlier challenges.
  - Find the comment in the room in <strong>Elements</strong>. Then type <code>lookAround()</code> in the Console, look at <code>escape-note</code> under Local Storage in Resources, and open the address it shows.
---

The door is locked and the key is gone. You'll need everything you learned in the earlier challenges. The door's code word is the answer.

<div class="widget" id="escape" data-found="👀 You look around carefully... There's a note under the carpet! You keep it in this page's Local Storage." data-note="The door's code word is in this file:">
<p class="widget__title">The room</p>
<!-- Psst... whoever looks around this room carefully finds a clue: lookAround() -->
<p>🚪🔒 🛋️ 🪴 🖼️ 🧶</p>
</div>
