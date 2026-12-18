/* Louise Wyler portfolio: small, purposeful interactions. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* External links open in a new tab */
  $$('a[href^="http"]').forEach(function (a) {
    if (a.hostname !== location.hostname) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });

  /* ---------- Flag checker (hero) ---------- */
  var checker = $('#checker');
  if (checker) {
    var N = 41, X0 = 36, DX = 548 / (N - 1);
    function arr(fn) { var a = [], i; for (i = 0; i < N; i++) a.push(fn(i)); return a; }
    var S = {
      steps: {
        a: arr(function (i) { return i < 8 ? 40 : i < 12 ? 44 : i < 18 ? 48 : i < 22 ? 44 : 40; }),
        b: arr(function () { return 36; }), flag: 14,
        sig: ['Small', 'Yes', 'No'], dot: ['g', 'r', 'r'],
        stamp: 'Not an outlier', kind: 'ok',
        why: 'The quote moved in its smallest possible steps. A detector tuned on smooth data reads one step as a spike. Size comes first, so this is not an outlier even though it comes back.'
      },
      spike: {
        a: arr(function (i) { return i === 20 ? 88 : (i === 19 || i === 21) ? 62 : 40; }),
        b: arr(function () { return 36; }), flag: 20,
        sig: ['Large', 'Yes', 'No'], dot: ['r', 'r', 'r'],
        stamp: 'Likely error', kind: 'err',
        why: 'The value jumped, snapped back, and nothing else moved. All three signals point the same way, so I class it as a likely error.'
      },
      move: {
        a: arr(function (i) { return i < 20 ? 38 : 72; }),
        b: arr(function (i) { return i < 21 ? 34 : 68; }), flag: 20,
        sig: ['Large', 'No, it stays', 'Yes'], dot: ['r', 'g', 'g'],
        stamp: 'Not an outlier', kind: 'ok',
        why: 'The level moved and stayed, and an independent source moved with it. That is a real market move, so I leave it alone.'
      },
      mixed: {
        a: arr(function (i) { return i === 20 ? 88 : (i === 19 || i === 21) ? 62 : 40; }),
        b: arr(function (i) { return i === 20 ? 58 : (i === 19 || i === 21) ? 44 : 36; }), flag: 20,
        sig: ['Large', 'Yes', 'Partly'], dot: ['r', 'r', 'a'],
        stamp: 'Unsure', kind: 'maybe',
        why: 'The jump came back, but another source moved a little too. The signals disagree, so a person reviews it.'
      },
      zeros: {
        a: arr(function (i) { return (i >= 18 && i <= 23) ? 0 : 40; }),
        b: arr(function () { return 36; }), flag: 20,
        sig: ['Large', 'Yes', 'No'], dot: ['r', 'r', 'r'],
        stamp: 'Data problem', kind: 'data',
        why: 'A run of exact zeros is a placeholder, not a market level. These are labelled as data problems before anything is scored.'
      }
    };
    var pa = $('#pa'), pb = $('#pb'), fc = $('#fc'), ft = $('#ft'), stamp = $('#stamp'), why = $('#why');
    var cur = { a: S.steps.a.slice(), b: S.steps.b.slice(), fx: 0, fy: 0 };
    function xy(i) { return X0 + i * DX; }
    function yv(v) { return 252 - v * 2.1; }
    function pts(a) { return a.map(function (v, i) { return xy(i).toFixed(1) + ',' + yv(v).toFixed(1); }).join(' '); }
    function draw() {
      pa.setAttribute('points', pts(cur.a));
      pb.setAttribute('points', pts(cur.b));
      fc.setAttribute('cx', cur.fx.toFixed(1)); fc.setAttribute('cy', cur.fy.toFixed(1));
      ft.setAttribute('x', cur.fx.toFixed(1)); ft.setAttribute('y', (cur.fy - 22).toFixed(1));
    }
    function setText(key) {
      var s = S[key], i;
      for (i = 0; i < 3; i++) {
        $('#v' + (i + 1)).textContent = s.sig[i];
        $('#d' + (i + 1)).className = s.dot[i];
      }
      why.textContent = s.why;
      stamp.textContent = s.stamp;
      stamp.className = 'stamp' + (s.kind === 'ok' ? ' is-ok' : s.kind === 'maybe' ? ' is-maybe' : s.kind === 'data' ? ' is-data' : '');
      void stamp.offsetWidth;
      if (!reduce) stamp.classList.add('pop');
    }
    var raf = null;
    function go(key, instant) {
      var s = S[key], from = { a: cur.a.slice(), b: cur.b.slice(), fx: cur.fx, fy: cur.fy };
      var tx = xy(s.flag), ty = yv(s.a[s.flag]);
      setText(key);
      if (instant || reduce) { cur.a = s.a.slice(); cur.b = s.b.slice(); cur.fx = tx; cur.fy = ty; draw(); return; }
      if (raf) cancelAnimationFrame(raf);
      var t0 = null, D = 480;
      function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / D), e = ease(p), i;
        for (i = 0; i < N; i++) {
          cur.a[i] = from.a[i] + (s.a[i] - from.a[i]) * e;
          cur.b[i] = from.b[i] + (s.b[i] - from.b[i]) * e;
        }
        cur.fx = from.fx + (tx - from.fx) * e; cur.fy = from.fy + (ty - from.fy) * e;
        draw();
        if (p < 1) raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }
    var tabs = $$('.tab', checker);
    function select(btn, focus) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === btn ? 'true' : 'false'); t.tabIndex = t === btn ? 0 : -1; });
      if (focus) btn.focus();
      go(btn.getAttribute('data-s'));
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = i === 0 ? 0 : -1;
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.indexOf(t);
        if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select(tabs[(n + 1) % tabs.length], true); }
        if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select(tabs[(n + tabs.length - 1) % tabs.length], true); }
      });
    });
    /* the one orchestrated moment: the series draws itself, then the flag appears */
    go('steps', true);
    if (!reduce && pa.getTotalLength) {
      var len = pa.getTotalLength();
      pa.style.strokeDasharray = len; pa.style.strokeDashoffset = len;
      pb.style.opacity = 0; fc.style.opacity = 0; ft.style.opacity = 0; stamp.style.opacity = 0;
      pa.getBoundingClientRect();
      pa.style.transition = 'stroke-dashoffset 1.1s ease-out';
      pa.style.strokeDashoffset = 0;
      setTimeout(function () {
        pb.style.transition = fc.style.transition = ft.style.transition = stamp.style.transition = 'opacity .35s';
        pb.style.opacity = 1; fc.style.opacity = 1; ft.style.opacity = 1; stamp.style.opacity = 1;
        pa.style.strokeDasharray = 'none'; pa.style.transition = 'none';
      }, 1150);
    }
  }

  /* ---------- Work ledger: expandable rows with step-through ---------- */
  var rows = $$('.lrow');
  function openRow(row, open) {
    row.classList.toggle('open', open);
    var head = $('.lrow__head', row), panel = $('.lrow__panel', row);
    head.setAttribute('aria-expanded', open ? 'true' : 'false');
    if ('inert' in panel) panel.inert = !open;
  }
  rows.forEach(function (row, idx) {
    var head = $('.lrow__head', row), steps = $$('.step', row), detail = $('.detail', row);
    function pick(btn, animate) {
      steps.forEach(function (s) { s.setAttribute('aria-selected', s === btn ? 'true' : 'false'); });
      var li = btn.parentNode;
      detail.innerHTML = '<p class="detail__what">' + $('[data-what]', li).innerHTML + '</p><div class="detail__safe"><b>Safeguard</b>' + $('[data-safe]', li).innerHTML + '</div>';
      if (animate && !reduce) { detail.classList.remove('swap'); void detail.offsetWidth; detail.classList.add('swap'); }
    }
    steps.forEach(function (s) { s.addEventListener('click', function () { pick(s, true); }); });
    if (steps.length) pick(steps[0], false);
    head.addEventListener('click', function () { openRow(row, !row.classList.contains('open')); });
    openRow(row, idx === 1);
  });
  if (location.hash) {
    var target = $('[data-key="' + location.hash.slice(1) + '"]');
    if (target) openRow(target, true);
  }

  /* ---------- Skills grid: choose a project to see its skills ---------- */
  var matrix = $('#skills-matrix');
  if (matrix) {
    var btns = $$('.col-btn', matrix), skillRows = $$('tr.skill', matrix), active = null;
    function focusCol(col) {
      active = col;
      matrix.classList.toggle('has-focus', !!col);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-col') === col ? 'true' : 'false'); });
      skillRows.forEach(function (r) {
        var has = (r.getAttribute('data-has') || '').split(' ');
        r.classList.toggle('dim', !!col && has.indexOf(col) < 0);
      });
      $$('td', matrix).forEach(function (td) { td.classList.toggle('on-col', !!col && td.getAttribute('data-col') === col); });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var c = b.getAttribute('data-col');
        focusCol(active === c ? null : c);
      });
    });
  }

  /* ---------- Home: highlight the nav link for the section in view ---------- */
  if ($('#work') && 'IntersectionObserver' in window) {
    var links = {};
    $$('[data-spy]').forEach(function (a) { links[a.getAttribute('data-spy')] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var l = links[en.target.id];
        if (l && en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('is-active'); });
          l.classList.add('is-active');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ['work', 'skills'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Project pages: contents list that follows the reader ---------- */
  var path = document.body.getAttribute('data-path') || '';
  var content = $('.content');
  if (content && (path.indexOf('/projects/') === 0 || path === '/approach.html')) {
    var hs = $$('h2', content);
    if (hs.length > 2) {
      var toc = document.createElement('nav');
      toc.className = 'toc'; toc.setAttribute('aria-label', 'On this page');
      var html = '<p>On this page</p>';
      hs.forEach(function (h, i) { if (!h.id) h.id = 'sec-' + i; html += '<a href="#' + h.id + '">' + h.textContent + '</a>'; });
      toc.innerHTML = html;
      document.body.appendChild(toc);
      if ('IntersectionObserver' in window) {
        var tl = $$('a', toc);
        var io2 = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              tl.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
            }
          });
        }, { rootMargin: '-20% 0px -70% 0px' });
        hs.forEach(function (h) { io2.observe(h); });
      }
    }
  }

  /* ---------- Click a diagram or design image to enlarge ---------- */
  $$('.content img').forEach(function (img) {
    img.addEventListener('click', function () {
      var lb = document.createElement('div');
      lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Enlarged image');
      var big = document.createElement('img'); big.src = img.src; big.alt = img.alt;
      var close = document.createElement('button'); close.type = 'button'; close.textContent = 'Close';
      lb.appendChild(big); lb.appendChild(close);
      function shut() { document.removeEventListener('keydown', onKey); lb.parentNode && lb.parentNode.removeChild(lb); img.focus && img.focus(); }
      function onKey(e) { if (e.key === 'Escape') shut(); }
      lb.addEventListener('click', shut);
      document.addEventListener('keydown', onKey);
      document.body.appendChild(lb); close.focus();
    });
  });
})();
