---
number: 25
title: Secret entrance
summary: The developers of this website have an entrance of their own.
difficulty: 5
answer: 32783cef30bc23d9549623aa48aa8556346d78bd3ca604f277d63d6e573e8ce0
answerCheck: sha256
devtools: [info, resources, sources]
scripts:
  - entrance.js
hints:
  - The page looks at something in the page's address. The script gives away what.
  - Read <code>entrance.js</code> (Resources, Script). Look for <code>location.search</code> and <code>mode</code>. The word that <code>mode</code> must be is written backwards.
  - Add <code>?mode=developer</code> to the end of this page's address and press <kbd>Enter</kbd>.
---

The developers of this website have a secret entrance, so they can always get in. You only get in with the right address.

<div class="widget" id="entrance" data-open="🚪 Welcome, developer! The answer is:" data-closed="🚫 This entrance is closed.">
<p class="widget__title">The entrance</p>
<p class="widget__output" aria-live="polite"></p>
</div>
