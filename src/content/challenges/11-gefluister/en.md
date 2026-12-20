---
number: 11
title: Whispers
summary: Someone is whispering something on this page.
difficulty: 2
answer: ca5bcec12f716f44d9745d349cc80422f0d14cbab09329caf533bef7c2d952eb
answerCheck: sha256
devtools: [elements]
scripts:
  - whisper.js
hints:
  - In HTML you can write things that don't show up on the page.
  - That's called a <strong>comment</strong>. It sits between <code>&lt;!--</code> and <code>--&gt;</code>. Look in <strong>Elements</strong>.
  - In Elements, open the box with the title <em>The quiet room</em>. The comment with the answer is inside.
---

Someone in this room is whispering the answer. You can't hear it and you can't see it... or can you?

<div class="widget" id="room" data-whisper="Psst... the answer is:">
<p class="widget__title">The quiet room</p>
<p>🤫</p>
</div>
