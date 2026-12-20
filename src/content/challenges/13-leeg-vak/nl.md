---
number: 13
title: Het lege vak
summary: Het antwoord staat in het vak. Toch zie je niks.
difficulty: 3
answer: 4a9e0f72d9c6fa5e7ff286a2b76218ed6eabb1ffed9151eb2916368492a68c08
answerCheck: sha256
devtools: [elements, edit, resources, sources]
styles:
  - vault.css
hints:
  - Het vak is niet echt leeg. Hoe iets eruitziet, wordt ergens anders bepaald dan in de HTML.
  - Het uiterlijk van een pagina komt uit <strong>CSS</strong>. In het tabblad <strong>Resources</strong> zie je onder <strong>Stylesheet</strong> welke CSS-bestanden de pagina gebruikt. Klik erop om ze te lezen.
  - Zoek in <code>vault.css</code> naar <code>.vault</code>. Kijk wat er achter <code>content</code> staat. Of klik in <strong>Elements</strong> op het vak en dan op <strong>Bewerk</strong>, en maak de letters groter met een <code>style</code>.
---

Iemand heeft het antwoord in dit vak gezet. Kijk maar in de HTML: er staat geen tekst in. En toch staat het antwoord erin, echt waar.

<div class="widget">
<p class="widget__title">Het vak</p>
<p class="vault"></p>
</div>
