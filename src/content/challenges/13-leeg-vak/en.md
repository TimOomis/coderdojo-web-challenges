---
number: 13
title: The empty box
summary: The answer is in the box. Yet you see nothing.
difficulty: 3
answer: 8fced00b6ce281456d69daef5f2b33eaf1a4a29b5923ebe5f1f2c54f5886c7a3
answerCheck: sha256
devtools: [elements, edit, resources, sources]
styles:
  - vault.css
hints:
  - The box isn't really empty. How something looks is decided somewhere other than the HTML.
  - A page gets its looks from <strong>CSS</strong>. In the <strong>Resources</strong> tab, under <strong>Stylesheet</strong>, you can see which CSS files the page uses. Click one to read it.
  - Look for <code>.vault</code> in <code>vault.css</code>. See what comes after <code>content</code>. Or click the box in <strong>Elements</strong>, then <strong>Edit</strong>, and make the letters bigger with a <code>style</code>.
---

Someone put the answer in this box. Look at the HTML: there's no text in it. And yet the answer is in there, honestly.

<div class="widget">
<p class="widget__title">The box</p>
<p class="vault"></p>
</div>
