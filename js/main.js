/**
 * Nishi AI Innovation and Technology — Shared UI, Theme Toggle & Data Renderer
 */
(function () {
  "use strict";

  const config = window.NISHI_CONFIG || {};
  const data = window.NISHI_DATA || {};

  const ICONS = {
    code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    terminal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    layout: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
  };

  const SUN_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const MOON_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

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

  // 1. Light / Dark Theme Toggle (persisted in localStorage)
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const storageKey = config.THEME_STORAGE_KEY || "nishi_ai_theme";

    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.dataset.theme = theme;
      if (btn) {
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        btn.innerHTML = isDark ? SUN_ICON : MOON_ICON;
      }
    }

    let saved = null;
    try {
      saved = localStorage.getItem(storageKey);
    } catch (_err) {
      saved = null;
    }

    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      const prefersDark =
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }

    if (btn) {
      btn.addEventListener("click", function () {
        const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(storageKey, next);
        } catch (_err) {
          // Ignore storage errors in restricted modes
        }
        applyTheme(next);
      });
    }
  }

  // 2. Mobile Navigation Drawer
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

  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  function initConfigHydration() {
    const tagline = (config.TAGLINE || "").trim();
    if (tagline) {
      document.querySelectorAll("[data-config-tagline]").forEach(function (el) {
        el.textContent = tagline;
      });
    }

    const linkedin = getLinkedInUrl();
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

    document.querySelectorAll('[data-config-link="linkedin"]').forEach(function (link) {
      if (linkedin) {
        link.href = linkedin;
        link.hidden = false;
      } else {
        link.removeAttribute("href");
        link.hidden = true;
      }
    });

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

  function renderServices() {
    const container = document.getElementById("services-grid");
    if (!container || !Array.isArray(data.SERVICES)) return;

    const linkedin = getLinkedInUrl();

    container.innerHTML = data.SERVICES.map(function (item) {
      const iconSvg = ICONS[item.icon] || ICONS.code;
      const panelId = "svc-" + escapeHtml(item.id);
      const bullets = Array.isArray(item.details)
        ? item.details.map(function (d) { return "<li>" + escapeHtml(d) + "</li>"; }).join("")
        : "";
      const ctaHtml = linkedin
        ? '<div style="margin-top: 1rem;"><a class="btn btn--primary btn--sm" href="' +
          escapeHtml(linkedin) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(item.ctaLabel || "Contact us on LinkedIn") +
          "</a></div>"
        : "";

      return (
        '<article class="card reveal">' +
        '<div class="card-icon">' + iconSvg + "</div>" +
        "<h3>" + escapeHtml(item.title) + "</h3>" +
        "<p>" + escapeHtml(item.description) + "</p>" +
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
    }).join("");
  }

  function renderProjects() {
    const container = document.getElementById("projects-grid");
    if (!container || !Array.isArray(data.PROJECTS)) return;

    container.innerHTML = data.PROJECTS.map(function (proj) {
      return (
        '<article class="card card--interactive reveal">' +
        '<a href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + escapeHtml(proj.title) + ' website">' +
        '<img class="project-preview" src="' + escapeHtml(proj.image) + '" alt="' + escapeHtml(proj.alt) + '" width="800" height="500" loading="lazy" decoding="async">' +
        "</a>" +
        '<h3><a href="' + escapeHtml(proj.url) + '" target="_blank" rel="noopener noreferrer" style="color: inherit;">' + escapeHtml(proj.title) + "</a></h3>" +
        '<p style="margin-bottom: 0;">' + escapeHtml(proj.description) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderInternship() {
    const container = document.getElementById("internship-grid");
    if (!container || !Array.isArray(data.INTERNSHIP_DOMAINS)) return;

    const linkedin = getLinkedInUrl();

    container.innerHTML = data.INTERNSHIP_DOMAINS.map(function (item) {
      const iconSvg = ICONS[item.icon] || ICONS.code;
      const ctaHtml = linkedin
        ? '<a class="btn btn--primary btn--sm" href="' +
          escapeHtml(linkedin) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(item.ctaLabel || "Apply") +
          "</a>"
        : "";

      return (
        '<article class="card card--interactive reveal">' +
        '<div class="card-icon">' + iconSvg + "</div>" +
        "<h3>" + escapeHtml(item.title) + "</h3>" +
        "<p>" + escapeHtml(item.description) + "</p>" +
        '<div class="card-footer">' + ctaHtml + "</div>" +
        "</article>"
      );
    }).join("");
  }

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

  // 7. Home Conversion Contact Form Validation & Submission
  function initHomeContactForm() {
    const form = document.getElementById("home-contact-form");
    if (!form) return;

    const endpoint = (config.FORMSPREE_ENDPOINT || "").trim();
    const isConfigured =
      Boolean(endpoint) &&
      endpoint !== "REPLACE_WITH_YOUR_FORMSPREE_ENDPOINT" &&
      /^https?:\/\/.+/i.test(endpoint);

    const statusBanner = document.getElementById("home-form-status");
    const submitBtn = document.getElementById("home-submit-btn");
    const nameInput = document.getElementById("lead-name");
    const contactInput = document.getElementById("lead-contact");
    const serviceSelect = document.getElementById("lead-service");
    const messageInput = document.getElementById("lead-message");

    function showStatus(type, msg) {
      statusBanner.className = "status-banner status-banner--" + type;
      statusBanner.textContent = msg;
      statusBanner.hidden = false;
    }

    function setError(input, errId, msg) {
      const errEl = document.getElementById(errId);
      if (msg) {
        input.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = msg;
      } else {
        input.removeAttribute("aria-invalid");
        if (errEl) errEl.textContent = "";
      }
    }

    function isValidEmailOrPhone(val) {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      const digits = val.replace(/[\s\-()+]/g, "");
      const isPhone = /^\d{7,15}$/.test(digits);
      return isEmail || isPhone;
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      statusBanner.hidden = true;

      const name = nameInput.value.trim();
      const contact = contactInput.value.trim();
      const service = serviceSelect.value.trim();
      const message = messageInput.value.trim();

      let firstInvalid = null;

      if (name.length < 2) {
        setError(nameInput, "lead-name-error", "Please enter your full name.");
        firstInvalid = firstInvalid || nameInput;
      } else {
        setError(nameInput, "lead-name-error", "");
      }

      if (!isValidEmailOrPhone(contact)) {
        setError(contactInput, "lead-contact-error", "Please enter a valid work email or phone number.");
        firstInvalid = firstInvalid || contactInput;
      } else {
        setError(contactInput, "lead-contact-error", "");
      }

      if (!service) {
        setError(serviceSelect, "lead-service-error", "Please select a service.");
        firstInvalid = firstInvalid || serviceSelect;
      } else {
        setError(serviceSelect, "lead-service-error", "");
      }

      if (message.length < 5) {
        setError(messageInput, "lead-message-error", "Please enter a short description of what you need.");
        firstInvalid = firstInvalid || messageInput;
      } else {
        setError(messageInput, "lead-message-error", "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (!isConfigured) {
        showStatus(
          "warning",
          "Contact form endpoint is not configured yet. Please use the Contact us on LinkedIn button to reach us directly."
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: name, contact: contact, service: service, message: message })
        });
        if (res.ok) {
          showStatus("success", "Thank you! Your consultation request has been sent.");
          form.reset();
        } else {
          showStatus("error", "Could not send your request right now. Please try again or contact us on LinkedIn.");
        }
      } catch (_err) {
        showStatus("error", "Network error while sending. Please try again or contact us on LinkedIn.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Book a Free Consultation";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMobileNav();
    initYear();
    initConfigHydration();
    renderServices();
    renderProjects();
    renderInternship();
    initLearnMore();
    initReveal();
    initHomeContactForm();
  });
})();
