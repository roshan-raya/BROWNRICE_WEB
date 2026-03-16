/**
 * Brown Rice UK - Menu category filter
 * Filters menu items by category (All, Starters, Curries, etc.)
 */

(function () {
  'use strict';

  function initMenuFilter() {
    const buttons = document.querySelectorAll('.btn-filter');
    const categories = document.querySelectorAll('.menu-category');

    if (!buttons.length || !categories.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active button
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        // Show/hide categories and cards
        categories.forEach((cat) => {
          const catId = cat.id;
          const cards = cat.querySelectorAll('[data-category]');

          if (filter === 'all' || filter === catId) {
            cat.style.display = '';
            cat.classList.add('animate-in');
            cards.forEach((card) => {
              card.style.display = '';
            });
          } else {
            cat.style.display = 'none';
            cards.forEach((card) => {
              card.style.display = 'none';
            });
          }
        });

        // Smooth scroll to menu section when filtering
        const menuSection = document.querySelector('.menu-items');
        if (menuSection && filter !== 'all') {
          menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initMenuFilter);
})();
