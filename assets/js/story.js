/**
 * Data story behaviours: banana progress bar, current section in the
 * navigation, ticker pause button, full-screen figures and polls.
 * Everything here is optional: the page reads fine without JavaScript.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Banana progress bar ---------- */
  var ticking = false;
  function updateProgress() {
    var max = root.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.style.setProperty('--p', p.toFixed(4));
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
  }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------- Current section in the navigation ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var sections = links.map(function (a) {
    return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
  });

  function setCurrent(index) {
    links.forEach(function (a, i) {
      if (i === index) {
        a.setAttribute('aria-current', 'location');
        // Keep the active link visible in the scrollable strip (phones).
        var nav = a.closest('.toc');
        var left = a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2;
        nav.scrollTo({ left: left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  var current = -1;
  function updateCurrent() {
    var line = window.innerHeight * 0.3;
    var found = -1;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= line) { found = i; }
    });
    if (found !== current) { current = found; setCurrent(found); }
  }
  window.addEventListener('scroll', function () {
    window.requestAnimationFrame(updateCurrent);
  }, { passive: true });
  updateCurrent();

  /* ---------- Ticker pause ---------- */
  var ticker = document.querySelector('.ticker');
  var toggle = ticker && ticker.querySelector('.ticker-toggle');
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var paused = ticker.classList.toggle('is-paused');
      toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      toggle.textContent = paused ? 'Play' : 'Pause';
    });
  }

  /* ---------- Full-screen figures ---------- */
  if (document.fullscreenEnabled) {
    Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (screen) {
      var btn = screen.querySelector('.screen-full');
      if (!btn) { return; }
      btn.hidden = false;
      btn.addEventListener('click', function () {
        if (document.fullscreenElement === screen) {
          document.exitFullscreen();
        } else {
          screen.requestFullscreen();
        }
      });
    });
    document.addEventListener('fullscreenchange', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.screen-full'), function (btn) {
        btn.textContent = document.fullscreenElement === btn.closest('.screen') ? 'Exit full screen' : 'Full screen';
      });
    });
  }

  /* ---------- Polls (answers stay in this browser) ---------- */
  function store(id, value) {
    try { window.localStorage.setItem('monkey-poll:' + id, value); } catch (e) { /* private mode */ }
  }
  function recall(id) {
    try { return window.localStorage.getItem('monkey-poll:' + id); } catch (e) { return null; }
  }

  function showResult(poll, chosen) {
    var answer = poll.getAttribute('data-answer');
    var buttons = poll.querySelectorAll('.poll-option');
    var chosenText = '';
    Array.prototype.forEach.call(buttons, function (b) {
      var i = b.getAttribute('data-index');
      b.setAttribute('aria-pressed', i === chosen ? 'true' : 'false');
      b.classList.remove('is-right', 'is-wrong');
      if (answer) {
        if (i === answer) { b.classList.add('is-right'); }
        else if (i === chosen) { b.classList.add('is-wrong'); }
      }
      if (i === chosen) { chosenText = b.textContent; }
    });
    var reveal = poll.querySelector('.poll-reveal');
    if (reveal) { reveal.hidden = false; }
    var status = poll.querySelector('.poll-status');
    if (status) {
      var verdict = !answer ? '' : (chosen === answer ? ' Correct.' : ' Not quite.');
      status.textContent = 'You chose: ' + chosenText + '.' + verdict;
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.poll'), function (poll) {
    var id = poll.getAttribute('data-poll');
    Array.prototype.forEach.call(poll.querySelectorAll('.poll-option'), function (b) {
      b.disabled = false;
      b.addEventListener('click', function () {
        var chosen = b.getAttribute('data-index');
        store(id, chosen + '|' + b.textContent);
        showResult(poll, chosen);
      });
    });
    var saved = recall(id);
    if (saved) { showResult(poll, saved.split('|')[0]); }
  });

  // Show earlier answers where the text refers back to them.
  Array.prototype.forEach.call(document.querySelectorAll('[data-recall]'), function (el) {
    var saved = recall(el.getAttribute('data-recall'));
    if (!saved) { return; }
    el.querySelector('b').textContent = saved.split('|').slice(1).join('|');
    el.hidden = false;
  });
})();
