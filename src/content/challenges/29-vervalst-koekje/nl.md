---
number: 29
title: Het vervalste koekje
summary: Dit keer is het koekje beveiligd. Zeggen ze.
difficulty: 5
answer: a6bdfb2409c87a5a318a13262d39ff3e35cdd55706dad75a5df795ed10ee40e9
answerCheck: sha256
devtools: [console, resources]
scripts:
  - session.js
hints:
  - Kijk naar het koekje <code>session</code>. Die rare letters zijn een bekende codering, geen geheimschrift.
  - Het is <strong>base64</strong>. In de Console maak je er gewone tekst van met <code>atob("…")</code>, en van tekst weer base64 met <code>btoa("…")</code>.
  - Typ <code>document.cookie = "session=" + btoa('{"name":"guest","admin":true}')</code> in de Console, klik op <strong>Execute</strong> en probeer het paneel opnieuw.
---

Na de koekjestrommel is de website slimmer geworden. Het koekje voor het admin-paneel is nu "beveiligd". Kun jij er toch een vervalsen?

<div class="widget" id="panel" data-open="🕵️ Welkom in het admin-paneel! Het wachtwoord van vandaag is:" data-closed="🔒 Geen admin, geen toegang." data-broken="💥 Dit koekje is kapot. Ik kan het niet lezen.">
<p class="widget__title">Admin-paneel</p>
<button class="button button--primary" type="button">Open het paneel</button>
<p class="widget__output" aria-live="polite"></p>
</div>
