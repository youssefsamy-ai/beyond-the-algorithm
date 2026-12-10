/* Beyond the Label: the Mirror of Labels, six-question comparison, article and campaign. */
(function () {
  var B = window.BTA, esc = B.esc, $ = B.$, $$ = B.$$, g = B.current, slug = g.slug;
  var whoText = { human: "Reported by the real student", ai1: "Appeared in AI 1", ai2: "Appeared in AI 2", group: "Named in the group's analysis" };
  function paras(list) { return list.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""); }

  /* ---------- Mirror of Labels ---------- */
  var peeled = B.store.get("label:peeled", {});
  var mirror = $("#mirror-tags"), detail = $("#label-detail");
  mirror.insertAdjacentHTML("beforeend", g.labels.map(function (l, i) {
    return '<button class="tag-btn' + (peeled[i] ? " peeled" : "") + '" type="button" aria-pressed="false" aria-controls="label-detail" data-i="' + i + '">' + esc(l.label) + "</button>";
  }).join(""));
  function intro() {
    var n = Object.keys(peeled).length;
    detail.innerHTML = '<p class="kicker">Behind the label</p><blockquote>Choose a label on the mirror.</blockquote>' +
      '<p class="muted">Each label carries a note on who used it and what the group\'s evidence says. ' + (n ? "You have peeled " + n + " of " + g.labels.length + "." : "") + "</p>" +
      '<p class="src">Labels come only from the group\'s interview, AI outputs and discussion chart. The 10 public-media examples from the brief are still to be added.</p>';
  }
  intro();
  var tags = $$(".tag-btn", mirror);
  tags.forEach(function (t) {
    t.addEventListener("click", function () {
      var i = +t.dataset.i, l = g.labels[i], on = t.getAttribute("aria-pressed") === "true";
      tags.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      if (on) { intro(); return; }
      t.setAttribute("aria-pressed", "true"); t.classList.add("peeled");
      peeled[i] = true; B.store.set("label:peeled", peeled);
      detail.innerHTML = '<p class="kicker">Label ' + (i + 1) + " of " + g.labels.length + "</p><blockquote>" + esc(l.label) + "</blockquote>" +
        '<div class="who">' + B.vtag(l.who, whoText[l.who].toUpperCase()) + "</div>" +
        '<p style="font-family:var(--serif);font-size:18px;line-height:1.6">' + esc(l.behind) + '</p><p class="src">Source: ' + esc(l.source) + "</p>" +
        (Object.keys(peeled).length === g.labels.length ? '<p class="muted" style="margin-top:16px">Every label is off the mirror. What is left is a person. <a href="#interview">Hear how three voices answered the same questions.</a></p>' : "");
    });
  });

  /* ---------- six-question comparison ---------- */
  var human = B.asset(slug, "g3-human"), ai1v = B.asset(slug, "g3-ai1-video"), ai2v = B.asset(slug, "g3-ai2-video");
  var qi = 0, nav = $("#qa-nav"), panel = $("#qa");
  nav.innerHTML = g.questions.map(function (q, i) {
    return '<button type="button" role="tab" id="qa-t' + i + '" aria-controls="qa" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">Question ' + (i + 1) + "</button>";
  }).join("");
  var qtabs = $$("button", nav);
  function renderQ() {
    qtabs.forEach(function (t, i) { t.setAttribute("aria-selected", i === qi); t.tabIndex = i === qi ? 0 : -1; });
    panel.setAttribute("aria-labelledby", "qa-t" + qi);
    panel.innerHTML = '<p class="kicker">Question ' + (qi + 1) + " of 6</p><h3 class=\"qa-q\">" + esc(g.questions[qi]) + "</h3>" +
      '<div class="three">' +
      '<div class="voice-ai1">' + B.vtag("ai1", "AI 1 · BEFORE THE FACTS") + paras(g.ai1Answers[qi]) + '<p class="src muted" style="font-size:13px">Written answer, verbatim from the group\'s AI 1 document.' + "</p></div>" +
      '<div class="voice-human">' + B.vtag("human", "HUMAN · SCHOLARSHIP STUDENT") +
      "<p>The student answered all six questions on camera. His answer to this question is in the interview video below.</p>" +
      B.placeholder("Transcript not yet provided") + "</div>" +
      '<div class="voice-ai2">' + B.vtag("ai2", "AI 2 · AFTER THE FACTS") + paras(g.ai2Answers[qi]) + '<p class="src muted" style="font-size:13px">Written answer, verbatim from the group\'s AI 2 document.' + "</p></div>" +
      "</div>" +
      '<div class="row" style="margin-top:18px;justify-content:space-between"><button class="btn small" type="button" data-step="-1"' + (qi === 0 ? " disabled" : "") + '>Previous question</button><button class="btn small" type="button" data-step="1"' + (qi === 5 ? " disabled" : "") + ">Next question</button></div>";
    $$("[data-step]", panel).forEach(function (b) { b.addEventListener("click", function () { go(qi + +b.dataset.step, true); }); });
  }
  function go(i, focus) { qi = Math.max(0, Math.min(5, i)); renderQ(); if (focus) qtabs[qi].focus(); }
  qtabs.forEach(function (t, i) {
    t.addEventListener("click", function () { go(i); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = k === "ArrowRight" ? qi + 1 : k === "ArrowLeft" ? qi - 1 : k === "Home" ? 0 : k === "End" ? 5 : null;
      if (n !== null) { e.preventDefault(); go((n + 6) % 6, true); }
    });
  });
  renderQ();

  /* the recordings, below the comparison */
  panel.insertAdjacentHTML("afterend",
    '<div class="section-head" style="margin-top:48px"><div><p class="kicker">The recordings</p><h3>Interview videos</h3></div><p class="muted">Nothing plays until you press play. The AI videos are still being made by the group.</p></div>' +
    '<div class="three">' +
    "<div>" + B.vtag("human", "HUMAN") + B.media(human, { label: "Interview with the scholarship student" }) + B.placeholder("Captions / transcript not yet provided") + "</div>" +
    "<div>" + B.vtag("ai1", "AI 1") + B.media(ai1v, { label: "AI 1 interview video" }) + "</div>" +
    "<div>" + B.vtag("ai2", "AI 2") + B.media(ai2v, { label: "AI 2 interview video" }) + "</div>" +
    "</div>");

  /* ---------- differences ---------- */
  var d = g.differences;
  $("#diff").innerHTML =
    "<div><h4>" + B.vtag("ai1", "AI 1") + " Biggest differences from the human version</h4><ul>" + d.ai1VsHuman.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
    "<div><h4>" + B.vtag("ai2", "AI 2") + " What changed in the second try</h4><ul>" + d.ai2.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
    "<div><h4>" + B.vtag("human", "HUMAN") + " What only humans could notice</h4><p style=\"font-family:var(--display);font-size:clamp(24px,2.6vw,32px);line-height:1.15;margin:0\">" + esc(d.onlyHumans) + '</p><p class="muted" style="font-size:14px;margin-top:10px">From the group\'s discussion chart.</p></div>';

  /* ---------- magazine article, one paragraph per slide ---------- */
  B.slides($("#mag"), { key: "article", mast: "FIELD NOTES", sub: g.title + " · Written by the Gallery 3 team",
    labels: g.article.labels, paragraphs: g.article.paragraphs, quotes: g.article.quotes, endLabel: "The recommendation", endHref: "#action" });

  /* ---------- action ---------- */
  $("#campaign").innerHTML = '<div class="reco"><div class="mark">' + B.icon.flag + '</div><div><p class="kicker" style="margin-bottom:8px">The group\'s recommendation</p><h3>' + esc(g.recommendation) + "</h3>" +
    "<p>" + esc("Critical and creative writing about sensitive topics depends on one’s cultural background, ethical values and own perspective, conditions the group argues AI cannot meet.") + "</p></div></div>" +
    '<div style="margin-top:18px">' + (g.campaign ? "" : B.placeholder("Anti-stereotyping campaign to be added", " The small, evidence-based campaign from the project brief.")) + "</div>";
})();
