/* Design 4: a line slides under the current section, the services are held while the photo changes, one green line draws under the four step numerals, the grass opens behind the review. */
(function () {
  var nav = document.querySelector('.hd-n'), line = document.querySelector('.hd-i'), links = nav ? [].slice.call(nav.querySelectorAll('a')) : [];
  function to(a) {
    links.forEach(function (l) { if (l === a) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
    if (!a) { line.style.transform = 'scaleX(0)'; return; }
    line.style.transform = 'translateX(' + (a.parentNode.offsetLeft + 12) + 'px) scaleX(' + (a.offsetWidth - 24) / 100 + ')';
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) to(links.filter(function (l) { return l.hash === '#' + e.target._id; })[0]); }); }, { rootMargin: '-35% 0px -60% 0px' });
    [].forEach.call(document.querySelectorAll('main > section'), function (s) { s._id = s.id; io.observe(s); });
  }
  /* before and after: one spot, two buttons */
  [].forEach.call(document.querySelectorAll('.sw2'), function (f) {
    var bs = f.querySelectorAll('button');
    [].forEach.call(bs, function (b, i) { b.addEventListener('click', function () {
      f.classList.toggle('after', i === 1);
      bs[0].setAttribute('aria-pressed', i === 0); bs[1].setAttribute('aria-pressed', i === 1);
    }); });
  });
  var B = window.Berfa;
  /* services: on a wide, tall screen the names are held and the photo changes beside them */
  (function () {
    var sec = document.querySelector('.services'), pin = sec.querySelector('.svx'), items = [].slice.call(sec.querySelectorAll('.sv'));
    var mq = matchMedia('(min-width:900px) and (min-height:700px)'), at = -1, STEP = .55;
    function show(i) {
      if (i === at) return; at = i;
      items.forEach(function (s, k) { s.classList.toggle('on', k === i); var b = s.querySelector('.sv-n button'); if (b) b.setAttribute('aria-expanded', k === i); });
    }
    function top() { return sec.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(pin).top) || 0); }
    function read() { if (sec.classList.contains('svx-on')) show(Math.max(0, Math.min(items.length - 1, Math.floor((scrollY - top()) / (innerHeight * STEP))))); }
    function go(i) {
      show(i);
      var y = top() + (i + .5) * innerHeight * STEP;
      if (B && B.lenis) B.lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y, behavior: 'instant' });
    }
    function set() {
      var on = mq.matches && !!(B && B.film);
      sec.classList.toggle('svx-on', on);
      items.forEach(function (s, i) {
        var h = s.querySelector('.sv-n');
        if (on && !h.firstElementChild) {
          var b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent; h.textContent = ''; h.appendChild(b);
          b.addEventListener('click', function () { go(i); });
          b.addEventListener('focus', function () { if (b.matches(':focus-visible')) requestAnimationFrame(function () { go(i); }); });
        } else if (!on && h.firstElementChild) h.textContent = h.textContent;
      });
      sec.style.height = on ? 'calc(' + (100 + STEP * 100 * items.length) + 'dvh - var(--head))' : '';
      at = -1; show(0); read();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }
    mq.addEventListener('change', set); addEventListener('scroll', read, { passive: true }); set();
  })();
  /* the green line draws itself and each numeral darkens as the line reaches it */
  var how = document.querySelector('.how'), sts = how.querySelector('.sts'), steps = [].slice.call(sts.children);
  if (!B || !B.film) return;
  var g = gsap, mm = g.matchMedia();
  function paint(i, p) { steps[i].querySelector('.st-l b').style.transform = 'scaleX(' + p + ')'; steps[i].classList.toggle('on', p > .15); }
  function reset() { sts.classList.remove('drawing'); steps.forEach(function (s) { s.querySelector('.st-l b').style.transform = ''; }); }
  function scrub(trigger, start, end, draw) {
    draw(0);
    ScrollTrigger.create({ trigger: trigger, start: start, end: end, onUpdate: function (s) { draw(s.progress); }, onRefresh: function (s) { draw(s.progress); } });
  }
  function one(p) { return Math.max(0, Math.min(1, p)); }
  /* wide and tall: the screen is held while one line crosses all four */
  mm.add('(min-width:900px) and (min-height:700px)', function () {
    var h = B.hold(how, function () { return innerHeight; }, function () { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')) || 72; });
    sts.classList.add('drawing');
    scrub(h.el, 'top 60%', 'bottom bottom', function (p) { steps.forEach(function (s, i) { paint(i, one(p * 4.4 - i)); }); });
    return function () { h.undo(); reset(); };
  });
  /* wide but short: the same single line, without holding the screen */
  mm.add('(min-width:900px) and (max-height:699px)', function () {
    sts.classList.add('drawing');
    scrub(sts, 'top 80%', 'top 20%', function (p) { steps.forEach(function (s, i) { paint(i, one(p * 4 - i)); }); });
    return reset;
  });
  /* phone: each line draws as its step comes up */
  mm.add('(max-width:899px)', function () {
    sts.classList.add('drawing');
    steps.forEach(function (s, i) { scrub(s, 'top 85%', 'top 45%', function (p) { paint(i, p); }); });
    return reset;
  });
  /* the lawn */
  mm.add('all', function () {
    g.fromTo('.hero-ph img', { scale: 1.12, yPercent: 0 }, { scale: 1, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* the grass opens out to fill the screen behind the review, phone and desktop */
    g.fromTo('.rv-bg', { clipPath: 'inset(18% 12% 18% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.rv-top', start: 'top 85%', end: 'top 10%', scrub: true } });
    g.fromTo('.rv-bg img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.rv-top', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  /* the footer waits under the last section, so the keyboard goes to the very end */
  B.onKey(document.querySelector('.ft'), function () { return matchMedia('(min-width:900px) and (min-height:760px)').matches ? document.documentElement.scrollHeight : null; });
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
})();
