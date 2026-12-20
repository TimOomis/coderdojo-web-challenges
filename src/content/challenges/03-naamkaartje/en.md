---
number: 3
title: The name tag
summary: This is our new robot. What's its name?
difficulty: 1
answer: 0d7853619df00ab61ca61ac22bb15dfb99f26aae4be197af45051510cfd05a96
answerCheck: sha256
devtools: [elements]
scripts:
  - name-tag.js
hints:
  - A picture often has a text too, for people who can't see the picture.
  - Open the DevTools and find the picture (<code>&lt;img&gt;</code>) in <strong>Elements</strong>. You can also point at the robot with the arrow.
  - Look for <code>alt="…"</code> on the picture. That's where the robot's name is.
---

This is our new robot. Its name tag is lost, but the page knows its name.

<div class="widget">
<p class="widget__title">Our robot</p>
<img id="robot" width="160" height="160" data-alt="Our robot is called">
</div>
