/**
 * HAVEN — Real Estate Campaign Interactive Script
 * Pure Vanilla JavaScript (no external dependencies)
 */

(function () {
  "use strict";

  const config = window.HAVEN_CONFIG;
  if (!config) return;

  const ICONS = {
    architecture: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    living: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M2 12h20v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5zM6 19v2M18 19v2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    location: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
    amenities: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18.4 5.6l-2.1 2.1M21 12h-3M7 16a5 5 0 0 1 10 0M4 20h16" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const STAR_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`;

  const $ = (id) => document.getElementById(id);

  function setText(id, value) {
    const el = $(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Page Content from config.js
     ------------------------------------------------------------------------ */
  function hydrateContent() {
    setText("header-brand-name", config.brand.name);
    setText("footer-brand-name", config.brand.name);
    setText("footer-description", config.brand.description);
    setText("footer-copyright", config.brand.copyright);
    setText("footer-template-note", config.brand.templateNotice);

    // Announcement
    setText("announcement-text", config.announcement.text);
    const annLink = $("announcement-link");
    if (annLink) {
      annLink.setAttribute("href", config.announcement.linkHref);
      const span = annLink.querySelector("span");
      if (span) span.textContent = config.announcement.linkLabel;
    }

    // Navigation
    const navList = $("nav-list");
    const mobileNavList = $("mobile-nav-list");
    if (navList && Array.isArray(config.navigation)) {
      navList.innerHTML = config.navigation
        .map(
          (item, idx) =>
            `<li><a href="${item.href}" class="nav-link${idx === 0 ? " active" : ""}">${item.label}</a></li>`
        )
        .join("");
    }
    if (mobileNavList && Array.isArray(config.navigation)) {
      mobileNavList.innerHTML = config.navigation
        .map((item) => `<li><a href="${item.href}" class="mobile-nav-link">${item.label}</a></li>`)
        .join("");
    }

    // Hero
    setText("hero-eyebrow", config.hero.eyebrow);
    setText("hero-heading", config.hero.heading);
    setText("hero-description", config.hero.description);
    const heroImg = $("hero-image");
    if (heroImg) {
      heroImg.src = config.hero.image;
      heroImg.alt = config.hero.imageAlt;
    }

    // Brand Intro
    setText("intro-eyebrow", config.brandIntro.eyebrow);
    setText("intro-heading", config.brandIntro.heading);
    const introCopy = $("intro-copy");
    if (introCopy) {
      introCopy.innerHTML = config.brandIntro.paragraphs.map((p) => `<p>${p}</p>`).join("");
    }
    const introPillars = $("intro-pillars");
    if (introPillars) {
      introPillars.innerHTML = config.brandIntro.pillars
        .map(
          (p) =>
            `<div class="pillar-stat"><span class="pillar-label">${p.label}</span><span class="pillar-value">${p.value}</span></div>`
        )
        .join("");
    }
    const introImg = $("intro-image");
    if (introImg) {
      introImg.src = config.brandIntro.image;
      introImg.alt = config.brandIntro.imageAlt;
    }

    // Properties Section Headers & Filters
    setText("properties-eyebrow", config.propertiesSection.eyebrow);
    setText("properties-heading", config.propertiesSection.heading);
    setText("properties-subtitle", config.propertiesSection.subtitle);
    setText("properties-disclaimer", config.propertiesSection.disclaimer);

    const filterBar = $("property-filters");
    if (filterBar && Array.isArray(config.propertiesSection.filters)) {
      filterBar.innerHTML = config.propertiesSection.filters
        .map(
          (f, idx) =>
            `<button type="button" class="filter-btn${idx === 0 ? " active" : ""}" data-filter="${f.id}">${f.label}</button>`
        )
        .join("");
    }

    renderProperties("all");

    // Highlights
    setText("highlights-eyebrow", config.highlightsSection.eyebrow);
    setText("highlights-heading", config.highlightsSection.heading);
    const highlightsGrid = $("highlights-grid");
    if (highlightsGrid) {
      highlightsGrid.innerHTML = config.highlightsSection.items
        .map(
          (item) => `
          <article class="highlight-card reveal">
            <div class="highlight-icon">${ICONS[item.icon] || ICONS.architecture}</div>
            <h3 class="highlight-title">${item.title}</h3>
            <p class="highlight-desc">${item.description}</p>
          </article>
        `
        )
        .join("");
    }

    // Featured Development
    setText("development-eyebrow", config.featuredDevelopment.eyebrow);
    setText("development-heading", config.featuredDevelopment.name);
    setText("development-description", config.featuredDevelopment.description);
    const devImg = $("development-image");
    if (devImg) {
      devImg.src = config.featuredDevelopment.image;
      devImg.alt = config.featuredDevelopment.imageAlt;
    }
    const devMeta = $("development-meta");
    if (devMeta) {
      devMeta.innerHTML = config.featuredDevelopment.meta
        .map((m) => `<div class="meta-row"><dt>${m.label}</dt><dd>${m.value}</dd></div>`)
        .join("");
    }

    // Lifestyle
    setText("lifestyle-eyebrow", config.lifestyleSection.eyebrow);
    setText("lifestyle-heading", config.lifestyleSection.heading);
    setText("lifestyle-intro", config.lifestyleSection.intro);
    const lifestyleList = $("lifestyle-list");
    if (lifestyleList) {
      lifestyleList.innerHTML = config.lifestyleSection.pillars
        .map(
          (p) => `
          <div class="lifestyle-item">
            <h3 class="lifestyle-item-title">${p.title}</h3>
            <p class="lifestyle-item-desc">${p.description}</p>
          </div>
        `
        )
        .join("");
    }
    if (config.lifestyleSection.images.length >= 2) {
      const img1 = $("lifestyle-img-1");
      const img2 = $("lifestyle-img-2");
      if (img1) {
        img1.src = config.lifestyleSection.images[0].src;
        img1.alt = config.lifestyleSection.images[0].alt;
      }
      if (img2) {
        img2.src = config.lifestyleSection.images[1].src;
        img2.alt = config.lifestyleSection.images[1].alt;
      }
    }

    // Why Choose HAVEN
    setText("why-eyebrow", config.whyHaven.eyebrow);
    setText("why-heading", config.whyHaven.heading);
    const whyGrid = $("why-grid");
    if (whyGrid) {
      whyGrid.innerHTML = config.whyHaven.items
        .map(
          (item) => `
          <article class="why-card reveal">
            <span class="why-number">${item.number}</span>
            <h3 class="why-title">${item.title}</h3>
            <p class="why-desc">${item.description}</p>
          </article>
        `
        )
        .join("");
    }

    // Testimonials
    setText("testimonials-eyebrow", config.testimonialsSection.eyebrow);
    setText("testimonials-heading", config.testimonialsSection.heading);
    setText("testimonials-disclaimer", config.testimonialsSection.placeholderNotice);
    const testimonialsGrid = $("testimonials-grid");
    if (testimonialsGrid) {
      testimonialsGrid.innerHTML = config.testimonialsSection.items
        .map((item) => {
          const stars = STAR_SVG.repeat(item.rating || 5);
          return `
            <article class="testimonial-card reveal">
              <div>
                <div class="testimonial-stars" aria-label="${item.rating || 5} out of 5 stars">${stars}</div>
                <blockquote class="testimonial-quote">“${item.quote}”</blockquote>
              </div>
              <div class="testimonial-author">
                <p class="testimonial-name">${item.name}</p>
                <p class="testimonial-role">${item.role}</p>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Enquiry Dropdowns & Contact Info
    setText("enquiry-eyebrow", config.enquirySection.eyebrow);
    setText("enquiry-heading", config.enquirySection.heading);
    setText("enquiry-description", config.enquirySection.description);
    setText("enquiry-address", config.footer.contact.address);
    setText("enquiry-hours", config.footer.contact.hours);

    const propertySelect = $("propertyType");
    if (propertySelect) {
      config.enquirySection.propertyTypes.forEach((type) => {
        const opt = document.createElement("option");
        opt.value = type;
        opt.textContent = type;
        propertySelect.appendChild(opt);
      });
    }

    const budgetSelect = $("budgetRange");
    if (budgetSelect) {
      config.enquirySection.budgetRanges.forEach((range) => {
        const opt = document.createElement("option");
        opt.value = range;
        opt.textContent = range;
        budgetSelect.appendChild(opt);
      });
    }

    // Banner
    setText("banner-eyebrow", config.banner.eyebrow);
    setText("banner-heading", config.banner.heading);
    setText("banner-description", config.banner.description);
    const bannerImg = $("banner-image");
    if (bannerImg) {
      bannerImg.src = config.banner.image;
      bannerImg.alt = config.banner.imageAlt;
    }

    // Footer
    const quickLinks = $("footer-quick-links");
    if (quickLinks) {
      quickLinks.innerHTML = config.footer.quickLinks
        .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
        .join("");
    }
    const catLinks = $("footer-property-links");
    if (catLinks) {
      catLinks.innerHTML = config.footer.propertyCategories
        .map((c) => `<li><a href="${c.href}" data-filter-link="${c.filter}">${c.label}</a></li>`)
        .join("");
    }
    const contactList = $("footer-contact-list");
    if (contactList) {
      contactList.innerHTML = `
        <li>${config.footer.contact.address}</li>
        <li>${config.footer.contact.phone}</li>
        <li>${config.footer.contact.email}</li>
      `;
    }
    const socials = $("footer-socials");
    if (socials) {
      socials.innerHTML = config.footer.socials
        .map((s) => `<a href="${s.href}" class="footer-social-link">${s.label}</a>`)
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     2. Render & Filter Featured Properties
     ------------------------------------------------------------------------ */
  function renderProperties(filter) {
    const grid = $("properties-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? config.properties
        : config.properties.filter((p) => p.category === filter);

    grid.innerHTML = list
      .map(
        (prop) => `
        <article class="property-card reveal is-visible" data-category="${prop.category}">
          <div class="property-media">
            <img src="${prop.image}" alt="${prop.imageAlt}" loading="lazy">
            <span class="property-badge">${prop.badge}</span>
          </div>
          <div class="property-body">
            <div class="property-type-row">
              <span>${prop.type}</span>
              <span>${prop.area}</span>
            </div>
            <h3 class="property-title">${prop.name}</h3>
            <p class="property-summary">${prop.summary}</p>
            <div class="property-footer">
              <div>
                <span class="property-price-label"> Price</span>
                <span class="property-price">${prop.price}</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-property-id="${prop.id}">
                View Details
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function applyFilter(filterValue) {
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filterValue);
    });
    renderProperties(filterValue);
  }

  function initPropertyFilters() {
    const filterBar = $("property-filters");
    if (filterBar) {
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        applyFilter(btn.dataset.filter || "all");
      });
    }

    // Footer category links also apply the matching property filter
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-filter-link]");
      if (!link) return;
      applyFilter(link.dataset.filterLink || "all");
    });
  }

  /* ------------------------------------------------------------------------
     3. Property Details Modal
     ------------------------------------------------------------------------ */
  function initModal() {
    const modal = $("property-modal");
    const closeBtn = $("modal-close");
    const enquireBtn = $("modal-enquire-btn");
    if (!modal) return;

    let activeProperty = null;

    function openModal(propertyId) {
      const prop = config.properties.find((p) => p.id === propertyId);
      if (!prop) return;
      activeProperty = prop;

      $("modal-image").src = prop.image;
      $("modal-image").alt = prop.imageAlt;
      $("modal-badge").textContent = prop.badge;
      $("modal-title").textContent = prop.name;
      $("modal-meta").textContent = `${prop.type} · ${prop.area}`;
      $("modal-price").textContent = prop.price;
      $("modal-summary").textContent = prop.summary;
      $("modal-highlights").innerHTML = prop.highlights.map((h) => `<li>${h}</li>`).join("");

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-property-id]");
      if (trigger) {
        openModal(trigger.dataset.propertyId);
      }
    });

    closeBtn?.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });

    enquireBtn?.addEventListener("click", () => {
      if (activeProperty) {
        const select = $("propertyType");
        if (select) {
          const matchingOption = Array.from(select.options).find(
            (opt) => opt.value === activeProperty.type
          );
          if (matchingOption) {
            select.value = activeProperty.type;
          }
        }
      }
      closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation, Sticky Header, Active Link & Back-to-Top
     ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    const header = $("site-header");
    const toggle = $("nav-toggle");
    const mobileNav = $("mobile-nav");
    const backToTop = $("back-to-top");

    function closeMobileNav() {
      if (!toggle || !mobileNav) return;
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    }

    toggle?.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav?.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        closeMobileNav();
      }
    });

    // Sticky header state & Back-to-top visibility
    function handleScroll() {
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 24);
      if (backToTop) {
        backToTop.hidden = y < 480;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Active navigation link on scroll
    const sectionIds = ["home", "about", "properties", "developments", "contact"];
    const sections = sectionIds.map((id) => $(id)).filter(Boolean);
    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveNav() {
      const scrollPos = window.scrollY + 140;
      let currentId = "home";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        const hrefId = link.getAttribute("href")?.replace("#", "");
        link.classList.toggle("active", hrefId === currentId);
      });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* ------------------------------------------------------------------------
     5. Enquiry Form Validation (Frontend Demo)
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = $("enquiry-form");
    const statusBox = $("form-status");
    if (!form) return;

    const fields = [
      {
        id: "fullName",
        validate: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name.")
      },
      {
        id: "email",
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
            ? ""
            : "Please enter a valid email address."
      },
      {
        id: "phone",
        validate: (v) =>
          v.replace(/\D/g, "").length >= 7
            ? ""
            : "Please enter a valid phone number (at least 7 digits)."
      },
      {
        id: "propertyType",
        validate: (v) => (v ? "" : "Please select an interested property type.")
      },
      {
        id: "budgetRange",
        validate: (v) => (v ? "" : "Please select an indicative budget range.")
      },
      {
        id: "message",
        validate: (v) =>
          v.trim().length >= 10
            ? ""
            : "Please enter a short message (at least 10 characters)."
      }
    ];

    function validateField(field) {
      const input = $(field.id);
      const errorEl = $(`${field.id}-error`);
      if (!input) return true;

      const errorMsg = field.validate(input.value);
      const group = input.closest(".form-group");

      if (errorMsg) {
        group?.classList.add("has-error");
        input.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = errorMsg;
        return false;
      } else {
        group?.classList.remove("has-error");
        input.removeAttribute("aria-invalid");
        if (errorEl) errorEl.textContent = "";
        return true;
      }
    }

    fields.forEach((field) => {
      const input = $(field.id);
      input?.addEventListener("blur", () => validateField(field));
      input?.addEventListener("input", () => {
        if (input.closest(".form-group")?.classList.contains("has-error")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let allValid = true;
      let firstInvalid = null;

      fields.forEach((field) => {
        const ok = validateField(field);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = $(field.id);
        }
      });

      if (!allValid) {
        statusBox.className = "form-status is-error";
        statusBox.textContent = "Please review and complete the highlighted fields above.";
        firstInvalid?.focus();
        return;
      }

      const name = $("fullName").value.trim();
      const chosenType = $("propertyType").value;

      statusBox.className = "form-status is-success";
      statusBox.textContent = `Thank you, ${name}. Your enquiry for "${chosenType}" has been validated `;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal via Intersection Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    initPropertyFilters();
    initModal();
    initNavigationAndScroll();
    initEnquiryForm();
    initScrollReveal();
  });
})();
