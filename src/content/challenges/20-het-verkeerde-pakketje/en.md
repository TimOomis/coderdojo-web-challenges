---
number: 20
title: The wrong parcel
summary: This game has three levels. But you can only play two.
difficulty: 4
answer: c6cb50e7eea0df1fd3eaf52ada2358f5423afd7c0b5ee2395231a9b3208ffcaf
answerCheck: sha256
devtools: [console, network]
scripts:
  - game.js
hints:
  - The game fetches each level as a separate file. Where can you see what a page fetches?
  - Look in <strong>Network</strong>. What are the files of level 1 and level 2 called? So what would level 3 be called?
  - In Network, click <code>level2.json</code> and copy its address. Open that address in a new tab, but change the <code>2</code> into a <code>3</code>.
---

This game has three levels, but level 3 is "not finished yet". Or so the makers say. Is that true?

<div class="widget" id="game" data-loaded="🎮 Level loaded:">
<p class="widget__title">The game</p>
<ol>
<li>⏳ Loading...</li>
<li>⏳ Loading...</li>
<li>🔒 Not finished yet</li>
</ol>
</div>
