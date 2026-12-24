/* Shared movement. Without scripts, or with reduced motion on, the page is complete and still. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var B = window.Berfa = { still: still, $$: $$, clamp: function (v, a, b) { return Math.min(b, Math.max(a, v)); }, film: false };

  /* before and after sliders */
  $$('.ba').forEach(function (b) {
    var r = b.querySelector('input');
    var set = function () { b.style.setProperty('--at', r.value + '%'); r.setAttribute('aria-valuetext', (100 - r.value) + '% of the after photo showing'); };
    r.addEventListener('input', set); set();
  });

  /* full screen and drop-down menus: <dialog data-menu> */
  $$('[data-menu-open]').forEach(function (btn) {
    var m = d.getElementById(btn.getAttribute('data-menu-open')); if (!m) return;
    var late; var shut = function () { clearTimeout(late); m.classList.remove('on'); btn.setAttribute('aria-expanded', 'false'); if (B.lenis) B.lenis.start(); late = setTimeout(function () { if (m.open) m.close(); }, still ? 0 : 220); };
    btn.addEventListener('click', function () {
      if (m.open) return shut();
      clearTimeout(late); m.showModal(); btn.setAttribute('aria-expanded', 'true'); if (B.lenis) B.lenis.stop();
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (m.open) m.classList.add('on'); }); });
    });
    m.addEventListener('cancel', function (e) { e.preventDefault(); shut(); });
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-menu-shut]')) shut(); 
      var a = e.target.closest('a'); if (!a) return;
      shut(); if (m.open) m.close();
      /* closing hands focus back to the Menu button, so send it on to the section instead */
      var to = /^#./.test(a.getAttribute('href') || '') && d.getElementById(a.getAttribute('href').slice(1));
      if (to) setTimeout(function () { if (!to.hasAttribute('tabindex')) to.setAttribute('tabindex', '-1'); to.focus({ preventScroll: true }); }, 0);
    });
  });

  /* phone bar: appears once the first screen's own button has gone, hides while the form is in view */
  var pb = d.querySelector('.pb'), hero = d.querySelector('[data-hero-action]'), form = d.querySelector('[data-quote]');
  if (pb && hero && 'IntersectionObserver' in window) {
    var h = true, f = false, w = false, sw = d.querySelector('.sw--end'), up = function () { pb.classList.toggle('on', pb.contains(d.activeElement) || (!h && !f && !w)); };
    pb.addEventListener('focusout', function () { setTimeout(up, 0); });
    new IntersectionObserver(function (e) { h = e[0].isIntersecting || e[0].boundingClientRect.top > 0; up(); }).observe(hero);
    if (sw) new IntersectionObserver(function (e) { w = e[0].isIntersecting; up(); }).observe(sw); /* preview strip at the page end */
    if (form) new IntersectionObserver(function (e) { f = e[0].isIntersecting; up(); }).observe(form);
  }

  /* header: shrink after 80px, optional hide on the way down */
  var head = d.querySelector('[data-head]'), last = 0;
  if (head) {
    var hs = function () {
      var y = scrollY; head.classList.toggle('slim', y > 80);
      if (head.hasAttribute('data-hide')) head.classList.toggle('gone', y > 500 && y > last + 2 && !head.contains(d.activeElement));
      if (Math.abs(y - last) > 2) last = y;
    };
    addEventListener('scroll', hs, { passive: true }); hs();
  }

  if (still || !('IntersectionObserver' in window)) return;
  root.classList.add('m');
  $$('[data-rise]').forEach(function (el) {
    var i = 0;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 1) return walk(c);
        if (c.nodeType !== 3 || !c.textContent.trim()) return;
        var fr = d.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) return fr.appendChild(d.createTextNode(' '));
          var w = d.createElement('span'), s = d.createElement('span');
          w.className = 'w'; w.style.setProperty('--i', i++); s.textContent = t; w.appendChild(s); fr.appendChild(w);
        });
        n.replaceChild(fr, c);
      });
    })(el);
  });
  $$('[data-group]').forEach(function (g) { $$('[data-lift]', g).forEach(function (c, i) { c.style.setProperty('--i', Math.min(i, 6)); }); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.hasAttribute('data-count')) count(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  /* a wiped photo is clipped to nothing, which an observer reads as "not there", so its parent is watched instead */
  $$('[data-wipe]').forEach(function (el) {
    var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting || e[0].boundingClientRect.top < 0) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    o.observe(el.parentElement);
  });
  $$('[data-rise],[data-lift],[data-count],[data-draw]').forEach(function (el) { io.observe(el); });
  function count(el) {
    var to = parseFloat(el.getAttribute('data-count')), dp = (String(to).split('.')[1] || '').length, t0 = performance.now();
    (function f(t) { var p = B.clamp((t - t0) / 800, 0, 1), k = 1 - Math.pow(1 - p, 4); el.textContent = (to * k).toFixed(dp); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  if (window.gsap && window.ScrollTrigger && window.Lenis) {
    B.film = true; root.classList.add('film');
    gsap.registerPlugin(ScrollTrigger);
    var lenis = B.lenis = new Lenis({ duration: 1.1, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
    addEventListener('load', function () { ScrollTrigger.refresh(); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  /* hold a section still while the page scrolls `more` px past it; sticky, so nothing jumps */
  B.hold = function (el, more, top) {
    var w = d.createElement('div'), gap = d.createElement('div'), id = el.id, old = el.style.cssText;
    w.className = 'hold'; if (id) { el.removeAttribute('id'); w.id = id; }
    el.parentNode.insertBefore(w, el); w.appendChild(el); w.appendChild(gap);
    var size = function () { gap.style.height = Math.round(more()) + 'px'; el.style.position = 'sticky'; el.style.top = (top ? top() : 0) + 'px'; };
    size(); ScrollTrigger.addEventListener('refreshInit', size);
    return { el: w, start: function () { return 'top ' + (top ? top() : 0); }, end: function () { return '+=' + Math.max(1, gap.offsetHeight); },
      undo: function () { ScrollTrigger.removeEventListener('refreshInit', size); w.parentNode.insertBefore(el, w); w.remove(); if (id) el.id = id; el.style.cssText = old; } };
  };
  /* keyboard focus inside a moving section: go to the point where the control is showing */
  B.onKey = function (el, where) {
    var f = function (e) {
      if (!e.target.matches(':focus-visible')) return;
      /* the browser scrolls first; wait a frame, then set both the page and Lenis, which ignores a target it thinks it is already at */
      requestAnimationFrame(function () { var y = where(e.target); if (y == null) return; scrollTo({ top: y, behavior: 'instant' }); B.lenis.scrollTo(y, { immediate: true, force: true }); });
    };
    el.addEventListener('focusin', f); return function () { el.removeEventListener('focusin', f); };
  };
  /* a number, not the element: Lenis would add the page's own scroll margins on top and stop short */
  B.go = function (el) { if (B.lenis) B.lenis.scrollTo(Math.max(0, el.getBoundingClientRect().top + scrollY - (el.closest('form') ? 88 : 64))); else el.scrollIntoView(); };
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-q') || !B.lenis) return;
    var t = d.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
    e.preventDefault(); history.replaceState(history.state, '', a.getAttribute('href')); B.go(t);
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
  });
  /* a link that lands part-way down the page (…#quote): the page is still being laid out when the browser goes there, and now and
     then it is left at the top. Once everything has loaded, go again, unless the visitor has already started moving about. */
  (function () {
    var t, moved = false, on = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    try { t = location.hash.length > 1 && d.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (x) {}
    if (!t) return;
    var mark = function () { moved = true; };
    on.forEach(function (k) { addEventListener(k, mark, { passive: true, capture: true }); });
    var land = function () {
      on.forEach(function (k) { removeEventListener(k, mark, { capture: true }); });
      if (moved) return;
      var was = root.style.scrollBehavior; root.style.scrollBehavior = 'auto'; t.scrollIntoView(); root.style.scrollBehavior = was;
      if (B.lenis) B.lenis.scrollTo(scrollY, { immediate: true, force: true });
    };
    var soon = function () { requestAnimationFrame(function () { requestAnimationFrame(land); }); };
    if (d.readyState === 'complete') soon(); else addEventListener('load', soon);
  })();
})();
