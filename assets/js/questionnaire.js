/* "What shaped your judgment?" — multi-step, review before submit, skippable.
   Without an approved endpoint (BTA.surveyConfig.endpoint), answers stay in
   this browser's sessionStorage and are never sent anywhere. */
(function () {
  var B = window.BTA, esc = B.esc, $ = B.$, $$ = B.$$;
  var el = $("#survey"); if (!el) return;
  var endpoint = (B.surveyConfig && B.surveyConfig.endpoint) || "";

  var Q = [
    { id: "convincing", type: "radio", text: "Which version did you find most convincing overall?", opts: ["Human", "AI 1", "AI 2", "A combination", "I am not sure"] },
    { id: "influence", type: "check", text: "What influenced your choice most?", hint: "Choose as many as apply.", opts: ["Specific personal details", "Consistency with the interview / transcript", "Supporting research or evidence", "Emotional expression", "Confidence and fluency", "Balanced representation of the person's experience", "Practical details or examples", "Other"] },
    { id: "trust", type: "radio", text: "What mattered most when deciding whether to trust a version?", opts: ["Accuracy", "Firsthand experience", "Supporting evidence", "Specificity", "Balanced perspective", "Other"] },
    { id: "changed", type: "radio", text: "Did your judgment change after listening to all three versions?", opts: ["Yes, significantly", "Yes, slightly", "No", "I am not sure"] },
    { id: "reconsider", type: "text", text: "In one or two sentences, what did this experiment make you reconsider?", hint: "Optional." },
    { id: "principle", type: "text", text: "What is one principle you will apply when reading AI-generated accounts of people?", hint: "Optional." }
  ];
  var KEY = "bta-survey";
  function load() { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} }
  var ans = load(), step = 0, mode = ans.__done ? "done" : "intro";

  var privacy = endpoint
    ? "Your answers will be sent to the project team's survey service when you press Submit. No name, email or student ID is asked for, but the service may record technical details such as the time and your network address."
    : "Your answers are not sent to the project team or anyone else. They are kept only in this browser tab and disappear when you close it. No name, email or student ID is asked for.";

  function top(extra) {
    return '<div class="survey-top"><div><p class="kicker" style="margin-bottom:6px">Visitor questionnaire</p><h2 id="sv-h" tabindex="-1">What shaped your judgment?</h2></div>' + (extra || "") + "</div>";
  }
  function answered(q) { var v = ans[q.id]; return q.type === "check" ? v && v.length : !!v; }
  function count() { return Q.filter(answered).length; }
  function fmtAns(q) {
    var v = ans[q.id];
    if (q.type === "check") { if (!v || !v.length) return "Not answered"; return v.map(function (x) { return x === "Other" && ans[q.id + "_other"] ? "Other: " + ans[q.id + "_other"] : x; }).join(", "); }
    if (v === "Other" && ans[q.id + "_other"]) return "Other: " + ans[q.id + "_other"];
    return v || (q.type === "text" ? "Left blank" : "Not answered");
  }

  function render(focus) {
    if (mode === "intro") {
      el.innerHTML = top() + '<div class="survey-body"><p class="lede" style="margin-bottom:18px">There is no single answer we expect you to choose. Tell us what influenced your judgment.</p><p class="privacy">' + B.icon.info + "<span>" + esc(privacy) + '</span></p></div><div class="survey-nav"><button class="btn" type="button" data-a="skip">Skip questionnaire</button><button class="btn primary" type="button" data-a="start">Start · 6 short questions</button></div>';
    } else if (mode === "q") {
      var q = Q[step], name = "sv-" + q.id, v = ans[q.id];
      var body;
      if (q.type === "text") {
        body = '<label class="sr" for="' + name + '">' + esc(q.text) + '</label><textarea id="' + name + '" maxlength="600">' + esc(v || "") + "</textarea>";
      } else {
        body = '<div class="opts">' + q.opts.map(function (o, i) {
          var checked = q.type === "check" ? (v || []).indexOf(o) > -1 : v === o;
          return '<label><input type="' + (q.type === "check" ? "checkbox" : "radio") + '" name="' + name + '" value="' + esc(o) + '"' + (checked ? " checked" : "") + "> " + esc(o) + "</label>";
        }).join("") + "</div>";
        if (q.opts.indexOf("Other") > -1) body += '<label class="sr" for="' + name + '-other">Other (describe)</label><input type="text" class="other" id="' + name + '-other" placeholder="If you chose Other, describe it (optional)" value="' + esc(ans[q.id + "_other"] || "") + '">';
      }
      var pct = Math.round(count() / Q.length * 100);
      el.innerHTML = top('<div><span style="font-size:14px" class="muted">Question ' + (step + 1) + " of " + Q.length + " · " + count() + ' answered</span><div class="bar" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="' + Q.length + '" aria-valuenow="' + count() + '"><i style="width:' + pct + '%"></i></div></div>') +
        '<div class="survey-body"><fieldset><legend id="sv-leg" tabindex="-1">' + esc(q.text) + "</legend>" + (q.hint ? '<p class="hintline">' + esc(q.hint) + "</p>" : '<p class="hintline">Choose one.</p>') + body + "</fieldset></div>" +
        '<div class="survey-nav"><div class="row"><button class="btn" type="button" data-a="back"' + (step === 0 ? " disabled" : "") + '>Back</button><button class="btn" type="button" data-a="skip">Skip questionnaire</button></div><button class="btn primary" type="button" data-a="next">' + (step === Q.length - 1 ? "Review answers" : "Next question") + "</button></div>";
      $$("input,textarea", el).forEach(function (inp) {
        inp.addEventListener("input", collect); inp.addEventListener("change", collect);
      });
    } else if (mode === "review") {
      el.innerHTML = top() + '<div class="survey-body review"><p class="muted">Check your answers. Use Edit to change one.</p><dl>' + Q.map(function (q, i) {
        return "<div><dt>" + esc(q.text) + "</dt><dd>" + esc(fmtAns(q)) + ' <button class="btn small" type="button" data-edit="' + i + '">Edit</button></dd></div>';
      }).join("") + '</dl><p class="privacy" style="margin-top:22px">' + B.icon.info + "<span>" + esc(privacy) + '</span></p></div><div class="survey-nav"><button class="btn" type="button" data-a="skip">Skip questionnaire</button><button class="btn primary" type="button" data-a="submit">' + (endpoint ? "Submit answers" : "Finish") + "</button></div>";
    } else {
      var skipped = ans.__skipped;
      el.innerHTML = top() + '<div class="survey-body"><h3>' + (skipped ? "No problem." : "Thank you.") + "</h3><p class=\"lede\">" +
        (skipped ? "You skipped the questionnaire. Nothing was recorded." : endpoint && ans.__sent ? "Your answers were sent to the project team." : endpoint && ans.__sendFailed ? "We could not reach the survey service, so nothing was sent. Your answers stay only in this browser tab." : "Your answers were not sent anywhere. They stay only in this browser tab, for you.") +
        '</p><p class="muted">Would you like to explore another gallery?</p><div class="row"><a class="btn primary" href="../letters-between-two-worlds/">Letters Between Two Worlds</a><a class="btn primary" href="../beyond-the-label/">Beyond the Label</a><button class="btn" type="button" data-a="restart">' + (skipped ? "Answer it after all" : "Start over") + "</button></div></div>";
    }
    $$("[data-a]", el).forEach(function (b) { b.addEventListener("click", function () { act(b.dataset.a); }); });
    $$("[data-edit]", el).forEach(function (b) { b.addEventListener("click", function () { step = +b.dataset.edit; mode = "q"; render(true); }); });
    if (focus) { var f = $("#sv-leg", el) || $("#sv-h", el); if (f) f.focus(); }
  }

  function collect() {
    var q = Q[step], name = "sv-" + q.id;
    if (q.type === "text") ans[q.id] = $("#" + name).value.trim();
    else if (q.type === "check") ans[q.id] = $$('input[name="' + name + '"]:checked', el).map(function (i) { return i.value; });
    else { var c = $('input[name="' + name + '"]:checked', el); ans[q.id] = c ? c.value : ""; }
    var o = $("#" + name + "-other"); if (o) ans[q.id + "_other"] = o.value.trim();
    save();
    var bar = $(".bar", el); if (bar) { bar.setAttribute("aria-valuenow", count()); bar.firstChild.style.width = Math.round(count() / Q.length * 100) + "%"; }
  }

  function act(a) {
    if (a === "start") { mode = "q"; step = 0; render(true); }
    else if (a === "next") { collect(); if (step < Q.length - 1) { step++; } else mode = "review"; render(true); }
    else if (a === "back") { collect(); step = Math.max(0, step - 1); render(true); }
    else if (a === "skip") { ans = { __done: true, __skipped: true }; save(); mode = "done"; render(true); }
    else if (a === "restart") { ans = {}; save(); mode = "intro"; step = 0; render(true); }
    else if (a === "submit") {
      ans.__done = true; save();
      if (!endpoint) { mode = "done"; render(true); return; }
      var payload = {}; Q.forEach(function (q) { payload[q.id] = ans[q.id] || ""; if (ans[q.id + "_other"]) payload[q.id + "_other"] = ans[q.id + "_other"]; });
      fetch(endpoint, { method: B.surveyConfig.method || "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw 0; ans.__sent = true; })
        .catch(function () { ans.__sendFailed = true; })
        .then(function () { save(); mode = "done"; render(true); });
    }
  }
  render(false);
})();
