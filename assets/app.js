(function () {
  "use strict";
  var STORAGE_KEY = "avc_lang";
  (function loadMetricool() {
    var head = document.getElementsByTagName("head")[0];
    var s = document.createElement("script");
    s.type = "text/javascript";
    s.src = "https://tracker.metricool.com/resources/be.js";
    s.onload = function () {
      if (window.beTracker && typeof window.beTracker.t === "function") {
        window.beTracker.t({ hash: "83f3b6eca9d253380e6fc03c37303dd2" });
      }
    };
    head.appendChild(s);
  })();
  var WA = "https://wa.me/966533667844";
  var I18N = window.AVC_I18N || {};
  var INTAKE_API = "https://84-13-145-169.sslip.io/api/service-requests";
  var SERVICE_MAP = {
    website: "svc-web-ecommerce",
    chatbot: "svc-ai-agents",
    crm: "svc-business-automation",
    automation: "svc-business-automation",
    ai: "svc-ai-agents",
    other: "svc-custom-demand-validated"
  };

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
      '<button class="nav-toggle" type="button" aria-label="' + (lang === "en" ? "Menu" : "القائمة") + '" aria-controls="mainNav" aria-expanded="false" id="navToggle">☰</button>' +
      '<nav class="nav" id="mainNav" aria-label="' + (lang === "en" ? "Main navigation" : "التنقل الرئيسي") + '">' +
      '<a href="' + withLang(bp + "index.html", lang) + '" data-i18n="nav.home">' + dict.nav.home + "</a>" +
      '<a href="' + withLang(bp + "services/index.html", lang) + '" data-i18n="nav.services">' + dict.nav.services + "</a>" +
      '<a href="' + withLang(bp + "gallery/index.html", lang) + '" data-i18n="nav.gallery">' + dict.nav.gallery + "</a>" +
      '<a href="' + withLang(bp + "sectors/index.html", lang) + '" data-i18n="nav.sectors">' + dict.nav.sectors + "</a>" +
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
        '<p class="note" data-i18n="footer.note">' + dict.footer.note + "</p>" +
        '<ul class="footer-links">' +
        '<li><a href="' + withLang(bp + "contact.html", lang) + '">' + (lang === "en" ? "Contact" : "تواصل") + "</a></li>" +
        '<li><a href="' + WA + '" target="_blank" rel="noopener"><span class="contact-line">WhatsApp · +966 53 366 7844</span></a></li>' +
        '<li><a href="mailto:waleedalhabib11@gmail.com" class="contact-line">waleedalhabib11@gmail.com</a></li>' +
        "</ul></div>" +
        "<div><strong>" + (lang === "en" ? "Services" : "الخدمات") + "</strong>" +
        '<ul class="footer-links">' +
        '<li><a href="' + withLang(bp + "services/websites.html", lang) + '">' + (lang === "en" ? "Websites" : "تطوير المواقع") + "</a></li>" +
        '<li><a href="' + withLang(bp + "services/ai-agents.html", lang) + '">' + (lang === "en" ? "AI systems" : "أنظمة الذكاء الاصطناعي") + "</a></li>" +
        '<li><a href="' + withLang(bp + "services/chatbots.html", lang) + '">' + (lang === "en" ? "Chatbots" : "بوتات خدمة العملاء") + "</a></li>" +
        '<li><a href="' + withLang(bp + "services/automation.html", lang) + '">' + (lang === "en" ? "Automation" : "أتمتة الأعمال") + "</a></li>" +
        '<li><a href="' + withLang(bp + "services/crm.html", lang) + '">' + (lang === "en" ? "CRM" : "إدارة العملاء") + "</a></li>" +
        "</ul></div>" +
        "<div><strong>" + (lang === "en" ? "Demos and sectors" : "النماذج والقطاعات") + "</strong>" +
        '<ul class="footer-links">' +
        '<li><a href="' + withLang(bp + "gallery/index.html", lang) + '">' + (lang === "en" ? "Demo gallery" : "معرض النماذج") + "</a></li>" +
        '<li><a href="' + withLang(bp + "demos/salon-preview.html", lang) + '">' + (lang === "en" ? "Women's salon" : "صالون نسائي") + "</a></li>" +
        '<li><a href="' + withLang(bp + "demos/barber-preview.html", lang) + '">' + (lang === "en" ? "Men's barber" : "حلاق رجالي") + "</a></li>" +
        '<li><a href="' + withLang(bp + "sectors/index.html", lang) + '">' + (lang === "en" ? "Sectors" : "القطاعات") + "</a></li>" +
        '<li><a href="' + withLang(bp + "request.html", lang) + '">' + (lang === "en" ? "Request a project" : "اطلب مشروعك") + "</a></li>" +
        "</ul></div>" +
        "<div><strong data-i18n=\"footer.legal\">" + dict.footer.legal + "</strong>" +
        '<ul class="footer-links"><li><a href="' + withLang(bp + "privacy.html", lang) + '" data-i18n="footer.privacy">' + dict.footer.privacy + "</a></li>" +
        '<li><a href="' + withLang(bp + "terms.html", lang) + '" data-i18n="footer.terms">' + dict.footer.terms + "</a></li>" +
        '<li><a href="' + withLang(bp + "faq.html", lang) + '" data-i18n="footer.faq">' + dict.footer.faq + "</a></li></ul></div>" +
        '</div><div class="wrap footer-bottom"><span>© ' + new Date().getFullYear() + " AVC · " +
        (lang === "en" ? "All rights reserved." : "جميع الحقوق محفوظة.") +
        "</span><span>" + (lang === "en" ? "Freelance establishment · Riyadh" : "منشأة عمل حر · الرياض") +
        "</span></div></footer>" +
        '<a class="wa-fab" href="' + WA + '" target="_blank" rel="noopener" data-i18n="wa">' + dict.wa + "</a>";
    }

    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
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
    }, { threshold: 0.01, rootMargin: "0px 0px 120px 0px" });
    nodes.forEach(function (n) { io.observe(n); });
    setTimeout(showAll, 400);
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

    function detectContactMethod(value) {
    if (/@/.test(value)) return "email";
    if (/^\+?\d[\d\s-]{7,}$/.test(value.replace(/\s/g, ""))) return "phone";
    return "whatsapp";
  }

  function mapUrgency(timeline) {
    var t = String(timeline || "").toLowerCase();
    if (/عاجل|48|يومين|urgent|asap/.test(t)) return "urgent_48h";
    if (/مرن|flexible|شهر/.test(t)) return "flexible";
    return "standard_week";
  }

  function inquiryForm() {
    var form = document.getElementById("projectForm");
    if (!form) return;
    var status = document.getElementById("formStatus");
    var submitting = false;
    var lastHash = "";
    var formOpenedAt = Date.now();

    try {
      var qp = new URLSearchParams(location.search);
      var qType = qp.get("type");
      var qBiz = qp.get("business");
      var qDemo = qp.get("demo");
      var qSector = qp.get("sector");
      var qLead = qp.get("lead");
      if (qType && form.querySelector('[name="projectType"]')) {
        var sel = form.querySelector('[name="projectType"]');
        if (Array.prototype.some.call(sel.options || [], function (o) { return o.value === qType; })) {
          sel.value = qType;
        }
      }
      if (qBiz && form.querySelector('[name="business"]')) {
        form.querySelector('[name="business"]').value = qBiz.slice(0, 140);
      }
      if ((qDemo || qSector) && form.querySelector('[name="need"]')) {
        var needEl = form.querySelector('[name="need"]');
        if (!needEl.value.trim()) {
          needEl.value = (getLang() === "en"
            ? "Requesting a customized website similar to the preview"
            : "أرغب بتخصيص موقع مشابه لنموذج المعاينة") +
            (qBiz ? " (" + qBiz + ")" : "") +
            (qDemo ? " — " + qDemo : "") +
            (qLead ? " — lead:" + qLead : "");
        }
      }
    } catch (e) {}

    function hashPayload(o) {
      return [o.name, o.contact, o.business, o.projectType, o.need].join("|").toLowerCase();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitting) return;
      var fd = new FormData(form);
      if (String(fd.get("company_website") || "").trim()) {
        if (status) {
          status.className = "note";
          status.textContent = document.documentElement.lang === "en" ? "Rejected." : "رُفض الطلب.";
        }
        return;
      }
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
        if (status) {
          status.className = "note";
          status.textContent = document.documentElement.lang === "en" ? "Please fix the highlighted fields." : "صحّح الحقول المميزة.";
        }
        return;
      }
      var h = hashPayload(data);
      if (h === lastHash) {
        if (status) {
          status.className = "note";
          status.textContent = document.documentElement.lang === "en" ? "Duplicate submission blocked." : "تم منع الإرسال المكرر.";
        }
        return;
      }
      submitting = true;
      if (status) {
        status.className = "note";
        status.textContent = document.documentElement.lang === "en" ? "Sending to AVC servers…" : "جاري الإرسال إلى خوادم AVC…";
      }

      var details = data.need;
      if (data.website) details += "\n\nCurrent website: " + data.website;
      details += "\n\nSource: github-pages-public-site\nLang: " + getLang();

      var apiBody = {
        serviceId: SERVICE_MAP[data.projectType] || "svc-custom-demand-validated",
        clientName: data.name,
        companyOrProject: data.business,
        contactMethod: detectContactMethod(data.contact),
        contactValue: data.contact,
        projectDetails: details,
        selectedScope: [data.projectType],
        urgency: mapUrgency(data.timeline),
        budgetNote: data.budget || "",
        honeypot: "",
        formOpenedAt: formOpenedAt,
        attachments: []
      };

      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) try { ctrl.abort(); } catch (err) {}
      }, 12000);

      fetch(INTAKE_API, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: ctrl ? ctrl.signal : undefined,
        body: JSON.stringify(apiBody)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (json) {
          return { ok: r.ok, status: r.status, json: json };
        });
      }).then(function (res) {
        clearTimeout(timer);
        submitting = false;
        if (res.ok && res.json && res.json.ok && res.json.trackingRef) {
          lastHash = h;
          var ref = res.json.trackingRef;
          if (status) {
            status.className = "success-box";
            status.innerHTML = document.documentElement.lang === "en"
              ? "Request received on AVC servers. Tracking: <span class=\"ltr\">" + ref + "</span>. It is now in CRM."
              : "تم استلام طلبك على خوادم AVC. رقم التتبع: <span class=\"ltr\">" + ref + "</span>. وهو مسجّل في نظام العملاء.";
          }
          try {
            var store = JSON.parse(localStorage.getItem("avc_inquiries") || "[]");
            store.unshift({ trackingRef: ref, at: new Date().toISOString(), business: data.business, serverOk: true });
            localStorage.setItem("avc_inquiries", JSON.stringify(store.slice(0, 50)));
          } catch (err) {}
          form.reset();
          formOpenedAt = Date.now();
          return;
        }
        if (status) {
          status.className = "note";
          status.style.border = "1px solid rgba(248,113,113,.45)";
          status.style.padding = "12px";
          status.style.borderRadius = "12px";
          var errCode = (res.json && res.json.error) || ("http_" + res.status);
          status.innerHTML = document.documentElement.lang === "en"
            ? "Server did not accept the request (" + errCode + "). Nothing was marked as received. Use WhatsApp or retry."
            : "الخادم لم يقبل الطلب (" + errCode + "). لم نُسجّل نجاحًا. استخدم واتساب أو أعد المحاولة.";
        }
      }).catch(function () {
        clearTimeout(timer);
        submitting = false;
        if (status) {
          status.className = "note";
          status.style.border = "1px solid rgba(248,113,113,.45)";
          status.style.padding = "12px";
          status.style.borderRadius = "12px";
          status.innerHTML = document.documentElement.lang === "en"
            ? "Could not reach AVC servers. Request was NOT confirmed. Try WhatsApp."
            : "تعذّر الوصول لخوادم AVC. الطلب غير مؤكد. جرّب واتساب.";
        }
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
