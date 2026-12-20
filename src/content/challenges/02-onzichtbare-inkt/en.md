---
number: 2
title: Invisible ink
summary: Something is written on this note. But what?
difficulty: 1
answer: f464d7d71c06e47a535ce441aa202aa717cddeab902a45b0c283aac7a9a090d7
answerCheck: sha256
devtools: [elements]
scripts:
  - ink.js
hints:
  - The letters are really there. They're just the same colour as the paper.
  - Hold down your mouse button and drag over the white note. Or find the note in the DevTools, in <strong>Elements</strong>.
  - In <strong>Elements</strong>, click the little triangle in front of the note. The word after <em>The answer is:</em> is the answer.
---

Someone wrote the answer on this note, in invisible ink. Can you read it anyway?

<div class="widget">
<p class="widget__title">The note</p>
<p id="note" data-text="The answer is:" style="min-height: 5rem; margin: 0; padding: 1rem; border-radius: 8px; background: #ffffff; color: #ffffff;"></p>
</div>
