(function () {
  "use strict";
  var STORAGE_KEY = "avc_lang";
  var WA = "https://wa.me/966533667844";
  var I18N = window.AVC_I18N || {};

  function getLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "en" || q === "ar") return q;
      var s = localStorage.getItem(STORAGE_KEY);
      if (s === "en" || s === "ar") return s;
    } catch (e) {}
    return "ar";
  }

  function setLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.toString());
    applyLang(lang);
  }

  function t(lang) {
    return I18N[lang] || I18N.ar;
  }

  function basePath() {
    var p = location.pathname.replace(/\\/g, "/");
    if (p.indexOf("/services/") >= 0 || p.indexOf("/sectors/") >= 0 || p.indexOf("/demos/") >= 0) return "../";
    if (p.indexOf("/gallery/") >= 0) return "../";
    return "./";
  }

  function withLang(href, lang) {
    if (!href || href.indexOf("http") === 0 || href.indexOf("mailto:") === 0 || href.indexOf("wa.me") >= 0) return href;
    var sep = href.indexOf("?") >= 0 ? "&" : "?";
    if (href.indexOf("lang=") >= 0) return href.replace(/([?&])lang=(ar|en)/, "$1lang=" + lang);
    return href + sep + "lang=" + lang;
  }

  function applyLang(lang) {
    var dict = t(lang);
    document.documentElement.lang = dict.lang;
    document.documentElement.dir = dict.dir;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = key.split(".").reduce(function (o, k) { return o && o[k]; }, dict);
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var val = key.split(".").reduce(function (o, k) { return o && o[k]; }, dict);
      if (typeof val === "string") el.innerHTML = val;
    });
    document.querySelectorAll("[data-ar],[data-en]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en" : "data-ar");
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-ar-html],[data-en-html]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en-html" : "data-ar-html");
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-ar-placeholder],[data-en-placeholder]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en-placeholder" : "data-ar-placeholder");
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!h || h.charAt(0) === "#" || h.indexOf("javascript:") === 0) return;
      if (h.indexOf("mailto:") === 0 || h.indexOf("tel:") === 0 || h.indexOf("http") === 0) return;
      a.setAttribute("href", withLang(h.split("?")[0] + (h.indexOf("?") >= 0 ? "?" + h.split("?")[1].replace(/lang=(ar|en)&?|&?lang=(ar|en)/g, "").replace(/^&|&$/g, "") : ""), lang).replace(/\?$/, "").replace(/\?&/, "?"));
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    document.dispatchEvent(new CustomEvent("avc:lang", { detail: { lang: lang } }));
  }

  function injectChrome() {
    var root = document.getElementById("site-chrome");
    if (!root) return;
    var bp = basePath();
    var lang = getLang();
    var dict = t(lang);
    root.innerHTML =
      '<a class="skip" href="#main">Skip</a>' +
      '<header class="site-header"><div class="wrap bar">' +
      '<a class="brand" href="' + withLang(bp + "index.html", lang) + '">' +
      '<span class="brand-mark">AVC</span><span><strong data-i18n="brand">AVC</strong><em data-i18n="brandSub">' + dict.brandSub + "</em></span></a>" +
      '<button class="nav-toggle" type="button" aria-label="Menu" id="navToggle">☰</button>' +
      '<nav class="nav" id="mainNav">' +
      '<a href="' + withLang(bp + "index.html", lang) + '" data-i18n="nav.home">' + dict.nav.home + "</a>" +
      '<a href="' + withLang(bp + "services/index.html", lang) + '" data-i18n="nav.services">' + dict.nav.services + "</a>" +
      '<a href="' + withLang(bp + "sectors/index.html", lang) + '" data-i18n="nav.sectors">' + dict.nav.sectors + "</a>" +
      '<a href="' + withLang(bp + "gallery/index.html", lang) + '" data-i18n="nav.gallery">' + dict.nav.gallery + "</a>" +
      '<a href="' + withLang(bp + "about.html", lang) + '" data-i18n="nav.about">' + dict.nav.about + "</a>" +
      '<a href="' + withLang(bp + "contact.html", lang) + '" data-i18n="nav.contact">' + dict.nav.contact + "</a>" +
      '<span class="lang-switch" role="group" aria-label="Language">' +
      '<button type="button" data-lang="ar">عربي</button><button type="button" data-lang="en">EN</button></span>' +
      '<a class="nav-cta" href="' + withLang(bp + "request.html", lang) + '" data-i18n="nav.request">' + dict.nav.request + "</a>" +
      "</nav></div></header>";

    var foot = document.getElementById("site-footer");
    if (foot) {
      foot.innerHTML =
        '<footer class="site-footer"><div class="wrap cols">' +
        "<div><strong>AVC</strong><p data-i18n=\"footer.blurb\">" + dict.footer.blurb + "</p>" +
        '<p class="note" data-i18n="footer.note">' + dict.footer.note + "</p></div>" +
        "<div><strong data-i18n=\"footer.services\">" + dict.footer.services + "</strong>" +
        '<p><a href="' + withLang(bp + "services/index.html", lang) + '">AI · Web · CRM · Automation</a></p></div>' +
        "<div><strong data-i18n=\"footer.sectors\">" + dict.footer.sectors + "</strong>" +
        '<p><a href="' + withLang(bp + "sectors/index.html", lang) + '">Restaurants · Clinics · Retail</a></p></div>' +
        "<div><strong data-i18n=\"footer.legal\">" + dict.footer.legal + "</strong>" +
        '<p><a href="' + withLang(bp + "privacy.html", lang) + '" data-i18n="footer.privacy">' + dict.footer.privacy + "</a><br>" +
        '<a href="' + withLang(bp + "terms.html", lang) + '" data-i18n="footer.terms">' + dict.footer.terms + "</a><br>" +
        '<a href="' + withLang(bp + "faq.html", lang) + '" data-i18n="footer.faq">' + dict.footer.faq + "</a></p></div>" +
        "</div></footer>" +
        '<a class="wa-fab" href="' + WA + '" target="_blank" rel="noopener" data-i18n="wa">' + dict.wa + "</a>";
    }

    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () { nav.classList.toggle("open"); });
    }
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  function reveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    function showAll() {
      nodes.forEach(function (n) { n.classList.add("in"); });
    }
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px 80px 0px" });
    nodes.forEach(function (n) { io.observe(n); });
    setTimeout(showAll, 1200);
  }

  function filters() {
    var bar = document.querySelector(".filters");
    if (!bar) return;
    var items = document.querySelectorAll("[data-filter-item]");
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      bar.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      items.forEach(function (it) {
        var tags = (it.getAttribute("data-filter-item") || "").split(",");
        it.style.display = f === "all" || tags.indexOf(f) >= 0 ? "" : "none";
      });
    });
  }

  function inquiryForm() {
    var form = document.getElementById("projectForm");
    if (!form) return;
    var status = document.getElementById("formStatus");
    var submitting = false;
    var lastHash = "";

    function hashPayload(o) {
      return [o.name, o.contact, o.business, o.projectType, o.need].join("|").toLowerCase();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitting) return;
      var fd = new FormData(form);
      var data = {
        name: String(fd.get("name") || "").trim(),
        contact: String(fd.get("contact") || "").trim(),
        business: String(fd.get("business") || "").trim(),
        projectType: String(fd.get("projectType") || "").trim(),
        need: String(fd.get("need") || "").trim(),
        budget: String(fd.get("budget") || "").trim(),
        timeline: String(fd.get("timeline") || "").trim(),
        website: String(fd.get("website") || "").trim(),
        privacy: fd.get("privacy") === "on"
      };
      var errs = [];
      if (data.name.length < 2) errs.push("name");
      if (data.contact.length < 5) errs.push("contact");
      if (data.business.length < 2) errs.push("business");
      if (!data.projectType) errs.push("projectType");
      if (data.need.length < 10) errs.push("need");
      if (!data.privacy) errs.push("privacy");
      form.querySelectorAll(".error").forEach(function (n) { n.remove(); });
      errs.forEach(function (id) {
        var field = form.querySelector('[name="' + id + '"]');
        if (!field) return;
        var msg = document.createElement("div");
        msg.className = "error";
        msg.textContent = document.documentElement.lang === "en" ? "Required / invalid" : "مطلوب أو غير صالح";
        field.parentNode.appendChild(msg);
      });
      if (errs.length) {
        if (status) status.textContent = document.documentElement.lang === "en" ? "Please fix the highlighted fields." : "صحّح الحقول المميزة.";
        return;
      }
      var h = hashPayload(data);
      if (h === lastHash) {
        if (status) status.textContent = document.documentElement.lang === "en" ? "Duplicate submission blocked." : "تم منع الإرسال المكرر.";
        return;
      }
      submitting = true;
      if (status) status.textContent = document.documentElement.lang === "en" ? "Sending…" : "جاري الإرسال…";

      var id = "inq_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      var payload = Object.assign({ id: id, createdAt: new Date().toISOString(), source: "avc-site", lang: getLang() }, data);
      try {
        var store = JSON.parse(localStorage.getItem("avc_inquiries") || "[]");
        store.unshift(payload);
        localStorage.setItem("avc_inquiries", JSON.stringify(store.slice(0, 50)));
      } catch (err) {}

      var subject = encodeURIComponent("AVC Project Request — " + data.business);
      var body = encodeURIComponent(
        "ID: " + id + "\nName: " + data.name + "\nContact: " + data.contact +
        "\nBusiness: " + data.business + "\nType: " + data.projectType +
        "\nNeed: " + data.need + "\nBudget: " + data.budget +
        "\nTimeline: " + data.timeline + "\nWebsite: " + data.website +
        "\nLang: " + getLang()
      );
      var mailto = "mailto:waleed.alhabib11@gmail.com?subject=" + subject + "&body=" + body;

      // FormSubmit free endpoint (no paid stack). Falls back to mailto + WA.
      var endpoint = "https://formsubmit.co/ajax/waleedalhabib11@gmail.com";
      function finish(ok) {
        lastHash = h;
        submitting = false;
        if (status) {
          status.className = "success-box";
          status.innerHTML = ok
            ? (document.documentElement.lang === "en"
              ? "Request received. Reference: <span class=\"ltr\">" + id + "</span>. We will reply on your contact channel."
              : "تم استلام طلبك. المرجع: <span class=\"ltr\">" + id + "</span>. سنتواصل عبر وسيلة الاتصال التي أدخلتها.")
            : (document.documentElement.lang === "en"
              ? "Saved locally. Opening email draft as backup. Reference: <span class=\"ltr\">" + id + "</span>."
              : "حُفظ الطلب محليًا. سيفتح مسودة بريد احتياطية. المرجع: <span class=\"ltr\">" + id + "</span>.");
        }
        if (!ok) window.open(mailto, "_blank");
        form.reset();
      }
      var settled = false;
      function once(ok) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        finish(ok);
      }
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) try { ctrl.abort(); } catch (e) {}
        once(false);
      }, 7000);
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: ctrl ? ctrl.signal : undefined,
        body: JSON.stringify({
          _subject: "AVC Project Request — " + data.business,
          name: data.name,
          contact: data.contact,
          business: data.business,
          projectType: data.projectType,
          need: data.need,
          budget: data.budget,
          timeline: data.timeline,
          website: data.website,
          inquiryId: id,
          _template: "table"
        })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function () {
          once(!!r.ok);
        });
      }).catch(function () {
        once(false);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectChrome();
    applyLang(getLang());
    reveal();
    filters();
    inquiryForm();
  });

  window.AVC = { getLang: getLang, setLang: setLang, withLang: withLang, WA: WA };
})();
