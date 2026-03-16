/**
 * Brown Rice - Menu ingredients toggle
 * Updates label to "View ingredients" / "Hide ingredients"; icon rotation via CSS (aria-expanded).
 */
(function () {
  'use strict';

  function init() {
    document.querySelectorAll('.btn-ingredients[data-bs-toggle="collapse"]').forEach(function (btn) {
      var label = btn.querySelector('.btn-ingredients-label');
      if (!label) return;
      var targetId = btn.getAttribute('data-bs-target');
      if (!targetId) return;
      var target = document.querySelector(targetId);
      if (!target) return;

      target.addEventListener('show.bs.collapse', function () {
        label.textContent = 'Hide ingredients';
      });
      target.addEventListener('hide.bs.collapse', function () {
        label.textContent = 'View ingredients';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
