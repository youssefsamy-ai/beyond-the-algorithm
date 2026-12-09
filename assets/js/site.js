/* Shared building blocks: header, footer, media players, lens comparison,
   gallery cards, reflections. No dependencies. */
(function () {
  var B = window.BTA;
  var root = document.body.getAttribute("data-root") || "";
  B.root = root;

  var esc = B.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  B.$ = function (sel, el) { return (el || document).querySelector(sel); };
  B.$$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  B.store = {
    get: function (k, d) { try { var v = localStorage.getItem("bta:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("bta:" + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };

  var icon = B.icon = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke-dasharray="3 3"/><path d="M12 8v8M8 12h8"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>'
  };

  B.vtag = function (id, text) {
    var labels = { ai1: "AI 1", ai2: "AI 2", human: "HUMAN", third: "THIRD VOICE", group: "STUDENTS" };
    return '<span class="vtag ' + esc(id) + '">' + esc(text || labels[id] || id) + "</span>";
  };
  B.placeholder = function (title, detail) {
    return '<div class="ph" role="note">' + icon.box + "<div><strong>" + esc(title || B.PLACEHOLDER) + "</strong>" + (detail ? esc(detail) : "") + "</div></div>";
  };
  B.text = function (s) { return s ? esc(s) : '<span class="na">' + esc(B.PLACEHOLDER) + "</span>"; };

  /* ---------- header & footer ---------- */
  function header(active) {
    var gl = B.galleries.map(function (g) {
      return '<li><a href="' + root + g.slug + '/"' + (active === g.slug ? ' aria-current="page"' : "") + ">" + esc(g.title) + "<small>" + esc(g.topic) + "</small></a></li>";
    }).join("");
    var home = root || "./";
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="bar">' +
      '<a class="wordmark" href="' + home + '" aria-label="Beyond the Algorithm, exhibition home"><span class="dots" aria-hidden="true"><i class="d1"></i><i class="d2"></i><i class="d3"></i></span>' + esc(B.exhibition.wordmark) + "</a>" +
      '<button class="menu-btn" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">' + icon.menu + "</button>" +
      '<nav class="nav" id="site-nav" aria-label="Main">' +
      '<a href="' + home + '#experiment">The Experiment</a>' +
      '<a href="' + home + '#process">The Process</a>' +
      '<div class="galleries-menu"><button aria-expanded="false" aria-controls="gal-list">Explore the Projects</button><ul id="gal-list">' + gl + "</ul></div>" +
      '<a class="btn primary small" href="' + home + '#galleries">Start Exploring</a>' +
      "</nav></div>";
  }
  function footer() {
    return '<div class="wrap"><div><p class="wordmark" style="margin-bottom:12px"><span class="dots" aria-hidden="true"><i class="d1"></i><i class="d2"></i><i class="d3"></i></span>' + esc(B.exhibition.wordmark) + "</p>" +
      "<p>" + esc(B.exhibition.title) + ": " + esc(B.exhibition.subtitle) + ". A class digital museum.</p>" +
      '<p style="margin:0">' + esc(B.exhibition.scopeNote) + "</p></div>" +
      '<div><h4>Galleries</h4><ul>' + B.galleries.map(function (g) { return '<li><a href="' + root + g.slug + '/">' + esc(g.title) + "</a></li>"; }).join("") + "</ul></div>" +
      '<div><h4>About this site</h4><ul><li><a href="' + (root || "./") + '#process">How the experiment works</a></li><li><a href="' + (root || "./") + '#testing">What we are testing</a></li><li>No visitor data is sent anywhere unless an approved survey endpoint is configured.</li></ul></div></div>';
  }
  function initHeader() {
    var h = document.querySelector(".site-header");
    if (!h) return;
    h.innerHTML = header(document.body.getAttribute("data-page"));
    var btn = h.querySelector(".menu-btn"), nav = h.querySelector(".nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
    var gb = h.querySelector(".galleries-menu > button"), gl = h.querySelector("#gal-list");
    gb.addEventListener("click", function () { var o = gl.classList.toggle("open"); gb.setAttribute("aria-expanded", o); if (o) gl.querySelector("a").focus(); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".galleries-menu")) { gl.classList.remove("open"); gb.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (gl.classList.contains("open")) { gl.classList.remove("open"); gb.setAttribute("aria-expanded", "false"); gb.focus(); }
        if (nav.classList.contains("open")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
      }
    });
    var f = document.querySelector(".site-footer");
    if (f) f.innerHTML = footer();
  }

  /* ---------- media ---------- */
  B.asset = function (slug, id) {
    var g = B.drive[slug]; if (!g) return null;
    return g.media.find(function (m) { return m.id === id; }) || null;
  };
  B.assetUrl = function (a) {
    if (!a) return "";
    if (a.src) return root + a.src;
    if (a.driveUrl) return a.driveUrl;
    if (a.driveId) return "https://drive.google.com/file/d/" + a.driveId + "/view";
    return "";
  };
  /* Returns player HTML. Local files use native players (no autoplay).
     Drive files use Drive's preview iframe, plus an "Open in Google Drive" link. */
  B.media = function (a, opts) {
    opts = opts || {};
    if (!a || (!a.src && !a.driveId)) {
      return B.placeholder((a && a.title ? a.title + ": " : "") + "recording to be added", " Add the file to the gallery's Drive folder and its id in assets/data/driveAssets.js.");
    }
    if (a.consent === false) {
      return '<div class="ph">' + icon.lock + "<div><strong>Recording held back</strong> Public-sharing permission for this recording has not been confirmed.</div></div>";
    }
    var label = esc(opts.label || a.title);
    var html;
    if (a.src) {
      var url = esc(root + a.src);
      if (a.kind === "video") {
        html = '<div class="player"><video controls preload="metadata" playsinline aria-label="' + label + '" src="' + url + '">' +
          (a.captionsUrl ? '<track kind="captions" srclang="en" label="English" src="' + esc(root + a.captionsUrl) + '" default>' : "") +
          "Your browser cannot play this video. <a href=\"" + url + "\">Download it</a>.</video></div>";
      } else {
        html = '<div class="player audio"><audio controls preload="metadata" aria-label="' + label + '" src="' + url + '"' + (opts.audioId ? ' id="' + esc(opts.audioId) + '"' : "") + ">Your browser cannot play this audio. <a href=\"" + url + "\">Download it</a>.</audio></div>";
      }
    } else {
      var h = a.kind === "video" ? "min(56vw,420px)" : (a.kind === "image" ? "380px" : "96px");
      html = '<div class="player' + (a.kind === "audio" ? " audio" : "") + '"><iframe title="' + label + ' (Google Drive player)" loading="lazy" allow="autoplay" style="height:' + h + '" src="https://drive.google.com/file/d/' + esc(a.driveId) + '/preview"></iframe></div>';
    }
    var meta = [];
    if (a.duration) meta.push("Length " + esc(a.duration));
    if (a.driveId) meta.push('<a href="https://drive.google.com/file/d/' + esc(a.driveId) + '/view" target="_blank" rel="noopener">Open recording in Google Drive ' + icon.ext + "</a>");
    if (a.driveId) meta.push("If the player stays blank, the file is not shared publicly; use the Drive link.");
    if (a.kind === "video" && !a.captionsUrl && a.src) meta.push("Captions not yet provided");
    return html + (meta.length ? '<div class="media-meta">' + meta.join("<span aria-hidden=\"true\">·</span>") + "</div>" : "");
  };

  /* ---------- gallery art (small SVG scenes) ---------- */
  B.art = function (motif) {
    if (motif === "letters") {
      var env = "";
      for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) {
        var x = 18 + c * 78 + (r % 2) * 20, y = 22 + r * 62, rot = ((c * 7 + r * 5) % 9) - 4, open = (r === 1 && c === 2);
        env += '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ' 32 21)"><rect width="64" height="42" rx="3" fill="' + (open ? "#f3eee3" : "#e3d9c6") + '"/><path d="M0 0 L32 ' + (open ? -20 : 22) + ' L64 0" fill="none" stroke="#b9ab92" stroke-width="1.5"/>' + (open ? "" : '<circle cx="32" cy="24" r="5" fill="#c4553f"/>') + "</g>";
      }
      return '<svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="220" fill="#2a1d17"/>' + env + "</svg>";
    }
    if (motif === "listening") {
      var dots = "", wave = "";
      for (var i = 0; i < 26; i++) for (var j = 0; j < 4; j++) dots += '<circle cx="' + (10 + i * 16) + '" cy="' + (168 + j * 12) + '" r="3" fill="#5cc8b8" opacity="' + (j === 1 || j === 2 ? .9 : .35) + '"/>';
      for (var k = 0; k < 60; k++) { var hgt = 8 + Math.abs(Math.sin(k * .55) * 46) * (k % 3 ? 1 : .6); wave += '<rect x="' + (12 + k * 6.6) + '" y="' + (84 - hgt / 2) + '" width="3" height="' + hgt + '" rx="1.5" fill="#5cc8b8"/>'; }
      return '<svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="220" fill="#0f2424"/>' + wave + dots + "</svg>";
    }
    var labels = [["NERD", 40, 40, -8], ["US vs THEM", 210, 60, 6], ["SHY", 90, 140, 4], ["“SO DIFFERENT”", 220, 150, -5], ["BOOK PERSON", 30, 92, 3]];
    var l = labels.map(function (t) { return '<g transform="translate(' + t[1] + " " + t[2] + ") rotate(" + t[3] + ')"><rect width="' + (t[0].length * 11 + 22) + '" height="30" rx="3" fill="#f1cf4a"/><text x="11" y="20" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700" fill="#1c1a17">' + t[0] + "</text></g>"; }).join("");
    return '<svg viewBox="0 0 420 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mir" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#3a3f4a"/><stop offset=".5" stop-color="#20232a"/><stop offset="1" stop-color="#454b57"/></linearGradient></defs><rect width="420" height="220" fill="#16181d"/><rect x="20" y="14" width="380" height="192" rx="96" fill="url(#mir)" stroke="#6b7180"/><path d="M120 30 L60 190 M200 26 L150 196" stroke="#ffffff22" stroke-width="10"/>' + l + "</svg>";
  };

  B.galleryCard = function (g) {
    var accent = { letters: "var(--letters)", listening: "var(--listening)", label: "var(--label)" }[g.motif];
    return '<article class="gcard" style="--card-accent:' + accent + '"><div class="art">' + B.art(g.motif) + '</div><div class="body">' +
      '<div class="topic">' + esc(g.topic) + "</div>" +
      '<h3><a href="' + root + g.slug + '/">' + esc(g.title) + "</a></h3>" +
      "<p>" + esc(g.card) + "</p>" +
      '<div class="meta"><span>Installation <b>' + esc(g.installation) + "</b></span><span>Final product <b>" + esc(g.product) + "</b></span></div>" +
      '<span class="go" aria-hidden="true">Enter Gallery ' + icon.arrow + "</span></div></article>";
  };

  /* ---------- five-lens comparison ---------- */
  B.lensComparison = function (el, g) {
    var lenses = B.exhibition.lenses, cur = 0;
    var cols = [["ai1", "AI 1", "voice-ai1"], ["human", "Human", "voice-human"], ["ai2", "AI 2", "voice-ai2"], ["judgment", "Students' judgment", "voice-third"]];
    el.innerHTML =
      '<div class="lens-tabs" role="tablist" aria-label="Five lenses">' + lenses.map(function (l, i) {
        return '<button role="tab" id="lt-' + l.id + '" aria-controls="lens-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(l.name) + "</button>";
      }).join("") + "</div>" +
      '<div id="lens-panel" role="tabpanel" tabindex="0"></div>' +
      '<details style="margin-top:22px"><summary class="btn small" style="display:inline-flex">Show the full evidence table</summary><div class="table-wrap"><table class="matrix"><caption class="sr">Five-lens comparison for ' + esc(g.title) + '</caption><thead><tr><th scope="col">Lens</th>' + cols.map(function (c) { return '<th scope="col">' + esc(c[1]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      lenses.map(function (l) {
        var row = (g.lenses || {})[l.id] || {};
        return '<tr><th scope="row">' + esc(l.name) + "</th>" + cols.map(function (c) { return row[c[0]] ? "<td>" + esc(row[c[0]]) + "</td>" : '<td class="na">' + esc(B.PLACEHOLDER) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody></table></div></details>";
    var tabs = B.$$('[role=tab]', el), panel = B.$("#lens-panel", el);
    function show(i) {
      cur = i;
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
      panel.setAttribute("aria-labelledby", tabs[i].id);
      var l = lenses[i], row = (g.lenses || {})[l.id] || {};
      panel.innerHTML = '<p class="lens-q">' + esc(l.name) + ": " + esc(l.q) + '</p><div class="lens-grid">' + cols.map(function (c) {
        var tag = c[0] === "judgment" ? B.vtag("third", "STUDENTS' JUDGMENT") : B.vtag(c[0]);
        return "<div>" + tag + (row[c[0]] ? '<div class="cell ' + c[2] + '">' + esc(row[c[0]]) + "</div>" : B.placeholder()) + "</div>";
      }).join("") + "</div>";
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { show(i); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (n) { e.preventDefault(); var k = (cur + n + tabs.length) % tabs.length; show(k); tabs[k].focus(); }
      });
    });
    show(0);
  };

  /* ---------- process with fieldwork ---------- */
  B.processList = function (g) {
    var keys = ["ask", "discover", "challenge", "third"];
    return '<ol class="process-g">' + B.exhibition.process.map(function (p, i) {
      return '<li><span class="n">' + p.n + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.short) + '</p><p class="field">' + esc(g.fieldwork[keys[i]]) + "</p></li>";
    }).join("") + "</ol>";
  };

  B.promptPair = function (g) {
    return '<div class="compare-prompts"><div class="prompt-card"><h4>Starting prompt assigned in the project brief</h4><blockquote>“' + esc(g.assignedPrompt) + '”</blockquote></div>' +
      '<div class="prompt-card"><h4>What this team investigated</h4><p>' + esc(g.investigated) + "</p></div></div>";
  };

  B.beforeAfter = function (el, before, after) {
    el.innerHTML = '<div class="seg" role="group" aria-label="Before or after evidence"><button aria-pressed="true" data-k="b">Before listening to people</button><button aria-pressed="false" data-k="a">After discovering reality</button></div><div class="out" aria-live="polite"></div>' +
      '<p class="muted" style="margin:14px 0 0;font-size:14.5px">Adding evidence can make AI more specific. It does not guarantee a faithful picture of the person.</p>';
    var out = B.$(".out", el), bs = B.$$("button", el);
    function set(k) { bs.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.k === k); }); out.innerHTML = k === "b" ? before : after; }
    bs.forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.k); }); });
    set("b");
  };

  B.sourcesList = function (g) {
    return '<ol class="sources">' + g.sources.map(function (s) {
      return "<li><span>" + esc(s.text) + (s.url ? ' <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + "</a>" : "") + "</span></li>";
    }).join("") + "</ol>";
  };

  B.driveLink = function (slug) {
    var d = B.drive[slug];
    return d && d.driveFolderUrl ? '<a href="' + esc(d.driveFolderUrl) + '" target="_blank" rel="noopener">Project folder on Google Drive ' + icon.ext + "</a> (opens only for people it is shared with)" : "";
  };

  B.consentNote = function (text) {
    return '<p class="consent">' + icon.info + "<span>" + esc(text || "People before products: this gallery shows only material the team chose to share for the class exhibition. If you appear here and want something changed or removed, contact the course instructor.") + "</span></p>";
  };

  B.reflection = function (el, g) {
    var key = "reflect:" + g.slug, saved = B.store.get(key, "");
    el.innerHTML = '<div><p class="kicker">Your turn</p><h2 id="reflect-h">' + esc(g.reflection) + '</h2><p class="muted">Write a sentence or two for yourself. It stays in this browser only; nothing is sent to anyone.</p></div>' +
      '<div><label for="reflect-' + g.slug + '" class="sr">' + esc(g.reflection) + '</label><textarea id="reflect-' + g.slug + '" placeholder="Type your answer…">' + esc(saved) + '</textarea><div class="row" style="margin-top:10px"><button class="btn small" type="button" data-clear>Clear</button></div><p class="saved" aria-live="polite"></p></div>';
    var ta = B.$("textarea", el), msg = B.$(".saved", el), t;
    ta.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { msg.textContent = B.store.set(key, ta.value) ? "Saved on this device." : "Could not save (private browsing?). Your text is still on screen."; }, 400); });
    B.$("[data-clear]", el).addEventListener("click", function () { ta.value = ""; B.store.set(key, ""); msg.textContent = "Cleared."; ta.focus(); });
  };

  B.continueCards = function (el, slug) {
    el.innerHTML = B.galleries.filter(function (g) { return g.slug !== slug; }).map(B.galleryCard).join("");
  };

  /* ---------- reveal on scroll (content is visible without JS) ---------- */
  function reveal() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    B.$$("[data-reveal]").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight) return;
      el.classList.add("reveal"); io.observe(el);
    });
  }
  B.reveal = reveal;

  initHeader();
  document.addEventListener("DOMContentLoaded", reveal);
})();
