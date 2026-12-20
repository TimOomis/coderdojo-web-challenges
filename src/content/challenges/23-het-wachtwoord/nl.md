---
number: 23
title: Het wachtwoord
summary: Alleen leden van de geheime club mogen naar binnen.
difficulty: 4
answer: 19061cb5d8edc4fadf2bd09881346ef1721e8f3713a0c5697c0fd8b19b71558f
answerCheck: sha256
devtools: [resources, sources]
scripts:
  - login.js
hints:
  - De pagina controleert het wachtwoord zelf, met JavaScript. Dus de pagina kent het wachtwoord.
  - Lees <code>login.js</code>. Je vindt het in <strong>Resources</strong>, onder <strong>Script</strong>. Zoek naar <code>password</code>.
  - Het wachtwoord staat er in twee stukjes, met een <code>+</code> ertussen. Plak de stukjes aan elkaar.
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
