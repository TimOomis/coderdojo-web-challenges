# coderdojo-web-challenges

Web-development challenges for CoderDojo Tilburg students: HTML, CSS, JavaScript, reading code, and the browser's developer tools. The site is built with the code013 design system (Astro, Dutch at `/` and English at `/en/`).

```powershell
npm install
npm run dev      # http://localhost:4321/
npm run build    # builds to dist/ and runs the code013 output check
npm run hash -- "answer"
```

The design-system rules (only `code013.css`, all text through `src/i18n/ui.ts`, no hard-coded `/` paths, readable output) still apply. See the `code013-design` skill (AGENTS.md, DESIGN.md, GUIDE.md).

## Link previews

When someone shares a link (WhatsApp, Discord, Teams, Slack, …), the app shows a card. `src/layouts/BaseLayout.astro` adds the Open Graph and Twitter tags for every page: the home page gets the site name and description, and each challenge its own title and summary. Dutch pages show a Dutch picture, English pages an English one.

- **Picture:** `public/og/card.nl.jpg` for Dutch pages and `public/og/card.en.jpg` for English ones (1200×630). Keep them small (now ~140 KB), or some apps skip them. A page can pass another picture with BaseLayout's `image` prop.
- **Source:** `public/og/card.svg`, one file for both languages: opened as `card.svg` it shows Dutch, as `card.svg#en` English (the texts with `class="nl"` / `class="en"`). Keep the important parts in the middle, because some apps crop to a square. The logo text uses Oswald (`public/og/Oswald.ttf`, SIL Open Font License in `OFL.txt`), which is close to the CoderDojo Tilburg logo.
- **Making the JPGs** after changing the SVG: render both languages with Edge (or Chrome) from Git Bash, then save them as JPG (quality 90) from PowerShell:

  ```bash
  edge="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; og="$PWD/public/og"
  for l in nl en; do f=""; [ $l = en ] && f="#en"
    "$edge" --headless=new --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=2000 --force-device-scale-factor=1 --window-size=1200,630 --screenshot="$og/card.$l.png" "file:///$og/card.svg$f"
  done
  ```

  ```powershell
  Add-Type -AssemblyName System.Drawing
  $jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $q = New-Object System.Drawing.Imaging.EncoderParameters 1
  $q.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 90L
  foreach ($l in 'nl', 'en') {
    $img = [System.Drawing.Image]::FromFile("$PWD\public\og\card.$l.png"); $img.Save("$PWD\public\og\card.$l.jpg", $jpeg, $q); $img.Dispose()
    Remove-Item "public\og\card.$l.png"
  }
  ```

