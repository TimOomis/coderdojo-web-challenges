/*
 * Playground: change the code of a small web page and see what happens.
 *
 * A challenge puts this in its Markdown:
 *
 *   <div class="widget playground" id="chest" data-src="page.nl.html" data-done="#treasure" ...>
 *   <p class="widget__title">...</p>
 *   </div>
 *
 * This script loads the file in data-src (from the challenge's own folder) into a code box,
 * and shows the result in a little window below it (an <iframe>). Press "Run" (or
 * Ctrl + Enter) to see your changes.
 *
 * When the page in the window has an element that matches data-done (a CSS selector)
 * with some text in it, the widget turns green: the code works!
 * All visible texts come from data-* attributes, so they can be in Dutch or English.
 */
(function () {
  "use strict";

  document.querySelectorAll(".playground").forEach(setUp);

  function setUp(widget) {
    var texts = widget.dataset;
    // The challenge page says where the challenge's own files live, e.g. "/files/12-schatkist/".
    var folder = widget.closest("[data-challenge-files]");
    var url = new URL(texts.src, new URL(folder.dataset.challengeFiles, location.href));
    var original = "";
    var solved = false;

    // Build the parts: the code box, two buttons, the preview window and the result line.
    var codeId = widget.id + "-code";
    var codeField = element("div", "field");
    var codeLabel = element("label", "field__label", texts.labelCode);
    codeLabel.htmlFor = codeId;
    var editor = element("textarea", "playground__code");
    editor.id = codeId;
    editor.spellcheck = false;
    editor.setAttribute("autocapitalize", "off");
    editor.setAttribute("autocomplete", "off");
    codeField.append(codeLabel, editor);

    var actions = element("div", "playground__actions");
    var runButton = element("button", "button button--primary", texts.run);
    var resetButton = element("button", "button button--outline", texts.reset);
    runButton.type = resetButton.type = "button";
    actions.append(runButton, resetButton);

    var previewField = element("div", "field");
    var previewLabel = element("p", "field__label", texts.labelPreview);
    var preview = element("iframe", "playground__preview");
    preview.title = texts.labelPreview;
    previewField.append(previewLabel, preview);

    var output = element("p", "widget__output");
    output.setAttribute("aria-live", "polite");

    widget.append(codeField, actions, previewField, output);

    // Load the page's code from the challenge folder.
    fetch(url)
      .then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.text();
      })
      .then(function (code) {
        original = code;
        editor.value = code;
        run();
      })
      .catch(function () {
        window.code013.solve(widget, false, texts.error);
      });

    function run() {
      // srcdoc shows the code as a web page inside the iframe, as if it were a real file.
      preview.srcdoc = editor.value;
    }

    runButton.addEventListener("click", run);
    resetButton.addEventListener("click", function () {
      editor.value = original;
      run();
    });
    editor.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        run();
      }
    });

    // Every time the page in the window has loaded: make the window fit, and check the result.
    preview.addEventListener("load", function () {
      fit();
      check();
      // Scripts on the page may still change it a moment later.
      setTimeout(function () {
        fit();
        check();
      }, 300);
    });

    function fit() {
      var doc = preview.contentDocument;
      if (doc && doc.documentElement) {
        preview.style.height = doc.documentElement.scrollHeight + 4 + "px";
      }
    }

    function check() {
      if (!texts.done) return;
      var doc = preview.contentDocument;
      var target = doc && doc.querySelector(texts.done);
      var works = Boolean(target && target.textContent.trim());
      if (works && !solved) {
        window.code013.solve(widget, true, texts.solved); // green, with confetti
      } else if (!works) {
        widget.classList.remove("is-correct", "is-wrong");
        output.textContent = "";
      }
      solved = works;
    }
  }

  function element(tag, className, text) {
    var el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }
})();
