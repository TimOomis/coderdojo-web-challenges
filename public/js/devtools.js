/*
 * DevTools on every page, with Eruda (js/vendor/eruda.js).
 *
 * Eruda is a small "developer tools" panel that lives inside the page itself. It looks
 * and works the same on every computer, tablet and phone, so you don't need F12.
 * Open it with the purple </> DevTools button in the bottom-right corner.
 *
 * Which tabs a page shows, and the texts we add to Eruda, come from
 * <script id="devtools-config" type="application/json"> in the <head> of the page.
 * A challenge picks its own tabs with `devtools:` in its front matter.
 *
 * This script runs at the top of <body>, before every other script on the page, because Eruda
 * only sees console messages that are written after it has started.
 */
(function () {
  "use strict";
  if (!window.eruda) return;

  var root = document.documentElement;
  var configTag = document.getElementById("devtools-config");
  var config = configTag ? JSON.parse(configTag.textContent) : { tabs: ["console"], texts: {} };
  var known = ["console", "elements", "sources", "resources", "network", "info"];
  var wanted = config.tabs;
  var tools = wanted.filter(function (name) {
    return known.indexOf(name) !== -1;
  });
  // Eruda can't start without a tab.
  if (tools.length === 0) tools = ["console"];

  // Follow the site's light/dark choice (set by the theme toggle in code013.js).
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  function erudaTheme() {
    var theme = root.dataset.theme || (prefersDark.matches ? "dark" : "light");
    return theme === "dark" ? "Dark" : "Light";
  }

  eruda.init({
    tool: tools,
    useShadowDom: true,
    // Only used the first time: after that, Eruda remembers what you picked in its Settings.
    defaults: { displaySize: 50, transparency: 1, theme: erudaTheme() },
  });

  // Eruda remembers its settings in localStorage. Set the ones that keep the
  // console tidy again on every page, so a changed setting never sticks.
  var consoleTool = eruda.get("console");
  if (consoleTool) {
    consoleTool.config.set("displayExtraInfo", false); // no file names or times next to messages
    consoleTool.config.set("catchGlobalErr", true); // show errors from the page's scripts
    consoleTool.config.set("displayIfErr", false); // don't pop open on every error
    consoleTool.config.set("maxLogNum", "200"); // keep only the last 200 messages
  }
  setTheme();

  function setTheme() {
    var settings = eruda._devTools && eruda._devTools.config;
    if (settings) settings.set("theme", erudaTheme());
  }
  // Switch along when someone uses the light/dark toggle.
  new MutationObserver(setTheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  prefersDark.addEventListener("change", setTheme);

  makeButtonClear();
  noBodyHighlight();
  tidyResources();

  // The Resources tab lists a lot. Kids mostly need the page's scripts and stylesheets, and
  // sometimes localStorage or a cookie. So: put those first, hide Session Storage, Iframe and
  // Image, and leave out the site's own localStorage keys (theme, season, solved challenges,
  // wrong answers, "Start tab seen"), so only a challenge's own keys show up.
  // This uses Eruda internals (_$el, _localStorage, _refreshStorage, _storeData), which is
  // one more reason the Eruda version is pinned.
  function tidyResources() {
    var resources = eruda.get("resources");
    if (!resources || !resources._$el) return;

    var panel = resources._$el.get(0);
    ["script", "stylesheet", "local-storage", "cookie"].forEach(function (name) {
      var section = panel.querySelector(".eruda-" + name);
      if (section) panel.appendChild(section);
    });
    ["session-storage", "iframe", "image"].forEach(function (name) {
      var section = panel.querySelector(".eruda-" + name);
      if (section) section.style.display = "none";
    });

    var storage = resources._localStorage;
    if (!storage || typeof storage._refreshStorage !== "function") return;
    var base = root.dataset.siteBase || "/";
    var siteKey = /^(theme|season|devtools-intro-seen|solved:|wrong:)/;
    var refreshStorage = storage._refreshStorage;
    storage._refreshStorage = function () {
      refreshStorage.call(this);
      this._storeData = (this._storeData || []).filter(function (item) {
        var key = base !== "/" && item.key.indexOf(base) === 0 ? item.key.slice(base.length) : item.key;
        return !siteKey.test(key);
      });
    };
    storage.refresh();
  }

  // On a wide screen, Elements colours the selected element on the page itself. When you
  // haven't picked anything yet, Eruda selects <body>, so the whole page turned blue with a
  // "body" card on it. That even happened with the panel closed, on pages where Elements is
  // the first tab (Eruda opens that tab while starting). So: only highlight while the panel
  // is open, and only elements you choose yourself.
  function noBodyHighlight() {
    var elements = eruda.get("elements");
    var detail = elements && elements._detail;
    var panel = eruda._devTools;
    if (!detail || typeof detail._highlight !== "function" || !panel) return;

    var overlay = eruda.chobitsu.domain("Overlay");
    var highlight = detail._highlight;
    detail._highlight = function (type) {
      var el = detail._curEl;
      if (!panel._isShow || el === document.body || el === document.documentElement) {
        overlay.hideHighlight();
        return;
      }
      highlight(type);
    };

    // Clear what Eruda already drew while starting, and keep the page clean while the panel is closed.
    overlay.hideHighlight();
    panel.on("hide", function () {
      overlay.hideHighlight();
    });
    // Opening the panel on Elements again: show the element you picked before.
    panel.on("show", function () {
      if (panel._curTool === "elements" && elements._splitMode) detail._highlight();
    });
  }

  // Eruda's own button is a small grey gear. Make it a purple "</> DevTools" button
  // instead, so it's clear what it opens, and let the keyboard reach it too.
  function makeButtonClear() {
    var container = document.getElementById("eruda");
    var shadow = container && container.shadowRoot;
    var button = shadow && shadow.querySelector(".eruda-entry-btn");
    if (!button) return;

    var style = document.createElement("style");
    style.textContent =
      ".eruda-container .eruda-entry-btn{width:60px;height:60px;flex-direction:column;gap:2px;" +
      "opacity:1;border-radius:12px;color:var(--color-on-primary,#fff);background:var(--color-primary,#642580);" +
      "box-shadow:0 2px 8px rgba(0,0,0,.35);cursor:pointer}" +
      ".eruda-container .eruda-entry-btn:focus-visible{outline:3px solid var(--color-focus,#642580);outline-offset:3px}" +
      ".eruda-container .eruda-entry-btn .c13-entry-icon{font-family:ui-monospace,Menlo,Consolas,monospace;" +
      "font-size:20px;font-weight:700;line-height:1}" +
      ".eruda-container .eruda-entry-btn .c13-entry-label{font-family:-apple-system,'Segoe UI',Roboto,sans-serif;" +
      "font-size:10px;font-weight:600;line-height:1}";
    shadow.appendChild(style);

    button.innerHTML = '<span class="c13-entry-icon">&lt;/&gt;</span><span class="c13-entry-label">DevTools</span>';
    button.setAttribute("role", "button");
    button.setAttribute("tabindex", "0");
    button.setAttribute("aria-label", config.texts.open || "DevTools");
    button.title = config.texts.open || "DevTools";
    button.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        eruda.show();
      }
    });

    placeButton();
    // Eruda puts the button back in its own corner when the window changes size; we run after it.
    window.addEventListener("resize", placeButton);

    // The button starts in the bottom-right corner, with room to spare from the edges
    // (and the scrollbar). Kids may drag it anywhere else; Eruda remembers where.
    function placeButton() {
      var page = document.documentElement; // clientWidth leaves out the scrollbar
      var right = Math.max(0, page.clientWidth - button.offsetWidth - 40);
      var bottom = Math.max(0, page.clientHeight - button.offsetHeight - 24);
      var pos = eruda.position() || { x: right, y: bottom };
      if (pos.x > right || pos.y > bottom) {
        eruda.position({ x: Math.min(pos.x, right), y: Math.min(pos.y, bottom) });
      }
    }
  }

  // The editing in the Elements tab (js/devtools-edit.js) adds itself when the page asks for it,
  // and the Start tab (js/devtools-intro.js) explains the panel.
  window.code013DevTools = { wants: wanted, tools: tools, texts: config.texts, intro: config.intro };
})();
