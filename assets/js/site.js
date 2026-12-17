/* =====================================================================
   Ember & Frames, site engine
   ---------------------------------------------------------------------
   Injects the shared chrome (header, footer, about, contact, enquire,
   lightbox), renders every gallery from the data layer, and wires the
   interactions. Page-specific hero + section copy stays in each HTML
   file; anything that repeats lives here so it is written once.
   ===================================================================== */
(function () {
  "use strict";

  var EF = window.EF || {};
  var SITE = EF.site || {};
  var BODY = document.body;
  var PAGE = BODY.getAttribute("data-page") || "home";

  /* ---------- tiny helpers ---------- */
  function h(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, k) {
      return acc == null ? undefined : acc[k];
    }, obj);
  }
  function amp(str) {
    return String(str).replace(/&(?!amp;|lt;|gt;|#)/g, "&amp;");
  }
  /* escape a value for safe use inside a double-quoted HTML attribute */
  function escAttr(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function scrollBehavior() { return prefersReduced() ? "auto" : "smooth"; }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function qsa(sel, root) { return (root || document).querySelectorAll(sel); }

  /* Measurement is optional chrome: if ef-pixel.js is absent or the visitor
     declined, this is a no-op and nothing downstream needs to care. */
  function track(name, customData, identity) {
    if (window.EFPixel) window.EFPixel.track(name, customData, identity);
  }

  var LOGO = 'Ember <span class="brand-amp">&amp;</span> Frames';
  var TAB_UID = 0;

  /* =====================================================================
     HEADER
     ===================================================================== */
  function buildHeader() {
    var nav = EF.nav || [];
    var cats = nav.map(function (n) {
      var active = n.key === PAGE ? " is-active" : "";
      var soon = n.live ? "" : '<span class="soon">Soon</span>';
      return '<a class="nav-cat' + active + '" href="' + n.href + '">' + (n.short || n.label) + soon + "</a>";
    }).join("");

    var header = h(
      '<header class="nav">' +
        '<a class="nav-logo" href="index.html">' + LOGO + "</a>" +
        '<nav class="nav-links" aria-label="Primary">' +
          cats +
          '<span class="nav-divider" aria-hidden="true"></span>' +
          '<a href="about.html"' + (PAGE === "about" ? ' class="is-active" aria-current="page"' : "") + ">About</a>" +
          '<a href="#contact">Contact</a>' +
          '<a class="nav-pill" href="#enquire">Enquire</a>' +
        "</nav>" +
        '<button class="hamburger" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button>' +
      "</header>"
    );

    var mobileLinks = nav.map(function (n) {
      var soon = n.live ? "" : '<span class="soon">Soon</span>';
      var active = n.key === PAGE ? ' class="is-active"' : "";
      return '<a href="' + n.href + '"' + active + ">" + n.label + soon + "</a>";
    }).join("");
    var mobile = h(
      '<div class="mobile-menu" id="mobile-menu">' +
        '<span class="mm-label">Our Work</span>' +
        mobileLinks +
        '<span class="mm-label">Studio</span>' +
        '<a href="about.html">About</a>' +
        '<a href="#contact">Contact</a>' +
        '<a href="#enquire">Enquire</a>' +
      "</div>"
    );

    mount("header", header);
    BODY.appendChild(mobile);

    /* the off-canvas menu is hidden from AT + keyboard until opened */
    mobile.setAttribute("inert", "");
    mobile.setAttribute("aria-hidden", "true");

    /* opening moves focus to the first link, so a keyboard reaches the menu (it sits at the end of the
       page); Escape closes it and puts focus back on the button */
    function setMenu(open, returnFocus) {
      BODY.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        mobile.removeAttribute("inert"); mobile.setAttribute("aria-hidden", "false");
        var first = mobile.querySelector("a"); if (first) first.focus();
      } else {
        mobile.setAttribute("inert", ""); mobile.setAttribute("aria-hidden", "true");
        if (returnFocus) burger.focus();
      }
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && BODY.classList.contains("menu-open")) setMenu(false, true);
    });

    /* interactions */
    var burger = header.querySelector(".hamburger");
    burger.addEventListener("click", function () {
      setMenu(!BODY.classList.contains("menu-open"));
    });
    each(mobile.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* =====================================================================
     SHARED SECTIONS
     ===================================================================== */
  /* about.html gets the whole studio section; every other page gets the strip, which links there. */
  function buildAbout() {
    var a = EF.about; if (!a) return;
    if (PAGE !== "about") { buildAboutStrip(a); return; }
    var steps = (a.process || []).map(function (p, i) {
      return (
        '<div class="reveal">' +
          '<div class="process-num">0' + (i + 1) + "</div>" +
          '<div class="process-name">' + p.name + "</div>" +
          '<div class="process-desc">' + p.desc + "</div>" +
        "</div>"
      );
    }).join("");
    /* The two founders, from EF.about.founders, between the studio copy and the process.
       `photo` is optional: a 4:5 portrait, 1000 by 1250. Founder photographs carry no mark. */
    /* "Co-founder" sits on its own line above the specialisms, so both role lines break in the
       same place and the two bios start level (owner, 8 December 2026). */
    function roleLines(role) {
      var parts = String(role).split(" " + String.fromCharCode(183) + " ");
      return parts.length === 2 ? '<span class="founder-role-lead">' + parts[0] + "</span>" + parts[1] : role;
    }
    var founders = (a.founders || []).map(function (f) {
      var photo = f.photo ? '<img class="founder-photo" src="' + escAttr(f.photo) + '" alt="' + escAttr(f.name) +
        '" width="1000" height="1250" loading="lazy" decoding="async">' : "";
      return (
        '<div class="founder reveal">' + photo +
          '<div class="founder-name">' + f.name + "</div>" +
          '<div class="founder-role">' + roleLines(f.role) + "</div>" +
          '<p class="founder-bio">' + f.bio + "</p>" +
        "</div>"
      );
    }).join("");
    var pr = a.promise || {};
    function li(list) { return (list || []).map(function (x) { return "<li>" + x + "</li>"; }).join(""); }
    /* Laid out as the pitch deck's promise slide (owner, 8 December 2026): the headline, a green
       "We promise" list with ticks, a rust "We don't promise" list with crosses, and the note
       centred under both. The marks are drawn in CSS and hidden from screen readers. */
    var promise = pr.yes ? (
      '<div class="promise">' +
        '<h2 class="promise-title reveal">What we promise and what we don&rsquo;t.</h2>' +
        '<div class="promise-cols">' +
          '<div class="promise-col promise-col--yes reveal"><h3 class="promise-head">We promise</h3><ul>' + li(pr.yes) + "</ul></div>" +
          '<div class="promise-col promise-col--no reveal"><h3 class="promise-head">We don&rsquo;t promise</h3><ul>' + li(pr.no) + "</ul></div>" +
        "</div>" +
        (pr.note ? '<p class="promise-note reveal">' + pr.note + "</p>" : "") +
      "</div>") : "";
    function roster(list) {
      return (list || []).map(function (c) {
        return '<div class="client-line reveal"><div class="client-line-name">' + c.line + "</div>" +
          '<div class="client-names">' + c.names.join('<span class="dot" aria-hidden="true"> \u00B7 </span>') + "</div></div>";
      }).join("");
    }
    var clients = roster(a.clients), collabs = roster(a.collabs);
    var about = h(
      '<section class="about about--page" id="about">' +
        '<div class="about-inner">' +
          '<div class="about-head reveal">' +
            '<p class="about-body">' + a.body + "</p>" +
          "</div>" +
          (founders ? '<div class="founders" id="founders"><div class="process-head reveal"><h2 class="section-label">The founders</h2></div>' +
            '<div class="founders-grid">' + founders + "</div></div>" : "") +
          '<div class="process">' +
            '<div class="process-head reveal"><h2 class="section-label">How we work</h2></div>' +
            '<div class="process-steps">' + steps + "</div>" +
          "</div>" +
          promise +
          (clients ? '<div class="clients"><div class="process-head reveal"><h2 class="section-label">The brands that trusted us with their story</h2></div>' + clients + "</div>" : "") +
          (collabs ? '<div class="clients clients--collab"><div class="process-head reveal"><h2 class="section-label">Collaborations</h2></div>' + collabs + "</div>" : "") +
          '<div class="about-foot reveal">' +
            '<p class="about-foot-quote">\u201C' + a.footQuote + "\u201D</p>" +
            '<p class="about-foot-tag">' + a.footTag + "</p>" +
            '<a class="btn-primary" href="#enquire">Start a project</a>' +
          "</div>" +
        "</div>" +
      "</section>"
    );
    mount("about", about);
  }

  /* The strip on every page but about.html: the founders' photographs, one line, a link. */
  function buildAboutStrip(a) {
    var photos = (a.founders || []).filter(function (f) { return f.photo; }).map(function (f) {
      return '<img src="' + escAttr(f.photo) + '" alt="' + escAttr(f.name) + '" width="1000" height="1250" loading="lazy" decoding="async">';
    }).join("");
    var strip = h(
      '<section class="about about--strip" id="about">' +
        '<div class="about-strip reveal">' +
          (photos ? '<div class="about-strip-photos">' + photos + "</div>" : "") +
          '<div class="about-strip-text">' +
            '<p class="about-strip-line">' + (a.strip || "") + "</p>" +
            '<a class="btn-ghost" href="about.html">About us</a>' +
          "</div>" +
        "</div>" +
      "</section>"
    );
    mount("about", strip);
  }

  function buildServices() {
    var s = (EF.services || {})[PAGE]; if (!s) return;
    var items = (s.items || []).map(function (it, i) {
      return (
        '<div class="service-item reveal">' +
          (it.photo ? '<img class="service-thumb" loading="lazy" decoding="async" width="72" height="90" src="' + escAttr(it.photo) + '" alt="">' : "") +
          "<div>" +
            '<div class="service-name">' + it.name + "</div>" +
            '<div class="service-desc">' + it.desc + "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");
    /* Decorative: the rows already say what each service is, so the photographs carry empty alt text. */
    var photos = (s.items || []).map(function (it) {
      return it.photo ? '<img loading="lazy" decoding="async" width="680" height="850" src="' + escAttr(it.photo) + '" alt="">' : "";
    }).join("");
    var section = h(
      '<section class="services">' +
        '<div class="services-head reveal">' +
          "<h2>" + s.heading + "</h2>" +
          (s.note ? '<p class="services-note">' + s.note + "</p>" : "") +
          (photos ? '<div class="service-photo">' + photos + "</div>" : "") +
        "</div>" +
        '<div class="services-list">' + items + "</div>" +
      "</section>"
    );
    mount("services", section);

    /* The photograph follows the row under the pointer, or the row tapped on a wide touch screen. */
    var rows = section.querySelectorAll(".service-item");
    var shots = section.querySelectorAll(".service-photo img");
    if (!rows.length || shots.length !== rows.length) return;
    function show(i) {
      each(rows, function (r, k) { r.classList.toggle("is-on", k === i); });
      each(shots, function (p, k) { p.classList.toggle("is-on", k === i); });
    }
    each(rows, function (r, i) { r.addEventListener("pointerenter", function () { show(i); }); });
    show(0);
  }

  function buildContact() {
    var c = EF.contact; if (!c) return;
    var brand = SITE.name || "Ember & Frames";
    var mailPrefill = "?subject=" + encodeURIComponent("A shoot in mind") +
      "&amp;body=" + encodeURIComponent("Hi " + brand + ",\n\nI came across your studio and I'd love to talk about a shoot. Here's a little about what I have in mind:\n\n");
    var waPrefill = "?text=" + encodeURIComponent("Hi " + brand + ", I came across your studio and I'd love to talk about a shoot.");
    var contact = h(
      '<section class="contact" id="contact">' +
        '<div class="contact-head reveal">' +
          '<h2>' + c.heading + "</h2>" +
          "<p>" + c.sub + "</p>" +
        "</div>" +
        '<div class="contact-card reveal">' +
          '<div class="contact-item"><span class="contact-item-label">Email</span>' +
            '<span class="contact-item-value"><a href="mailto:' + SITE.email + mailPrefill + '">' + SITE.email + "</a></span></div>" +
          '<div class="contact-item"><span class="contact-item-label">Phone \u00B7 WhatsApp</span>' +
            '<span class="contact-item-value"><a href="https://wa.me/' + SITE.whatsapp + waPrefill + '" target="_blank" rel="noopener noreferrer">' + SITE.phoneDisplay + "</a></span></div>" +
          '<div class="contact-item"><span class="contact-item-label">Based in</span>' +
            '<span class="contact-item-value">' + SITE.city + "</span></div>" +
          '<div class="contact-item contact-item--full"><span class="contact-item-label">Instagram</span>' +
            '<span class="contact-item-value"><a href="' + SITE.instagram + '" target="_blank" rel="noopener noreferrer">' + SITE.instagramHandle + "</a></span></div>" +
        "</div>" +
      "</section>"
    );
    mount("contact", contact);
  }

  function buildEnquire() {
    var e = EF.enquire; if (!e) return;
    var svc = EF.services || {};
    var subGroups = "";
    var pills = (e.pills || []).map(function (p) {
      if (typeof p === "string") {
        return '<button type="button" class="pill" aria-pressed="false">' + p + "</button>";
      }
      var cat = svc[p.key];
      var subs = (cat && cat.items ? cat.items : []).map(function (it) {
        return '<button type="button" class="pill pill--sub" aria-pressed="false">' + (it.pill || it.name) + "</button>";
      }).join("");
      if (subs) {
        subs += '<button type="button" class="pill pill--sub" aria-pressed="false">Other</button>';
        subGroups += '<div class="subpill-group" data-for="' + p.key + '" role="group" aria-label="' + p.label + ' \u2014 what we offer" hidden>' +
          '<span class="subpill-cap">' + p.label + "</span>" + subs + "</div>";
      }
      return '<button type="button" class="pill pill--cat" data-key="' + p.key + '" aria-pressed="false" aria-expanded="false">' + p.label + "</button>";
    }).join("");
    var subWrap = subGroups ? '<div class="subpill-wrap">' + subGroups + "</div>" : "";
    var form = h(
      '<section class="enquire" id="enquire">' +
        '<div class="enquire-head reveal">' +
          '<h2>' + e.heading + "</h2>" +
          "<p>" + e.sub + "</p>" +
        "</div>" +
        '<form class="contact-form reveal" novalidate>' +
          '<div class="form-row">' +
            '<div class="form-field"><label for="ef-name">Name</label><input id="ef-name" type="text" name="name" autocomplete="name" required></div>' +
            '<div class="form-field"><label for="ef-email">Email</label><input id="ef-email" type="email" name="email" autocomplete="email" required></div>' +
          "</div>" +
          '<div class="form-row">' +
            '<div class="form-field"><label for="ef-phone">Phone <span class="form-hint">(optional)</span></label><input id="ef-phone" type="tel" name="phone" autocomplete="tel"></div>' +
            '<div class="form-field"><label for="ef-brand">Brand / Project</label><input id="ef-brand" type="text" name="brand" required></div>' +
          "</div>" +
          '<div class="form-field" role="group" aria-labelledby="ef-need-label"><label id="ef-need-label">What do you need? <span class="form-hint">(pick any)</span></label>' +
            '<div class="pill-group">' + pills + "</div>" + subWrap + "</div>" +
          '<div class="form-field"><label for="ef-message">Tell us a little more</label><textarea id="ef-message" name="message" rows="4" placeholder="Dates, location, references, budget range, whatever helps."></textarea></div>' +
          '<div class="form-actions">' +
            '<button type="submit" class="btn-form solid">Send Enquiry</button>' +
            '<button type="button" class="btn-form alt" data-wa>Send via WhatsApp</button>' +
          "</div>" +
          '<p class="form-status" role="status" aria-live="polite"></p>' +
        "</form>" +
      "</section>"
    );
    mount("enquire", form);
    wireForm(form);
  }

  function buildFooter() {
    var tagline = String(SITE.tagline || "")
      .split(".")
      .map(function (part) { return part.trim(); })
      .filter(Boolean)
      .join(" \u00B7 ");
    var footer = h(
      '<footer class="footer">' +
        '<span class="footer-brand">' +
          '<span class="footer-copy">\u00A9 ' + new Date().getFullYear() + "</span>" +
          '<span class="footer-wordmark">' + LOGO + "</span>" +
        "</span>" +
        (tagline ? '<span class="footer-tagline">' + tagline + "</span>" : "") +
        '<a href="#top" data-top>Back to top \u2191</a>' +
        '<a href="#" data-consent>Cookie settings</a>' +
      "</footer>"
    );
    mount("footer", footer);
    var top = footer.querySelector("[data-top]");
    if (top) top.addEventListener("click", function (ev) {
      ev.preventDefault();
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    });
    var consent = footer.querySelector("[data-consent]");
    if (consent) consent.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (window.EFPixel) window.EFPixel.consent.reset();
    });
  }

  function buildLightbox() {
    var lb = h(
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Media viewer">' +
        '<button class="lightbox-close" aria-label="Close">\u00D7</button>' +
        '<button class="lightbox-nav lightbox-prev" aria-label="Previous">\u2039</button>' +
        '<div class="lightbox-stage"></div>' +
        '<button class="lightbox-nav lightbox-next" aria-label="Next">\u203A</button>' +
      "</div>"
    );
    mount("lightbox", lb, true);
    wireLightbox(lb);
  }

  /* Make the page hero images open in the shared lightbox. Each .hero-media
     <img> is tagged as a tile (data-full/data-alt + button semantics) so the
     existing lightbox picks it up; the images in one hero block open as a
     navigable group. Runs on static markup, so no data layer changes needed. */
  function enhanceHeroes() {
    each(qsa(".hero-media"), function (media) {
      each(media.querySelectorAll("img"), function (img) {
        if (img.hasAttribute("data-full")) return;
        var src = img.getAttribute("src") || img.src;
        if (!src) return;
        img.setAttribute("data-full", src);
        img.setAttribute("data-alt", img.getAttribute("alt") || "");
        img.setAttribute("role", "button");
        img.setAttribute("tabindex", "0");
        img.classList.add("hero-shot");
      });
    });
  }

  /* place a built element into its [data-region] slot, or fall back
     to a sensible default position */
  function mount(region, node, toBodyEnd) {
    var slot = document.querySelector('[data-region="' + region + '"]');
    if (slot) { slot.replaceWith(node); return; }
    if (toBodyEnd) { BODY.appendChild(node); return; }
    if (region === "header") { BODY.insertBefore(node, BODY.firstChild); return; }
    if (region === "footer") { BODY.appendChild(node); return; }
    var main = document.getElementById("main") || BODY;
    main.appendChild(node);
  }

  /* =====================================================================
     GALLERY RENDERING
     ===================================================================== */
  function imgTag(src, alt) {
    return '<img data-lazy loading="lazy" decoding="async" src="' + escAttr(src) + '" alt="' + escAttr(alt || "") + '">';
  }

  /* Resolve an image entry that may be a bare path string or a {src, alt} object,
     falling back to the container-level label when no per-image alt is given. */
  function entrySrc(it) { return typeof it === "string" ? it : it.src; }
  function entryAlt(it, label) {
    return (it && typeof it === "object" && it.alt) ? it.alt : label;
  }

  /* Keyboard-operable image tile (opens in the lightbox). The tile is exposed as a
     button; its accessible name comes from the child <img> alt, so no aria-label is
     needed. data-alt carries the description through to the lightbox. */
  function imageTile(src, alt, extraClass) {
    var a = alt || "";
    return '<div class="item' + (extraClass ? " " + extraClass : "") +
      '" data-full="' + escAttr(src) + '" data-alt="' + escAttr(a) +
      '" role="button" tabindex="0">' + imgTag(src, a) + "</div>";
  }
  /* Filmstrip frame: same behaviour, different class hook. Frames eager-load
     (not lazy) so they're painted before the auto-pan brings them on-screen;
     lazy loading made them pop in late as the strip scrolled. */
  function frameTile(src, alt) {
    var a = alt || "";
    var img = '<img loading="eager" decoding="async" src="' + escAttr(src) + '" alt="' + escAttr(a) + '">';
    return '<div class="frame" data-full="' + escAttr(src) + '" data-alt="' + escAttr(a) +
      '" role="button" tabindex="0">' + img + "</div>";
  }
  /* Video tile: the poster is decorative; the button label conveys the action. */
  function videoTile(posterSrc, videoSrc, alt) {
    var a = alt || "";
    var label = "Play video" + (a ? ": " + a : "");
    return '<div class="item play" data-video="' + escAttr(videoSrc) + '" data-alt="' + escAttr(a) +
      '" role="button" tabindex="0" aria-label="' + escAttr(label) + '">' + imgTag(posterSrc, "") + "</div>";
  }

  function renderGalleries() {
    // Filmstrips
    each(qsa("[data-filmstrip]"), function (strip) {
      var arr = getByPath(EF, strip.getAttribute("data-filmstrip")) || [];
      var label = strip.getAttribute("data-alt") || "";
      strip.innerHTML = arr.map(function (it) {
        return frameTile(entrySrc(it), entryAlt(it, label));
      }).join("");
    });

    // Plain image grids / walls (array of strings OR {src, alt})
    each(qsa("[data-gallery]"), function (grid) {
      var arr = getByPath(EF, grid.getAttribute("data-gallery")) || [];
      var label = grid.getAttribute("data-alt") || "";
      grid.innerHTML = arr.map(function (it) {
        return imageTile(entrySrc(it), entryAlt(it, label));
      }).join("");
    });

    // Video reels (array of {src, poster, alt?})
    each(qsa("[data-videos]"), function (grid) {
      var arr = getByPath(EF, grid.getAttribute("data-videos")) || [];
      var label = grid.getAttribute("data-alt") || "";
      grid.innerHTML = arr.map(function (v) {
        return videoTile(v.poster, v.src, v.alt || label);
      }).join("");
    });

    /* Story tabs, one per brand, on all six vertical pages. Every page reads the same shape from
       its `collections` list in data.js:
         { title, added?, labels?, alt?, note?, brief?, vision?, items, videos?, reels? }
         or, for a story with its own inner tabs, sections: [{ label, alt?, reels?, items }].
       List order is tab order, so the first entry is the tab that opens. Stories added from
       6 December 2026 carry an `added` date and go first, newest first; the launch sweep's
       story-order gate fails anything else. */
    each(qsa("[data-collections]"), function (host) {
      var cols = getByPath(EF, host.getAttribute("data-collections")) || [];
      var scope = "tg" + (++TAB_UID);
      function storyGrid(list, alt, reels) {
        var tiles = (list || []).map(function (it) {
          var a = entryAlt(it, alt);
          return it.type === "video" ? videoTile(it.poster, it.src, a) : imageTile(entrySrc(it), a);
        }).join("");
        return '<div class="grid' + (reels ? " grid--reels" : "") + '">' + tiles + "</div>";
      }
      var tabs = cols.map(function (c, i) {
        return '<button class="tab' + (i === 0 ? " is-active" : "") + '" role="tab" id="' + scope + '-tab-c' + i +
          '" aria-controls="' + scope + '-panel-c' + i + '" aria-selected="' + (i === 0 ? "true" : "false") +
          '" data-tab="c' + i + '">' + c.title + "</button>";
      }).join("");
      var panels = cols.map(function (c, i) {
        var alt = c.alt || c.title;
        var labels = c.labels || ["The Brief", "The Vision"];
        var note = c.note ? '<p class="brief-text reveal" style="max-width:640px;margin:0 auto 28px;text-align:center">' + c.note + "</p>" : "";
        var briefBlock = (c.brief || c.vision)
          ? '<div class="brief reveal">' +
              (c.brief ? "<div><div class=\"brief-label\">" + labels[0] + "</div><div class=\"brief-text\">" + c.brief + "</div></div>" : "") +
              (c.vision ? "<div><div class=\"brief-label\">" + labels[1] + "</div><div class=\"brief-text\">" + c.vision + "</div></div>" : "") +
            "</div>"
          : "";
        var sections = c.sections || ((c.videos && c.videos.length)
          ? [{ label: "Photos", items: c.items, reels: c.reels },
             { label: "Reels", reels: true, items: c.videos.map(function (v) {
                 return { type: "video", src: v.src, poster: v.poster, alt: v.alt };
               }) }]
          : null);
        var body = sections
          ? '<div class="tabgroup" data-tabscope>' +
              '<div class="subtabs">' +
                sections.map(function (s, k) {
                  return '<button class="subtab' + (k === 0 ? " is-active" : "") + '" data-tab="s' + k + '">' + s.label + "</button>";
                }).join("") +
              "</div>" +
              sections.map(function (s, k) {
                return '<div class="subpanel' + (k === 0 ? " is-active" : "") + '" data-panel="s' + k + '">' +
                  storyGrid(s.items, s.alt || alt, s.reels) + "</div>";
              }).join("") +
            "</div>"
          : storyGrid(c.items, alt, c.reels);
        return (
          '<div class="tab-panel' + (i === 0 ? " is-active" : "") + '" role="tabpanel" id="' + scope + '-panel-c' + i +
            '" aria-labelledby="' + scope + '-tab-c' + i + '" tabindex="0" data-panel="c' + i + '">' +
            note +
            briefBlock +
            body +
          "</div>"
        );
      }).join("");
      host.innerHTML = '<div class="tabgroup" data-tabscope><div class="tabs" role="tablist" aria-label="Collections">' + tabs + "</div>" + panels + "</div>";
    });

    // Coming-soon teasers
    each(qsa("[data-teasers]"), function (host) {
      var arr = getByPath(EF, host.getAttribute("data-teasers")) || [];
      var label = host.getAttribute("data-alt") || "";
      host.innerHTML = arr.map(function (it) {
        return '<div class="t">' + imgTag(entrySrc(it), entryAlt(it, label)) + "</div>";
      }).join("");
    });

    wireLazy();
    each(qsa(".grid"), layoutMasonry);
  }

  /* =====================================================================
     LAZY FADE-IN
     ===================================================================== */
  function wireLazy() {
    each(qsa("img[data-lazy]"), function (img) {
      if (img.complete && img.naturalWidth) { img.classList.add("loaded"); return; }
      img.addEventListener("load", function () { img.classList.add("loaded"); scheduleMasonry(); });
      img.addEventListener("error", function () { img.classList.add("loaded"); scheduleMasonry(); });
    });
  }

  /* =====================================================================
     MASONRY (fixed column count, gap-free vertical packing)
     Photo grids keep a consistent number of columns via
     grid-template-columns: repeat(N, 1fr) and use grid-auto-rows: 1px. Each
     tile is given a grid-row span equal to its rendered height (plus the
     gutter), so tiles pack tight down their column with no height-mismatch
     white space while every category keeps the same column count. Reels
     (.grid--reels) share one aspect ratio and opt out. Runs after render, on
     each image load, on tab switch, and on resize.
     ===================================================================== */
  var MASONRY_GAP = 6;      // vertical gutter between stacked tiles (px)
  var MASONRY_RATIO = 1.5;  // height/width estimate before an image has loaded (2:3)

  function layoutMasonry(grid) {
    if (!grid || grid.classList.contains("grid--reels")) return;
    var items = grid.children;
    if (!items.length) return;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var w = item.getBoundingClientRect().width;
      if (!w) return; // grid not visible (e.g. inactive tab); relaid out when shown
      var img = item.querySelector("img");
      var ratio = (img && img.naturalWidth) ? (img.naturalHeight / img.naturalWidth) : MASONRY_RATIO;
      item.style.gridRowEnd = "span " + (Math.ceil(w * ratio) + MASONRY_GAP);
    }
  }

  /* =====================================================================
     STRIPS: one line at every width (owner, 7 December)
     A strip scales its type, tracking and gaps together (--fit) until the line fits. Where that
     would take the type under 9px, it runs as a ticker instead: the items and a copy marked
     aria-hidden, so a screen reader hears the list once. Under reduced motion the ticker stands
     still and scrolls by hand.
     ===================================================================== */
  var STRIP_MIN_FIT = 9 / 11;
  function stripWidth(s) {
    var kids = Array.prototype.filter.call(s.children, function (k) { return k.offsetParent !== null; });
    if (!kids.length) return 0;
    return kids[kids.length - 1].getBoundingClientRect().right - kids[0].getBoundingClientRect().left;
  }
  function fitStrips() {
    each(qsa(".strip"), function (s) {
      var track = s.querySelector(".strip-track");
      if (track) {
        each(qsa("[data-strip-copy]", track), function (c) { c.remove(); });
        while (track.firstChild) s.insertBefore(track.firstChild, track);
        track.remove();
        s.classList.remove("is-ticker");
        s.removeAttribute("tabindex");
        s.removeAttribute("role");
        s.removeAttribute("aria-label");
      }
      s.style.setProperty("--fit", "1");
      var cs = getComputedStyle(s);
      var room = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var need = stripWidth(s);
      if (!need || need <= room) return;
      var fit = (room / need) * 0.98;
      if (fit >= STRIP_MIN_FIT) { s.style.setProperty("--fit", fit.toFixed(4)); return; }
      track = document.createElement("div");
      track.className = "strip-track";
      while (s.firstChild) track.appendChild(s.firstChild);
      // One pass of the line is the items, then a dot to close it; the track holds two passes.
      var originals = Array.prototype.slice.call(track.children);
      var dot = track.querySelector(".dot");
      var pass = dot ? originals.concat([dot]) : originals;
      var copy = function (k) {
        var c = k.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        c.setAttribute("data-strip-copy", "");
        return c;
      };
      if (dot) track.appendChild(copy(dot));
      pass.forEach(function (k) { track.appendChild(copy(k)); });
      s.appendChild(track);
      s.classList.add("is-ticker");
      s.style.setProperty("--strip-dur", Math.round(track.scrollWidth / 2 / 40) + "s");
      if (prefersReduced()) {
        s.setAttribute("tabindex", "0");
        s.setAttribute("role", "region");
        s.setAttribute("aria-label", "What we cover");
      }
    });
  }
  var stripTimer = null;
  function scheduleStrips() {
    window.clearTimeout(stripTimer);
    stripTimer = window.setTimeout(fitStrips, 120);
  }

  var masonryScheduled = false;
  function scheduleMasonry() {
    if (masonryScheduled) return;
    masonryScheduled = true;
    window.requestAnimationFrame(function () {
      masonryScheduled = false;
      each(qsa(".grid"), layoutMasonry);
    });
  }

  /* =====================================================================
     TABS (generic, supports nested subtabs via [data-tabscope])
     ===================================================================== */
  function wireTabs() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tab]");
      if (!btn) return;
      var scope = btn.closest("[data-tabscope]");
      if (!scope) return;
      var key = btn.getAttribute("data-tab");

      each(scope.querySelectorAll("[data-tab]"), function (b) {
        if (b.closest("[data-tabscope]") !== scope) return;
        var on = b === btn;
        b.classList.toggle("is-active", on);
        if (b.hasAttribute("role")) b.setAttribute("aria-selected", on ? "true" : "false");
      });
      each(scope.querySelectorAll("[data-panel]"), function (p) {
        if (p.closest("[data-tabscope]") !== scope) return;
        p.classList.toggle("is-active", p.getAttribute("data-panel") === key);
      });
      scheduleMasonry();
    });
  }

  /* =====================================================================
     FILMSTRIP NAV
     ===================================================================== */
  function wireFilmstrip() {
    each(qsa("[data-dir]"), function (btn) {
      btn.addEventListener("click", function () {
        var wrap = btn.closest(".filmstrip-wrap") || document;
        var strip = wrap.querySelector(".filmstrip");
        if (!strip) return;
        var dx = strip.clientWidth * 0.82 * (btn.getAttribute("data-dir") === "next" ? 1 : -1);
        strip.scrollBy({ left: dx, behavior: scrollBehavior() });
      });
    });
  }

  /* =====================================================================
     LIGHTBOX
     ===================================================================== */
  var LB = { el: null, stage: null, list: [], i: 0 };

  function collectFrom(container) {
    var out = [];
    each(container.querySelectorAll("[data-full], [data-video]"), function (node) {
      if (node.hasAttribute("data-clone")) return;   // skip filmstrip loop duplicates
      var alt = node.getAttribute("data-alt") || "";
      if (node.hasAttribute("data-video")) out.push({ type: "video", src: node.getAttribute("data-video"), alt: alt });
      else out.push({ type: "image", src: node.getAttribute("data-full"), alt: alt });
    });
    return out;
  }

  function lbRender() {
    var item = LB.list[LB.i];
    if (!item) return;
    LB.stage.innerHTML = "";
    var media;
    if (item.type === "video") {
      media = document.createElement("video");
      media.src = item.src;
      media.controls = true;
      /* Leave the native controls intact, including the "more options" overflow
         menu (download / playback speed / picture-in-picture), so the player
         matches the standalone portfolios (fnb standalone reference). */
      media.autoplay = true;
      media.playsInline = true;
      media.setAttribute("playsinline", "");
      media.setAttribute("aria-label", item.alt || "Video");
    } else {
      media = document.createElement("img");
      media.src = item.src;
      media.alt = item.alt || "";
    }
    media.className = "lightbox-media";
    LB.stage.appendChild(media);
    var multi = LB.list.length > 1;
    LB.el.querySelector(".lightbox-prev").style.display = multi ? "" : "none";
    LB.el.querySelector(".lightbox-next").style.display = multi ? "" : "none";
  }

  function lbOpen(list, i) {
    LB.list = list; LB.i = i;
    LB.trigger = document.activeElement;
    LB.el.classList.add("open");
    BODY.classList.add("lb-open");
    BODY.style.overflow = "hidden";
    lbRender();
    var closeBtn = LB.el.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }
  function lbClose() {
    LB.el.classList.remove("open");
    BODY.classList.remove("lb-open");
    LB.stage.innerHTML = "";
    BODY.style.overflow = "";
    if (LB.trigger && typeof LB.trigger.focus === "function") LB.trigger.focus();
    LB.trigger = null;
  }
  function lbStep(d) {
    LB.i = (LB.i + d + LB.list.length) % LB.list.length;
    lbRender();
  }

  function wireLightbox(lb) {
    LB.el = lb;
    LB.stage = lb.querySelector(".lightbox-stage");
    lb.querySelector(".lightbox-close").addEventListener("click", lbClose);
    lb.querySelector(".lightbox-prev").addEventListener("click", function (e) { e.stopPropagation(); lbStep(-1); });
    lb.querySelector(".lightbox-next").addEventListener("click", function (e) { e.stopPropagation(); lbStep(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });

    // Touch swipe (mobile): a mostly-horizontal drag steps through the group.
    var swipeX = 0, swipeY = 0, swiping = false;
    lb.addEventListener("touchstart", function (e) {
      if (!e.touches || e.touches.length !== 1) { swiping = false; return; }
      // leave video controls (scrubbing) alone
      if (e.target && e.target.closest && e.target.closest("video")) { swiping = false; return; }
      swiping = true;
      swipeX = e.touches[0].clientX;
      swipeY = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (!swiping || LB.list.length < 2) return;
      swiping = false;
      var t = (e.changedTouches && e.changedTouches[0]) || null;
      if (!t) return;
      var dx = t.clientX - swipeX;
      var dy = t.clientY - swipeY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        lbStep(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    function focusables() {
      return Array.prototype.filter.call(
        lb.querySelectorAll(".lightbox-close, .lightbox-prev, .lightbox-next, .lightbox-stage video"),
        function (el) { return el.offsetParent !== null; }
      );
    }

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") { lbClose(); return; }
      if (e.key === "ArrowLeft") { lbStep(-1); return; }
      if (e.key === "ArrowRight") { lbStep(1); return; }
      if (e.key === "Tab") {
        var f = focusables();
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // open a tile's group in the lightbox, starting at the clicked node
    function openFromNode(node, container) {
      // A clicked filmstrip loop-clone maps back to its real twin (same src) so
      // the lightbox opens at the correct, de-duplicated index.
      if (node.hasAttribute("data-clone")) {
        var key = node.getAttribute("data-video") || node.getAttribute("data-full");
        var twin = null;
        each(container.querySelectorAll("[data-full], [data-video]"), function (n) {
          if (twin || n.hasAttribute("data-clone")) return;
          if ((n.getAttribute("data-video") || n.getAttribute("data-full")) === key) twin = n;
        });
        if (twin) node = twin;
      }
      var list = collectFrom(container);
      var idx = 0, k = 0;
      each(container.querySelectorAll("[data-full], [data-video]"), function (n) {
        if (n.hasAttribute("data-clone")) return;
        if (n === node) idx = k;
        k++;
      });
      lbOpen(list, idx);
    }
    function tileFromEvent(e) {
      var t = e.target;
      if (!t || !t.closest) return null;
      var node = t.closest("[data-full], [data-video]");
      if (!node) return null;
      var container = node.closest(".grid, .filmstrip, .hero-media");
      return container ? { node: node, container: container } : null;
    }

    document.addEventListener("click", function (e) {
      var hit = tileFromEvent(e);
      if (hit) openFromNode(hit.node, hit.container);
    });
    // tiles are exposed as buttons, activated with Enter or Space
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
      var hit = tileFromEvent(e);
      if (!hit) return;
      e.preventDefault();
      openFromNode(hit.node, hit.container);
    });
  }

  /* =====================================================================
     REVEAL ON SCROLL
     ===================================================================== */
  function wireReveal() {
    var els = qsa(".reveal");
    if (!("IntersectionObserver" in window)) {
      each(els, function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    each(els, function (el) { io.observe(el); });
  }

  /* =====================================================================
     MOTION EFFECTS (page-scoped scroll / hover / cursor animations)
     ---------------------------------------------------------------------
     Progressive enhancement. Nothing runs when the visitor prefers reduced
     motion. Images then render in their clean, final state. Otherwise this
     adds body.motion-on (gates the CSS-only Ken Burns hover + header sparks),
     injects the per-effect overlay elements, and wires IntersectionObserver
     triggers that replay each scroll-in effect on every entry (matching the
     Events standalone darkroom behaviour).
     ===================================================================== */
  function enhanceMotion() {
    if (prefersReduced()) return;
    BODY.classList.add("motion-on");
    buildNavSparks();
    wireFilmstripPan();
    wireEntranceEffects();
  }

  /* small overlay span injected into an effect host */
  function fxOverlay(host, cls) {
    var o = document.createElement("span");
    o.className = cls;
    o.setAttribute("aria-hidden", "true");
    host.appendChild(o);
    return o;
  }

  /* observe a set of elements; onEnter fires each time one scrolls in, onExit
     each time it leaves, so entrance effects replay on every pass. */
  function observeReplay(els, onEnter, onExit, opts) {
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { each(els, onEnter); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) onEnter(en.target);
        else onExit(en.target);
      });
    }, opts || { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
    each(els, function (el) { io.observe(el); });
  }

  /* Ember Accent: faint ember sparks drifting up behind the header type. */
  function buildNavSparks() {
    var nav = document.querySelector(".nav");
    if (!nav || nav.querySelector(".nav-sparks")) return;
    var specs = [
      { left:  6, d: 6.0, delay: 0.0, sz: 5.0 },
      { left: 13, d: 7.2, delay: 1.1, sz: 6.0 },
      { left: 21, d: 5.4, delay: 0.5, sz: 4.5 },
      { left: 29, d: 8.0, delay: 2.0, sz: 5.5 },
      { left: 37, d: 6.4, delay: 1.4, sz: 5.0 },
      { left: 45, d: 7.6, delay: 0.8, sz: 6.0 },
      { left: 52, d: 5.8, delay: 2.4, sz: 4.5 },
      { left: 60, d: 6.8, delay: 1.7, sz: 5.5 },
      { left: 68, d: 7.0, delay: 0.3, sz: 5.0 },
      { left: 75, d: 6.2, delay: 1.9, sz: 6.0 },
      { left: 82, d: 7.8, delay: 1.0, sz: 4.5 },
      { left: 90, d: 5.6, delay: 2.2, sz: 5.5 },
      { left: 96, d: 6.6, delay: 0.6, sz: 5.0 }
    ];
    var box = document.createElement("span");
    box.className = "nav-sparks";
    box.setAttribute("aria-hidden", "true");
    specs.forEach(function (s) {
      var sp = document.createElement("span");
      sp.className = "spark";
      sp.style.left = s.left + "%";
      sp.style.setProperty("--d", s.d + "s");
      sp.style.setProperty("--delay", s.delay + "s");
      sp.style.setProperty("--sz", s.sz + "px");
      box.appendChild(sp);
    });
    nav.insertBefore(box, nav.firstChild);
  }

  /* Film Sprocket Pan: gentle one-way loop across each ember filmstrip. It
     drifts continuously and wraps seamlessly (the frames are duplicated once, so
     rewinding by one set is invisible, with no snap-back). Runs continuously (no
     hover pause); it yields for a moment only when the visitor drives the strip
     manually (nav buttons, wheel, touch) so the nav and lightbox keep working,
     then resumes on its own. */
  function wireFilmstripPan() {
    each(qsa(".filmstrip"), function (strip) {
      if (!strip.children.length) return;
      var wrap = strip.closest(".filmstrip-wrap") || strip;

      /* Duplicate the frames once so the one-way pan wraps without a visible
         jump: once the strip has scrolled exactly one original set, we rewind by
         that set width. The pixels on screen are identical at that instant, so
         the loop is seamless (replaces the old hard scrollLeft = 0 reset).
         Clones are inert: skipped by the lightbox and the a11y/tab tree. */
      if (strip.getAttribute("data-looped") !== "1") {
        Array.prototype.slice.call(strip.children).forEach(function (node) {
          var clone = node.cloneNode(true);
          clone.setAttribute("data-clone", "");
          clone.setAttribute("aria-hidden", "true");
          clone.setAttribute("tabindex", "-1");
          strip.appendChild(clone);
        });
        strip.setAttribute("data-looped", "1");
      }

      var manualUntil = 0;
      var selfScroll = false;
      var pos = -1;
      /* iOS runs momentum scrolling on the compositor and keeps moving the strip for a second or
         more after the last touchmove. Writing scrollLeft during that window CANCELS the fling,
         which is what made the strip feel stuck or snap back on iPhone: the old yield lasted 900ms
         from touchmove, so the pan resumed mid-flight.
         The scroll event is the signal that survives momentum, but it fires asynchronously and
         several of our own writes coalesce into one, so a value comparison misreads our drift as
         the visitor. A flag set immediately before each write attributes it exactly. */
      function yieldPan(ms) {
        var now = window.performance ? performance.now() : Date.now();
        var until = now + (ms || 1200);
        if (until > manualUntil) manualUntil = until;
        pos = -1;                                   // resync to wherever the visitor left it
      }
      strip.addEventListener("wheel", function () { yieldPan(); }, { passive: true });
      each(["touchstart", "touchmove", "touchend", "touchcancel", "pointerdown"], function (evt) {
        strip.addEventListener(evt, function () { yieldPan(2000); }, { passive: true });
      });
      strip.addEventListener("scroll", function () {
        if (selfScroll) { selfScroll = false; return; }
        yieldPan();
      }, { passive: true });
      each(qsa("[data-dir]", wrap), function (b) { b.addEventListener("click", function () { yieldPan(); }); });
      function step() {
        window.requestAnimationFrame(step);
        if ((window.performance ? performance.now() : Date.now()) < manualUntil) return;
        var frames = strip.children;
        var firstClone = frames[frames.length >> 1];   // clones are the second half
        if (!firstClone) return;
        var span = firstClone.offsetLeft - frames[0].offsetLeft;   // one original set width
        if (span <= 4) return;                          // not laid out yet
        /* The position is accumulated HERE, not read back off the element. A browser that reports
           scrollLeft as a whole number swallows a 0.405px step entirely, so reading it back each
           frame pins the strip at its starting offset and the pan never moves at all. */
        if (pos < 0) pos = strip.scrollLeft;
        pos += 0.405;
        if (pos >= firstClone.offsetLeft) pos -= span;
        selfScroll = true;
        strip.scrollLeft = pos;
      }
      window.requestAnimationFrame(step);
    });
  }

  /* Per-page scroll-in / cursor effects on the work galleries + teasers. */
  function wireEntranceEffects() {
    function tiles() {
      var out = [];
      each(qsa(".grid .item"), function (it) {
        if (!it.classList.contains("play")) out.push(it);
      });
      return out;
    }
    function teasers() { return Array.prototype.slice.call(qsa(".coming-teaser .t")); }
    function addIn(el) { el.classList.add("in"); }
    function rmIn(el) { el.classList.remove("in"); }

    if (PAGE === "fnb") {
      var kb = tiles();
      each(kb, function (el) {
        el.classList.add("kb");
        /* Randomise each tile's Ken Burns origin + pan direction so the grid
           no longer zooms in unison, every photo drifts its own way. */
        el.style.setProperty("--kb-ox", (30 + Math.round(Math.random() * 40)) + "%");
        el.style.setProperty("--kb-oy", (30 + Math.round(Math.random() * 40)) + "%");
        el.style.setProperty("--kb-tx", (Math.random() * 6 - 3).toFixed(1) + "%");
        el.style.setProperty("--kb-ty", (Math.random() * 6 - 3).toFixed(1) + "%");
      });
      observeReplay(kb, addIn, rmIn);
      return;
    }

    if (PAGE === "interiors") {
      var rf = tiles();
      each(rf, function (el) { el.classList.add("rf"); });
      observeReplay(rf, addIn, rmIn);
      return;
    }

    if (PAGE === "events") {
      var dev = tiles();
      each(dev, function (el) {
        el.classList.add("dev-tile");
        fxOverlay(el, "cast");
        fxOverlay(el, "bath");
        fxOverlay(el, "sheen");
      });
      observeReplay(dev, developTile, undevelopTile, { threshold: 0.15 });
      return;
    }

    if (PAGE === "lifestyle") {
      var duo = tiles();
      each(duo, function (el) { el.classList.add("duo"); fxOverlay(el, "tint"); });
      observeReplay(duo, addIn, rmIn);
      return;
    }

    if (PAGE === "hospitality") {
      /* Film Grain Dissolve, chosen for Hospitality on its coming-soon teasers and carried onto the
         live gallery the way the other pages carry theirs. Teasers keep it if the page goes back. */
      var grain = tiles().concat(teasers());
      each(grain, function (el) { el.classList.add("grain"); fxOverlay(el, "noise"); });
      observeReplay(grain, addIn, rmIn);
      return;
    }

    if (PAGE === "products") {
      each(tiles(), function (el) {
        el.classList.add("torch");
        fxOverlay(el, "mask");
        function moveTorch(clientX, clientY) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--mx", ((clientX - r.left) / r.width * 100) + "%");
          el.style.setProperty("--my", ((clientY - r.top) / r.height * 100) + "%");
        }
        el.addEventListener("mousemove", function (e) { moveTorch(e.clientX, e.clientY); });
        el.addEventListener("mouseleave", function () {
          el.style.setProperty("--mx", "50%");
          el.style.setProperty("--my", "50%");
        });
        /* Touch: no cursor, so drag the spotlight instead. The .is-touching
           class marks the drag and each move tracks the finger. On the
           gallery the touch media query keeps the mask hidden, so scrolling
           past a tile never darkens it. */
        function touchTorch(e) {
          var t = e.touches && e.touches[0]; if (!t) return;
          moveTorch(t.clientX, t.clientY);
        }
        el.addEventListener("touchstart", function (e) {
          el.classList.add("is-touching");
          touchTorch(e);
        }, { passive: true });
        el.addEventListener("touchmove", touchTorch, { passive: true });
        el.addEventListener("touchend", function () { el.classList.remove("is-touching"); });
        el.addEventListener("touchcancel", function () { el.classList.remove("is-touching"); });
      });
    }
  }

  /* Darkroom develop / undevelop, mirroring the Events standalone portfolio. */
  function developTile(el) {
    el.classList.add("developing");
    void el.offsetWidth; /* reflow so the sheen sweep restarts */
    el.classList.add("developed");
    if (el._devT) clearTimeout(el._devT);
    el._devT = setTimeout(function () { el.classList.remove("developing"); }, 2600);
  }
  function undevelopTile(el) {
    if (el._devT) { clearTimeout(el._devT); el._devT = null; }
    el.classList.remove("developing");
    el.classList.remove("developed");
  }

  /* =====================================================================
     ENQUIRE FORM
     ===================================================================== */
  function wireForm(form) {
    each(form.querySelectorAll(".pill"), function (pill) {
      pill.addEventListener("click", function () {
        var nowOn = pill.getAttribute("aria-pressed") !== "true";
        pill.setAttribute("aria-pressed", nowOn ? "true" : "false");
        var key = pill.getAttribute("data-key");
        if (!key) return;
        var sub = form.querySelector('.subpill-group[data-for="' + key + '"]');
        if (!sub) return;
        sub.hidden = !nowOn;
        pill.setAttribute("aria-expanded", nowOn ? "true" : "false");
        if (!nowOn) {
          each(sub.querySelectorAll('.pill[aria-pressed="true"]'), function (sp) {
            sp.setAttribute("aria-pressed", "false");
          });
        }
      });
    });

    function picks() {
      var out = [];
      each(form.querySelectorAll('.pill[aria-pressed="true"]'), function (p) {
        out.push(p.textContent.trim());
      });
      return out;
    }
    function val(name) {
      var f = form.querySelector('[name="' + name + '"]');
      return f ? f.value.trim() : "";
    }
    function status(msg) { form.querySelector(".form-status").textContent = msg; }

    function validate() {
      var name = val("name"), email = val("email"), brand = val("brand");
      if (!name || !email || !brand) {
        status("Please add your name, email, and the brand or project name.");
        return null;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        status("That email address looks off. Mind checking it?");
        return null;
      }
      return { name: name, email: email, brand: brand, phone: val("phone"), message: val("message"), looking: picks() };
    }

    function compose(d) {
      var lines = [
        "Name: " + d.name,
        "Email: " + d.email
      ];
      if (d.phone) lines.push("Phone: " + d.phone);
      lines.push("Brand / Project: " + d.brand);
      if (d.looking.length) lines.push("Looking for: " + d.looking.join(", "));
      if (d.message) lines.push("Details: " + d.message);
      return lines.join("\n");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = validate(); if (!d) return;
      track("Lead", {
        content_name: "Enquiry form",
        content_category: PAGE,
        contact_method: "email",
        looking_for: d.looking.join(", ")
      }, { email: d.email, phone: d.phone });
      var subject = "Project enquiry from " + d.name + " (" + d.brand + ")";
      var body = compose(d);
      var mailto = "mailto:" + SITE.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(SITE.email) +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      /* Try the visitor's email app. When no mail handler is registered (common
         on browsers where Gmail is the webmail of choice), the mailto quietly
         does nothing, so always surface a one-click "compose in Gmail" link,
         built via DOM with encoded params (no innerHTML), as the fallback. */
      var s = form.querySelector(".form-status");
      s.textContent = "Opening your email app. If nothing opens, ";
      var a = document.createElement("a");
      a.href = gmail; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = "compose in Gmail";
      s.appendChild(a);
      s.appendChild(document.createTextNode(" instead. We\u2019ll reply within two working days."));
      window.location.href = mailto;
    });

    form.querySelector("[data-wa]").addEventListener("click", function () {
      var d = validate(); if (!d) return;
      track("Lead", {
        content_name: "Enquiry form",
        content_category: PAGE,
        contact_method: "whatsapp",
        looking_for: d.looking.join(", ")
      }, { email: d.email, phone: d.phone });
      var msg = "Hi " + (SITE.name || "Ember & Frames") + "! I would like to enquire.\n\n" + compose(d);
      window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      status("Opening WhatsApp. Please send the pre-filled message to complete your enquiry. We’ll reply within two working days.");
    });
  }

  /* =====================================================================
     WHATSAPP FAB (desktop lifts above footer; touch never lifts)
     ===================================================================== */
  function buildWaFab() {
    if (!SITE.whatsapp) return;
    var msg = "Hi " + (SITE.name || "Ember & Frames") + ", I came across your studio and I'd love to talk about a shoot.";
    var fab = h(
      '<a class="wa-fab" href="https://wa.me/' + SITE.whatsapp + "?text=" + encodeURIComponent(msg) + '" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">' +
        '<span class="wa-fab-label">Chat on WhatsApp</span>' +
        '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.001 3C9.376 3 4 8.373 4 14.99c0 2.64.875 5.105 2.36 7.121L4 29l7.062-2.297a12.05 12.05 0 0 0 4.94 1.061h.005c6.624 0 12-5.373 12-11.99 0-3.205-1.246-6.218-3.51-8.482A11.927 11.927 0 0 0 16.001 3zm0 21.97h-.004a9.96 9.96 0 0 1-5.073-1.388l-.364-.216-4.19 1.362 1.376-4.084-.237-.376a9.96 9.96 0 0 1-1.527-5.297c0-5.5 4.478-9.974 9.978-9.974 2.665 0 5.171 1.04 7.054 2.926A9.91 9.91 0 0 1 25.98 14.99c0 5.5-4.478 9.98-9.979 9.98zm5.482-7.473c-.301-.151-1.78-.878-2.056-.978-.276-.1-.477-.151-.678.151s-.778.978-.954 1.179c-.176.201-.352.226-.653.075-.301-.151-1.27-.469-2.42-1.493-.894-.798-1.498-1.785-1.674-2.087-.176-.301-.019-.464.132-.615.135-.135.301-.352.452-.527.151-.176.201-.301.301-.502.1-.201.05-.377-.025-.527-.075-.151-.678-1.633-.929-2.236-.245-.587-.494-.507-.678-.517l-.578-.01c-.201 0-.527.075-.803.377-.276.301-1.054 1.029-1.054 2.51 0 1.481 1.079 2.911 1.229 3.112.151.201 2.123 3.241 5.144 4.541.719.31 1.279.495 1.717.633.722.229 1.378.197 1.898.12.579-.087 1.78-.728 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.125-.276-.201-.578-.352z"/></svg>' +
      "</a>"
    );
    BODY.appendChild(fab);

    var footer = document.querySelector(".footer");
    if (!footer) return;
    /* Only mouse-driven browsers (hover + fine pointer) lift the FAB above the footer.
       Touch devices (phones and tablets) never lift; the FAB stays at its CSS default. */
    function isDesktop() {
      return !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    }
    function update() {
      if (!isDesktop()) { fab.style.bottom = ""; return; }
      var rect = footer.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var overlap = vh - rect.top;
      fab.style.bottom = (overlap > 0 ? overlap + 12 : 22) + "px";
    }
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
  }

  /* =====================================================================
     OUTBOUND CONTACT TRACKING
     ===================================================================== */
  function wireOutboundContacts() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (href.indexOf("mailto:") === 0) {
        track("Contact", { contact_method: "email", content_category: PAGE });
      } else if (href.indexOf("https://wa.me/") === 0) {
        track("Contact", {
          contact_method: "whatsapp",
          content_category: PAGE,
          content_name: a.classList.contains("wa-fab") ? "Floating button" : "Contact section"
        });
      }
    });
  }

  /* =====================================================================
     SMOOTH ANCHORS (account for sticky header)
     ===================================================================== */
  function wireAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href").slice(1);
      if (!id || id === "top") return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    });
  }

  /* =====================================================================
     BOOT
     ===================================================================== */
  function boot() {
    buildHeader();
    renderGalleries();
    buildServices();
    buildAbout();
    buildContact();
    buildEnquire();
    buildFooter();
    buildLightbox();
    enhanceHeroes();
    buildWaFab();
    wireTabs();
    wireFilmstrip();
    wireReveal();
    enhanceMotion();
    wireAnchors();
    wireOutboundContacts();
    window.addEventListener("resize", scheduleMasonry, { passive: true });
    fitStrips();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitStrips);
    window.addEventListener("resize", scheduleStrips, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
