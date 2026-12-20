/*
 * Editing in the Elements tab of the DevTools panel, just like in the browser's own DevTools.
 *
 * - Double-click an attribute (for example disabled) to change it. Press Enter to save,
 *   Escape to cancel. Make it empty to remove the attribute.
 * - Double-click a tag name or a piece of text, or click the pencil button at the top,
 *   to edit that part of the page as HTML.
 *
 * The change only happens on your own computer, in this page, until you reload it.
 *
 * Eruda has no editing of its own, so this script adds it to Eruda's Elements tab.
 * It uses class names from inside Eruda (luna-dom-viewer-*) and eruda.get("elements")._curNode,
 * which is why the Eruda version is pinned (see README.md).
 * The texts come from the page's devtools-config (see js/devtools.js), so they can be in Dutch or English.
 */
(function () {
  "use strict";
  if (!window.eruda || !window.code013DevTools) return;
  if (window.code013DevTools.wants.indexOf("edit") === -1) return;

  var elements = eruda.get("elements");
  if (!elements) return; // editing needs the Elements tab

  var labels = window.code013DevTools.texts;
  var panel = elements._$el.get(0); // the Elements tab, inside Eruda's shadow DOM
  var shadow = panel.getRootNode();

  addStyles();
  addPencilButton();

  // Double-click: what did you click on?
  panel.addEventListener("dblclick", function (event) {
    var line = event.target.closest(".luna-dom-viewer-tree-item");
    if (!line || !line.classList.contains("luna-dom-viewer-selected")) return;
    var node = elements._curNode;
    if (!node) return;

    var attribute = event.target.closest(".luna-dom-viewer-attribute");
    if (attribute && node.nodeType === 1) {
      event.preventDefault();
      editAttribute(attribute, node);
    } else if (event.target.closest(".luna-dom-viewer-tag-name, .luna-dom-viewer-text-node")) {
      event.preventDefault();
      editHtml(line, node);
    }
  });

  /* ---------- Edit one attribute, right where it is ---------- */

  function editAttribute(span, node) {
    var oldName = span.querySelector(".luna-dom-viewer-attribute-name").textContent;
    var oldValue = node.getAttribute(oldName);
    var original = span.innerHTML;

    var input = document.createElement("input");
    input.className = "c13-edit-attribute";
    input.value = oldValue ? oldName + '="' + oldValue + '"' : oldName;
    input.size = Math.max(input.value.length, 4);
    input.setAttribute("aria-label", labels.editAttribute);
    span.innerHTML = "";
    span.appendChild(input);
    keepToItself(input);
    input.focus();
    input.select();

    var done = false;
    function finish(save) {
      if (done) return;
      done = true;
      if (save) {
        try {
          replaceAttribute(node, oldName, input.value);
          return; // Eruda redraws the line by itself, because the page changed
        } catch (error) {
          elements._container.notify(error.message, { icon: "error" });
        }
      }
      span.innerHTML = original;
    }

    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") finish(true);
      if (event.key === "Escape") finish(false);
    });
    input.addEventListener("input", function () {
      input.size = Math.max(input.value.length, 4);
    });
    input.addEventListener("blur", function () {
      finish(true);
    });
  }

  // Turns text like  class="big" id="x"  into attributes on the element.
  function replaceAttribute(node, oldName, text) {
    var template = document.createElement("template");
    template.innerHTML = "<span " + text + "></span>";
    var parsed = template.content.firstElementChild;
    if (!parsed || template.content.childNodes.length !== 1) throw new Error(labels.editError);

    // Try the new attributes on a spare element first, so a typo never breaks the real one.
    var attributes = Array.prototype.slice.call(parsed.attributes);
    try {
      var spare = document.createElement("span");
      attributes.forEach(function (attribute) {
        spare.setAttribute(attribute.name, attribute.value);
      });
    } catch (error) {
      throw new Error(labels.editError);
    }

    node.removeAttribute(oldName);
    attributes.forEach(function (attribute) {
      node.setAttribute(attribute.name, attribute.value);
    });
  }

  /* ---------- Edit a whole element (or text) as HTML ---------- */

  var openEditor = null;

  function editHtml(line, node) {
    if (openEditor) openEditor.close();
    var isText = node.nodeType === 3;
    var target = isText || node.nodeType === 1 ? node : null;
    if (!target || target === document.documentElement || target === document.head || target === document.body) {
      elements._container.notify(labels.editPick, { icon: "warn" });
      return;
    }

    var box = document.createElement("li");
    box.className = "c13-edit-html";
    box.innerHTML =
      '<textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>' +
      '<div class="c13-edit-row">' +
      '<button type="button" class="c13-edit-apply"></button>' +
      '<button type="button" class="c13-edit-cancel"></button>' +
      "</div>";
    var editor = box.querySelector("textarea");
    var apply = box.querySelector(".c13-edit-apply");
    var cancel = box.querySelector(".c13-edit-cancel");
    editor.value = isText ? target.nodeValue : target.outerHTML;
    editor.setAttribute("aria-label", labels.editHtml);
    editor.rows = Math.min(Math.max(editor.value.split("\n").length, 3), 12);
    apply.textContent = labels.editApply;
    cancel.textContent = labels.editCancel;
    keepToItself(box);

    // Show the box right under the line you're editing.
    line.parentNode.insertBefore(box, line.nextSibling);
    editor.focus();

    function close() {
      box.remove();
      openEditor = null;
    }
    function save() {
      try {
        if (isText) {
          target.nodeValue = editor.value;
        } else {
          target = applyHtml(target, editor.value);
          elements.select(target);
        }
        close();
      } catch (error) {
        elements._container.notify(error.message, { icon: "error" });
      }
    }

    apply.addEventListener("click", save);
    cancel.addEventListener("click", close);
    editor.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) save();
      if (event.key === "Escape") close();
    });
    openEditor = { close: close };
  }

  // Put the new HTML into the existing element instead of swapping it for a new one,
  // so scripts that listen to the element (a click on a button) keep working.
  function applyHtml(target, html) {
    var template = document.createElement("template");
    template.innerHTML = html.trim();
    var fresh = template.content.children;
    if (fresh.length !== 1 || template.content.childNodes.length !== 1) {
      throw new Error(labels.editErrorOne);
    }
    var next = fresh[0];
    if (next.tagName !== target.tagName) {
      // A different kind of element: there is no other way than to replace it.
      target.replaceWith(next);
      return next;
    }
    Array.prototype.slice.call(target.attributes).forEach(function (attribute) {
      if (!next.hasAttribute(attribute.name)) target.removeAttribute(attribute.name);
    });
    Array.prototype.forEach.call(next.attributes, function (attribute) {
      if (target.getAttribute(attribute.name) !== attribute.value) {
        target.setAttribute(attribute.name, attribute.value);
      }
    });
    if (target.innerHTML !== next.innerHTML) target.innerHTML = next.innerHTML;
    return target;
  }

  /* ---------- The pencil button at the top of the Elements tab ---------- */

  function addPencilButton() {
    var control = panel.querySelector(".eruda-control");
    if (!control) return;
    var button = document.createElement("span");
    button.className = "eruda-icon c13-edit-button";
    button.setAttribute("role", "button");
    button.setAttribute("tabindex", "0");
    button.title = labels.editHtml;
    button.setAttribute("aria-label", labels.editHtml);
    button.innerHTML =
      '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>' +
      "<span></span>";
    button.querySelector("span").textContent = labels.editButton;
    control.insertBefore(button, control.children[1] || null);

    function open() {
      var line = panel.querySelector(".luna-dom-viewer-tree-item.luna-dom-viewer-selected");
      if (line && elements._curNode) editHtml(line, elements._curNode);
      else elements._container.notify(labels.editPick, { icon: "warn" });
    }
    button.addEventListener("click", open);
    button.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  }

  /* ---------- Helpers ---------- */

  // The Elements tree listens to arrow keys and clicks to move around. While you type in
  // one of our boxes, those keys and clicks are for the box, not for the tree.
  function keepToItself(element) {
    ["keydown", "keyup", "mousedown", "click", "dblclick", "touchstart"].forEach(function (type) {
      element.addEventListener(type, function (event) {
        event.stopPropagation();
      });
    });
  }

  // Eruda lives in its own "shadow DOM", so code013.css can't style these boxes. These few
  // rules use see-through greys that work on Eruda's light and dark themes, and the
  // code013 purple (--color-primary from code013.css, which does reach in here).
  function addStyles() {
    var style = document.createElement("style");
    style.textContent =
      ".c13-edit-attribute{font:inherit;color:inherit;background:rgba(127,127,127,.18);" +
      "border:1px solid var(--color-primary,#642580);border-radius:3px;padding:0 3px;margin:0 2px}" +
      ".c13-edit-html{list-style:none;padding:6px 0 8px 16px}" +
      ".c13-edit-html textarea{display:block;width:100%;box-sizing:border-box;padding:6px;" +
      "font:12px/1.5 ui-monospace,Menlo,Consolas,monospace;color:inherit;" +
      "background:rgba(127,127,127,.12);border:1px solid var(--color-primary,#642580);border-radius:4px;resize:vertical}" +
      ".c13-edit-row{display:flex;gap:6px;margin-top:6px}" +
      ".c13-edit-row button{padding:4px 12px;border-radius:4px;border:1px solid rgba(127,127,127,.45);" +
      "cursor:pointer;font:inherit;font-size:12px;color:inherit;background:rgba(127,127,127,.15)}" +
      ".c13-edit-row .c13-edit-apply{background:var(--color-primary,#642580);border-color:var(--color-primary,#642580);color:#fff}" +
      ".c13-edit-html textarea:focus,.c13-edit-attribute:focus,.c13-edit-row button:focus-visible," +
      ".c13-edit-button:focus-visible{outline:2px solid var(--color-primary,#642580);outline-offset:1px}" +
      // Eruda places every button in this bar with position: absolute; ours goes right of the arrow.
      ".eruda-control .c13-edit-button{position:absolute;top:0;left:36px;height:40px;box-sizing:border-box;" +
      "display:inline-flex;align-items:center;gap:4px;padding:0 8px;font-size:12px;cursor:pointer}" +
      ".eruda-control .c13-edit-button:hover{color:var(--color-primary,#642580)}";
    shadow.appendChild(style);
  }
})();
