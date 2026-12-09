/* "What's on this site": an animated dialog listing every page and section.
   Opened from any button with [data-site-map]. Built from the list below so
   the homepage and the tool pages share one source. Uses <dialog>, which
   handles focus trapping, Esc, and the backdrop natively. */
(function () {
  "use strict";

  var script = document.currentScript;
  var root = new URL("../../", script.src);           // site root, from this file's location
  function url(path) { return new URL(path, root).href; }

  var SECTIONS = [
    { title: "Start here", items: [
      { name: "For hiring managers", href: "#experience", desc: "Experience, public proof, and results under NDA." },
      { name: "Work with me", href: "#contact", desc: "Staff and Principal AI Platform, agent infrastructure, applied AI, and forward-deployed roles." },
      { name: "Now", href: "now/", desc: "A short hiring page: roles, résumé, and how to reach me." },
      { name: "What brings you here?", href: "#start", desc: "Hire, use a tool, or read." },
      { name: "Try it: make a prompt clearer", href: "#demo", desc: "Paste a prompt and get a score, a fix list, and a clearer rewrite." }
    ] },
    { title: "Tools", note: "29 free, single-page tools", items: [
      { name: "The full Toolbox", href: "tools/", desc: "Everyday money and outage tools, AI agent helpers, and engineer tools.", tag: "local" },
      { name: "AI Adoption Kit", href: "tools/ai-adoption-kit.html", desc: "Five steps to a one-page AI plan you can print or share.", tag: "local" },
      { name: "AI Price Watch", href: "tools/ai-price-watch.html", desc: "Claude, GPT and Gemini prices and upcoming changes.", tag: "local" },
      { name: "AI policy generator", href: "tools/ai-policy-generator.html", desc: "An AI acceptable-use policy and customer disclosure, ready to edit.", tag: "local" },
      { name: "Should we use AI for this?", href: "tools/should-we-use-ai.html", desc: "Describe one task and answer six plain questions.", tag: "local" },
      { name: "AI agent cost & ROI calculator", href: "tools/agent-cost-roi.html", desc: "What an agent costs a month, what it is worth, and when it pays back, with every major model compared at December 2026 list prices.", tag: "local" },
      { name: "Agent readiness scorecard", href: "tools/agent-readiness.html", desc: "16 questions on scope, access, testing and operations.", tag: "local" },
      { name: "Flight refund claim", href: "p/flight-refund-claim/", desc: "What you may be owed after a cancelled or delayed flight.", tag: "local" },
      { name: "Bank outage kit", href: "p/bank-outage-kit/", desc: "Bills at risk, cash you can reach, and fee-reversal letters.", tag: "local" },
      { name: "Handoff brief", href: "p/handoff-brief/", desc: "Brief an AI agent like a teammate.", tag: "local" },
      { name: "Small task ramp", href: "p/small-task-ramp/", desc: "Pick the first jobs to hand to an AI agent.", tag: "local" },
      { name: "Prompt Workbench", href: "tools/prompt-matrix-evaluator.html", desc: "Check, compare, and reuse prompts.", tag: "local" },
      { name: "Eval Set Builder", href: "tools/eval-set-builder.html", desc: "Turn a prompt into a test set; export to JSON Lines, promptfoo, or pytest.", tag: "local" },
      { name: "Agent Stateboard", href: "tools/deterministic-agent-stateboard.html", desc: "Sketch an AI agent as steps with checks; export a spec or starter code.", tag: "local" },
      { name: "Context Extractor", href: "tools/context-extractor.html", desc: "Turn a long chat into a summary you can paste into a new chat.", tag: "local" },
      { name: "Context Window Optimizer", href: "tools/context-window-optimizer.html", desc: "Plan how much text fits in one request, and what it costs.", tag: "local" },
      { name: "Rate Limit Planner", href: "tools/agentic-backpressure-throttle.html", desc: "Check whether your traffic hits API rate limits, and how long a backlog takes to clear.", tag: "local" },
      { name: "Architecture Diagram Builder", href: "tools/nanobanana-json-compiler.html", desc: "Draw an architecture diagram; download it as SVG or Mermaid.", tag: "local" }
    ] },
    { title: "Writing", items: [
      { name: "The shift from coding to context orchestration", href: "articles/context-orchestration.html", desc: "Essay · 6 min read" },
      { name: "Token window economics", href: "articles/token-economics.html", desc: "Essay · 16 min read" },
      { name: "FDE Field Notes", href: "https://iggym-fde-field-notes.pages.dev/", desc: "Forward-deployed field notes." },
      { name: "The AI Runbook", href: "https://iggym-the-ai-runbook.pages.dev/", desc: "What to do when an AI feature breaks." },
      { name: "Production AI Patterns", href: "https://iggym-production-ai-patterns.pages.dev/", desc: "Patterns for AI systems under real traffic." },
      { name: "All writing", href: "#writing", desc: "Field guides and two essays." }
    ] },
    { title: "Content sites", note: "Hiring-relevant guides first", items: [
      { name: "All content sites", href: "sites/", desc: "Field guides first. Other writing is grouped at the bottom." },
      { name: "FDE Field Notes", href: "https://iggym-fde-field-notes.pages.dev/", desc: "Forward-deployed discovery and customer judgment." },
      { name: "Applied AI Engineering", href: "https://iggym-applied-ai-engineering.pages.dev/", desc: "Where the patterns add up to an argument." },
      { name: "Production AI Patterns", href: "https://iggym-production-ai-patterns.pages.dev/", desc: "A pattern language for AI under real traffic." },
      { name: "The AI Runbook", href: "https://iggym-the-ai-runbook.pages.dev/", desc: "Incident procedures to read at 3am." },
      { name: "Agentic Infra Weekly", href: "https://iggym-agentic-infra-weekly.pages.dev/", desc: "A weekly briefing on agent infrastructure." },
      { name: "Systems Bench", href: "https://iggym-systems-bench.pages.dev/", desc: "24 small tools for AI systems work." },
      { name: "Other writing", href: "sites/#other", desc: "Reading, maps, and essays that are not the hiring path." }
    ] },
    { title: "Projects & contact", items: [
      { name: "Compound Engineering projects", href: "#projects", desc: "Agent supervisor, policy gate, evals, and model-change control. Not a job." },
      { name: "Where Is The Compute", href: "https://where-is-the-compute.pages.dev/", desc: "Sourced tracker of AI compute by lab." },
      { name: "Which Agent", href: "https://which-agent.pages.dev/", desc: "Independent guide comparing 10 AI agents." },
      { name: "Work with me", href: "#contact", desc: "X, GitHub, and LinkedIn. Résumé downloads." },
      { name: "2-page résumé", href: "assets/resume/iggy-resume-2page.pdf", desc: "The résumé to start with." },
      { name: "GitHub", href: "https://github.com/iggym", desc: "All code." },
      { name: "X", href: "https://x.com/iggym", desc: "Message me." },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/iggym", desc: "Message me." }
    ] }
  ];
  var TAGS = { local: "Stays on your device", server: "Sends text to a server", key: "Needs your API key", demo: "Simulation" };

  var onHome = /\/(index\.html)?$/.test(location.pathname) && new URL(".", location.href).href === root.href;

  function resolve(href) {
    if (/^https?:/.test(href)) return href;
    if (href.charAt(0) === "#") return onHome ? href : url("index.html" + href);
    return url(href);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Build the dialog once.
  var dialog = el("dialog", "site-map");
  dialog.setAttribute("aria-labelledby", "site-map-title");
  var panel = el("div", "sm-panel");
  var head = el("div", "sm-head");
  var title = el("h2", "sm-title", "What’s on this site");
  title.id = "site-map-title";
  var close = el("button", "sm-close");
  close.type = "button";
  close.setAttribute("aria-label", "Close");
  close.textContent = "✕";
  head.appendChild(title); head.appendChild(close);

  var searchWrap = el("div", "sm-search");
  var searchLabel = el("label", "sr-only", "Filter pages");
  searchLabel.htmlFor = "sm-filter";
  var search = el("input");
  search.type = "search"; search.id = "sm-filter"; search.placeholder = "Filter… e.g. prompt, token, essay";
  search.setAttribute("autocomplete", "off");
  searchWrap.appendChild(searchLabel); searchWrap.appendChild(search);

  var body = el("div", "sm-body");
  var empty = el("p", "sm-empty", "Nothing matches that. Try another word.");
  empty.hidden = true;
  var count = el("p", "sr-only");
  count.setAttribute("role", "status");

  var itemIndex = 0;
  SECTIONS.forEach(function (sec) {
    var group = el("section", "sm-group");
    var h = el("h3", "sm-group-title", sec.title);
    group.appendChild(h);
    var ul = el("ul", "sm-list");
    sec.items.forEach(function (it) {
      var li = el("li", "sm-item");
      li.style.setProperty("--i", itemIndex++);
      var a = el("a");
      a.href = resolve(it.href);
      if (/^https?:/.test(it.href)) a.rel = "noopener";
      a.appendChild(el("span", "sm-name", it.name));
      a.appendChild(el("span", "sm-desc", it.desc));
      if (it.tag) a.appendChild(el("span", "sm-tag sm-tag-" + it.tag, TAGS[it.tag]));
      li.dataset.search = (sec.title + " " + it.name + " " + it.desc + " " + (it.tag ? TAGS[it.tag] : "")).toLowerCase();
      li.appendChild(a);
      ul.appendChild(li);
    });
    group.appendChild(ul);
    body.appendChild(group);
  });
  body.appendChild(empty);

  panel.appendChild(head); panel.appendChild(searchWrap); panel.appendChild(body); panel.appendChild(count);
  dialog.appendChild(panel);
  document.body.appendChild(dialog);

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var opener = null;

  function open(from) {
    if (dialog.open) return;
    opener = from || null;
    search.value = ""; filter();
    dialog.classList.remove("closing");
    dialog.showModal();
    document.documentElement.classList.add("sm-open");
    document.querySelectorAll("[data-site-map]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    // Focus the filter on larger screens; on touch screens that would pop the keyboard.
    if (window.matchMedia("(min-width: 700px)").matches) search.focus(); else close.focus();
  }

  function finishClose() {
    dialog.classList.remove("closing");
    if (dialog.open) dialog.close();
    document.documentElement.classList.remove("sm-open");
    document.querySelectorAll("[data-site-map]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    if (opener) opener.focus();
  }

  function shut() {
    if (!dialog.open || dialog.classList.contains("closing")) return;
    if (reduce) { finishClose(); return; }
    dialog.classList.add("closing");
    var done = false;
    function end() { if (done) return; done = true; finishClose(); }
    panel.addEventListener("animationend", end, { once: true });
    setTimeout(end, 400); // in case animations are disabled
  }

  function filter() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    body.querySelectorAll(".sm-item").forEach(function (li) {
      var match = !q || q.split(/\s+/).every(function (w) { return li.dataset.search.indexOf(w) !== -1; });
      li.hidden = !match;
      if (match) shown++;
    });
    body.querySelectorAll(".sm-group").forEach(function (g) {
      g.hidden = !g.querySelector(".sm-item:not([hidden])");
    });
    empty.hidden = shown !== 0;
    count.textContent = q ? shown + (shown === 1 ? " page matches." : " pages match.") : "";
  }

  search.addEventListener("input", filter);
  close.addEventListener("click", shut);
  dialog.addEventListener("cancel", function (e) { e.preventDefault(); shut(); });   // Esc
  // A search field swallows the first Esc to clear itself; close on the first press instead.
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); shut(); }
  });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) shut(); }); // backdrop
  body.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    // Same-page links: close first so the page can scroll to the section.
    if (onHome && a.getAttribute("href").charAt(0) === "#") {
      e.preventDefault();
      opener = null;
      shut();
      var target = document.querySelector(a.getAttribute("href"));
      setTimeout(function () {
        if (target) { target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); history.replaceState(null, "", a.getAttribute("href")); }
      }, reduce ? 0 : 260);
    }
  });

  document.querySelectorAll("[data-site-map]").forEach(function (btn) {
    btn.hidden = false;
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () { open(btn); });
  });
})();
