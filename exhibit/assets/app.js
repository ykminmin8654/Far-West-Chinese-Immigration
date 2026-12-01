/* ============================================================
   Far West Museum — Group 2: Chinese Immigrants
   Exhibit skeleton behavior:
     1. Reveal-on-scroll
     2. Placeholder counter (so we can see what's still unfilled)
     3. Optional inline editing (draft mode)
   No frameworks, no build step.
   ============================================================ */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ok');

  /* ---------- 1. REVEAL ON SCROLL ---------------------------------------- */
  var panels = document.querySelectorAll('.panel');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(panels, function (p) { io.observe(p); });
  } else {
    Array.prototype.forEach.call(panels, function (p) { p.classList.add('is-visible'); });
  }

  /* ---------- 2. PLACEHOLDER STATUS -------------------------------------- */
  // Counts remaining placeholders and surfaces it in the footer so nobody
  // accidentally ships the skeleton as a "finished" exhibit.
  var phCount = document.querySelectorAll('.ph, [data-placeholder]').length;
  var meta = document.querySelector('.site-footer__meta');
  if (meta) {
    meta.textContent += ' · ' + phCount + ' placeholders still to fill';
  }

  /* ---------- 3. OPTIONAL INLINE EDITING (draft mode) -------------------- */
  // Double-click any placeholder paragraph to type directly into the page.
  // Handy while drafting; content is not persisted (edit index.html for that).
  Array.prototype.forEach.call(document.querySelectorAll('[data-placeholder="text"]'), function (el) {
    el.title = 'Double-click to draft inline (not saved)';
    el.addEventListener('dblclick', function () {
      el.setAttribute('contenteditable', 'true');
      el.focus();
    });
    el.addEventListener('blur', function () {
      el.removeAttribute('contenteditable');
    });
  });
})();
