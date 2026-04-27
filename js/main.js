/**
 * Calvy Landing Page — Main JavaScript
 *
 * Módulos:
 *  1. WhatsApp  — URLs de contacto
 *  2. Nav       — mobile menu + scroll effect + active links
 *  3. Animations — scroll-reveal con IntersectionObserver
 *  4. Footer    — año dinámico
 */

'use strict';

/* =============================================
   1. WHATSAPP
   ============================================= */

const WA_NUMBER  = '51987654321';
const WA_MESSAGE = 'Hola, me interesa cotizar un proyecto con Calvy. ¿Me pueden dar más información?';

function waUrl(message = WA_MESSAGE) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  window.open(waUrl(message), '_blank', 'noopener,noreferrer');
}

function initWhatsApp() {
  // Floating button
  const floatingBtn = document.getElementById('whatsapp-floating');
  if (floatingBtn) floatingBtn.href = waUrl();

  // Any element with [data-whatsapp]
  document.querySelectorAll('[data-whatsapp]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      openWhatsApp(el.dataset.whatsapp || WA_MESSAGE);
    });
  });
}

/* =============================================
   2. NAVIGATION
   ============================================= */

function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    hamburger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });

  // Close when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });
}

function initNavScrollEffect() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

function initActiveNavLinks() {
  const sections  = document.querySelectorAll('section[id], header[id]');
  const navLinks  = document.querySelectorAll('.nav-link[data-section]');
  if (!sections.length || !navLinks.length) return;

  function setActive(id) {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
}

/* =============================================
   3. SCROLL-REVEAL ANIMATIONS
   ============================================= */

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:   0.12,
    rootMargin:  '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
}

/* =============================================
   4. FOOTER — DYNAMIC YEAR
   ============================================= */

function updateFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* =============================================
   INIT
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initWhatsApp();
  initMobileMenu();
  initNavScrollEffect();
  initScrollReveal();
  updateFooterYear();
  // Small timeout lets layout settle before tracking scroll sections
  setTimeout(initActiveNavLinks, 150);
});
