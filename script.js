/* =============================================================
   PORTFOLIO — script.js
   =============================================================
   CUSTOMIZATION GUIDE
   -------------------
   You do NOT need to edit this file to change content.
   All content is in index.html.
   This file handles:
     • SPA navigation (showing/hiding pages)
     • Smooth page transitions
     • Active link highlighting
     • Mobile hamburger menu
   ============================================================= */

(function () {
  'use strict';

  // ── HELPERS ──────────────────────────────────────────────
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // ── STATE ────────────────────────────────────────────────
  let currentPage = 'home';

  // ── ELEMENTS ─────────────────────────────────────────────
  const pages    = $$('.page');
  const navLinks = $$('.nav-link');
  const hamburger = $('#hamburger');
  const navLinksWrapper = $('.nav-links');

  // ── NAVIGATION ───────────────────────────────────────────
  function showPage(pageId) {
    if (pageId === currentPage) return;
    currentPage = pageId;

    pages.forEach(p => {
      if (p.id === pageId) {
        p.style.display = '';           // let CSS handle (flex or block)
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            p.classList.add('active');
          });
        });
      } else {
        p.classList.remove('active');
        // Reset display after transition
        p.addEventListener('transitionend', () => {
          if (!p.classList.contains('active')) {
            p.style.display = 'none';
          }
        }, { once: true });
      }
    });

    // Update active nav link
    navLinks.forEach(link => {
      const target = link.dataset.page;
      link.classList.toggle('active', target === pageId);
    });

    // Scroll to top of viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu
    navLinksWrapper.classList.remove('open');
  }

  // ── INIT: hide all pages except home ─────────────────────
  pages.forEach(p => {
    if (p.id !== 'home') p.style.display = 'none';
  });

  // ── CLICK HANDLERS ───────────────────────────────────────
  document.addEventListener('click', (e) => {
    // Any element with data-page attribute
    const trigger = e.target.closest('[data-page]');
    if (trigger) {
      e.preventDefault();
      const pageId = trigger.dataset.page;
      if (pageId) showPage(pageId);
    }
  });

  // ── HAMBURGER MENU ───────────────────────────────────────
  hamburger.addEventListener('click', () => {
    navLinksWrapper.classList.toggle('open');
  });

  // ── HASH NAVIGATION (optional: e.g. ?page=about) ─────────
  function readHash() {
    const hash = location.hash.replace('#', '');
    const valid = ['home', 'about', 'experience', 'contact'];
    if (valid.includes(hash)) showPage(hash);
  }
  readHash();
  window.addEventListener('hashchange', readHash);

  // ── ENTRANCE ANIMATION on page.active ────────────────────
  // Staggered reveal for children inside sections
  function animateSection(section) {
    const children = $$('.exp-card, .ach-item, .contact-card, .skill-chip, .tl-item', section);
    children.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = `opacity .4s ease ${i * 60}ms, transform .4s ease ${i * 60}ms`;
      setTimeout(() => {
        el.style.opacity = '';
        el.style.transform = '';
      }, 80 + i * 60);
    });
  }

  // Observer for page transitions
  const observer = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      if (m.type === 'attributes' && m.attributeName === 'class') {
        const section = m.target;
        if (section.classList.contains('active') && section.id !== 'home') {
          setTimeout(() => animateSection(section), 100);
        }
      }
    });
  });

  pages.forEach(p => observer.observe(p, { attributes: true }));

  // ── NAVBAR SCROLL EFFECT ─────────────────────────────────
  window.addEventListener('scroll', () => {
    const navbar = $('#navbar');
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

})();