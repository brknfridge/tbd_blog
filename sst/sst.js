/* SST — shared helpers for the three games: the how-to-play sheet, the result
   sheet, clipboard sharing, saved results and analytics. Plain ES5 so it runs
   on any phone browser without a build step. */
(function () {
  "use strict";

  var SST = {};

  /* ---- Storage: every read and write is guarded (private mode, blocked storage). ---- */
  var PREFIX = "sst:";
  SST.load = function (key) {
    try { var v = localStorage.getItem(PREFIX + key); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  };
  SST.save = function (key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) {}
  };
  SST.clear = function (key) {
    try { localStorage.removeItem(PREFIX + key); } catch (e) {}
  };

  /* A puzzle's saved result is keyed on its content, so swapping in a new
     word / grid / product set starts everyone fresh automatically. */
  SST.fingerprint = function (obj) {
    var s = JSON.stringify(obj), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  };

  /* ---- Share link: whatever host the game is served from (tbdonline.in/sst or the sst. subdomain). ---- */
  SST.shareUrl = function (game) {
    var host = location.hostname;
    if (/^sst\./.test(host)) return host + "/" + game + "/";
    if (/tbdonline\.in$/.test(host) || /vercel\.app$/.test(host)) return "tbdonline.in/sst/" + game + "/";
    return "tbdonline.in/sst/" + game + "/";
  };

  SST.track = function (name, params) {
    try { if (typeof gtag === "function") gtag("event", name, params || {}); } catch (e) {}
  };

  SST.copy = function (text, onDone) {
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      onDone(ok);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { onDone(true); }, fallback);
    } else fallback();
  };

  /* ---- Sheets ---- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function openSheet(build, opts) {
    opts = opts || {};
    var overlay = el("div", "sst-overlay");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    var modal = el("div", "sst-modal");
    overlay.appendChild(modal);
    build(modal, close);
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    SST.modalOpen = true;
    var first = modal.querySelector("button");
    if (first) try { first.focus({ preventScroll: true }); } catch (e) {}
    if (opts.dismissable) {
      overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    }
    function close() {
      if (!overlay.parentNode) return;
      overlay.parentNode.removeChild(overlay);
      document.body.style.overflow = "";
      SST.modalOpen = false;
      if (opts.onClose) opts.onClose();
    }
    return close;
  }

  /* How to play. cfg: { game, title, eyebrow, steps[], meaning, scoring, startLabel, onStart } */
  SST.howTo = function (cfg) {
    return openSheet(function (m, close) {
      m.appendChild(el("span", "tbd-eyebrow", cfg.eyebrow || "How to play"));
      var h = el("h2", "tbd-display", cfg.title);
      m.appendChild(h);
      if (cfg.intro) m.appendChild(el("p", null, cfg.intro));
      var ol = el("ol", "sst-steps");
      cfg.steps.forEach(function (s) { ol.appendChild(el("li", null, s)); });
      m.appendChild(ol);
      if (cfg.meaning) {
        var box = el("div", "sst-meaning");
        box.appendChild(el("span", "tbd-label", "What it means"));
        box.appendChild(el("p", null, cfg.meaning));
        m.appendChild(box);
      }
      if (cfg.scoring) {
        var sl = el("div", "sst-scoreline");
        sl.appendChild(el("span", null, "Your score"));
        sl.appendChild(el("strong", null, cfg.scoring));
        m.appendChild(sl);
      }
      var btn = el("button", "tbd-btn", "");
      btn.type = "button";
      btn.innerHTML = (cfg.startLabel || "Start") + ' <span aria-hidden="true">&rarr;</span>';
      btn.addEventListener("click", close);
      m.appendChild(btn);
    }, { dismissable: !!cfg.dismissable, onClose: cfg.onStart });
  };

  /* Result sheet. cfg: { eyebrow, title, metricLabel, metric, metricTone, body, shareText, game, onShare } */
  SST.result = function (cfg) {
    return openSheet(function (m, close) {
      m.appendChild(el("span", "tbd-eyebrow", cfg.eyebrow));
      m.appendChild(el("h2", "tbd-display", cfg.title));
      var met = el("div", "tbd-metric");
      met.appendChild(el("span", "tbd-metric__label", cfg.metricLabel));
      met.appendChild(el("span", "tbd-metric__value" + (cfg.metricTone ? " tbd-metric__value--" + cfg.metricTone : ""), cfg.metric));
      m.appendChild(met);
      if (cfg.body) { var p = el("p"); p.innerHTML = cfg.body; m.appendChild(p); }
      if (cfg.extra) m.appendChild(cfg.extra);

      var copyBtn = el("button", "tbd-btn"); copyBtn.type = "button";
      copyBtn.innerHTML = 'Copy for WhatsApp <span aria-hidden="true">&rarr;</span>';
      var msg = el("p", "sst-copymsg"); msg.setAttribute("role", "status");
      var pre = el("pre", "sst-preview"); pre.hidden = true;
      copyBtn.addEventListener("click", function () {
        pre.textContent = cfg.shareText; pre.hidden = false;
        try { pre.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
        SST.copy(cfg.shareText, function (ok) {
          msg.textContent = ok ? "Copied. Paste it in the team group." : "Copy blocked. Long-press the text below.";
        });
        SST.track("sst_share", { game: cfg.game });
      });
      m.appendChild(copyBtn);

      var home = el("a", "tbd-btn tbd-btn--ghost"); home.href = "../";
      home.innerHTML = 'All SST games <span aria-hidden="true">&rarr;</span>';
      m.appendChild(home);
      var shut = el("button", "tbd-btn tbd-btn--ghost", "Back to the board"); shut.type = "button";
      shut.addEventListener("click", close);
      m.appendChild(shut);
      m.appendChild(msg);
      m.appendChild(pre);
    }, { dismissable: true });
  };

  SST.formatTime = function (ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    return m + ":" + String(s % 60).padStart(2, "0");
  };

  window.SST = SST;
})();
