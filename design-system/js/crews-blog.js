/* crews.blog: overflow behavior for the navigation bar. No dependencies. */
window.CrewsBlog = {
  // Display names for language ids in class="language-…" or data-lang
  languages: {
    bash: "Bash", c: "C", cpp: "C++", cs: "C#", csharp: "C#", css: "CSS", diff: "Diff",
    go: "Go", html: "HTML", java: "Java", javascript: "JavaScript", js: "JavaScript",
    json: "JSON", jsx: "JSX", kotlin: "Kotlin", markdown: "Markdown", md: "Markdown",
    php: "PHP", powershell: "PowerShell", ps1: "PowerShell", py: "Python", python: "Python",
    rb: "Ruby", ruby: "Ruby", rs: "Rust", rust: "Rust", scss: "SCSS", sh: "Shell",
    shell: "Shell", sql: "SQL", swift: "Swift", ts: "TypeScript", tsx: "TSX",
    typescript: "TypeScript", xml: "XML", yaml: "YAML", yml: "YAML", zsh: "Zsh",
    plaintext: "", text: "", txt: ""
  },

  // Wraps each code block in a bar with its language on the left and a Copy button on the right
  initCode: function (root) {
    var names = this.languages;
    function language(pre, code) {
      if (pre.hasAttribute("data-lang")) return pre.getAttribute("data-lang");
      var classes = ((code ? code.className : "") + " " + pre.className).split(" ");
      for (var i = 0; i < classes.length; i++) {
        var c = classes[i], id = null;
        if (c.indexOf("language-") === 0) id = c.slice(9);
        else if (c.indexOf("lang-") === 0) id = c.slice(5);
        if (id) return Object.prototype.hasOwnProperty.call(names, id.toLowerCase()) ? names[id.toLowerCase()] : id;
      }
      return "";
    }
    var blocks = (root || document).querySelectorAll(".post-body pre");
    Array.prototype.forEach.call(blocks, function (pre) {
      if (pre.parentNode.classList.contains("code-block")) return;
      var wrap = document.createElement("div");
      wrap.className = "code-block";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.append(pre);

      var bar = document.createElement("div");
      bar.className = "code-bar";
      var label = document.createElement("span");
      label.className = "code-lang";
      label.textContent = language(pre, pre.querySelector("code"));
      var button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy";
      button.textContent = "Copy";
      var status = document.createElement("span");
      status.className = "code-copy-status";
      status.setAttribute("role", "status");
      bar.append(label, button, status);
      wrap.insertBefore(bar, pre);

      var timer;
      function show(label) {
        button.textContent = label;
        status.textContent = label === "Copy" ? "" : label;
        clearTimeout(timer);
        if (label !== "Copy") timer = setTimeout(function () { show("Copy"); }, 2000);
      }
      function fallback(text) {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        area.remove();
        return ok;
      }
      button.addEventListener("click", function () {
        var code = pre.querySelector("code") || pre;
        var text = code.textContent;
        if (text.slice(-1) === String.fromCharCode(10)) text = text.slice(0, -1);
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(
            function () { show("Copied"); },
            function () { show(fallback(text) ? "Copied" : "Press Ctrl+C"); }
          );
        } else {
          show(fallback(text) ? "Copied" : "Press Ctrl+C");
        }
      });
    });
  },

  // Filter and sort form: sort submits on change; each multi-select filter submits when it closes, if changed
  initListControls: function (form) {
    function submit() { if (form.requestSubmit) form.requestSubmit(); else form.submit(); }
    var apply = form.querySelector(".list-apply");
    if (apply) apply.hidden = true;
    Array.prototype.forEach.call(form.querySelectorAll("select"), function (select) {
      select.addEventListener("change", submit);
    });
    var menus = Array.prototype.slice.call(form.querySelectorAll(".filter-menu"));
    function picked(menu) {
      return Array.prototype.filter.call(menu.querySelectorAll("input[type=checkbox]"), function (box) {
        return box.checked;
      });
    }
    function summarize(menu) {
      var boxes = picked(menu);
      var value = menu.querySelector(".filter-menu-value");
      if (!boxes.length) value.textContent = "All";
      else if (boxes.length === 1) value.textContent = boxes[0].parentNode.textContent.trim();
      else value.textContent = boxes.length + " selected";
    }
    function key(menu) { return picked(menu).map(function (box) { return box.value; }).join(","); }
    menus.forEach(function (menu) {
      var start = key(menu);
      summarize(menu);
      menu.addEventListener("change", function () { summarize(menu); });
      menu.addEventListener("toggle", function () {
        if (menu.open) {
          start = key(menu);
          menus.forEach(function (other) { if (other !== menu) other.open = false; });
        } else if (key(menu) !== start) {
          submit();
        }
      });
      menu.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
      });
    });
    document.addEventListener("click", function (e) {
      menus.forEach(function (menu) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    });
  },

  // Moves a post's featured quote to just after the first paragraph of the post body
  initFeaturedQuote: function (root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(".post-body > .featured-quote"), function (quote) {
      var body = quote.parentNode;
      var first = body.querySelector(":scope > p:not(.featured-quote p)");
      if (first && first.nextSibling !== quote) body.insertBefore(quote, first.nextSibling);
    });
  },

  // Shows one post preview at random from a list marked data-random; the rest are removed
  initRandomPost: function (root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(".post-list[data-random]"), function (list) {
      var items = Array.prototype.slice.call(list.querySelectorAll(":scope > .post-preview"));
      if (items.length < 2) return;
      var keep = items[Math.floor(Math.random() * items.length)];
      items.forEach(function (item) { if (item !== keep) item.remove(); });
      list.removeAttribute("data-random");
    });
  },

  // Before printing: opens closed details (closing them again after) and writes out each embed's address
  initPrint: function () {
    var opened = [];
    window.addEventListener("beforeprint", function () {
      Array.prototype.forEach.call(document.querySelectorAll(".post-body details:not([open])"), function (d) { d.open = true; opened.push(d); });
      Array.prototype.forEach.call(document.querySelectorAll(".post-body iframe[src]"), function (f) {
        var next = f.nextElementSibling;
        if (next && next.classList.contains("print-embed")) return;
        var p = document.createElement("p");
        p.className = "print-embed";
        p.textContent = "Embedded: " + (f.title ? f.title + ", " : "") + f.src;
        f.after(p);
      });
    });
    window.addEventListener("afterprint", function () {
      opened.forEach(function (d) { d.open = false; });
      opened = [];
    });
  },

  // Adds a "#" link to each heading in a post body, giving the heading an id if it has none
  initHeadingLinks: function (root) {
    var used = {};
    Array.prototype.forEach.call(document.querySelectorAll("[id]"), function (el) { used[el.id] = true; });
    var headings = (root || document).querySelectorAll(".post-body h2, .post-body h3, .post-body h4");
    Array.prototype.forEach.call(headings, function (h) {
      if (h.closest(".footnotes, .featured-quote") || h.querySelector(".heading-link")) return;
      var text = h.textContent.trim();
      if (!h.id) {
        var base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
        var id = base, n = 2;
        while (used[id]) id = base + "-" + n++;
        h.id = id;
        used[id] = true;
      }
      var link = document.createElement("a");
      link.className = "heading-link";
      link.href = "#" + h.id;
      link.textContent = "#";
      link.setAttribute("aria-label", "Link to section: " + text);
      h.append(link);
    });
  },

  initNav: function (nav) {
    var logo = nav.querySelector(".site-logo");
    var bar = nav.querySelector(".site-tabs");
    var tabs = Array.prototype.slice.call(bar.querySelectorAll(".site-tab"));

    var more = document.createElement("div");
    more.className = "site-more";
    var button = document.createElement("button");
    button.type = "button";
    button.className = "site-tab";
    button.textContent = "More \u25BE";
    var menu = document.createElement("div");
    menu.className = "site-menu surface";
    menu.id = "site-menu-" + Math.random().toString(36).slice(2, 8);
    button.setAttribute("aria-controls", menu.id);
    more.append(button, menu);
    bar.append(more);

    function setOpen(open) {
      menu.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    }
    function width(el) { return el.getBoundingClientRect().width; }

    function fit() {
      setOpen(false);
      more.hidden = false;
      tabs.forEach(function (tab) { bar.insertBefore(tab, more); });
      var style = getComputedStyle(nav);
      var room = nav.clientWidth - parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight) - width(logo) - width(search) - 16;
      var total = tabs.reduce(function (sum, tab) { return sum + width(tab); }, 0);
      if (total <= room) { more.hidden = true; return; }
      total += width(button);
      for (var i = tabs.length - 1; i >= 0 && total > room; i--) {
        if (tabs[i].hasAttribute("aria-current")) continue; // the active tab stays in the bar
        total -= width(tabs[i]);
        menu.prepend(tabs[i]);
      }
      more.hidden = !menu.children.length;
    }

    // Search: a form posting q to the nav's data-search-action (default /search)
    var action = nav.getAttribute("data-search-action") || "/search";
    function makeSearchForm(id) {
      var form = document.createElement("form");
      form.className = "site-search-form";
      form.setAttribute("role", "search");
      form.action = action;
      form.method = "get";
      var input = document.createElement("input");
      input.type = "search";
      input.name = "q";
      input.id = id;
      input.className = "search-input";
      input.placeholder = "Search";
      input.autocomplete = "off";
      input.setAttribute("aria-label", "Search");
      var submit = document.createElement("button");
      submit.type = "submit";
      submit.className = "search-submit";
      submit.setAttribute("aria-label", "Submit search");
      submit.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
        '<line x1="3" y1="10" x2="16" y2="10"/><polyline points="11 5 16 10 11 15"/></svg>';
      form.append(input, submit);
      return form;
    }

    // Desktop: an icon button after the tabs that drops a search panel under itself
    var search = document.createElement("div");
    search.className = "site-search";
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "site-tab site-search-toggle";
    toggle.setAttribute("aria-label", "Search");
    toggle.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<circle cx="8.5" cy="8.5" r="5.75"/><line x1="12.75" y1="12.75" x2="17.5" y2="17.5"/></svg>';
    var panel = document.createElement("div");
    panel.className = "site-search-panel surface";
    panel.id = menu.id + "-search";
    var panelForm = makeSearchForm(panel.id + "-input");
    panel.append(panelForm);
    toggle.setAttribute("aria-controls", panel.id);
    search.append(toggle, panel);
    bar.append(search);
    function setSearch(open, focus) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (open && focus !== false) panelForm.querySelector("input").focus();
    }
    setSearch(false);
    toggle.addEventListener("click", function () { setSearch(panel.hidden); });
    document.addEventListener("click", function (e) {
      if (!search.contains(e.target)) setSearch(false);
    });
    search.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { setSearch(false); toggle.focus(); }
    });

    // Mobile: a menu button whose bars are red, green and azure, and a panel listing every category
    var burger = document.createElement("button");
    burger.type = "button";
    burger.className = "site-burger";
    burger.setAttribute("aria-label", "Categories");
    ["red", "green", "azure"].forEach(function (hue) {
      var bar = document.createElement("span");
      bar.className = "site-burger-bar site-burger-" + hue;
      burger.append(bar);
    });
    var drawer = document.createElement("div");
    drawer.className = "site-drawer";
    drawer.id = menu.id + "-mobile";
    burger.setAttribute("aria-controls", drawer.id);
    drawer.append(makeSearchForm(drawer.id + "-search"));
    tabs.forEach(function (tab) {
      var item = tab.cloneNode(true);
      item.className = "site-drawer-item";
      drawer.append(item);
    });
    nav.append(burger, drawer);
    function setDrawer(open) {
      drawer.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
    }
    setDrawer(false);
    burger.addEventListener("click", function () { setDrawer(drawer.hidden); });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) setDrawer(false);
    });
    nav.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); burger.focus(); }
    });
    var desktop = window.matchMedia("(min-width: 640px)");
    desktop.addEventListener("change", function () { setDrawer(false); setSearch(false, false); });

    button.addEventListener("click", function () { setOpen(menu.hidden); });
    document.addEventListener("click", function (e) {
      if (!more.contains(e.target)) setOpen(false);
    });
    more.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !more.contains(e.relatedTarget)) setOpen(false);
    });
    more.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setOpen(false); button.focus(); }
    });

    var last = -1;
    new ResizeObserver(function () {
      if (nav.clientWidth !== last) { last = nav.clientWidth; fit(); }
    }).observe(nav);
    if (document.fonts) document.fonts.ready.then(fit);
    fit();
    return {
      refit: fit,
      open: function () { setOpen(true); },
      close: function () { setOpen(false); },
      openSearch: function () { setSearch(true); },
      closeSearch: function () { setSearch(false); },
      openMobile: function () { setDrawer(true); },
      closeMobile: function () { setDrawer(false); }
    };
  }
};
