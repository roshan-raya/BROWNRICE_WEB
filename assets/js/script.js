/**
 * Brown Rice UK - Premium Thai Restaurant
 * Navbar, smooth scroll, scroll animations (lightweight, no deps)
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Navbar - transparent at top, solid on scroll
     -------------------------------------------------------------------------- */
  function initNavbar() {
    const navbar = document.querySelector('.navbar-brownrice');
    if (!navbar) return;

    const toggleScrolled = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    toggleScrolled();
    window.addEventListener('scroll', toggleScrolled, { passive: true });
  }

  /* --------------------------------------------------------------------------
     Smooth scroll for anchor links
     -------------------------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Mobile nav - close on link click
     -------------------------------------------------------------------------- */
  function initMobileNav() {
    const navLinks = document.querySelectorAll('.navbar-brownrice .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Scroll animations - Intersection Observer (lightweight, no lib)
     Fade-up, fade-in, staggered cards
     -------------------------------------------------------------------------- */
  function initScrollAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const animated = document.querySelectorAll('[data-animate], [data-animate-stagger]');
    const menuCategories = document.querySelectorAll('.menu-category-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            if (entry.target.classList.contains('menu-category-reveal')) {
              entry.target.classList.add('reveal-in');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
      }
    );

    animated.forEach((el) => observer.observe(el));
    menuCategories.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSmoothScroll();
    initMobileNav();
    initScrollAnimations();
  });
})();
