// Meta Pixel events for [tbd]. Loaded right after the base pixel snippet.
// - Lead:            window.tbdLead(source) — called when a form submit succeeds;
//                    `source` is sent as the lead_source attribute
// - TimeOnSite10s:   10 seconds after page load (once per page view)
// - ScrollDepth50:   first time the reader passes 50% of the page (once per page view)
// - ButtonClick:     every button / button-styled link press, plus the homepage and
//                    journal call-to-action links and article cards, with a label
//                    (data-track value, else aria-label, else the card heading, else text)
(function () {
  function fb() { return typeof window.fbq === "function" ? window.fbq : null; }
  function custom(name, params) { var f = fb(); if (f) f("trackCustom", name, params || {}); }

  window.tbdLead = function (source) {
    var f = fb();
    if (f) f("track", "Lead", { lead_source: source || "unknown", page: location.pathname });
  };

  setTimeout(function () { custom("TimeOnSite10s", { page: location.pathname }); }, 10000);

  var scrollDone = false;
  function onScroll() {
    if (scrollDone) return;
    var d = document.documentElement;
    var total = Math.max(d.scrollHeight, document.body.scrollHeight);
    if ((window.pageYOffset + window.innerHeight) / total >= 0.5) {
      scrollDone = true;
      window.removeEventListener("scroll", onScroll);
      custom("ScrollDepth50", { page: location.pathname });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // The homepage and journal redesign (editorial.njk / journal.njk) styles its
  // calls to action with its own classes rather than *btn* / *button* / *cta*,
  // so they are listed here. Navigation and footer links are not tracked.
  // To track any other link, give it a data-track attribute (optionally a label).
  var BTN = [
    'button', '[role="button"]', 'input[type="button"]', 'input[type="submit"]',
    'a[class*="btn"]', 'a[class*="button"]', 'a[class*="cta"]',
    'a.go',                                         // "Read the article", "All entries", "Play today"…
    '.entry h2 a',                                  // homepage featured-article and game titles
    'a.index-item',                                 // article plates on /blog/
    'a.collection-item',                            // article plates on /blog/all/
    'a.next',                                       // "Read next" at the foot of an article
    '.share a',                                     // X / LinkedIn share links
    '[data-track]'
  ].join(", ");

  function labelOf(el) {
    var heading = el.tagName === "A" && el.querySelector("h1, h2, h3");
    var text = el.getAttribute("data-track") || el.getAttribute("aria-label") ||
      (heading && heading.innerText) || el.innerText || el.value || el.id || "";
    return text.replace(/\s+/g, " ").trim().slice(0, 80);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest(BTN);
    if (!el) return;
    custom("ButtonClick", { label: labelOf(el) || "(unlabelled)", page: location.pathname, href: el.getAttribute("href") || undefined });
  }, true);
})();
