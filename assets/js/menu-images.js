/**
 * Brown Rice - Menu card images: graceful fallback when image fails to load.
 * Hides broken image/alt and shows a styled placeholder so the card keeps the same height.
 */
(function () {
  'use strict';

  function init() {
    document.querySelectorAll('.menu-card .menu-card-img').forEach(function (wrap) {
      var img = wrap.querySelector('img');
      if (!img) return;

      img.addEventListener('error', function () {
        this.classList.add('img-broken');
        this.setAttribute('aria-hidden', 'true');
        var placeholder = document.createElement('div');
        placeholder.className = 'menu-card-placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        wrap.classList.add('img-failed');
        wrap.appendChild(placeholder);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
