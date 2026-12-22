/*
  site.js — shared header + footer, wiring to site.config.js and the little
  magic. Everything decorative here is optional:
  the pages read fine without it.
*/
(function () {
  var S = window.SITE || {};
  var doc = document;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, S);
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  var WORDMARK =
    '<img class="wordmark__mark" src="assets/img/jade-mark-gold.png" width="320" height="220" alt="">' +
    '<span class="wordmark__text"><span>Jade <em>Michael</em></span>' +
    '<span class="wordmark__title">' + esc(S.titleLine || "") + "</span></span>";
  var apply = get("links.apply") || "apply.html";

  var here = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") || "index";
  function isHere(item) {
    var name = item.href.replace(/\.html$/, "");
    return name === here || (item.match || []).indexOf(here) !== -1;
  }

  /* ---------- Header ---------- */
  var header = doc.querySelector("[data-site-header]");
  if (header) {
    var items = (S.nav || []).map(function (n) {
      return '<li><a href="' + n.href + '"' + (isHere(n) ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a></li>";
    }).join("");
    header.innerHTML =
      '<div class="container header__inner">' +
      '<a class="wordmark" href="index.html" aria-label="Jade Michael, home">' + WORDMARK + "</a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="nav-toggle__bars" aria-hidden="true"></span>Menu</button>' +
      '<nav id="site-nav" class="nav" aria-label="Main"><ul>' + items + "</ul>" +
      '<a class="btn btn--small" href="' + apply + '">Book a free connection call</a></nav></div>';

    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".nav");
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer ---------- */
  var footer = doc.querySelector("[data-site-footer]");
  if (footer) {
    var year = new Date().getFullYear();
    var fine =
      '<div class="footer__fine">' +
      "<p>" + esc(S.disclaimer || "") + ' <a href="care.html">Care &amp; Fit</a></p>' +
      '<p>Source Code created by <a href="' + get("links.drSam") + '" target="_blank" rel="noopener">Dr. Sam Rader</a>.</p>' +
      "<p>&copy; " + year + " " + esc(S.business || "") + "</p></div>";
    if (footer.getAttribute("data-variant") === "mini") {
      footer.classList.add("footer--mini");
      footer.innerHTML = '<div class="container">' + fine + "</div>";
    } else {
      var navList = (S.nav || []).concat(S.navMore || []).map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>"; }).join("");
      var nl = S.newsletter;
      var signup = !nl ? "" :
        '<form class="signup" data-signup novalidate><div class="signup__words"><h2 class="signup__h">' + esc(nl.heading) + "</h2><p>" + esc(nl.line) + "</p></div>" +
        '<div class="signup__do"><div class="signup__row"><input type="text" name="company" hidden tabindex="-1" autocomplete="off">' +
        '<label class="sr-only" for="signup-email">Your email</label><input id="signup-email" type="email" name="email" placeholder="Your email" autocomplete="email" required>' +
        '<button class="btn btn--small" type="submit">' + esc(nl.button) + "</button></div>" +
        '<p class="signup__note" role="status">' + esc(nl.note) + ' <a href="privacy.html">Privacy</a></p></div></form>';
      footer.innerHTML =
        '<div class="container">' + signup + '<div class="footer__grid">' +
        '<div class="footer__brand"><a class="wordmark" href="index.html" aria-label="Jade Michael, home">' + WORDMARK + "</a><p>" + esc(S.tagline || "") + "</p></div>" +
        '<div><p class="footer__h">Explore</p><ul class="footer__list">' + navList + '<li><a href="' + apply + '">Book a free connection call</a></li></ul></div>' +
        '<div><p class="footer__h">Connect</p><ul class="footer__list">' +
        '<li><a href="' + get("links.instagram") + '" target="_blank" rel="noopener">Instagram</a></li>' +
        '<li><a href="' + get("links.substack") + '" target="_blank" rel="noopener">Musings on Substack</a></li>' +
        '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li></ul></div>" +
        '<div><p class="footer__h">Fine print</p><ul class="footer__list">' +
        '<li><a href="care.html">Care &amp; Fit</a></li><li><a href="privacy.html">Privacy</a></li><li><a href="terms.html">Terms</a></li><li><a href="links.html">Links</a></li></ul></div>' +
        "</div>" + fine + "</div>";
    }
  }

  /* ---------- Newsletter signup (saves to the contact list through /api/newsletter) ---------- */
  var form = doc.querySelector("[data-signup]");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector("button"), note = form.querySelector(".signup__note"), input = form.elements.email;
    if (!input.value.trim() || !input.checkValidity()) { note.textContent = "That email does not look right."; input.focus(); return; }
    btn.disabled = true;
    fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: input.value, company: form.elements.company.value }) })
      .then(function (r) {
        if (r.ok) { form.querySelector(".signup__row").hidden = true; note.textContent = S.newsletter.thanks; return; }
        btn.disabled = false;
        note.textContent = r.status === 400 ? "That email does not look right." : "That did not go through. Please try once more.";
      })
      .catch(function () { btn.disabled = false; note.textContent = "That did not go through. Please try once more."; });
  });

  /* ---------- Config wiring ---------- */
  doc.querySelectorAll("[data-href]").forEach(function (el) {
    var v = get(el.getAttribute("data-href"));
    if (v) el.setAttribute("href", v);
    // data-optional: only show the link once its config value is filled in
    if (el.hasAttribute("data-optional")) el.hidden = !v;
  });
  doc.querySelectorAll("[data-text]").forEach(function (el) {
    var v = get(el.getAttribute("data-text"));
    if (v != null) el.textContent = v;
  });
  doc.querySelectorAll("[data-src]").forEach(function (el) {
    var v = get(el.getAttribute("data-src"));
    if (v) el.setAttribute("src", v);
  });
  doc.querySelectorAll("[data-roles]").forEach(function (ul) {
    if (S.roles && S.roles.length) ul.innerHTML = S.roles.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("");
  });
  doc.querySelectorAll("[data-email]").forEach(function (el) {
    el.setAttribute("href", "mailto:" + S.email);
    if (!el.textContent.trim()) el.textContent = S.email;
  });

  function priceHTML(o) {
    if (S.showPrices) return '<p class="offer__price">' + esc(o.price) + (o.priceNote ? "<small>" + esc(o.priceNote) + "</small>" : "") + "</p>";
    return '<p class="offer__price is-hidden">' + esc(S.pricesHiddenText || "") + "</p>";
  }
  doc.querySelectorAll("[data-offers]").forEach(function (wrap) {
    wrap.innerHTML = (S.offers || []).map(function (o, i) {
      var deep = o.deep != null ? !!o.deep : i === 1;
      return '<article class="offer' + (deep ? " offer--deep" : "") + '" data-reveal data-delay="' + i + '">' +
        '<p class="offer__tag">' + esc(o.tag || (deep ? "The deep container" : "The beginning")) + "</p>" +
        "<h3>" + esc(o.name) + "</h3>" +
        '<p class="offer__summary">' + esc(o.summary) + "</p>" +
        "<ul>" + o.includes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        priceHTML(o) +
        '<a class="btn" href="' + apply + '">Book a free connection call</a></article>';
    }).join("");
  });
  doc.querySelectorAll("[data-podcasts]").forEach(function (list) {
    list.innerHTML = (S.podcasts || []).map(function (p) {
      var link = p.url
        ? '<a class="text-link" href="' + p.url + '" target="_blank" rel="noopener">Listen</a>'
        : '<span class="small">Link coming soon</span>';
      return '<li><span class="listen__show">' + esc(p.show) + " &middot; " + esc(p.episode) + '</span><p class="listen__title">' + esc(p.title) + "</p>" + link + "</li>";
    }).join("");
  });

  /* ---------- Artistry feed (posts live in feed.js) ---------- */
  function embedUrl(url) {
    var m = /open\.spotify\.com\/(track|album|playlist|episode)\/([A-Za-z0-9]+)/.exec(url || "");
    if (m) return { src: "https://open.spotify.com/embed/" + m[1] + "/" + m[2], kind: "spotify" };
    m = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/.exec(url || "");
    if (m) return { src: "https://www.youtube-nocookie.com/embed/" + m[1], kind: "youtube" };
    return null;
  }
  doc.querySelectorAll("[data-feed]").forEach(function (box) {
    var posts = window.FEED || [];
    if (!posts.length) { box.innerHTML = '<p class="small">New posts coming soon.</p>'; return; }
    box.innerHTML = posts.map(function (p, i) {
      var e = embedUrl(p.embed);
      var player = e
        ? '<div class="feed-item__embed feed-item__embed--' + e.kind + '"><iframe src="' + e.src + '" title="' + esc(p.title) + '" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></div>'
        : "";
      var date = p.date ? '<time datetime="' + esc(p.date) + '">' + esc(new Date(p.date + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })) + "</time>" : "";
      return '<article class="feed-item feed-item--' + esc(p.type || "note") + '" data-reveal data-delay="' + Math.min(i, 3) + '">' +
        '<p class="feed-item__meta"><span>' + esc(p.type || "note") + "</span>" + date + "</p>" +
        "<h3>" + esc(p.title || "") + "</h3>" +
        (p.text ? "<p>" + esc(p.text) + "</p>" : "") +
        player +
        (p.link && !e ? '<a class="text-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">Open</a>' : "") +
        "</article>";
    }).join("");
  });

  /* ---------- Photo fallbacks: missing file shows the gradient placeholder ---------- */
  doc.querySelectorAll(".frame img").forEach(function (img) {
    function miss() { img.closest(".frame").classList.add("is-missing"); }
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener("error", miss);
  });

  /* ---------- The sketch: hair + sunglasses, bottom-right ---------- */
  if (S.showSketch) {
    var fab = doc.createElement("a");
    fab.className = "sketch-fab";
    fab.href = apply;
    fab.setAttribute("aria-label", S.sketchLabel || "Book a free connection call");
    // plain <img> layers (not CSS masks) so it also shows when a page is opened straight from disk
    fab.innerHTML =
      '<span class="sketch-fab__art" aria-hidden="true">' +
      '<img class="sketch-ink" src="assets/img/jade-sketch.png" alt="">' +
      '<img class="sketch-gold" src="assets/img/jade-sketch-gold.png" alt="">' +
      '<img class="sketch-hair" src="assets/img/jade-sketch-hair-gold.png" alt="">' +
      "</span>" +
      '<span class="sketch-fab__glint g1" aria-hidden="true"></span>' +
      '<span class="sketch-fab__glint g2" aria-hidden="true"></span>' +
      '<span class="sketch-fab__glint g3" aria-hidden="true"></span>' +
      '<span class="sketch-fab__tip" aria-hidden="true">Hey love &#10022; come say hi</span>';
    doc.body.appendChild(fab);
    if (!reduced) {
      var shimmer = function () {
        fab.classList.remove("is-shimmering");
        void fab.offsetWidth; // restart the animation
        fab.classList.add("is-shimmering");
      };
      setTimeout(shimmer, 2600);
      fab.addEventListener("mouseenter", shimmer);
      fab.addEventListener("focus", shimmer);
    }
  }

  /* ---------- Magic: the rainbow line fills as you scroll ---------- */
  var bar = doc.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  doc.body.appendChild(bar);
  function onProgress() {
    var span = doc.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (span > 0 ? window.scrollY / span : 0) + ")";
  }
  onProgress();
  window.addEventListener("scroll", onProgress, { passive: true });

  if (reduced) {
    doc.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  /* ---------- Magic: reveals (+ one-time sand shimmer on .gold-moment words) ---------- */
  var watched = doc.querySelectorAll("[data-reveal], .gold-moment");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        e.target.querySelectorAll(".gold-moment").forEach(function (g) { g.classList.add("is-visible"); });
        io.unobserve(e.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    watched.forEach(function (el) { io.observe(el); });
  } else {
    watched.forEach(function (el) { el.classList.add("is-visible"); });
  }
  // safety sweep: anything already in or above the viewport shows itself
  function sweep() {
    var vh = window.innerHeight;
    doc.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 1.05) el.classList.add("is-visible");
    });
  }
  setTimeout(sweep, 1500);
  setTimeout(sweep, 4000);
  var sweepTimer;
  window.addEventListener("scroll", function () {
    clearTimeout(sweepTimer);
    sweepTimer = setTimeout(sweep, 120);
  }, { passive: true });
})();
