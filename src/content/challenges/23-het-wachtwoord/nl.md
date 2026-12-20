---
number: 23
title: Het wachtwoord
summary: Alleen leden van de geheime club mogen naar binnen.
difficulty: 4
answer: 73a6410f6e9496f3087b23ddea3f93fa8f420ad4846b326c519beb4fcd8d7c7d
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - login.js
hints:
  - De pagina controleert het wachtwoord zelf, met JavaScript. Dus de pagina kent het wachtwoord.
  - 'Lees <code>login.js</code>. Je vindt het in <strong>Resources</strong>, onder <strong>Script</strong>. Zoek naar <code>password</code>: hij verandert een paar keer.'
  - 'Het oude wachtwoord telt niet meer. Volg <code>password</code> regel voor regel: <code>"dra"</code>, dan komt er <code>"ken"</code> achter, en dan <code>"vuur"</code>.'
---

Dit is de ingang van de geheime club. Het wachtwoord van de club is ook het antwoord van deze challenge.

<div class="widget" id="login" data-welcome="✅ Welkom bij de club! Vul dit wachtwoord ook hieronder in." data-wrong="❌ Verkeerd wachtwoord.">
<p class="widget__title">Inloggen</p>
<form class="field-row">
<input class="field__input" type="password" aria-label="Wachtwoord" placeholder="Wachtwoord">
<button class="button button--primary" type="submit">Log in</button>
</form>
<p class="widget__output" aria-live="polite"></p>
</div>
