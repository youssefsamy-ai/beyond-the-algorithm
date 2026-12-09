/* Illustrations (original flat vector art in the exhibition palette) and light interactions.
   Palette: cream #f7f1e6, navy #1f2547, coral #e8604a, teal #14907f, violet #7b5cff, mustard #f2b23a, AI blue #2b63cf. */
(function () {
  var B = window.BTA, $ = B.$, $$ = B.$$;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SKIN = "#e7a982", SKIN2 = "#d89068";

  /* ---------- hands (local coords: wrist at 0,0, index finger points to +x) ---------- */
  function humanHand() {
    var knit = "";
    for (var x = -180; x < -56; x += 12) knit += "M" + x + " -36 v72 ";
    return '<rect x="-190" y="-40" width="150" height="80" rx="18" fill="#e8604a"/>' +
      '<path d="' + knit + '" stroke="#c94a36" stroke-width="2" opacity=".45"/>' +
      '<rect x="-54" y="-45" width="28" height="90" rx="13" fill="#d4513b"/>' +
      '<path d="M-30 -30 C 0 -37, 30 -35, 46 -24 L 46 26 C 26 35, -8 35, -30 28 Z" fill="' + SKIN + '"/>' +
      '<rect x="30" y="-33" width="92" height="21" rx="10.5" fill="' + SKIN + '"/>' +
      '<rect x="106" y="-30" width="13" height="9" rx="4" fill="#f4cdb0"/>' +
      '<rect x="30" y="-11" width="36" height="15" rx="7.5" fill="' + SKIN2 + '"/>' +
      '<rect x="30" y="3" width="32" height="14" rx="7" fill="' + SKIN2 + '"/>' +
      '<rect x="28" y="15" width="27" height="13" rx="6.5" fill="' + SKIN2 + '"/>' +
      '<path d="M-6 -28 C 8 -44, 30 -46, 48 -38" stroke="' + SKIN + '" stroke-width="15" stroke-linecap="round" fill="none"/>';
  }
  function robotHand() {
    var seg = function (x, w) { return '<rect x="' + x + '" y="-33" width="' + w + '" height="21" rx="8" fill="#eef2f8" stroke="#9fb0cc" stroke-width="2"/>'; };
    return '<rect x="-190" y="-34" width="150" height="68" rx="20" fill="url(#metal)" stroke="#9fb0cc" stroke-width="2"/>' +
      '<path d="M-170 -34 v68 M-120 -34 v68" stroke="#b8c5da" stroke-width="2"/>' +
      '<rect x="-112" y="-5" width="56" height="10" rx="5" fill="#2b63cf" class="led"/>' +
      '<circle cx="-34" cy="0" r="21" fill="#dfe6f1" stroke="#9fb0cc" stroke-width="2"/><circle cx="-34" cy="0" r="7" fill="#2b63cf"/>' +
      '<path d="M-24 -30 C 4 -37, 30 -35, 46 -24 L 46 26 C 26 35, -2 35, -24 28 Z" fill="#eef2f8" stroke="#9fb0cc" stroke-width="2"/>' +
      seg(30, 30) + seg(61, 28) + seg(90, 32) +
      '<circle cx="60.5" cy="-22.5" r="4" fill="#2b63cf"/><circle cx="89.5" cy="-22.5" r="4" fill="#2b63cf"/>' +
      '<circle cx="120" cy="-22.5" r="5" fill="#8fb6ff" class="tip"/>' +
      '<rect x="30" y="-10" width="34" height="15" rx="7" fill="#dfe6f1" stroke="#9fb0cc" stroke-width="2"/>' +
      '<rect x="30" y="4" width="30" height="14" rx="7" fill="#dfe6f1" stroke="#9fb0cc" stroke-width="2"/>' +
      '<rect x="28" y="16" width="26" height="13" rx="6.5" fill="#dfe6f1" stroke="#9fb0cc" stroke-width="2"/>' +
      '<path d="M-2 -28 C 10 -44, 30 -46, 48 -38" stroke="#dfe6f1" stroke-width="15" stroke-linecap="round" fill="none"/>';
  }

  /* ---------- the hero: a human hand and a machine hand meet at a spark ---------- */
  var heroScene = function () {
    var waves = "", wc = ["#e8604a", "#f2b23a", "#f0875c", "#e8604a", "#f2b23a", "#f0875c", "#e8604a"], k, y;
    for (k = 0; k < 7; k++) {
      y = 120 + k * 40;
      waves += '<path class="wv" d="M14 ' + y + " C 110 " + (y - 36) + ", 190 " + (y + 36) + ', 300 240" stroke="' + wc[k] + '" style="animation-delay:-' + (k * .7) + 's"/>';
    }
    var circ = "", cc = ["#14907f", "#2b63cf", "#7b5cff", "#14907f", "#2b63cf", "#7b5cff"];
    for (k = 0; k < 6; k++) {
      y = 110 + k * 52;
      var mid = 360 + k * 14;
      circ += '<path class="ct" d="M300 240 H' + mid + " V" + y + ' H566" stroke="' + cc[k] + '" style="animation-delay:-' + (k * .9) + 's"/><circle cx="566" cy="' + y + '" r="5" fill="' + cc[k] + '"/>';
    }
    var dots = "";
    for (var gx = 440; gx <= 590; gx += 18) for (var gy = 70; gy <= 420; gy += 18) dots += '<circle cx="' + gx + '" cy="' + gy + '" r="1.7"/>';
    var pill = function (x, y, t, warm) {
      var w = t.length * 7.2 + 22;
      return '<g class="pill" transform="translate(' + x + " " + y + ')"><rect width="' + w + '" height="26" rx="13" fill="' + (warm ? "#fff3ea" : "#eef3ff") + '" stroke="' + (warm ? "#f0b49c" : "#b9cbf2") + '"/><text x="11" y="17.5" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="' + (warm ? "#a8431a" : "#2453b8") + '">' + t + "</text></g>";
    };
    return '<svg class="scene" viewBox="0 0 600 480" role="img" aria-labelledby="scene-t"><title id="scene-t">A human hand and a robotic hand reach toward the same spark: lived experience on one side, data on the other.</title>' +
      '<defs><radialGradient id="sp"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#fff1c4"/><stop offset=".5" stop-color="#f2b23a" stop-opacity=".55"/><stop offset="1" stop-color="#f2b23a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9d3e3"/></linearGradient>' +
      '<linearGradient id="halves" x1="0" x2="1"><stop offset="0" stop-color="#fde4d6"/><stop offset=".5" stop-color="#f6efe3"/><stop offset="1" stop-color="#dfe8fb"/></linearGradient></defs>' +
      '<circle cx="300" cy="240" r="226" fill="url(#halves)"/>' +
      '<g fill="#2b63cf" opacity=".22">' + dots + "</g>" +
      '<g fill="none" stroke-width="2.6" stroke-linecap="round" opacity=".8">' + waves + "</g>" +
      '<g fill="none" stroke-width="2.4" stroke-linejoin="round" opacity=".75">' + circ + "</g>" +
      pill(40, 70, "lived experience", 1) + pill(70, 398, "memory", 1) + pill(150, 430, "context", 1) +
      pill(440, 40, "patterns", 0) + pill(470, 430, "data", 0) + pill(386, 400, "probability", 0) +
      '<g class="hh-wrap"><g transform="translate(178 282) rotate(-10)">' + humanHand() + "</g></g>" +
      '<g class="rh-wrap"><g transform="translate(422 282) scale(-1 1) rotate(-10)">' + robotHand() + "</g></g>" +
      '<g class="spark" transform="translate(300 240)"><circle class="ring" r="20" fill="none" stroke="#f2b23a" stroke-width="2"/><circle class="glow" r="62" fill="url(#sp)"/><circle r="6" fill="#fff"/></g>' +
      "</svg>";
  };

  /* ---------- the seam between sections: human waves meet machine dots ---------- */
  function seam() {
    var w = "", d = "", k;
    for (k = 0; k < 3; k++) w += '<path d="M0 ' + (18 + k * 12) + " C 160 " + (4 + k * 12) + ", 320 " + (40 + k * 8) + ", 560 30" + '" stroke="' + ["#e8604a", "#f2b23a", "#f0875c"][k] + '"/>';
    for (var x = 640; x <= 1200; x += 16) for (var y = 12; y <= 48; y += 12) d += '<circle cx="' + x + '" cy="' + y + '" r="' + (((x / 16 + y / 12) % 3) ? 1.6 : 2.6) + '"/>';
    return '<svg viewBox="0 0 1200 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke-width="2" stroke-linecap="round" opacity=".7">' + w + '</g><g fill="#2b63cf" opacity=".35">' + d + '</g><circle cx="600" cy="30" r="14" fill="#f2b23a" opacity=".25"/><circle cx="600" cy="30" r="5" fill="#f2b23a"/></svg>';
  }

  /* ---------- the four steps ---------- */
  var steps = {
    ask: '<rect x="14" y="24" width="32" height="26" rx="9" fill="#2b63cf"/><circle cx="24" cy="36" r="3.5" fill="#fff"/><circle cx="36" cy="36" r="3.5" fill="#fff"/><rect x="24" y="43" width="12" height="2.5" rx="1.2" fill="#bcd0ff"/><path d="M30 24v-6" stroke="#1f2547" stroke-width="2.4"/><circle cx="30" cy="16" r="3" fill="#f2b23a"/><path d="M42 8h14a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-7l-5 4v-4h-2a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#fff" stroke="#1f2547" stroke-width="1.6"/><text x="49" y="21" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1f2547">?</text>',
    discover: '<circle cx="26" cy="20" r="8" fill="#e7a982"/><path d="M18 17a8 8 0 0 1 16 0c-3-3-12-3-16 0z" fill="#1f2547"/><path d="M12 54c0-11 6-18 14-18s14 7 14 18z" fill="#e8604a"/><rect x="44" y="22" width="8" height="15" rx="4" fill="#f2b23a"/><path d="M41 32a7 7 0 0 0 14 0M48 39v8M43 47h10" stroke="#1f2547" stroke-width="2" fill="none" stroke-linecap="round"/>',
    challenge: '<rect x="8" y="22" width="30" height="24" rx="8" fill="#7b5cff"/><circle cx="17" cy="33" r="3.2" fill="#fff"/><circle cx="29" cy="33" r="3.2" fill="#fff"/><path d="M23 22v-6" stroke="#1f2547" stroke-width="2.4"/><circle cx="23" cy="14" r="3" fill="#f2b23a"/><rect x="34" y="18" width="22" height="30" rx="3" fill="#fff" stroke="#1f2547" stroke-width="1.6" transform="rotate(8 45 33)"/><path d="M39 27h12M39 32h10M39 37h8" stroke="#c5c9d9" stroke-width="2" transform="rotate(8 45 33)"/><circle cx="52" cy="46" r="8" fill="#14907f"/><path d="M48 46l3 3 5-6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
    third: '<rect x="12" y="16" width="34" height="40" rx="4" fill="#fff" stroke="#1f2547" stroke-width="1.6"/><path d="M18 28h22M18 34h22M18 40h14" stroke="#c5c9d9" stroke-width="2"/><rect x="17" y="20" width="5" height="5" fill="#2b63cf"/><circle cx="28" cy="22.5" r="2.8" fill="#e8604a"/><rect x="34" y="20" width="4.4" height="4.4" fill="#7b5cff" transform="rotate(45 36 22)"/><path d="M40 52l14-26 5 3-14 26-6 2z" fill="#f2b23a" stroke="#1f2547" stroke-width="1.6" stroke-linejoin="round"/>'
  };
  B.stepIcon = function (id) { return '<svg viewBox="0 0 64 64" aria-hidden="true" class="step-ic">' + (steps[id] || "") + "</svg>"; };

  /* ---------- gallery scenes (viewBox 420 x 300; cards crop to the middle band) ---------- */
  function sceneLetters() {
    var house = function (x, col) {
      return '<g transform="translate(' + x + ' 0)"><path d="M-6 150 L50 104 L106 150 Z" fill="' + col + '"/><rect x="6" y="148" width="88" height="94" fill="' + col + '"/><rect x="20" y="164" width="18" height="16" rx="2" fill="#f7f1e6"/><rect x="62" y="164" width="18" height="16" rx="2" fill="#f7f1e6"/><rect x="40" y="198" width="20" height="44" rx="3" fill="#f7f1e6"/></g>';
    };
    return '<svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="300" fill="#f6efe2"/><circle cx="210" cy="160" r="126" fill="#efe2cb"/><rect y="242" width="420" height="58" fill="#e7d9bf"/>' +
      house(26, "#14907f") + house(294, "#e8604a") +
      '<path d="M78 100 Q210 -6 344 100" fill="none" stroke="#1f2547" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round"/>' +
      '<g class="fly"><g transform="translate(196 34) rotate(12)"><path d="M0 0 L26 5 L0 10 L5 5 Z M8 5 L2 -6 L8 -6 L16 5 Z M8 5 L2 16 L8 16 L16 5 Z" fill="#1f2547"/></g></g>' +
      '<g class="env-f" transform="translate(118 58) rotate(-18)"><rect width="38" height="26" rx="3" fill="#fffaf1" stroke="#c9b89a" stroke-width="1.6"/><path d="M0 0 L19 14 L38 0" fill="none" stroke="#c9b89a" stroke-width="1.6"/><circle cx="19" cy="15" r="4.5" fill="#f2b23a"/></g>' +
      '<g transform="translate(266 60) rotate(14)"><rect width="34" height="23" rx="3" fill="#fffaf1" stroke="#c9b89a" stroke-width="1.6"/><path d="M0 0 L17 12 L34 0" fill="none" stroke="#c9b89a" stroke-width="1.6"/><circle cx="17" cy="13" r="4" fill="#e8604a"/></g>' +
      '<circle cx="176" cy="132" r="9" fill="#14907f"/><circle cx="244" cy="132" r="9" fill="#e8604a"/><path d="M186 132 H234" stroke="#1f2547" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      '<circle cx="210" cy="178" r="14" fill="#e7a982"/><path d="M196 174a14 14 0 0 1 28 0c-6-5-22-5-28 0z" fill="#1f2547"/><rect x="190" y="194" width="40" height="48" rx="16" fill="#7b5cff"/><rect x="232" y="214" width="20" height="26" rx="4" fill="#f2b23a"/><path d="M237 214v-5h10v5" stroke="#1f2547" stroke-width="2" fill="none"/></svg>';
  }
  function sceneListening() {
    var dots = "", pts = [[44, 262], [66, 252], [88, 242], [110, 231], [132, 219], [154, 207], [176, 195], [198, 183], [220, 172], [242, 162], [264, 154]];
    pts.forEach(function (p, i) { dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2" fill="#f2b23a" class="td" style="animation-delay:' + (i * .12) + 's"/>'; });
    var arches = "";
    for (var a = 0; a < 4; a++) arches += '<path d="M' + (290 + a * 30) + ' 200 V120 a12 12 0 0 1 24 0 V200 Z" fill="#e8604a"/>';
    return '<svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="300" fill="#eef6f2"/><circle cx="230" cy="150" r="126" fill="#dcefe8"/><rect y="236" width="420" height="64" fill="#d7e8e0"/>' +
      '<rect x="280" y="98" width="136" height="16" rx="3" fill="#1f2547"/>' + arches + '<rect x="280" y="198" width="136" height="12" fill="#c94a36"/>' +
      '<path d="M20 290 C 110 250, 170 200, 290 150" fill="none" stroke="#fffaf1" stroke-width="34" stroke-linecap="round"/>' + dots +
      '<g class="six"><circle cx="276" cy="150" r="14" fill="#14907f"/><text x="276" y="155.5" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="15" fill="#fff">6</text></g>' +
      '<g transform="translate(222 92) rotate(-4)"><rect x="0" y="0" width="44" height="30" rx="3" fill="#7b5cff"/><path d="M6 30 v26 M38 30 v26" stroke="#1f2547" stroke-width="3"/><text x="22" y="20" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="#fff">!</text></g>' +
      '<g class="rings" fill="none" stroke="#14907f" stroke-width="2.4" stroke-linecap="round"><path d="M138 120 a22 22 0 0 1 0 30" opacity=".9"/><path d="M146 112 a34 34 0 0 1 0 46" opacity=".6"/><path d="M154 104 a46 46 0 0 1 0 62" opacity=".35"/></g>' +
      '<circle cx="118" cy="135" r="13" fill="#b9805c"/><path d="M105 131a13 13 0 0 1 26 0c-5-4-21-4-26 0z" fill="#1f2547"/><rect x="104" y="150" width="30" height="46" rx="13" fill="#1f2547"/><path d="M110 196 l-6 34 M128 196 l6 34" stroke="#1f2547" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M132 170 L170 232" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M164 222 L170 232" stroke="#e8604a" stroke-width="4" stroke-linecap="round"/><circle cx="131" cy="169" r="5" fill="#b9805c"/></svg>';
  }
  function sceneLabelCard() {
    var star = function (x, y, s) { return '<path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" fill="#f2b23a"/>'; };
    return '<svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="420" height="300" fill="#fbf4e4"/><circle cx="210" cy="156" r="122" fill="#f3e5c6"/><rect y="244" width="420" height="56" fill="#ecdcb8"/>' +
      '<rect x="128" y="218" width="164" height="26" rx="5" fill="#14907f"/><rect x="138" y="194" width="146" height="25" rx="5" fill="#1f2547"/><rect x="124" y="170" width="170" height="25" rx="5" fill="#7b5cff"/><path d="M140 206h120M136 182h120" stroke="#ffffff55" stroke-width="2"/>' +
      '<path d="M158 150 q52 26 104 0 v22 q-52 22 -104 0z" fill="#2e3566"/><path d="M210 92 L306 126 L210 160 L114 126 Z" fill="#1f2547"/><circle cx="210" cy="126" r="5" fill="#f2b23a"/>' +
      '<path class="tassel" d="M210 126 C 250 130, 268 150, 272 176" stroke="#f2b23a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<g class="tag" transform="translate(272 176) rotate(16)"><path d="M-14 0 H14 V44 H-14 Z" fill="#e8604a" transform="translate(0 6)"/><path d="M-14 6 L0 -8 L14 6 Z" fill="#e8604a"/><circle cx="0" cy="4" r="3.5" fill="#fbf4e4"/><path d="M-8 22h16M-8 30h16M-8 38h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>' +
      star(96, 92, 1.3) + star(330, 74, 1) + star(342, 196, .9) + star(70, 196, .8) + "</svg>";
  }
  function sceneMirror() {
    return '<svg viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f8fb"/><stop offset=".45" stop-color="#cfd8e4"/><stop offset=".7" stop-color="#eef2f7"/><stop offset="1" stop-color="#b8c3d3"/></linearGradient></defs>' +
      '<circle cx="200" cy="210" r="180" fill="#f8e7bd"/>' +
      '<rect x="70" y="20" width="260" height="360" rx="130" fill="#d9b46a"/><rect x="84" y="34" width="232" height="332" rx="116" fill="url(#mg)"/>' +
      '<path class="glint" d="M150 60 L110 330 M210 50 L170 350" stroke="#ffffffcc" stroke-width="16"/>' +
      '<g fill="#8592a8" opacity=".55"><circle cx="200" cy="196" r="36"/><path d="M128 340 q72-130 144 0z"/></g>' +
      '<g class="lb l1" transform="translate(96 110) rotate(-7)"><rect width="140" height="34" rx="3" fill="#f2b23a"/><text x="12" y="23" font-family="JetBrains Mono,monospace" font-weight="700" font-size="15" fill="#1f2547">“SO DIFFERENT”</text></g>' +
      '<g class="lb l2" transform="translate(214 186) rotate(6)"><rect width="108" height="34" rx="3" fill="#f2b23a"/><text x="12" y="23" font-family="JetBrains Mono,monospace" font-weight="700" font-size="15" fill="#1f2547">US vs THEM</text></g>' +
      '<g transform="translate(118 262) rotate(-3)"><rect width="140" height="34" rx="17" fill="#fffaf1" stroke="#1f2547" stroke-dasharray="5 4"/><text x="70" y="23" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="17" fill="#1f2547">a person</text></g></svg>';
  }
  var scenes = { letters: sceneLetters, listening: sceneListening, label: sceneLabelCard, "letters-hero": sceneLetters, "listening-hero": sceneListening, "label-hero": sceneMirror, hero: heroScene };
  B.art = function (motif) { return (scenes[motif] || sceneLetters)(); };

  /* ---------- fill [data-art] slots and add seams ---------- */
  $$("[data-art]").forEach(function (el) { el.innerHTML = B.art(el.getAttribute("data-art")); });
  var secs = $$("main > section.band");
  secs.forEach(function (s, i) {
    if (i > 0 && i % 2 === 0) { var d = document.createElement("div"); d.className = "seam"; d.setAttribute("aria-hidden", "true"); d.innerHTML = seam(); s.parentNode.insertBefore(d, s); }
    if (i % 2 === 1) s.classList.add("tint");
  });

  /* ---------- scroll progress ---------- */
  var bar = document.createElement("div");
  bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i>";
  var header = $(".site-header"); if (header) header.appendChild(bar);
  var fill = bar.firstChild, ticking = false;
  function prog() { var h = document.documentElement, max = h.scrollHeight - innerHeight; fill.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")"; ticking = false; }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(prog); } }, { passive: true });
  prog();

  if (reduce) return;

  /* ---------- hero: hands follow the pointer and reach for the spark ---------- */
  var stage = $(".hero-stage");
  if (stage) {
    var hh = $(".hh-wrap", stage), rh = $(".rh-wrap", stage), spark = $(".spark .glow", stage);
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      var near = Math.max(0, 1 - Math.hypot(px, py) * 2.2);
      stage.classList.add("live");
      hh.style.transform = "translate(" + (-18 + near * 16 + px * 6) + "px," + (py * 10) + "px)";
      rh.style.transform = "translate(" + (18 - near * 16 + px * 6) + "px," + (py * 10) + "px)";
      spark.style.transform = "scale(" + (0.8 + near * .7) + ")";
    });
    stage.addEventListener("pointerleave", function () { stage.classList.remove("live"); hh.style.transform = rh.style.transform = spark.style.transform = ""; });
    stage.addEventListener("click", function () { stage.classList.remove("burst"); void stage.offsetWidth; stage.classList.add("burst"); });
  }

  /* ---------- gentle tilt on gallery cards ---------- */
  document.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".gcard");
    $$(".gcard.tilt").forEach(function (x) { if (x !== c) { x.classList.remove("tilt"); x.style.transform = ""; } });
    if (!c || e.pointerType === "touch") return;
    var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    c.classList.add("tilt");
    c.style.transform = "perspective(900px) rotateX(" + (-py * 5) + "deg) rotateY(" + (px * 6) + "deg) translateY(-4px)";
  }, { passive: true });
})();
