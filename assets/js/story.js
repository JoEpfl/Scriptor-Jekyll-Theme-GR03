/**
 * Data story behaviours: banana progress bar, current section in the
 * navigation, ticker pause button, full-screen figures, polls and the
 * monkey's dartboard.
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
      // Full screen replaces the "Open figure" link where the browser allows it
      var open = screen.querySelector('.screen-open');
      if (open) { open.hidden = true; }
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
        var on = document.fullscreenElement === btn.closest('.screen');
        btn.firstElementChild.textContent = on ? 'Exit full screen' : 'Full screen';
        btn.classList.toggle('is-on', on);
      });
    });
  }

  /* ---------- Figures: light the screen once loaded, resize in drawers ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.screen-glass iframe'), function (frame) {
    var screen = frame.closest('.screen');
    function lit() { screen.classList.add('is-loaded'); }
    frame.addEventListener('load', lit);
    try { if (frame.contentDocument && frame.contentDocument.readyState === 'complete' && frame.contentDocument.body.childElementCount) { lit(); } } catch (e) { lit(); }
  });

  // A figure drawn inside a closed drawer measures 0px wide: redraw it on open
  Array.prototype.forEach.call(document.querySelectorAll('.story details'), function (drawer) {
    drawer.addEventListener('toggle', function () {
      if (!drawer.open) { return; }
      Array.prototype.forEach.call(drawer.querySelectorAll('iframe'), function (frame) {
        try {
          var win = frame.contentWindow;
          var graph = win.document.querySelector('.plotly-graph-div');
          if (win.Plotly && graph) { win.Plotly.Plots.resize(graph); }
        } catch (e) { /* not loaded yet: it will size itself when it loads */ }
      });
    });
  });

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

  // "Reset my answers" in the footer: forget every poll answer of this page.
  var reset = document.querySelector('.poll-reset');
  function savedKeys() {
    var keys = [];
    try {
      for (var k = 0; k < window.localStorage.length; k++) {
        var key = window.localStorage.key(k);
        if (key.indexOf('monkey-poll:') === 0) { keys.push(key); }
      }
    } catch (e) { /* private mode */ }
    return keys;
  }
  function syncReset() { if (reset) { reset.hidden = savedKeys().length === 0; } }
  if (reset) {
    syncReset();
    document.addEventListener('click', function (e) { if (e.target.closest('.poll-option')) { syncReset(); } });
    reset.addEventListener('click', function () {
      savedKeys().forEach(function (key) { try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ } });
      Array.prototype.forEach.call(document.querySelectorAll('.poll'), function (poll) {
        Array.prototype.forEach.call(poll.querySelectorAll('.poll-option'), function (b) {
          b.setAttribute('aria-pressed', 'false');
          b.classList.remove('is-right', 'is-wrong');
        });
        var reveal = poll.querySelector('.poll-reveal');
        if (reveal) { reveal.hidden = true; }
        var status = poll.querySelector('.poll-status');
        if (status) { status.textContent = ''; }
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-recall]'), function (el) { el.hidden = true; });
      // The button disappears: keep keyboard focus next to where it was
      var back = reset.previousElementSibling;
      reset.hidden = true;
      if (back) { back.focus({ preventScroll: true }); }
    });
  }

  // Show earlier answers where the text refers back to them.
  Array.prototype.forEach.call(document.querySelectorAll('[data-recall]'), function (el) {
    var saved = recall(el.getAttribute('data-recall'));
    if (!saved) { return; }
    el.querySelector('b').textContent = saved.split('|').slice(1).join('|');
    el.hidden = false;
  });

  /* ---------- The monkey's dartboard (_includes/dartwall.html) ---------- */
  // A dart flies on an arc from the monkey's hand to a target, tip first,
  // then stays stuck in it. Targets are reserved at the throw, so quick
  // clicks never pick the same stock twice.
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function throwDart(wall, target, onHit) {
    var stage = wall.querySelector('.wall-stage');
    var hand = wall.querySelector('.wall-monkey');
    var s = stage.getBoundingClientRect();
    var h = hand.getBoundingClientRect();
    var t = target.getBoundingClientRect();
    // Where the tip lands inside the target (in % of the target, kept off the edges).
    var fx = 30 + Math.random() * 45;
    var fy = 30 + Math.random() * 40;
    var x0 = h.right - s.left - 6, y0 = h.top - s.top + 10;
    var x1 = t.left - s.left + t.width * fx / 100, y1 = t.top - s.top + t.height * fy / 100;
    var lift = Math.min(160, 40 + Math.hypot(x1 - x0, y1 - y0) * 0.25);
    var cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - lift;

    function land() {
      var pin = document.createElement('img');
      pin.className = 'wall-pin';
      pin.src = wall.getAttribute('data-dart');
      pin.alt = '';
      pin.style.left = fx + '%';
      pin.style.top = fy + '%';
      pin.style.setProperty('--a', angleEnd + 'rad');
      target.appendChild(pin);
      target.classList.add('is-hit');
      if (onHit) { onHit(target); }
    }

    // Direction of travel at the end of the arc, so the dart sticks at the angle it flew in.
    var angleEnd = Math.atan2(y1 - cy, x1 - cx);
    if (reduceMotion.matches || !stage.animate) { land(); return; }

    var dart = document.createElement('img');
    dart.className = 'wall-dart';
    dart.src = wall.getAttribute('data-dart');
    dart.alt = '';
    stage.appendChild(dart);

    // Sample the quadratic curve so the dart follows a smooth arc, tip first.
    var frames = [];
    for (var i = 0; i <= 16; i++) {
      var u = i / 16, v = 1 - u;
      var x = v * v * x0 + 2 * u * v * cx + u * u * x1;
      var y = v * v * y0 + 2 * u * v * cy + u * u * y1;
      var dx = 2 * v * (cx - x0) + 2 * u * (x1 - cx);
      var dy = 2 * v * (cy - y0) + 2 * u * (y1 - cy);
      frames.push({ transform: 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-100%,-50%) rotate(' + Math.atan2(dy, dx).toFixed(3) + 'rad)' });
    }
    var anim = dart.animate(frames, { duration: 460, easing: 'linear' });
    wall._flights = (wall._flights || []).concat(anim);
    anim.onfinish = function () { dart.remove(); land(); };
    anim.oncancel = function () { dart.remove(); };
  }

  function cancelFlights(wall) {
    (wall._flights || []).forEach(function (a) { a.cancel(); });
    wall._flights = [];
  }

  function announce(wall, text) {
    var status = wall.querySelector('.wall-status');
    if (status) { status.textContent = text; }
  }

  // Game: the reader throws darts at real tickers, up to the portfolio size.
  Array.prototype.forEach.call(document.querySelectorAll('[data-wall="game"]'), function (wall) {
    var cells = Array.prototype.slice.call(wall.querySelectorAll('.wall-tickers li'));
    var max = parseInt(wall.getAttribute('data-picks'), 10) || 25;
    var throwBtn = wall.querySelector('.wall-throw');
    var fillBtn = wall.querySelector('.wall-fill');
    var count = wall.querySelector('.wall-count');
    var led = wall.querySelector('[data-count]');
    var reserved = [];
    var hits = 0;

    function update() {
      led.textContent = hits;
      var full = reserved.length >= max;
      throwBtn.textContent = full ? 'New portfolio' : 'Throw a dart';
      fillBtn.disabled = full;
    }

    function one(delay) {
      // Only stocks shown on this screen (phones show fewer).
      var free = cells.filter(function (c) { return c.offsetParent !== null && reserved.indexOf(c) < 0; });
      if (!free.length || reserved.length >= max) { return; }
      var target = pick(free);
      reserved.push(target);
      update();
      var go = function () {
        throwDart(wall, target, function (cell) {
          hits += 1;
          update();
          announce(wall, 'Picked ' + cell.textContent + '. ' + hits + ' of ' + max + ' stocks.');
        });
      };
      if (delay) { wall._timers.push(window.setTimeout(go, delay)); } else { go(); }
    }

    function reset() {
      cancelFlights(wall);
      (wall._timers || []).forEach(window.clearTimeout);
      wall._timers = [];
      reserved = [];
      hits = 0;
      cells.forEach(function (c) {
        c.classList.remove('is-hit');
        Array.prototype.forEach.call(c.querySelectorAll('.wall-pin'), function (p) { p.remove(); });
      });
      update();
      announce(wall, 'The wall is clear.');
    }

    wall._timers = [];
    throwBtn.hidden = false;
    fillBtn.hidden = false;
    count.hidden = false;
    update();

    throwBtn.addEventListener('click', function () {
      if (reserved.length >= max) { reset(); } else { one(0); }
    });
    fillBtn.addEventListener('click', function () {
      var left = max - reserved.length;
      for (var i = 0; i < left; i++) { one(i * 70); }
    });

    // First time the wall comes into view, the monkey throws one dart by itself.
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          io.disconnect();
          if (!reserved.length) { one(350); }
        }
      }, { threshold: 0.6 });
      io.observe(wall.querySelector('.wall-paper'));
    }
  });

  // Survivors: the 1990 market, then only the stocks our data kept.
  function countTo(el, from, to) {
    var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
    if (reduceMotion.matches) { el.textContent = fmt(to); return; }
    var start = null;
    if (el._raf) { window.cancelAnimationFrame(el._raf); }
    function step(ts) {
      if (start === null) { start = ts; }
      var p = Math.min(1, (ts - start) / 900);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (p < 1) { el._raf = window.requestAnimationFrame(step); }
    }
    el._raf = window.requestAnimationFrame(step);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-wall="survivors"]'), function (wall) {
    var squares = Array.prototype.slice.call(wall.querySelectorAll('.wall-dots i'));
    var alive = parseInt(wall.getAttribute('data-alive'), 10);
    var market = parseInt(wall.getAttribute('data-market'), 10);
    var ours = parseInt(wall.getAttribute('data-ours'), 10);
    var led = wall.querySelector('[data-led]');
    var unit = wall.querySelector('[data-unit]');
    var steps = wall.querySelector('.wall-steps');
    var buttons = Array.prototype.slice.call(steps.querySelectorAll('.wall-step'));
    var state = 'market';

    // Scatter the survivors over the wall; each vanishing square gets its own delay.
    var order = squares.slice().sort(function () { return Math.random() - 0.5; });
    order.forEach(function (sq, i) {
      if (i >= alive) { sq.classList.add('is-gone'); }
      sq.style.setProperty('--d', Math.round(Math.random() * 700) + 'ms');
    });
    var survivors = order.slice(0, alive);

    function show(next) {
      if (next === state) { return; }
      state = next;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-step') === next ? 'true' : 'false'); });
      cancelFlights(wall);
      (wall._timers || []).forEach(window.clearTimeout);
      Array.prototype.forEach.call(wall.querySelectorAll('.wall-pin'), function (p) { p.remove(); });
      wall.classList.toggle('is-ours', next === 'ours');
      if (next === 'ours') {
        countTo(led, market, ours);
        unit.textContent = 'stocks in our data for 1990';
        announce(wall, ours.toLocaleString('en-US') + ' stocks in our data, out of ' + market.toLocaleString('en-US') + ' US firms.');
        // Once the dead firms have gone dark, the monkey throws: it can only hit a survivor.
        wall._timers = [window.setTimeout(function () { throwDart(wall, pick(survivors)); }, reduceMotion.matches ? 0 : 1300)];
      } else {
        countTo(led, ours, market);
        unit.textContent = 'US firms in 1990';
        announce(wall, market.toLocaleString('en-US') + ' US firms in 1990.');
      }
    }

    steps.hidden = false;
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-step')); });
    });
  });

  /* ---------- Final score board: raw numbers roll to the corrected ones ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-verdict]'), function (board) {
    var cells = board.querySelectorAll('.verdict-new');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) { return; }
    Array.prototype.forEach.call(cells, function (c) { c.textContent = c.getAttribute('data-from') + '%'; });
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) { return; }
      seen.disconnect();
      Array.prototype.forEach.call(cells, function (c, k) {
        var from = parseInt(c.getAttribute('data-from'), 10);
        var to = parseInt(c.getAttribute('data-to'), 10);
        window.setTimeout(function () { countPct(c, from, to); }, 300 + k * 60);
      });
    }, { threshold: 0.6 });
    seen.observe(board);
  });
  function countPct(el, from, to) {
    var start = null;
    function step(ts) {
      if (start === null) { start = ts; }
      var p = Math.min(1, (ts - start) / 900);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e) + '%';
      if (p < 1) { window.requestAnimationFrame(step); }
    }
    window.requestAnimationFrame(step);
  }

  /* ---------- Polls in the margin ---------- */
  // The card slides in once, when the text next to it comes on screen.
  // If the answer makes it taller than the text beside it, it moves up so it
  // never covers the next figure.
  var anchors = Array.prototype.slice.call(document.querySelectorAll('.poll-anchor'));
  var wideSel = '.story > .screen.is-wide, .story > h2, .story > .stats';
  function fitMarginPoll(anchor) {
    var card = anchor.querySelector('.poll');
    card.style.top = '';
    if (window.getComputedStyle(card).position !== 'absolute') { return; }
    var bottom = card.getBoundingClientRect().bottom;
    var next = null;
    for (var el = anchor.nextElementSibling; el; el = el.nextElementSibling) {
      if (el.matches(wideSel)) { next = el; break; }
    }
    if (!next) { return; }
    var overlap = bottom + 20 - next.getBoundingClientRect().top;
    if (overlap > 0) { card.style.top = (4 - overlap) + 'px'; }
  }
  anchors.forEach(function (a) {
    fitMarginPoll(a);
    a.addEventListener('click', function () { window.setTimeout(function () { fitMarginPoll(a); }, 0); });
  });
  window.addEventListener('resize', function () { anchors.forEach(fitMarginPoll); });
  if ('IntersectionObserver' in window) {
    var pollIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); pollIo.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -30% 0px' });
    anchors.forEach(function (a) { pollIo.observe(a); });
  } else {
    anchors.forEach(function (a) { a.classList.add('is-in'); });
  }
})();
