/**
 * Nishi AI Innovation and Technology — Shared UI, Config & Data Renderer
 * ----------------------------------------------------------------------
 * Reads company details from js/config.js (window.NISHI_CONFIG) and
 * service/internship lists from js/data.js (window.NISHI_DATA).
 */
(function () {
  "use strict";

  const config = window.NISHI_CONFIG || {};
  const data = window.NISHI_DATA || {};

  // Inline SVG icon library (no external icon CDN dependencies)
  const ICONS = {
    code: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    terminal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    cpu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><circle cx="12" cy="12" r="4"/></svg>',
    cloud: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    layout: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    compass: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    globe: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    server: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
    wrench: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLinkedInUrl() {
    return (config.LINKEDIN_URL || "").trim();
  }

  // 1. Mobile Navigation Drawer
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const mobileMenu = document.getElementById("nav-mobile");
    if (!toggle || !mobileMenu) return;

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.classList.toggle("is-open", isOpen);
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  // 2. Dynamic Copyright Year
  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  // 3. Config-driven Company Details, Contact Channels & Udyam Registration
  function initConfigHydration() {
    const tagline = (config.TAGLINE || "").trim();
    if (tagline) {
      document.querySelectorAll("[data-config-tagline]").forEach(function (el) {
        el.textContent = tagline;
      });
    }

    const founder = (config.FOUNDER_NAME || "").trim();
    if (founder) {
      document.querySelectorAll("[data-config-founder]").forEach(function (el) {
        el.textContent = founder;
      });
    }

    const linkedin = getLinkedInUrl();
    const email = (config.EMAIL || "").trim();
    const whatsappNumber = (config.WHATSAPP_NUMBER || "").replace(/[^\d]/g, "");
    const whatsappHref = (config.WHATSAPP_URL || "").trim() || (whatsappNumber ? "https://wa.me/" + whatsappNumber : "");

    // Hydrate all LinkedIn CTA buttons across pages
    document.querySelectorAll("[data-linkedin-cta]").forEach(function (btn) {
      if (linkedin) {
        btn.href = linkedin;
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
        btn.hidden = false;
      } else {
        btn.removeAttribute("href");
        btn.hidden = true;
      }
    });

    applyChannel("email", email ? "mailto:" + email : "", email);
    applyChannel("linkedin", linkedin, linkedin ? "LinkedIn" : "");
    applyChannel("whatsapp", whatsappHref, whatsappNumber ? "+" + whatsappNumber : "WhatsApp");

    // Udyam / MSME registration display (footer & About page)
    const udyamNumber = (config.UDYAM_NUMBER || "").trim();
    const udyamNote = (config.UDYAM_NOTE || "").trim();
    document.querySelectorAll("[data-udyam-container]").forEach(function (container) {
      if (udyamNumber) {
        const valueEl = container.querySelector("[data-udyam-value]");
        const noteEl = container.querySelector("[data-udyam-note]");
        if (valueEl) valueEl.textContent = "Udyam Registered: " + udyamNumber;
        if (noteEl && udyamNote) noteEl.textContent = udyamNote;
        container.hidden = false;
      } else {
        container.hidden = true;
      }
    });
  }

  function applyChannel(key, href, label) {
    const links = document.querySelectorAll('[data-config-link="' + key + '"]');
    if (href) {
      links.forEach(function (link) {
        link.href = href;
        const textTarget = link.querySelector("[data-config-text]");
        if (label && textTarget) {
          textTarget.textContent = label;
        }
        link.hidden = false;
      });
    } else {
      links.forEach(function (link) {
        link.removeAttribute("href");
        link.hidden = true;
      });
    }
  }

  // 4. Data-driven Card Renderers (from js/data.js)
  function renderSimpleCards(containerId, items, options) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(items)) return;

    const linkedin = getLinkedInUrl();
    const tealAlternating = options && options.alternateTeal;

    container.innerHTML = items
      .map(function (item, idx) {
        const iconSvg = ICONS[item.icon] || ICONS.code;
        const iconClass = tealAlternating && idx % 2 === 1 ? "card-icon card-icon--teal" : "card-icon";
        const ctaHtml = linkedin
          ? '<a class="btn btn--primary btn--sm" href="' +
            escapeHtml(linkedin) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(item.ctaLabel || "Enquire") +
            "</a>"
          : "";

        return (
          '<article class="card card--interactive reveal">' +
          '<div class="' + iconClass + '">' + iconSvg + "</div>" +
          "<h3>" + escapeHtml(item.title) + "</h3>" +
          "<p>" + escapeHtml(item.whatWeDo) + "</p>" +
          '<div class="card-footer">' + ctaHtml + "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderExpandableServiceCards(containerId, items, prefix) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(items)) return;

    const linkedin = getLinkedInUrl();

    container.innerHTML = items
      .map(function (item, idx) {
        const iconSvg = ICONS[item.icon] || ICONS.code;
        const iconClass = idx % 2 === 1 ? "card-icon card-icon--teal" : "card-icon";
        const panelId = prefix + "-" + escapeHtml(item.id);
        const bullets = Array.isArray(item.details)
          ? item.details.map(function (d) { return "<li>" + escapeHtml(d) + "</li>"; }).join("")
          : "";
        const ctaHtml = linkedin
          ? '<div style="margin-top: 1rem;"><a class="btn btn--primary btn--sm" href="' +
            escapeHtml(linkedin) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(item.ctaLabel || "Enquire") +
            " on LinkedIn</a></div>"
          : "";

        return (
          '<article class="card reveal">' +
          '<div class="' + iconClass + '">' + iconSvg + "</div>" +
          "<h3>" + escapeHtml(item.title) + "</h3>" +
          "<p><strong>What we do:</strong> " + escapeHtml(item.whatWeDo) + "<br>" +
          "<strong>Who it helps:</strong> " + escapeHtml(item.whoItHelps) + "</p>" +
          '<button class="learn-more-btn" type="button" data-learn-more aria-expanded="false" aria-controls="' + panelId + '">' +
          '<span data-btn-label>Learn More</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
          "</button>" +
          '<div class="service-details" id="' + panelId + '" hidden>' +
          '<ul class="check-list">' + bullets + "</ul>" +
          ctaHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSampleWebsites() {
    const container = document.getElementById("sample-websites-grid");
    const toggleBtn = document.getElementById("sample-websites-btn");
    const panel = document.getElementById("sample-websites-panel");
    if (!container || !Array.isArray(data.SAMPLE_WEBSITES)) return;

    container.innerHTML = data.SAMPLE_WEBSITES.map(function (site) {
      return (
        '<article class="card card--interactive">' +
        '<div class="card-icon">' + ICONS.globe + "</div>" +
        "<h3>" + escapeHtml(site.title) + "</h3>" +
        "<p>" + escapeHtml(site.description) + "</p>" +
        '<div class="card-footer">' +
        '<a class="btn btn--primary btn--sm" href="' +
        escapeHtml(site.url) +
        '" target="_blank" rel="noopener noreferrer">Visit Website</a>' +
        "</div>" +
        "</article>"
      );
    }).join("");

    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", function () {
        const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
        panel.hidden = isExpanded;
      });
    }
  }

  function initDataViews() {
    renderExpandableServiceCards("services-grid", data.SERVICES, "svc");
    renderSimpleCards("internship-grid", data.INTERNSHIP_DOMAINS, { alternateTeal: false });
    renderSampleWebsites();
  }

  // 5. Expandable "Learn More" Sections (Services Page)
  function initLearnMore() {
    document.querySelectorAll("[data-learn-more]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;

        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isExpanded));
        panel.hidden = isExpanded;

        const labelSpan = btn.querySelector("[data-btn-label]");
        if (labelSpan) {
          labelSpan.textContent = isExpanded ? "Learn More" : "Show Less";
        }
      });
    });
  }

  // 6. Subtle Scroll Reveal (respects prefers-reduced-motion)
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initYear();
    initConfigHydration();
    initDataViews();
    initLearnMore();
    initReveal();
  });
})();
