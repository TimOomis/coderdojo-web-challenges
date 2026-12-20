---
number: 19
title: Post!
summary: Er is iets bezorgd. Maar wat?
difficulty: 4
answer: 6f6d1e5ab1aa63b272580d30dd523d84242ea21dceb9f824e583691b3dcdae35
answerCheck: sha256
devtools: [console, network]
scripts:
  - mail.js
hints:
  - Kijk eerst in de console. De pagina vertelt daar dat er iets binnenkwam.
  - Alles wat een pagina ophaalt, zie je in het tabblad <strong>Network</strong>.
  - Klik in <strong>Network</strong> op <code>message.json</code> en bekijk wat erin staat.
---

Net toen jij deze pagina opende, kwam de postbode langs. De pagina heeft het pakketje aangenomen, maar weigert het open te maken.

"Andermans post lees je niet!", zegt de pagina. Jammer, want het antwoord zit erin.

<div id="mail" data-arrived="📬 Er is post binnengekomen!" data-refuse="Maar andermans post lees ik niet. Daar moet je zelf maar achteraan."></div>
