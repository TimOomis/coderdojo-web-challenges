---
number: 11
title: Gefluister
summary: Iemand fluistert iets op deze pagina.
difficulty: 2
answer: e20ecaa80395e3b8988bb74d38dda36749eccfa1b1b86788e709e6795a8868d7
answerCheck: sha256
devtools: [elements]
scripts:
  - whisper.js
hints:
  - In HTML kun je dingen schrijven die niet op de pagina komen.
  - Zo'n stukje heet <strong>commentaar</strong>. Het staat tussen <code>&lt;!--</code> en <code>--&gt;</code>. Zoek in <strong>Elements</strong>.
  - Open in Elements het vak met de titel <em>De stille kamer</em>. Daarin staat het commentaar met het antwoord.
---

In deze kamer fluistert iemand het antwoord. Je hoort het niet en je ziet het niet... of toch?

<div class="widget" id="room" data-whisper="Psst... het antwoord is:">
<p class="widget__title">De stille kamer</p>
<p>🤫</p>
</div>
