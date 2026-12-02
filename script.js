/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION (Edit your details once here)
 * ============================================================================
 * Replace these placeholders with your name, pottery school, Instagram
 * account, contact email, and city.
 */
const PORTFOLIO_CONFIG = {
  artistName: "Your Name",
  schoolName: "[Pottery School Name]",
  graduationYear: "2026",
  instagramHandle: "@your_pottery_handle",
  instagramUrl: "https://instagram.com/your_pottery_handle",
  email: "hello@yourpotterystudio.com",
  city: "City, Country"
};

function applyPortfolioConfig() {
  document.querySelectorAll("[data-config-text]").forEach((el) => {
    const key = el.getAttribute("data-config-text");
    if (PORTFOLIO_CONFIG[key]) {
      el.textContent = PORTFOLIO_CONFIG[key];
    }
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (PORTFOLIO_CONFIG[key]) {
      el.setAttribute("href", PORTFOLIO_CONFIG[key]);
    }
  });

  document.querySelectorAll("[data-config-mailto]").forEach((el) => {
    const key = el.getAttribute("data-config-mailto");
    if (PORTFOLIO_CONFIG[key]) {
      el.setAttribute("href", `mailto:${PORTFOLIO_CONFIG[key]}`);
    }
  });
}

function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initWorksFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");

      filterBtns.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const show = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

function initWorkModal() {
  const modal = document.getElementById("work-modal");
  const closeBtn = document.getElementById("modal-close");
  const modalVisual = document.getElementById("modal-visual");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalYear = document.getElementById("modal-year");
  const modalDesc = document.getElementById("modal-desc");
  const modalSize = document.getElementById("modal-size");
  const modalClay = document.getElementById("modal-clay");
  const modalFiring = document.getElementById("modal-firing");

  if (!modal) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  };

  document.querySelectorAll(".work-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const card = trigger.closest(".work-card");
      if (!card) return;

      lastTrigger = trigger;

      modalCategory.textContent = card.querySelector(".work-tag")?.textContent || "Ceramics";
      modalTitle.textContent = card.querySelector("h3")?.textContent || "Ceramic Study";
      modalYear.textContent = card.getAttribute("data-year") || "Unpublished";
      modalDesc.textContent = card.querySelector(".work-summary")?.textContent || "";
      modalSize.textContent = card.querySelector(".work-specs-line span:first-child")?.textContent || "—";
      modalClay.textContent = card.getAttribute("data-clay") || "Stoneware";
      modalFiring.textContent = card.getAttribute("data-firing") || "Cone 6";

      const mediaSlot = card.querySelector(".work-media");
      modalVisual.innerHTML = "";
      if (mediaSlot) {
        const visualNode = mediaSlot.querySelector("img, .image-placeholder");
        if (visualNode) {
          modalVisual.appendChild(visualNode.cloneNode(true));
        }
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.classList.remove("is-error");

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.classList.add("is-error");
      feedback.textContent = "Please fill out your name, email address, and message.";
      return;
    }

    feedback.textContent =
      `Thank you, ${name}. Your note was validated locally—when hosting this portfolio online, ` +
      `connect Formspree or Netlify Forms, or direct visitors to ${PORTFOLIO_CONFIG.email}.`;

    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyPortfolioConfig();
  initMobileNav();
  initWorksFilter();
  initWorkModal();
  initContactForm();

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
