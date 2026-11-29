/* Saraswati Vidyapeeth: shared layout, motion and forms */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var C = window.SV_CONFIG || {};

  var ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 8h13M9 3l5 5-5 5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
  };
  window.SV_ICON = ICON;

  var MARK =
    '<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">' +
    '<path d="M6 37V18a14 14 0 0 1 28 0v19" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
    '<path d="M20 12.5c-2.8 3.9-2.8 8.9 0 13.2 2.8-4.3 2.8-9.3 0-13.2Z" fill="#a87c3f"/>' +
    '<path d="M19.4 26.4c-4.3-.6-7.8-3.6-8.9-8.2 4.2.3 7.8 3.4 8.9 8.2ZM20.6 26.4c4.3-.6 7.8-3.6 8.9-8.2-4.2.3-7.8 3.4-8.9 8.2Z" fill="currentColor"/>' +
    '<path d="M12 31h16" stroke="#a87c3f" stroke-width="1.6"/></svg>';

  var NAV = [
    ["About", "about.html"],
    ["Services", "services.html"],
    ["Study Abroad", "study-abroad.html"],
    ["Scholarships", "scholarships.html"],
    ["Resources", "resources.html"],
    ["FAQ", "faq.html"],
  ];

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function navLinks() {
    return NAV.map(function (n) {
      var cur = here === n[1] ? ' aria-current="page"' : "";
      return '<li><a href="' + n[1] + '"' + cur + ">" + n[0] + "</a></li>";
    }).join("");
  }

  var brandHTML =
    '<a class="brand" href="index.html" aria-label="' + C.brand + ' home">' + MARK +
    '<span class="brand-name">Saraswati Vidyapeeth<small>Career &amp; Admissions Counsel</small></span></a>';

  /* ---------- Header ---------- */
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap">' + brandHTML +
      '<nav class="nav" aria-label="Primary"><ul>' + navLinks() + "</ul></nav>" +
      '<div class="header-cta"><a class="btn btn-sm" href="contact.html">Book a session ' + ICON.arrow + "</a></div>" +
      '<button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>' +
      "</div>";

    var mm = document.createElement("div");
    mm.className = "mobile-menu";
    mm.id = "mobile-menu";
    mm.setAttribute("aria-hidden", "true");
    mm.innerHTML =
      "<nav aria-label=\"Mobile\"><ul>" +
      [["Home", "index.html"]].concat(NAV).concat([["Book a session", "contact.html"]]).map(function (n, i) {
        return '<li><a href="' + n[1] + '">' + n[0] + "<span>0" + (i + 1) + "</span></a></li>";
      }).join("") +
      "</ul></nav>" +
      '<div class="mm-foot"><a href="tel:' + C.phoneE164 + '">' + C.phoneDisplay + '</a><a href="mailto:' + C.email + '">' + C.email + "</a></div>";
    document.body.appendChild(mm);

    var toggle = header.querySelector(".menu-toggle");
    function setMenu(open) {
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mm.setAttribute("aria-hidden", String(!open));
    }
    toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

    var lastY = 0;
    function onScroll() {
      var y = window.scrollY;
      header.classList.toggle("scrolled", y > 24);
      header.classList.toggle("hide", y > 400 && y > lastY && !document.body.classList.contains("menu-open"));
      lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    var year = new Date().getFullYear();
    footer.innerHTML =
      '<div class="wrap">' +
      '<div class="footer-top">' +
      '<div class="footer-brand">' + brandHTML +
      "<p>Independent career and admissions counsel for students and families, in India and abroad.</p>" +
      '<p class="hindi" style="color:var(--brass-2);margin-top:8px">सपनों से सफलता की ओर।</p></div>' +
      "<div><h4>Explore</h4><ul>" +
      NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + n[0] + "</a></li>"; }).join("") +
      "</ul></div>" +
      "<div><h4>Contact</h4><ul>" +
      '<li><a href="tel:' + C.phoneE164 + '">' + C.phoneDisplay + "</a></li>" +
      '<li><a href="mailto:' + C.email + '">' + C.email + "</a></li>" +
      '<li><a href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener">WhatsApp us</a></li>' +
      '<li><a href="contact.html">Book a session</a></li>' +
      "</ul></div>" +
      "<div><h4>The admissions letter</h4>" +
      '<p style="color:var(--on-dark-muted);font-size:.92rem;margin-bottom:16px">Deadlines, exam windows and scholarship alerts, once a month. No spam.</p>' +
      '<form data-form="newsletter" data-subject="Newsletter sign-up" novalidate>' +
      '<div class="form-body"><div class="newsletter">' +
      '<label class="hp">Leave empty<input type="checkbox" name="botcheck" tabindex="-1"></label>' +
      '<label for="nl-email" class="hp">Email</label>' +
      '<input id="nl-email" class="input" type="email" name="email" placeholder="Your email" required autocomplete="email">' +
      '<button class="btn btn-light" type="submit" aria-label="Subscribe">' + ICON.arrow + "</button></div>" +
      '<div class="form-status" role="alert"></div></div>' +
      '<div class="form-success" role="status">Thank you. You\'re on the list.</div>' +
      "</form></div>" +
      "</div>" +
      '<div class="footer-word" aria-hidden="true">Vidyapeeth</div>' +
      '<div class="footer-bottom"><span>© ' + year + " Saraswati Vidyapeeth. All rights reserved.</span>" +
      '<nav aria-label="Legal"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="contact.html">Contact</a></nav></div>' +
      "</div>";
  }

  /* ---------- Hero intro + reveal ---------- */
  var hero = document.querySelector(".hero");
  if (hero) setTimeout(function () { hero.classList.add("ready"); }, 60);

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Marquee duplication ---------- */
  document.querySelectorAll(".marquee-track").forEach(function (t) { t.innerHTML += t.innerHTML; });

  /* ---------- Forms (Web3Forms) ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^\+?[0-9\s-]{10,15}$/;

  function validateField(el) {
    var field = el.closest(".field");
    var v = (el.value || "").trim();
    var ok = true;
    if (el.type === "checkbox") ok = !el.required || el.checked;
    else if (el.required && !v) ok = false;
    else if (v && el.type === "email") ok = EMAIL_RE.test(v);
    else if (v && el.type === "tel") ok = PHONE_RE.test(v);
    if (field) field.classList.toggle("invalid", !ok);
    return ok;
  }

  function validateScope(scope) {
    var ok = true, first = null;
    scope.querySelectorAll("input, select, textarea").forEach(function (el) {
      if (el.name === "botcheck" || el.type === "hidden") return;
      if (!validateField(el)) { ok = false; first = first || el; }
    });
    if (first) first.focus();
    return ok;
  }

  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("blur", function () { if (el.value) validateField(el); });
      el.addEventListener("input", function () {
        var f = el.closest(".field");
        if (f && f.classList.contains("invalid")) validateField(el);
      });
    });

    // multi-step
    var steps = form.querySelectorAll(".form-step");
    var bars = form.querySelectorAll(".stepper span");
    var cur = 0;
    function show(i) {
      steps.forEach(function (s, k) { s.classList.toggle("active", k === i); });
      bars.forEach(function (b, k) { b.classList.toggle("on", k <= i); });
      cur = i;
    }
    if (steps.length) {
      show(0);
      form.querySelectorAll("[data-next]").forEach(function (b) {
        b.addEventListener("click", function () { if (validateScope(steps[cur])) show(Math.min(cur + 1, steps.length - 1)); });
      });
      form.querySelectorAll("[data-prev]").forEach(function (b) {
        b.addEventListener("click", function () { show(Math.max(cur - 1, 0)); });
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) { status.className = "form-status"; status.textContent = ""; }
      if (steps.length && cur < steps.length - 1) {
        if (validateScope(steps[cur])) show(cur + 1);
        return;
      }
      if (!validateScope(steps.length ? steps[cur] : form)) return;

      var btn = form.querySelector('button[type="submit"]');
      var data = {};
      new FormData(form).forEach(function (val, key) {
        data[key] = data[key] ? data[key] + ", " + val : val;
      });
      if (data.botcheck) return; // bot

      if (!C.WEB3FORMS_KEY || C.WEB3FORMS_KEY.indexOf("YOUR_") === 0) {
        if (status) {
          status.className = "form-status error";
          status.textContent = "We couldn't send this right now. Please call or WhatsApp us on " + C.phoneDisplay + ".";
        }
        console.warn("[SV] Set WEB3FORMS_KEY in assets/js/config.js to enable form delivery.");
        return;
      }

      data.access_key = C.WEB3FORMS_KEY;
      data.subject = (form.dataset.subject || "Website enquiry") + " | " + C.brand;
      data.from_name = C.brand + " website";
      data.page = location.pathname;
      delete data.botcheck;

      if (btn) btn.setAttribute("aria-busy", "true");
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.success, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.j && res.j.message);
          form.classList.add("sent");
          var s = form.querySelector(".form-success");
          if (s) { s.setAttribute("tabindex", "-1"); s.focus({ preventScroll: true }); }
        })
        .catch(function () {
          if (status) {
            status.className = "form-status error";
            status.textContent = "Something went wrong while sending. Please try again, or WhatsApp us on " + C.phoneDisplay + ".";
          }
        })
        .finally(function () { if (btn) btn.removeAttribute("aria-busy"); });
    });
  });

  /* Open accordion item from #hash */
  function openHash() {
    if (!location.hash) return;
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView({ block: "start" }); }
  }
  window.addEventListener("hashchange", openHash);
  openHash();

  /* Prefill interest from ?topic= */
  var topic = new URLSearchParams(location.search).get("topic");
  if (topic) {
    var sel = document.querySelector('select[name="interest"]');
    if (sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.value === topic) sel.value = topic; });
  }
})();
