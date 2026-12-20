/*
 * The "start" tab of the DevTools panel: a short welcome that explains what the DevTools are
 * and what each tab on this page is for. It only lists the tabs this page really has.
 *
 * The first time someone opens the DevTools, the panel opens on this tab. After that it opens
 * on Console (or wherever you left it), but the start tab stays there to read again.
 * "Seen it" is remembered in localStorage, just like solved challenges.
 *
 * The texts come from the page's devtools-config (see js/devtools.js), in Dutch or English.
 */
(function () {
  "use strict";
  if (!window.eruda || !window.code013DevTools || !window.code013DevTools.intro) return;

  var devtools = window.code013DevTools;
  var texts = devtools.intro;
  var panel = eruda._devTools;

  // Same key style as js/code013.js: sites in a sub-folder put their path in front.
  var base = document.documentElement.dataset.siteBase || "/";
  var seenKey = (base === "/" ? "" : base) + "devtools-intro-seen";

  eruda.add({
    name: "start",
    // Eruda's own show() and hide() use this._$el, so keep it.
    init: function ($el) {
      this._$el = $el;
      var page = $el.get(0);
      page.classList.add("c13-intro");
      page.appendChild(content());
    },
  });

  // Eruda adds new tabs at the end; the welcome goes first.
  panel._tab.remove("start");
  panel._tab.insert(0, { id: "start", title: "start" });

  addStyle();

  if (!localStorage.getItem(seenKey)) {
    panel.showTool("start");
    panel.on("show", function rememberSeen() {
      localStorage.setItem(seenKey, "1");
      panel.off("show", rememberSeen);
    });
  } else {
    panel._tab.select(panel._curTool);
  }

  function content() {
    var box = document.createElement("div");
    box.className = "c13-intro__box";
    box.appendChild(element("h2", texts.title));
    box.appendChild(element("p", texts.lead));
    box.appendChild(element("p", texts.safe, "c13-intro__safe"));
    box.appendChild(element("p", texts.tabs));

    var list = document.createElement("ul");
    devtools.tools.concat("settings").forEach(function (name) {
      if (!texts.tab[name]) return;
      var item = document.createElement("li");
      item.appendChild(element("strong", name.charAt(0).toUpperCase() + name.slice(1)));
      item.appendChild(document.createTextNode(": " + texts.tab[name]));
      list.appendChild(item);
    });
    box.appendChild(list);

    if (devtools.wants.indexOf("edit") !== -1 && devtools.tools.indexOf("elements") !== -1) {
      box.appendChild(element("p", texts.edit));
    }
    box.appendChild(element("p", texts.english));
    box.appendChild(element("p", texts.close));
    return box;
  }

  function element(tag, text, className) {
    var node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  // Eruda lives in a shadow DOM that code013.css can't reach, so the tab brings its own
  // small style block. Text keeps the colour of Eruda's theme; only the bar is code013 purple.
  function addStyle() {
    var shadow = document.getElementById("eruda").shadowRoot;
    var style = document.createElement("style");
    style.textContent =
      ".c13-intro{overflow:auto;-webkit-overflow-scrolling:touch}" +
      ".c13-intro__box{max-width:640px;padding:16px 20px 24px;font-family:-apple-system,'Segoe UI',Roboto,sans-serif;" +
      "font-size:14px;line-height:1.5}" +
      ".c13-intro__box h2{margin:0 0 8px;font-size:20px;font-weight:700;color:inherit}" +
      ".c13-intro__box p{margin:0 0 10px}" +
      ".c13-intro__box ul{margin:0 0 12px;padding-left:20px}" +
      ".c13-intro__box li{margin-bottom:4px}" +
      ".c13-intro__safe{padding:8px 12px;border-left:4px solid var(--color-primary,#642580);" +
      "background:rgba(127,127,127,.12);border-radius:4px}";
    shadow.appendChild(style);
  }
})();
