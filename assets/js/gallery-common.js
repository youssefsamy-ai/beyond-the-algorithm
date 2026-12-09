/* Fills the parts every gallery page shares. Page-specific scripts run after. */
(function () {
  var B = window.BTA, esc = B.esc, $ = B.$;
  var slug = document.body.getAttribute("data-page");
  var g = B.gallery(slug);
  B.current = g;
  document.title = g.title + " · Beyond the Algorithm";

  function fill(name, html) { var el = $('[data-fill="' + name + '"]'); if (el) el.innerHTML = html; return el; }

  fill("crumbs", '<a href="' + B.root + '">Beyond the Algorithm</a> <span aria-hidden="true">/</span> <span>' + esc(g.title) + "</span>");
  fill("topic", esc(g.topic));
  fill("title", esc(g.title));
  fill("hero", esc(g.hero));
  fill("facts", "<div>Installation<b>" + esc(g.installation) + "</b></div><div>Final product<b>" + esc(g.product) + "</b></div>");
  fill("issue", g.issue.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
  fill("prompts", B.promptPair(g));
  fill("process", B.processList(g));
  fill("sources", B.sourcesList(g));
  fill("credits", esc(g.credits) + (B.driveLink(slug) ? " · " + B.driveLink(slug) : ""));
  fill("consent", B.consentNote());

  var lens = $('[data-fill="lenses"]'); if (lens) B.lensComparison(lens, g);
  var refl = $('[data-fill="reflection"]'); if (refl) B.reflection(refl, g);
  var cont = $('[data-fill="continue"]'); if (cont) B.continueCards(cont, slug);
})();
