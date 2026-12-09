/* The Listening Room: magazine slide journey + three-voice listening comparison. */
(function () {
  var B = window.BTA, esc = B.esc, $ = B.$, $$ = B.$$;
  var A = B.accessibilityArticle, L = B.listeningRoom, slug = "the-listening-room";
  var S = A.sections;

  /* ---------------- stops ---------------- */
  var stops = [
    { id: S[0].id, label: S[0].label, sec: 1 },
    { id: S[1].id, label: S[1].label, sec: 2 },
    { id: S[2].id, label: S[2].label, sec: 3 },
    { id: "listening-room", label: "Listening Room", sec: 0 },
    { id: S[3].id, label: S[3].label, sec: 4 },
    { id: S[4].id, label: S[4].label, sec: 5 }
  ];
  var cur = 0, seen = {};

  function paras(s, highlight) {
    return '<div class="body">' + s.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
  }
  function head(i, s) {
    return '<p class="sec-n">Section ' + stops[i].sec + " of 5</p><h3 class=\"slide-title\" tabindex=\"-1\">" + esc(s.label) + "</h3>";
  }

  function slideIntro() {
    var s = S[0];
    return head(0, s) + '<div class="cols">' + paras(s) +
      '<aside class="on-paper"><p class="aside-title">The experiment</p><div class="exp-diagram">' +
      s.diagram.map(function (d, i) { return (i ? '<span class="arrow" aria-hidden="true">↓</span>' : "") + "<div>" + B.vtag(d.voice) + "<span>" + esc(d.text) + "</span></div>"; }).join("") +
      '<span class="arrow" aria-hidden="true">↓</span><div>' + B.vtag("third", "STUDENTS") + "<span>The group compares all three and writes the Third Voice</span></div></div></aside></div>";
  }
  function slideAi1() {
    var s = S[1];
    return head(1, s) + '<div class="cols">' + paras(s) +
      '<aside class="on-paper"><p class="aside-title">Side by side: what AI 1 said, what she told us</p><div class="vs">' +
      s.contrast.map(function (c) {
        return '<div class="pair"><div class="t">' + esc(c.topic) + '</div><div class="a1"><span class="who">' + B.vtag("ai1") + "</span>" + esc(c.ai1) + '</div><div class="hu"><span class="who">' + B.vtag("human") + "</span>" + esc(c.human) + "</div></div>";
      }).join("") + "</div></aside></div>";
  }
  function slideAi2() {
    var s = S[2];
    return head(2, s) + '<div class="cols">' + paras(s) +
      '<aside class="on-paper"><p class="aside-title">What improved</p><div class="callouts">' +
      s.improved.map(function (t) { return '<div class="callout ok"><span class="lbl">' + B.vtag("ai2") + " More specific</span>" + esc(t) + "</div>"; }).join("") +
      '</div><p class="aside-title" style="margin-top:20px">What remained wrong</p><div class="callouts">' +
      s.stillWrong.map(function (w) { return '<div class="callout bad"><span class="lbl">' + B.vtag("ai2") + ' AI 2 claimed</span><span class="claim">' + esc(w.claim) + '</span><span class="ev"><b>Evidence:</b> ' + esc(w.evidence) + "</span></div>"; }).join("") +
      "</div></aside></div>";
  }
  function slideShows() {
    var s = S[3];
    return head(4, s) + paras(s) + '<div class="findings">' + s.findings.map(function (f) { return "<div><h4>" + esc(f.title) + "</h4><p>" + esc(f.text) + "</p></div>"; }).join("") + "</div>";
  }
  function slideConclusion() {
    var s = S[4];
    return head(5, s) + paras(s) +
      '<div class="call">' + B.icon.flag + "<div><p>" + esc(s.recommendation) + "</p><small>The group's call for change to AUC. Before trusting AI about people, ask the people themselves and check every AI detail against real evidence.</small></div></div>" +
      '<div class="row" style="margin-top:22px"><a class="btn primary" href="#questionnaire">Next: what shaped your judgment?</a><a class="btn" style="color:var(--paper-ink);border-color:#b9ae9a" href="#exhibit">See the podcast episode</a></div>' +
      '<p class="mag-ref">Reference: ' + esc(A.reference) + ' <a href="' + esc(A.referenceUrl) + '" target="_blank" rel="noopener">' + esc(A.referenceUrl) + "</a></p>";
  }

  var mag = $("#magazine");
  mag.innerHTML =
    '<div class="mag-top"><div><div class="mag-mast">' + esc(A.masthead.split("/")[0]) + "/<span>" + esc(A.masthead.split("/")[1]) + '</span></div><div class="mag-sub">The Listening Room · ' + esc(A.category) + '</div></div><div class="mag-count" id="mag-count" aria-hidden="true"></div></div>' +
    '<div class="mag-progress" aria-hidden="true"><i id="mag-bar"></i></div>' +
    '<nav class="mag-toc" aria-label="Article sections">' + stops.map(function (s, i) { return '<button type="button" data-i="' + i + '">' + (s.sec ? s.sec + ". " : "◉ ") + esc(s.label) + "</button>"; }).join("") + "</nav>" +
    '<div class="mag-canvas" id="mag-canvas">' +
    '<section class="slide" data-i="0" aria-label="' + esc(S[0].label) + '">' + slideIntro() + "</section>" +
    '<section class="slide" data-i="1" aria-label="' + esc(S[1].label) + '" hidden>' + slideAi1() + "</section>" +
    '<section class="slide" data-i="2" aria-label="' + esc(S[2].label) + '" hidden>' + slideAi2() + "</section>" +
    '<section class="slide lr-slide lr" data-i="3" aria-label="The Listening Room" hidden id="lr"></section>' +
    '<section class="slide" data-i="4" aria-label="' + esc(S[3].label) + '" hidden>' + slideShows() + "</section>" +
    '<section class="slide" data-i="5" aria-label="' + esc(S[4].label) + '" hidden>' + slideConclusion() + "</section>" +
    "</div>" +
    '<div class="mag-nav"><button class="btn" type="button" id="mag-prev">' + B.icon.back + ' Previous</button><span class="hint">← → keys move between sections · <a href="#article" id="mag-overview">Back to gallery overview</a></span><button class="btn primary" type="button" id="mag-next">Next ' + B.icon.arrow + "</button></div>" +
    '<p class="sr" aria-live="polite" id="mag-live"></p>';

  var slides = $$(".slide", mag), toc = $$(".mag-toc button", mag), canvas = $("#mag-canvas");
  var prev = $("#mag-prev"), next = $("#mag-next"), live = $("#mag-live");

  function go(i, focusHeading) {
    i = Math.max(0, Math.min(stops.length - 1, i));
    var changed = i !== cur;
    cur = i; seen[i] = true;
    slides.forEach(function (s, k) { s.hidden = k !== i; });
    canvas.classList.toggle("dark", stops[i].id === "listening-room");
    toc.forEach(function (b, k) { if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); b.classList.toggle("seen", !!seen[k]); });
    var s = stops[i];
    var label = s.sec ? "Section " + s.sec + " of 5" : "Interlude";
    $("#mag-count").textContent = s.sec ? s.sec + " / 5" : "Listen";
    $("#mag-bar").style.width = ((i + 1) / stops.length * 100) + "%";
    prev.disabled = i === 0;
    next.innerHTML = i === stops.length - 1 ? "To the questionnaire " + B.icon.arrow : "Next: " + esc(stops[i + 1].label) + " " + B.icon.arrow;
    live.textContent = label + ": " + s.label;
    try { history.replaceState(null, "", "#article-" + (i + 1)); } catch (e) {}
    if (changed || focusHeading) {
      var top = mag.getBoundingClientRect().top;
      if (top < 0) mag.scrollIntoView({ block: "start" });
    }
    if (focusHeading) { var h = slides[i].querySelector("[tabindex='-1']"); if (h) h.focus({ preventScroll: true }); }
    if (i !== 3) pauseAudio();
  }
  prev.addEventListener("click", function () { go(cur - 1); });
  next.addEventListener("click", function () {
    if (cur === stops.length - 1) { location.hash = "questionnaire"; var sv = $("#survey"); if (sv) { var h = sv.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus(); } } return; }
    go(cur + 1);
  });
  toc.forEach(function (b, i) { b.addEventListener("click", function () { go(i, true); }); });
  $("#mag-overview").addEventListener("click", function (e) { e.preventDefault(); $("#article").scrollIntoView(); $("#art-h").tabIndex = -1; $("#art-h").focus({ preventScroll: true }); });

  mag.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    var t = e.target;
    if (t.closest("input,textarea,select,audio,video,[role=tab],[role=tablist]")) return;
    e.preventDefault(); go(cur + (e.key === "ArrowRight" ? 1 : -1));
  });
  var tx = null, ty = null;
  canvas.addEventListener("touchstart", function (e) { if (e.target.closest("audio,input,textarea,select,.transcript,.qsel,.ssel")) { tx = null; return; } tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  canvas.addEventListener("touchend", function (e) {
    if (tx == null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 50) go(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* ---------------- Listening Room ---------------- */
  var lr = $("#lr");
  var state = { q: 0, s: "human", visited: B.store.get("lr:visited", {}), picks: B.store.get("lr:picks", {}), compare: false, ca: "human", cb: "ai2" };
  var colors = { human: "var(--human)", ai1: "var(--ai1)", ai2: "var(--ai2)" };

  lr.innerHTML =
    '<p class="sec-n">Interlude · between sections 3 and 4</p><h3 class="slide-title" tabindex="-1">The Listening Room</h3>' +
    '<p class="lr-intro">' + esc(L.intro) + " " + esc(L.how) + "</p>" +
    '<div class="lr-bar"><div><p class="lr-label" id="ql">Question</p><div class="qsel" role="tablist" aria-labelledby="ql"></div></div>' +
    '<div><p class="lr-label" id="sl">Source</p><div class="ssel" role="tablist" aria-labelledby="sl"></div></div></div>' +
    '<div id="lr-panel" role="tabpanel"></div>';

  var qsel = $(".qsel", lr), ssel = $(".ssel", lr), panel = $("#lr-panel", lr);
  qsel.innerHTML = L.questions.map(function (q, i) { return '<button role="tab" data-q="' + i + '"><b>Question ' + (i + 1) + "</b><small>Interview question " + q.number + '</small><span class="tick" aria-hidden="true"></span></button>'; }).join("");
  ssel.innerHTML = L.sources.map(function (s) { return '<button role="tab" data-s="' + s.id + '">' + B.vtag(s.id, s.label) + "<small style=\"display:block;margin-top:6px\">" + esc(s.id === "human" ? L.humanLabel : s.sub) + '</small><span class="tick" aria-hidden="true"></span></button>'; }).join("");
  var qbs = $$("button", qsel), sbs = $$("button", ssel);

  panel.innerHTML =
    '<p class="lr-q" id="lr-q"></p>' +
    '<div class="now" id="lr-now"></div>' +
    '<div class="wave" id="lr-wave" aria-hidden="true">' + Array.apply(null, Array(72)).map(function (_, i) { var h = 18 + Math.round(Math.abs(Math.sin(i * .7) * 60 + Math.sin(i * 1.9) * 22)); return '<i style="height:' + Math.min(100, h) + '%"></i>'; }).join("") + "</div>" +
    '<div id="lr-player"></div>' +
    '<div class="lr-controls"><button class="btn small" type="button" id="lr-play">Play this answer</button><button class="btn small" type="button" id="lr-pause">Pause</button><button class="btn small" type="button" id="lr-full">Play full recording from the start</button></div>' +
    '<p class="lr-status" id="lr-status" aria-live="polite"></p>' +
    '<div id="lr-transcript"></div>' +
    '<label class="compare-toggle"><input type="checkbox" id="lr-cmp"> Compare two transcripts side by side</label><div id="lr-cmpbox"></div>' +
    '<div id="lr-reflect"></div><div id="lr-done"></div>';

  var audio = null, segEnd = null;
  function pauseAudio() { if (audio && !audio.paused) audio.pause(); }

  function ans(qi, sid) { return L.questions[qi].answers[sid] || {}; }
  function asset(sid) { var src = L.sources.find(function (s) { return s.id === sid; }); return B.asset(slug, src.mediaId); }

  function transcriptHtml(qi, sid, compact) {
    var a = ans(qi, sid), lines = a.transcript || [], q = L.questions[qi];
    var h = '<div class="transcript on-paper"><h4>' + B.vtag(sid) + " Transcript · Question " + (qi + 1) + " (interview question " + q.number + ")</h4>";
    if (lines.length) {
      h += "<dl>" + lines.map(function (l) { return "<dt>" + esc(l[0]) + "</dt><dd" + (l[1] === "Interviewee" ? ' class="me"' : "") + "><b>" + esc(l[1] === "Interviewee" ? L.humanLabel : l[1]) + "</b>" + esc(l[2]) + "</dd>"; }).join("") + "</dl>";
      if (sid === "human" && !compact) h += '<p class="note">' + esc(L.transcriptNote) + "</p>";
    } else {
      h += B.placeholder("Transcript not yet provided", " The project team can paste this answer's exact transcript into assets/data/listeningRoom.js (" + q.id + " → " + sid + ").");
    }
    if (a.articleQuotes && a.articleQuotes.length) h += '<p class="note" style="margin-top:12px"><b>Quoted in the group’s article</b> (an excerpt, not a transcript):</p>' + a.articleQuotes.map(function (x) { return '<p class="aq">' + esc(x) + "</p>"; }).join("");
    if (a.groupNote) h += '<p class="note"><b>Group note:</b> ' + esc(a.groupNote) + "</p>";
    return h + "</div>";
  }

  function renderPlayer() {
    var a = asset(state.s);
    $("#lr-player", panel).innerHTML = B.media(a, { label: a.title, audioId: "lr-audio" });
    audio = $("#lr-audio", panel);
    if (!audio) return;
    audio.addEventListener("loadedmetadata", function () { var an = ans(state.q, state.s); if (an.start != null) audio.currentTime = an.start; });
    audio.addEventListener("timeupdate", function () { if (segEnd != null && audio.currentTime >= segEnd) { audio.pause(); segEnd = null; $("#lr-status").textContent = "End of this answer. Replay it, or switch source to hear another version."; } });
    audio.addEventListener("play", function () { $("#lr-wave").classList.add("playing"); });
    audio.addEventListener("pause", function () { $("#lr-wave").classList.remove("playing"); });
    audio.addEventListener("error", function () { $("#lr-status").textContent = "This recording could not be loaded. Check the file path in assets/data/driveAssets.js."; });
  }
  var playerFor = null;

  function render() {
    var q = L.questions[state.q], an = ans(state.q, state.s), src = L.sources.find(function (s) { return s.id === state.s; });
    qbs.forEach(function (b, i) { b.setAttribute("aria-selected", i === state.q); b.tabIndex = i === state.q ? 0 : -1; var v = state.visited[L.questions[i].id] || {}; b.querySelector(".tick").textContent = Object.keys(v).length === 3 ? "✓ heard all" : Object.keys(v).length + "/3"; });
    sbs.forEach(function (b) { var on = b.dataset.s === state.s; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; b.querySelector(".tick").textContent = (state.visited[q.id] || {})[b.dataset.s] ? "✓" : ""; });
    panel.setAttribute("aria-label", "Question " + (state.q + 1) + ", " + src.label);
    $("#lr-q").innerHTML = "<small>Question " + (state.q + 1) + " of 3 · interview question " + q.number + " of 13</small>" + esc(q.text);
    $("#lr-now").innerHTML = "You are hearing: " + B.vtag(state.s, src.label) + " <strong>" + esc(state.s === "human" ? L.humanLabel : src.sub) + "</strong>";
    $("#lr-wave").style.setProperty("--wc", colors[state.s]);
    if (playerFor !== state.s) { pauseAudio(); renderPlayer(); playerFor = state.s; }
    else if (audio && an.start != null && audio.readyState > 0) { audio.currentTime = an.start; }
    var a = asset(state.s);
    $("#lr-status").textContent = an.start != null
      ? "Answer starts at " + fmt(an.start) + (an.end != null ? " and ends at " + fmt(an.end) : "") + ". Press “Play this answer”."
      : "The time of this answer in the " + (a && a.duration ? a.duration + " " : "") + "recording has not been mapped yet, so the player starts from the beginning.";
    $("#lr-transcript").innerHTML = transcriptHtml(state.q, state.s);
    renderCompare();
    renderReflect();
  }
  function fmt(t) { t = Math.round(t); return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }

  function visit() {
    var id = L.questions[state.q].id;
    state.visited[id] = state.visited[id] || {}; state.visited[id][state.s] = true;
    B.store.set("lr:visited", state.visited);
  }

  function renderCompare() {
    var box = $("#lr-cmpbox");
    if (!state.compare) { box.innerHTML = ""; return; }
    var opt = function (v) { return L.sources.map(function (s) { return '<option value="' + s.id + '"' + (s.id === v ? " selected" : "") + ">" + esc(s.label) + "</option>"; }).join(""); };
    box.innerHTML = '<div class="cmp"><div><label class="sr" for="cmp-a">Left transcript</label><select id="cmp-a">' + opt(state.ca) + "</select>" + transcriptHtml(state.q, state.ca, true) + '</div><div><label class="sr" for="cmp-b">Right transcript</label><select id="cmp-b">' + opt(state.cb) + "</select>" + transcriptHtml(state.q, state.cb, true) + "</div></div>";
    $("#cmp-a").addEventListener("change", function (e) { state.ca = e.target.value; renderCompare(); $("#cmp-a").focus(); });
    $("#cmp-b").addEventListener("change", function (e) { state.cb = e.target.value; renderCompare(); $("#cmp-b").focus(); });
  }

  function renderReflect() {
    var q = L.questions[state.q], v = state.visited[q.id] || {}, box = $("#lr-reflect");
    if (Object.keys(v).length < 3) { box.innerHTML = '<p class="lr-status">Hear all three sources for this question to open a short reflection.</p>'; }
    else {
      var picks = state.picks[q.id] || {};
      box.innerHTML = '<div class="notice"><h4>What did you notice?</h4><p class="lr-status" style="margin:0">There is no correct answer. This is only for you, and it stays in this browser.</p>' +
        L.reflectionPrompts.map(function (p, pi) {
          return '<fieldset><legend>' + esc(p) + '</legend><div class="chips">' + ["Human", "AI 1", "AI 2", "Not sure"].map(function (o) {
            return '<label><input type="radio" name="r-' + q.id + "-" + pi + '" value="' + o + '"' + (picks[pi] === o ? " checked" : "") + "> " + o + "</label>";
          }).join("") + "</div></fieldset>";
        }).join("") + "</div>";
      $$("input", box).forEach(function (inp) { inp.addEventListener("change", function () { var pi = +inp.name.split("-").pop(); state.picks[q.id] = state.picks[q.id] || {}; state.picks[q.id][pi] = inp.value; B.store.set("lr:picks", state.picks); }); });
    }
    var all = L.questions.every(function (qq) { return Object.keys(state.visited[qq.id] || {}).length === 3; });
    $("#lr-done").innerHTML = all ? '<div class="done-banner"><p>You have heard all three versions of all three questions.</p><button class="btn" type="button" id="lr-continue">Continue to “What this shows” ' + B.icon.arrow + "</button></div>" : "";
    if (all) $("#lr-continue").addEventListener("click", function () { go(4, true); });
  }

  function selectQ(i, focus) { state.q = i; visit(); render(); if (focus) qbs[i].focus(); }
  function selectS(id, focus) { state.s = id; visit(); render(); if (focus) sbs.find(function (b) { return b.dataset.s === id; }).focus(); }
  qbs.forEach(function (b, i) {
    b.addEventListener("click", function () { selectQ(i); });
    b.addEventListener("keydown", function (e) { var n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); selectQ((state.q + n + 3) % 3, true); } });
  });
  sbs.forEach(function (b, i) {
    b.addEventListener("click", function () { selectS(b.dataset.s); });
    b.addEventListener("keydown", function (e) { var n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); var k = (i + n + 3) % 3; selectS(sbs[k].dataset.s, true); } });
  });
  $("#lr-play").addEventListener("click", function () {
    if (!audio) return;
    var an = ans(state.q, state.s);
    audio.currentTime = an.start != null ? an.start : 0;
    segEnd = an.end != null ? an.end : null;
    audio.play().catch(function () { $("#lr-status").textContent = "Playback was blocked. Use the player's play button."; });
  });
  $("#lr-pause").addEventListener("click", function () { if (audio) audio.pause(); });
  $("#lr-full").addEventListener("click", function () { if (!audio) return; segEnd = null; audio.currentTime = 0; audio.play().catch(function () {}); });
  $("#lr-cmp").addEventListener("change", function (e) { state.compare = e.target.checked; renderCompare(); });

  visit(); render();

  /* ---------------- outputs on the page ---------------- */
  $("#episode").innerHTML = B.media(B.asset(slug, "g2-episode")) + '<p class="muted" style="margin-top:10px;font-size:14.5px">' + esc(B.asset(slug, "g2-episode").description) + " Transcript and captions for the episode are not yet provided.</p>";
  var rm = B.asset(slug, "g2-routemap");
  $("#routemap").innerHTML = (rm && (rm.src || rm.driveId)) ? B.media(rm) : B.placeholder("Annotated route map to be added", " The brief asks for a map of one audited campus route (entrances, ramps, lifts, doors, signage, toilets), photographing locations, not people.");
  var bt = $("#barrier"), bm = $("#barrier-msg"); bt.value = B.store.get("barrier", "");
  bt.addEventListener("input", function () { bm.textContent = B.store.set("barrier", bt.value) ? "Saved on this device only." : "Could not save in this browser."; });

  var g = B.current;
  $("#best").innerHTML = ["ai1", "human", "ai2"].map(function (k) {
    var cls = { ai1: "voice-ai1", human: "voice-human", ai2: "voice-ai2" }[k];
    return "<div>" + B.vtag(k) + '<p class="' + cls + '" style="margin:0">' + esc(g.bestQuotes[k]) + '</p><small class="muted">Best quote from this version, chosen by the group</small></div>';
  }).join("");
  $("#reco").innerHTML = '<div class="mark">' + B.icon.flag + "</div><div><p class=\"kicker\" style=\"margin-bottom:8px\">Recommendation to AUC</p><h3>" + esc(g.recommendation) + "</h3><p>" + esc(g.recommendationWhy) + '</p><p class="muted" style="margin-top:12px;font-size:15px">The brief asks this team for an evidence-based accessibility proposal to the relevant university office. Before trusting AI about people, ask the people themselves and check every AI detail against real evidence.</p></div>';

  /* ---------------- initial slide from URL ---------------- */
  var m = /^#article-(\d)$/.exec(location.hash);
  if (m) { go(+m[1] - 1); setTimeout(function () { $("#article").scrollIntoView(); }, 50); }
  else { cur = -1; go(0); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
})();