- **Full addresses:** previews need `https://…` links, so the build needs `SITE_URL` (the GitHub Pages workflow sets it). Without it (`npm run dev`) the tags point at localhost.
- **Testing:** after deploying, paste a link into [opengraph.xyz](https://www.opengraph.xyz/). Apps remember old previews for days; the Facebook Sharing Debugger and LinkedIn Post Inspector make them look again.

## DevTools in the page: Eruda

Every page has [Eruda](https://github.com/liriliri/eruda) (MIT), a DevTools panel that lives inside the page. Kids open it with the purple **</> DevTools** button at the bottom right. It works the same on every laptop, Chromebook and tablet, so challenges don't depend on F12 or on one particular browser.

| File | What it does |
| --- | --- |
| `public/js/vendor/eruda.js` | Eruda **3.4.3**, copied unchanged from `node_modules/eruda/eruda.js` |
| `public/js/devtools.js` | Starts Eruda with the page's tabs, keeps the console tidy, follows light/dark, makes the button clear |
| `public/js/devtools-edit.js` | Adds editing to Eruda's **Elements** tab |
| `public/js/devtools-intro.js` | The **Start** tab: a welcome that explains the panel and this page's tabs |
| `src/lib/devtools.ts` | The list of tabs, and the default for pages that don't choose |

How it's set up:

- **It loads at the top of `<body>`.** Eruda only sees console messages written *after* it starts, so it has to come before every other script. It can't go in `<head>`, because its Elements tab needs `<body>` to exist.
- **Tidy console.** On every page load, `devtools.js` sets `displayExtraInfo: false`, `catchGlobalErr: true`, `displayIfErr: false` and `maxLogNum: 200`. Eruda remembers settings in `localStorage`, so these are set again each time. Eruda hides its own `eruda-*` keys in the Resources tab.
- **Tabs per challenge.** A challenge lists its tabs in `devtools:` (see below). Early challenges show only Console, and later ones add more. Settings is always there.
- **Credit.** The button no longer says "Eruda", so the footer of every page credits it (`footer.devtools` in `ui.ts`, link in `links.eruda`).
- **Theme.** Eruda switches between Light and Dark along with the site's toggle.
- **The button.** Eruda's own entry button is a faint grey gear. `devtools.js` turns it into a purple `</> DevTools` button that the keyboard can reach (Tab, then Enter). It starts in the bottom-right corner, 40 px from the right (clear of the scrollbar) and 24 px from the bottom. Kids can drag it elsewhere and Eruda remembers that, but it is always kept at least that far from those edges.
- **No blue page.** On a wide screen, Elements colours the selected element on the page. Eruda selects `<body>` until you pick something, which turned the whole page blue. On pages where Elements is the first tab, Eruda even did that while starting, with the panel closed. `devtools.js` only highlights while the panel is open and never `<body>` or `<html>`; closing the panel clears the highlight, and reopening it on Elements brings back the one you picked. It wraps the internal `elements._detail._highlight`.
- **Start tab.** The first tab of the panel welcomes kids, says nothing they change can break anything, and explains each tab this page has (plus the editing tip if `edit` is on). The first time someone opens the DevTools, the panel opens on Start; after that on Console. "Seen it" is the `devtools-intro-seen` key in `localStorage` (with the base path in front in a sub-folder). Texts: `devtools.intro.*` in `ui.ts`.
- **Editing in Elements.** Eruda's Elements tree has no editing of its own; `devtools-edit.js` adds it, Chrome-style:
  - double-click an attribute to change it in place (Enter saves, Escape cancels, empty removes it);
  - double-click a tag name or text, or click **✎ Bewerk/Edit** in the Elements toolbar, to edit that element as HTML right under its line.

  Changes are patched onto the **same** element, so event listeners from challenge scripts keep working, and a typo never breaks the real element. Turn it on with `edit` in a challenge's `devtools:` list. It relies on Eruda internals (`eruda.get('elements')._curNode` and the `luna-dom-viewer-*` class names), which is why the version is pinned.
- **Settings and texts.** `BaseLayout` puts the page's tabs and the DevTools texts (`devtools.*` in `ui.ts`) in `<script type="application/json" id="devtools-config">` in `<head>`, so they don't clutter the `<html>` line in Elements.
- **Vendor-UI exception.** Eruda renders inside a shadow DOM that `code013.css` can't reach. The button and the edit boxes therefore have small `<style>` blocks of their own inside that shadow root. They use neutral greys and the code013 colour tokens, which do reach inside. This is the only styling outside `code013.css`.
- **Eruda's own UI is English only.** Hints name the tabs in English (Console, Elements, Resources, Sources, Network) in both languages.

**Updating Eruda:** run `npm i -D --save-exact eruda@<version>`. Copy `node_modules/eruda/eruda.js` over the vendor file, keep the header, and remove the `sourceMappingURL` line. Then check that double-clicking `disabled` in challenge 4 still works, and that the button and the ✎ button still look right.

## Challenges

Each challenge is one folder in `src/content/challenges/` with `nl.md`, `en.md` and its own files. Its `difficulty` (1–5) is also its **level**: the home page groups the challenges into level sections of wide tiles, three on a row (a short last row stretches, so no tile is left alone), each with its own progress bar, and puts a border around the first unsolved challenge ("Up next"). Level names are `level.1`–`level.5` in `ui.ts`. Levels don't lock: kids may skip ahead.

Front matter as in GUIDE.md §4, plus:

| Field | What |
| --- | --- |
| `devtools` | Tabs in the panel: `console`, `elements`, `sources`, `resources`, `network`, `info`, plus `edit` to allow editing in Elements. Default: `[console]`. |
| `styles` | CSS files in the folder to load on the page, e.g. `[vault.css]`. |
| `scripts` | JS files in the folder to load on the page (as in GUIDE.md). |
| `finale` | `true` for the last, big challenge (30, the escape room). The home page shows it in a starry section of its own after the levels, instead of in its level. |

Name these files, and the ids and classes they use, in English (`door.js`, `vault.css`, `message.json`), so the code reads the same for every kid. The folder name (the URL) and the story stay in the page's language.

Every `.js`, `.css`, `.json`, `.html`, `.txt` and `.svg` file in a challenge folder is published unchanged at `/files/<folder>/<file>`. A script can `fetch()` a JSON file from there (and it shows up in Network), and a story can load an `.html` page in an `<iframe>`. To build a URL to a sibling file, use `new URL("file.json", document.currentScript.src)` so it also works in a sub-folder.

These files are left out of Prettier and the output check (`.prettierignore`, `scripts/check-output.mjs`), so a puzzle page is published exactly as written, even when it's broken on purpose.

There are 30 challenges, six per level. Each new idea first gets a guided intro (the story says exactly what to type, as in 15 and 17), then practice. Levels 1–3 are for ages 7–11: one or two short sentences of story and three hints, from a nudge to almost the answer. Things to know about Eruda 3.4.3 when you write hints:

- The **Console** runs typed code only when you click **Execute**. <kbd>Enter</kbd> adds a new line. The filter is the funnel at the top right.
- **Sources** can't open a file on its own. Kids click the file under **Script** or **Stylesheet** in **Resources**, so a challenge that asks them to read a script lists `resources` as well as `sources`.
- **Resources** shows cookies and localStorage, but can't change them. Challenges that change a value do it in the Console (`localStorage.setItem(…)`, `document.cookie = …`).
- **Resources** is tidied by `devtools.js`: Script, Stylesheet, Local Storage and Cookie come first; Session Storage, Iframe and Image are hidden; and the site's own localStorage keys (`theme`, `season`, `solved:…`, `wrong:…`, `devtools-intro-seen`) are left out, so kids only see a challenge's own keys. This wraps Eruda internals (`_localStorage._refreshStorage`), another reason the version is pinned.
- **Elements** shows text inside an element as `…` until you open it with the triangle.

## Playground widget (prototype)

A **playground** shows the full source of a small web page in a code box, with the page itself in a window below it. Kids change the code and click *Run* (or press Ctrl + Enter), and the window redraws. It's the "copy the source and fix it" counterpart to editing in Elements: Elements changes the live page, and the playground changes a page's source.

```html
<div class="widget playground" id="chest" data-src="page.nl.html" data-done="#treasure"
  data-label-code="…" data-label-preview="…" data-run="…" data-reset="…" data-solved="…" data-error="…">
<p class="widget__title">…</p>
</div>
```

- `data-src` is a file in the challenge folder. Use one per language (`page.nl.html`, `page.en.html`) when the page has visible text.
- `data-done` is a CSS selector. When the page in the window has that element **with text in it**, the widget turns green with confetti (`code013.solve`). The answer form still decides whether the challenge counts as solved.
- Design the page so the answer only appears when the fixed code *runs*, not as plain text in the source.
- `public/js/playground.js` builds the widget and `ChallengePage` loads it on every challenge page. The styles are under "Playground" in `code013.css`. They're site-specific for now: move them into the design system (DESIGN.md) once the widget is settled.
- The page runs in an `<iframe srcdoc>` on the same origin, so its `console.log` messages go to the browser console, not to Eruda.

The five proof challenges, each testing one capability, now sit at their place in the levels:

| Folder | Tabs | Kids learn |
| --- | --- | --- |
| `01-stille-pagina` | Console | Opening the DevTools, reading `console.log` |
| `04-dichte-deur` | Console, Elements (+ editing) | Inspecting HTML and changing it (removing `disabled`) |
| `12-schatkist` | (playground) | Reading and fixing a page's source (an HTML comment that was never closed) |
| `13-leeg-vak` | Elements (+ editing), Resources, Sources | Text that comes from CSS (`::before { content }`, `font-size: 0`) |
| `19-post` | Console, Network | What a page fetches (`fetch()` and JSON) |
