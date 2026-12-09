(function () {
  var B = window.BTA, E = B.exhibition, esc = B.esc, $ = B.$, $$ = B.$$;

  $("#intro").innerHTML = E.intro.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  $("#vision").textContent = E.vision;
  $("#central").textContent = E.centralQuestion;
  $("#scope").textContent = E.scopeNote;
  $("#voices-note").innerHTML = "<b>Two attempts, not two people.</b> " + esc(E.voicesNote);
  $("#caveat").innerHTML = B.icon.info.replace("<svg", '<svg width="18" height="18" style="flex:none;margin-top:3px"') + "<span>" + esc(E.questionsCaveat) + "</span>";

  /* timeline */
  var tl = $("#timeline"), panel = $("#step-panel"), cur = 0;
  tl.innerHTML = E.process.map(function (p, i) {
    return '<li role="presentation"><button class="step-btn" role="tab" id="step-' + p.id + '" aria-controls="step-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '"><span class="num">' + B.stepIcon(p.id) + '<em>' + p.n + '</em></span><span class="t">' + esc(p.title) + '</span><span class="s">' + esc(p.short) + "</span></button></li>";
  }).join("");
  var steps = $$(".step-btn", tl);
  function showStep(i) {
    cur = i;
    steps.forEach(function (s, k) { s.setAttribute("aria-selected", k === i); s.tabIndex = k === i ? 0 : -1; });
    var p = E.process[i];
    panel.setAttribute("aria-labelledby", "step-" + p.id);
    panel.innerHTML = '<span class="big" aria-hidden="true">0' + p.n + "</span><div><h3>Step " + p.n + ": " + esc(p.title) + "</h3><p>" + esc(p.long) + "</p></div>";
  }
  steps.forEach(function (s, i) {
    s.addEventListener("click", function () { showStep(i); });
    s.addEventListener("keydown", function (e) {
      var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (n) { e.preventDefault(); var k = (cur + n + steps.length) % steps.length; showStep(k); steps[k].focus(); }
    });
  });
  showStep(0);

  /* before / after evidence (The Listening Room, the gallery with complete evidence) */
  B.beforeAfter($("#ba"),
    '<p><span class="vtag ai1">AI 1</span></p><p>The Listening Room team asked ChatGPT to play a student with <b>only her profile</b>: an Egyptian, visually impaired, third-year student in her major. No interview, no research.</p>',
    '<p><span class="vtag ai2">AI 2</span></p><p>The team repeated the same 13 questions after giving it <b>the facts from their interview and the findings of their research</b>. Its answers became more specific, yet it still reversed her view of the guiding lines and borrowed other students’ problems as hers.</p>');

  /* gallery cards */
  $("#cards").innerHTML = B.galleries.map(B.galleryCard).join("");

  /* voices */
  var vl = $("#vlist"), vd = $("#vdetail"), vcur = 1;
  var col = { ai1: "var(--ai1)", human: "var(--human)", ai2: "var(--ai2)" };
  vl.innerHTML = E.voices.map(function (v, i) {
    return '<button class="vbtn" role="tab" id="v-' + v.id + '" aria-controls="vdetail" style="--sel:' + col[v.id] + '">' + B.vtag(v.id, v.label) + '<span class="n">' + esc(v.name) + '</span><span class="w">' + esc(v.when) + "</span></button>";
  }).join("");
  var vbs = $$(".vbtn", vl);
  function showVoice(i) {
    vcur = i;
    vbs.forEach(function (b, k) { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
    var v = E.voices[i], cls = { ai1: "voice-ai1", human: "voice-human", ai2: "voice-ai2" }[v.id];
    vd.setAttribute("aria-labelledby", "v-" + v.id);
    vd.innerHTML = '<div class="' + cls + (v.id === "human" ? " on-paper" : "") + '" style="padding:clamp(22px,3vw,34px)">' + B.vtag(v.id, v.label) +
      '<h3 style="margin-top:16px">' + esc(v.name) + '</h3><p class="when" style="' + (v.id === "human" ? "color:var(--paper-muted)" : "") + '">' + esc(v.when) + '</p><p class="what">' + esc(v.what) + "</p></div>";
  }
  vbs.forEach(function (b, i) {
    b.addEventListener("click", function () { showVoice(i); });
    b.addEventListener("keydown", function (e) {
      var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (n) { e.preventDefault(); var k = (vcur + n + 3) % 3; showVoice(k); vbs[k].focus(); }
    });
  });
  showVoice(0);

  /* research questions */
  $("#acc").innerHTML = E.questions.map(function (q, i) {
    return '<details><summary><span class="q-n">Q' + (i + 1) + "</span><span>" + esc(q.q) + '</span><span class="i" aria-hidden="true">' + B.icon.plus + "</span></summary><p>" + esc(q.a) + "</p></details>";
  }).join("");
  /* "Who said it?": three descriptions of the same guiding lines (The Listening Room gallery) */
  var who = [
    { id: "human", q: "point number 6 is exactly in front of the main gate of the library.", note: "The real student. She uses the guiding lines to find her way." },
    { id: "ai2", q: "They actually confuse me… they’re just patterns on the ground", note: "AI 2, after it was given the facts. It still reversed her view of the lines." },
    { id: "ai1", q: "the lines on the ground don’t really help me because I can’t rely on visual cues", note: "AI 1, before any research. It guessed the lines were useless to her." }
  ];
  var wc = $("#who-cards");
  if (wc) {
    wc.innerHTML = who.map(function (w, i) {
      return '<button type="button" class="who-card" aria-expanded="false" aria-controls="who-a' + i + '" data-v="' + w.id + '">' +
        '<span class="who-n" aria-hidden="true">0' + (i + 1) + '</span><span class="who-q">“' + esc(w.q) + '”</span>' +
        '<span class="who-hint">Who said this? <b>Turn over</b></span>' +
        '<span class="who-a" id="who-a' + i + '" aria-live="polite"></span></button>';
    }).join("");
    $$(".who-card", wc).forEach(function (b, i) {
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", open);
        $(".who-a", b).innerHTML = open ? B.vtag(who[i].id) + "<span>" + esc(who[i].note) + "</span>" : "";
      });
    });
  }
})();
