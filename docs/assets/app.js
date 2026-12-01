/* ============================================================
   Far West Museum — Group 2: Chinese Immigrants
   Exhibit skeleton behavior:
     1. 10-minute presentation timer (sticky bar)
     2. Checkpoint jump buttons
     3. Reveal-on-scroll
     4. Placeholder counter (so we can see what's still unfilled)
   No frameworks, no build step.
   ============================================================ */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ok');

  var TOTAL_SECONDS = 10 * 60; // strict 10 minute limit

  /* ---------- 1. TIMER ---------------------------------------------------- */
  var bar      = document.querySelector('.timerbar');
  var display  = document.getElementById('timer-display');
  var fill     = document.getElementById('timer-fill');
  var marks    = document.getElementById('timer-marks');
  var toggle   = document.getElementById('timer-toggle');
  var resetBtn = document.getElementById('timer-reset');

  var elapsed = 0;
  var running = false;
  var ticker  = null;

  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' + m : '' + m) + ':' + (s < 10 ? '0' + s : '' + s);
  }

  function render() {
    var capped = Math.min(elapsed, TOTAL_SECONDS);
    var pct = (capped / TOTAL_SECONDS) * 100;
    if (fill) fill.style.width = pct.toFixed(2) + '%';
    if (display) display.textContent = fmt(elapsed) + ' / ' + fmt(TOTAL_SECONDS);
    if (bar) bar.classList.toggle('is-over', elapsed > TOTAL_SECONDS);
  }

  // Section checkpoint ticks on the progress track
  var CHECKPOINTS = [60, 180, 300, 450, 510, 600];
  if (marks) {
    CHECKPOINTS.forEach(function (t) {
      var tick = document.createElement('span');
      tick.style.left = ((t / TOTAL_SECONDS) * 100).toFixed(2) + '%';
      marks.appendChild(tick);
    });
  }

  function start() {
    if (running) return;
    running = true;
    if (toggle) toggle.textContent = 'Pause';
    ticker = setInterval(function () {
      elapsed += 1;
      render();
      if (elapsed === TOTAL_SECONDS && typeof console !== 'undefined') {
        console.warn('[exhibit] 10:00 reached — hard stop.');
      }
    }, 1000);
  }

  function pause() {
    running = false;
    if (toggle) toggle.textContent = 'Resume';
    clearInterval(ticker);
  }

  function reset() {
    pause();
    elapsed = 0;
    if (toggle) toggle.textContent = 'Start';
    render();
  }

  if (toggle) toggle.addEventListener('click', function () { running ? pause() : start(); });
  if (resetBtn) resetBtn.addEventListener('click', reset);
  render();

  /* ---------- 2. CHECKPOINT JUMPS ---------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('.jump'), function (btn) {
    btn.addEventListener('click', function () {
      var target = parseInt(btn.getAttribute('data-jump'), 10);
      if (!isNaN(target)) {
        elapsed = target;
        render();
        if (!running) start();
      }
    });
  });

  /* ---------- 3. REVEAL ON SCROLL ---------------------------------------- */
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

  /* ---------- 4. PLACEHOLDER STATUS -------------------------------------- */
  // Counts remaining placeholders and surfaces it in the footer so nobody
  // accidentally ships the skeleton as a "finished" exhibit.
  var phCount = document.querySelectorAll('.ph, [data-placeholder]').length;
  var meta = document.querySelector('.site-footer__meta');
  if (meta) {
    meta.textContent += ' · ' + phCount + ' placeholders still to fill';
  }

  /* ---------- 5. OPTIONAL INLINE EDITING (draft mode) -------------------- */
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
