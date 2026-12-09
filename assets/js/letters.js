/* Letters Between Two Worlds: the Wall of Unopened Letters. */
(function () {
  var B = window.BTA, esc = B.esc, $ = B.$, $$ = B.$$, g = B.current, slug = g.slug;
  var seals = { ai1: "#2f5fb8", human: "#c4553f", ai2: "#6a4cc2", third: "#8a6a1c" };
  var opened = B.store.get("letters:opened", {});

  $("#envelopes").innerHTML = g.letters.map(function (l) {
    return '<button class="env' + (opened[l.id] ? " opened" : "") + '" type="button" data-id="' + l.id + '" aria-expanded="false" aria-controls="letter">' +
      '<svg class="flap" viewBox="0 0 300 210" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 L150 110 L300 0" fill="#dccfb6" stroke="#b9ab92" stroke-width="2"/><path d="M0 210 L120 95 M300 210 L180 95" stroke="#cdbfa6" stroke-width="2"/></svg>' +
      '<span class="seal" style="background:' + seals[l.id] + '" aria-hidden="true">' + esc(l.label.replace("Third Voice", "3V")) + "</span>" +
      '<span class="addr"><span><b>' + esc(l.title) + "</b><small>" + (opened[l.id] ? "Opened · open again" : "Sealed · open") + "</small></span>" + B.vtag(l.third ? "third" : l.id, l.label.toUpperCase()) + "</span></button>";
  }).join("");

  var box = $("#letter"), envs = $$(".env");
  function open(id, btn) {
    var l = g.letters.find(function (x) { return x.id === id; });
    envs.forEach(function (e) { e.setAttribute("aria-expanded", e.dataset.id === id); });
    opened[id] = true; B.store.set("letters:opened", opened);
    btn.classList.add("opened"); btn.querySelector("small").textContent = "Opened · open again";
    var a = l.mediaId ? B.asset(slug, l.mediaId) : null, html;
    if (l.third) {
      html = "<p>The group's commentary compares both AI drafts with Rani's podcast. Its central finding:</p>" +
        '<p style="font-family:var(--display);font-size:clamp(21px,2.4vw,28px);line-height:1.3">“' + esc("Even when AI shared specific details, its description of diaspora students was so general that it could fit in any country or any university.") + "”</p>" +
        '<a class="btn primary" href="#third">Read the full commentary</a>';
    } else {
      var photo = "";
      if (l.photoId) {
        var p = B.asset(slug, l.photoId);
        if (p && p.driveId && p.consent !== false) photo = '<figure class="photo"><img alt="Photo of Rani from the group\'s project folder" loading="lazy" src="https://drive.google.com/thumbnail?id=' + esc(p.driveId) + '&sz=w800" onerror="this.closest(\'figure\').outerHTML=\'<p class=&quot;ph&quot;>Photo available in the project\\\'s Drive folder (not publicly shared).</p>\'"><figcaption>Rani</figcaption></figure>';
      }
      html = '<div class="grid2"><div><p style="font-family:var(--serif);font-size:17px">' + esc(l.note) + "</p>" + B.media(a, { label: l.title }) +
        '<p class="aside-title" style="margin-top:22px;font:700 13px var(--sans);color:var(--paper-muted)">Details the group noted in this recording</p><ul class="ex">' + l.excerpts.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        '<div style="margin-top:18px">' + B.placeholder("Transcript not yet provided", " The group can add one in assets/data/driveAssets.js (" + l.mediaId + " → transcript).") + "</div></div>" +
        "<div>" + (photo || "") + (l.id !== "human" ? '<p class="hand" style="margin-top:0">' + (l.id === "ai1" ? "written before listening" : "written after the facts") + "</p>" : "") + "</div></div>";
    }
    box.innerHTML = '<article class="letter on-paper" aria-labelledby="letter-h"><button class="btn small close" type="button" style="color:var(--paper-ink);border-color:#b9ae9a">Close letter</button>' +
      B.vtag(l.third ? "third" : l.id, l.label.toUpperCase()) + '<h3 id="letter-h" tabindex="-1" style="margin-top:14px">' + esc(l.title) + "</h3>" + html + "</article>";
    $(".close", box).addEventListener("click", function () { box.innerHTML = ""; btn.setAttribute("aria-expanded", "false"); btn.focus(); });
    $("#letter-h").focus();
  }
  envs.forEach(function (e) { e.addEventListener("click", function () { if (e.getAttribute("aria-expanded") === "true") { box.innerHTML = ""; e.setAttribute("aria-expanded", "false"); return; } open(e.dataset.id, e); }); });

  /* the students' commentary */
  var tv = g.thirdVoice;
  $("#essay").innerHTML = '<article class="essay fold on-paper" id="essay-body"><p class="by">' + B.vtag("third", "THIRD VOICE") + " Written by the Gallery 1 team</p><h3>" + esc(tv.heading) + "</h3>" +
    tv.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '</article><div class="row" style="margin-top:16px"><button class="btn" type="button" id="essay-toggle" aria-expanded="false" aria-controls="essay-body">Read the full analysis</button></div>';
  $("#essay-toggle").addEventListener("click", function () {
    var e = $("#essay-body"), o = e.classList.toggle("fold");
    this.setAttribute("aria-expanded", !o); this.textContent = o ? "Read the full analysis" : "Show less";
  });

  /* action */
  $("#proposal").innerHTML = '<div class="reco"><div class="mark">' + B.icon.flag + '</div><div><p class="kicker" style="margin-bottom:8px">Planned action</p><h3>' + esc(g.recommendationPlan) + "</h3>" +
    (g.recommendation ? "<p>" + esc(g.recommendation) + "</p>" : B.placeholder("Bilingual proposal to be added", " When the team adds its English and Arabic proposal to the Drive folder, paste both versions into assets/data/galleries.js (recommendation).")) + "</div></div>";
})();
