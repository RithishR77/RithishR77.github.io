/* ==========================================================================
   Rithish R — Portfolio Interactive Behavior
   Theme toggle, mobile menu, project filters, modals, copy & mailto composer
   ========================================================================== */

(function () {
  "use strict";

  const THEME_KEY = "rithish_portfolio_theme";

  const PROJECTS = {
    learnloop: {
      kicker: "Web Application · AI · STEM",
      title: "LearnLoop — AI-Powered Adaptive Learning Platform",
      summary:
        "LearnLoop is an interactive client-side learning platform built to solve one-size-fits-all studying. It continuously adjusts lesson depth, quiz difficulty (Easy, Medium, Hard), and AI tutor guidance based on the learner's real-time mastery.",
      highlights: [
        "Adaptive quiz engine automatically scales between Easy, Medium, and Hard difficulty tiers.",
        "Built-in LoopAI Tutor drawer offering context-aware hints, breakdowns, and quick drills.",
        "Visual mastery analytics tracking XP, streak days, subject accuracy, and quiz history.",
        "Structured learning across 3 STEM tracks (Mathematics, Science, and Computer Science) with 81 graded questions.",
        "100% static HTML, CSS, and JavaScript using LocalStorage persistence — runs seamlessly on GitHub Pages."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Adaptive Logic", "LocalStorage", "Data Visualization"],
      demoUrl: "demos/learnloop/index.html"
    },
    bioplastic: {
      kicker: "Sustainability · Research Project",
      title: "Biodegradable Plastic from Starch",
      summary:
        "Developed an eco-friendly biodegradable plastic film using starch as the primary natural polymer. The project demonstrates a practical, sustainable alternative to conventional single-use plastics to support responsible waste management.",
      highlights: [
        "Extracted natural starch to serve as the core biodegradable polymer matrix.",
        "Combined starch with a suitable plasticizer to improve flexibility and sheet formation.",
        "Formed and tested a biodegradable film sheet designed to break down naturally unlike petroleum-based plastics.",
        "Communicated environmental impact, formulation workflow, and sustainability potential to Expo judges."
      ],
      tags: ["Natural Polymers", "Starch Extraction", "Sustainability", "Eco-Friendly Materials", "Waste Management"],
      award:
        "🏆 First Prize — Project Expo organized by the Department of Science and Humanities at KPR Institute of Engineering and Technology (KPRIET)."
    }
  };

  const CERTS = {
    aws: {
      issuer: "AWS Training & Certification",
      title: "AWS Cloud Practitioner Essentials",
      file: "certificates/aws-cloud-practitioner-essentials.pdf"
    },
    matlab: {
      issuer: "MathWorks Training Services",
      title: "MATLAB Onramp (100% · 3 hrs 35 mins)",
      file: "certificates/matlab-onramp.pdf"
    }
  };

  // ---------- Toast ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // ---------- Theme Toggle ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // Ignore storage errors
    }
  }

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    }
  } catch (_) {}

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // ---------- Sticky Header & Mobile Menu ----------
  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  function updateHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Active Nav Link Highlighting ----------
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // ---------- Scroll Reveal ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // ---------- Project Filter ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });

  // ---------- Modal Helpers ----------
  let lastTrigger = null;

  function openModal(modal, trigger) {
    if (!modal) return;
    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-close-modal].modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    document.querySelectorAll(".modal").forEach((m) => {
      m.hidden = true;
    });
    const frame = document.getElementById("cm-frame");
    if (frame) frame.setAttribute("src", "about:blank");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // ---------- Project Details Modal ----------
  const projectModal = document.getElementById("project-modal");
  const pmContent = document.getElementById("pm-content");

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-open-project");
      const data = PROJECTS[key];
      if (!data || !pmContent) return;

      const listHtml = data.highlights.map((h) => `<li>${h}</li>`).join("");
      const tagsHtml = data.tags.map((t) => `<span>${t}</span>`).join("");
      const awardHtml = data.award ? `<div class="pm-award-box">${data.award}</div>` : "";
      const demoHtml = data.demoUrl
        ? `<a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Launch Live Demo ↗</a>`
        : "";

      pmContent.innerHTML = `
        <span class="pm-kicker">${data.kicker}</span>
        <h3 id="pm-title" class="pm-title">${data.title}</h3>
        <p class="pm-summary">${data.summary}</p>
        ${awardHtml}
        <h4 class="pm-section-title">Key Highlights</h4>
        <ul class="pm-list">${listHtml}</ul>
        <h4 class="pm-section-title">Skills &amp; Technologies</h4>
        <div class="tag-row">${tagsHtml}</div>
        <div class="pm-actions">
          ${demoHtml}
          <button type="button" class="btn btn-outline btn-sm" id="pm-close-inner">Close</button>
        </div>
      `;

      const innerClose = document.getElementById("pm-close-inner");
      if (innerClose) innerClose.addEventListener("click", closeAllModals);
      openModal(projectModal, btn);
    });
  });

  // ---------- Certificate Preview Modal ----------
  const certModal = document.getElementById("cert-modal");
  const cmIssuer = document.getElementById("cm-issuer");
  const cmTitle = document.getElementById("cm-title");
  const cmFrame = document.getElementById("cm-frame");
  const cmDownload = document.getElementById("cm-download");
  const cmOpenTab = document.getElementById("cm-open-tab");

  document.querySelectorAll("[data-open-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-open-cert");
      const cert = CERTS[key];
      if (!cert || !certModal) return;

      cmIssuer.textContent = cert.issuer;
      cmTitle.textContent = cert.title;
      cmFrame.setAttribute("src", cert.file);
      cmDownload.setAttribute("href", cert.file);
      cmDownload.setAttribute("download", cert.file.split("/").pop());
      cmOpenTab.setAttribute("href", cert.file);

      openModal(certModal, btn);
    });
  });

  // ---------- Resume Preview Modal ----------
  const resumeModal = document.getElementById("resume-modal");
  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(resumeModal, btn));
  });

  // ---------- Copy to Clipboard ----------
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
          showToast(`Copied: ${text}`);
        } catch (err) {
          showToast(`Copy manually: ${text}`);
        }
        temp.remove();
      }
    });
  });

  // ---------- Contact Form (mailto composer) ----------
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("msg-name").value.trim();
      const subject = document.getElementById("msg-subject").value.trim();
      const body = document.getElementById("msg-body").value.trim();

      const fullSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
      const fullBody = encodeURIComponent(`${body}\n\n— ${name}`);
      const mailto = `mailto:26CS297@kpriet.ac.in?subject=${fullSubject}&body=${fullBody}`;

      showToast("Opening your email app...");
      window.location.href = mailto;
    });
  }
})();
