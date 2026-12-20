---
number: 27
title: Geheimschrift
summary: De ontcijfermachine geeft alleen maar onzin.
difficulty: 5
answer: 4616edad68153f25fbf3f89a7beef284cc3c51bd32a701dfa3e724795dd9c915
answerCheck: sha256
devtools: [console, resources, sources]
scripts:
  - cipher.js
hints:
  - De machine is niet kapot. Hij wordt alleen verkeerd gebruikt. Lees het script.
  - In <code>cipher.js</code> (Resources, Script) staat <code>decode(text, places)</code>. Met welk getal wordt hij onderaan aangeroepen? En welk getal was er afgesproken?
  - Typ <code>decode(secret, 7)</code> in de Console en klik op <strong>Execute</strong>.
---

Deze pagina heeft een geheim bericht en een machine om het te ontcijferen. Toch komt er alleen maar onzin uit.

<div class="widget">
<p class="widget__title">De ontcijfermachine</p>
<p class="widget__output" id="message"></p>
</div>
