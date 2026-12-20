---
number: 28
title: De koekjestrommel
summary: Alleen de admins mogen in de koekjestrommel.
difficulty: 5
answer: 77cdcd2892d9cfc827f7c329820f8497d088cb93bd15c4c7c4f29e7cfb704e3a
answerCheck: sha256
devtools: [console, resources]
scripts:
  - jar.js
hints:
  - De trommel vraagt niet wie je bent. De pagina heeft dat al ergens onthouden.
  - Kijk in <strong>Resources</strong> bij <strong>Cookie</strong>. Daar kun je het niet veranderen, maar in de Console wel, met <code>document.cookie</code>.
  - Typ <code>document.cookie = "role=admin"</code> in de Console, klik op <strong>Execute</strong> en open de trommel opnieuw.
---

In deze trommel zit iets lekkers, maar hij gaat alleen open voor de admins van de website. Ben jij er een?

<div class="widget" id="jar" data-open="🍪 De trommel is open! Erin zit:" data-closed="🔒 Alleen voor admins. Jij bent:">
<p class="widget__title">De koekjestrommel</p>
<button class="button button--primary" type="button">Open de trommel</button>
<p class="widget__output" aria-live="polite"></p>
</div>
