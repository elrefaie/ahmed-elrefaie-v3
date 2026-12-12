/* Ahmed Elrefaie — portfolio interactions */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero data grid ---------- */
  (function () {
    var cv = document.getElementById('grid');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var COLS = 12, ROWS = 15, cw = cv.width / COLS, ch = cv.height / ROWS;
    var img = new Image(), ready = false, cells = [];
    var R = 190, ptr = { x: -9999, y: -9999, on: false };

    img.onload = function () { ready = true; build(); if (reduce) drawStatic(); else loop(); };
    img.src = window.PORTRAIT_SRC || 'portrait.jpg';

    function build() {
      cells = [];
      for (var r = 0; r < ROWS; r++) for (var q = 0; q < COLS; q++) {
        cells.push({
          q: q, r: r,
          hx: q * cw + cw / 2, hy: r * ch + ch / 2,
          x: q * cw + cw / 2, y: r * ch + ch / 2,
          vx: 0, vy: 0, rot: 0, vr: 0
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      var sw = img.naturalWidth / COLS, sh = img.naturalHeight / ROWS;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        ctx.save();
        ctx.translate(c.x, c.y);
        if (c.rot) ctx.rotate(c.rot);
        ctx.drawImage(img, c.q * sw, c.r * sh, sw, sh, -cw / 2 + 0.8, -ch / 2 + 0.8, cw - 1.6, ch - 1.6);
        ctx.restore();
      }
    }

    function drawStatic() {
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i]; c.x = c.hx; c.y = c.hy; c.rot = 0;
      }
      draw();
    }

    function step() {
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        if (ptr.on) {
          var dx = c.x - ptr.x, dy = c.y - ptr.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < R && d > 0.01) {
            var f = (1 - d / R);
            c.vx += (dx / d) * f * 11;
            c.vy += (dy / d) * f * 11;
            c.vr += (dx / d) * f * 0.03;
          }
        }
        c.vx += (c.hx - c.x) * 0.15;
        c.vy += (c.hy - c.y) * 0.15;
        c.vx *= 0.85; c.vy *= 0.85;
        c.x += c.vx; c.y += c.vy;
        c.vr += (0 - c.rot) * 0.14;
        c.vr *= 0.87;
        c.rot += c.vr;
      }
    }

    function loop() {
      step();
      draw();
      requestAnimationFrame(loop);
    }

    var frame = document.getElementById('frame');
    function pos(e) {
      var b = cv.getBoundingClientRect();
      return {
        x: (e.clientX - b.left) * (cv.width / b.width),
        y: (e.clientY - b.top) * (cv.height / b.height)
      };
    }
    frame.addEventListener('pointermove', function (e) {
      if (reduce) return;
      var p = pos(e); ptr.x = p.x; ptr.y = p.y; ptr.on = true;
    });
    frame.addEventListener('pointerleave', function () { ptr.on = false; ptr.x = -9999; ptr.y = -9999; });
    frame.addEventListener('pointerdown', function (e) {
      if (reduce) return;
      var p = pos(e); ptr.x = p.x; ptr.y = p.y; ptr.on = true;
    });
    frame.addEventListener('pointerup', function (e) {
      if (e.pointerType !== 'mouse') { ptr.on = false; ptr.x = -9999; ptr.y = -9999; }
    });
  })();

  /* ---------- ticker ---------- */
  function buildTicker() {
    var t = document.getElementById('track');
    if (!t) return;
    var txt = window.__t ? window.__t('ticker') : '';
    var parts = txt.split('\u00a0\u00a0');
    var one = parts.map(function (p) { return '<span>' + p + '<i>·</i></span>'; }).join('');
    t.innerHTML = one + one;
  }
  buildTicker();
  document.addEventListener('langchange', buildTicker);

  /* ---------- work strip ---------- */
  (function () {
    var strip = document.getElementById('strip'), fill = document.getElementById('barfill');
    if (!strip) return;
    var down = false, sx = 0, sl = 0, moved = 0;

    function progress() {
      var max = strip.scrollWidth - strip.clientWidth;
      var ratio = strip.clientWidth / strip.scrollWidth;
      var p = max > 0 ? strip.scrollLeft / max : 0;
      if (fill) {
        fill.style.width = Math.max(12, ratio * 100) + '%';
        var dir = document.documentElement.dir === 'rtl' ? -1 : 1;
        fill.style.transform = 'translateX(' + (dir * p * (100 / Math.max(12, ratio * 100) - 1) * 100) + '%)';
      }
    }

    strip.addEventListener('pointerdown', function (e) {
      down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft;
      strip.classList.add('drag');
      if (e.pointerType === 'mouse') strip.setPointerCapture(e.pointerId);
    });
    strip.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      strip.scrollLeft = sl - dx;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      strip.addEventListener(ev, function () { down = false; strip.classList.remove('drag'); });
    });
    strip.addEventListener('click', function (e) { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
    strip.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        var max = strip.scrollWidth - strip.clientWidth;
        var next = strip.scrollLeft + e.deltaY;
        if ((e.deltaY > 0 && strip.scrollLeft < max - 1) || (e.deltaY < 0 && strip.scrollLeft > 1)) {
          e.preventDefault();
          strip.scrollLeft = next;
        }
      }
    }, { passive: false });
    strip.addEventListener('scroll', progress);
    window.addEventListener('resize', progress);
    progress();
  })();

  /* ---------- reveal ---------- */
  (function () {
    var els = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- Cairo clock ---------- */
  (function () {
    var el = document.getElementById('clock');
    if (!el) return;
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      });
    } catch (e) { fmt = null; }
    function tick() {
      var label = window.__t ? window.__t('clock') : 'CAIRO';
      var time = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
      el.textContent = label + ' ' + time + ' EET';
    }
    tick(); setInterval(tick, 1000);
    document.addEventListener('langchange', tick);
  })();

  /* ---------- mobile menu ---------- */
  (function () {
    var btn = document.getElementById('menuBtn'), menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  /* ---------- hero dimension labels (live from the frame) ---------- */
  (function () {
    var top = document.querySelector('.dimw'), side = document.querySelector('.dimh');
    var frame = document.querySelector('.frame');
    if (!top || !side || !frame) return;
    function sync() {
      var b = frame.getBoundingClientRect();
      var w = Math.round(b.width), h = Math.round(b.height);
      var ar = document.documentElement.lang === 'ar';
      top.textContent = ar ? ('العرض ' + w + ' بكسل · 12 عمود') : ('W ' + w + ' px · 12 cols');
      side.textContent = ar ? ('الارتفاع ' + h + ' بكسل · 15 صف') : ('H ' + h + ' px · 15 rows');
    }
    window.addEventListener('resize', sync);
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('#langBtn')) { setTimeout(sync, 0); setTimeout(sync, 120); }
    });
    sync();
    setTimeout(sync, 400);
  })();

  /* ---------- light / dark theme ---------- */
  (function () {
    var btn = document.getElementById('themeBtn');
    var root = document.documentElement;
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    function stored() { try { return localStorage.getItem('ae-theme'); } catch (e) { return null; } }
    function apply(t) {
      root.setAttribute('data-theme', t);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', t === 'dark' ? '#161513' : '#FFFFFF');
      if (btn) btn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    }
    var s = stored();
    apply(s === 'dark' || (s !== 'light' && mq.matches) ? 'dark' : 'light');
    if (btn) btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('ae-theme', next); } catch (e) {}
    });
    var onChange = function (e) { if (!stored()) apply(e.matches ? 'dark' : 'light'); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  })();


  /* ---------- certificate viewer ---------- */
  (function () {
    var modal = document.getElementById('certModal');
    var img = document.getElementById('certImg');
    var close = document.getElementById('certClose');
    if (!modal || !img) return;
    var loading = false;
    var files = ['cert-images.js', 'cert-images-b.js'];
    var fi = 0;
    function ensure(cb) {
      if (window.CERT_IMAGES) return cb();
      if (loading) return;
      loading = true;
      (function next() {
        if (fi >= files.length) { loading = false; cb(); return; }
        var s = document.createElement('script');
        s.src = files[fi++];
        s.onload = next;
        s.onerror = next;
        document.head.appendChild(s);
      })();
    }
    function open(key) {
      ensure(function () {
        var src = (window.CERT_IMAGES || {})[key];
        if (!src) return;
        img.src = src;
        modal.hidden = false;
        document.documentElement.style.overflow = 'hidden';
      });
    }
    function shut() {
      modal.hidden = true;
      img.removeAttribute('src');
      document.documentElement.style.overflow = '';
    }
    document.addEventListener('click', function (e) {
      var row = e.target.closest ? e.target.closest('.cred[data-cert]') : null;
      if (row) { open(row.getAttribute('data-cert')); return; }
      if (e.target === modal || e.target === close) shut();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) shut();
      var a = document.activeElement;
      if ((e.key === 'Enter' || e.key === ' ') && a && a.classList && a.classList.contains('cred') && a.getAttribute('data-cert')) {
        e.preventDefault(); open(a.getAttribute('data-cert'));
      }
    });
  })();

  /* ---------- CV download ---------- */
  (function () {
    function b64ToBlob(b64) {
      var bin = atob(b64), len = bin.length, bytes = new Uint8Array(len);
      for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], { type: 'application/pdf' });
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-cv]') : null;
      if (!a) return;
      e.preventDefault();
      if (!window.CV_PDF_B64) { window.location.href = 'mailto:ahmed.elrefaie010@gmail.com'; return; }
      var url = URL.createObjectURL(b64ToBlob(window.CV_PDF_B64));
      var link = document.createElement('a');
      link.href = url;
      link.download = 'Ahmed-Elrefaie-CV.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    });
  })();
})();
