/* Design 3: dive through the word BERFA, service blocks stack up, a top bar that marks where you are. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  /* top bar */
  var dock = $('.dock'), links = all('.dock li a'), secs = links.map(function (a) { return $(a.getAttribute('href')); }), tick = 0;
  function place() {
    tick = 0;
    var mid = innerHeight * .5, cur = -1;
    dock.classList.toggle('on', $('.hero .acts').getBoundingClientRect().bottom < 0);
    secs.forEach(function (s, i) { var r = (s.closest('.hold') || s).getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = i; });
    links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  function ask() { if (!tick) tick = requestAnimationFrame(place); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); place();

  var B = window.Berfa; if (!B) return;
  var moving = document.documentElement.classList.contains('m');

  /* reviews: one at a time */
  var said = all('.one .rv'), count = $('.one-b span'), at = 0;
  all('[data-rv]').forEach(function (b) {
    b.addEventListener('click', function () {
      said[at].classList.remove('on'); at = (at + +b.getAttribute('data-rv') + said.length) % said.length;
      said[at].classList.add('on'); count.textContent = (at + 1) + ' / ' + said.length;
    });
  });

  /* before and after: the scroll does the wipe until someone takes hold of the slider */
  if (moving) {
    var wipes = all('.fix .ba').map(function (b) {
      var w = { b: b, r: b.querySelector('input'), mine: false }; w.rest = +w.r.defaultValue;
      ['pointerdown', 'keydown'].forEach(function (k) { w.r.addEventListener(k, function () { w.mine = true; }); });
      return w;
    }), t2 = 0;
    var wipe = function () {
      t2 = 0;
      wipes.forEach(function (w) {
        if (w.mine) return;
        var p = B.clamp((innerHeight * .85 - w.b.getBoundingClientRect().top) / (innerHeight * .55), 0, 1), v = Math.round(100 - p * (100 - w.rest));
        w.r.value = v; w.b.style.setProperty('--at', v + '%'); w.r.setAttribute('aria-valuetext', (100 - v) + '% of the after photo showing');
      });
    };
    addEventListener('scroll', function () { if (!t2) t2 = requestAnimationFrame(wipe); }, { passive: true }); wipe();
  }

  if (!B.film) return;
  var g = gsap, bar = function () { return 67; };

  /* work: the two columns run opposite ways while the window is held (desktop) */
  g.matchMedia().add('(min-width:900px)', function () {
    var reel = $('.reel'), cols = all('.col'), top = bar;
    reel.classList.add('run');
    var over = function (c) { return Math.max(0, c.offsetHeight - reel.clientHeight); };
    var h = B.hold(reel, function () { return Math.max(over(cols[0]), over(cols[1])); }, top);
    var tl = g.timeline({ scrollTrigger: { trigger: h.el, start: h.start, end: h.end, scrub: true, invalidateOnRefresh: true } });
    tl.fromTo(cols[0], { y: 0 }, { y: function () { return -over(cols[0]); }, ease: 'none' }, 0)
      .fromTo(cols[1], { y: function () { return -over(cols[1]); } }, { y: 0, ease: 'none' }, 0);
    return function () { reel.classList.remove('run'); g.set(cols, { clearProps: 'all' }); h.undo(); };
  });

  /* dive: the word stays upright and grows around the upright of the R. On a phone the white round it thins out as it
     grows, so the zoom never fills the screen with blank letter shapes */
  g.matchMedia().add({ wide: '(min-width:900px)', narrow: '(max-width:899px)' }, function (ctx) {
    var wide = ctx.conditions.wide;
    var box = $('.dive'), svg = $('.dive-m'), path = svg.querySelector('path'), sized = [svg.querySelector('.mr'), svg.querySelector('.cv'), svg.querySelector('mask')];
    var cap = $('.dive-c'), end = $('.dive-w'), pic = $('.dive-p img'), W, H, s0, s1, AX = 2761, AY = 745, MX = wide ? 3307 : 3352;
    function size() {
      W = box.clientWidth; H = box.clientHeight;
      sized.forEach(function (r) { r.setAttribute('width', W); r.setAttribute('height', H); });
      s0 = wide ? Math.min(W, 1600) * .86 / 6615 : (W - 32) / 6513;
      s1 = wide ? Math.max(W / 244, H / 1490) * 1.1 : s0 * 3.5;
    }
    function draw(p) {
      var t = B.clamp((p - (wide ? .06 : .04)) / (wide ? .62 : .72), 0, 1); t = t * t * (3 - 2 * t);
      var s = s0 * Math.pow(s1 / s0, t), k = Math.min(1, t * 1.8), x0 = W / 2 + (AX - MX) * s0, y0 = H * (wide ? .46 : .4);
      path.setAttribute('transform', 'translate(' + (x0 + (W / 2 - x0) * k) + ' ' + (y0 + (H / 2 - y0) * k) + ') scale(' + s + ') translate(' + -AX + ' ' + -AY + ')');
      var gone = B.clamp((t - (wide ? .5 : .1)) / (wide ? .35 : .55), 0, 1);
      svg.style.opacity = 1 - gone;
      svg.style.visibility = gone === 1 ? 'hidden' : 'visible';
      cap.style.opacity = 1 - B.clamp((p - .04) / .12, 0, 1);
      end.style.opacity = B.clamp((p - (wide ? .58 : .66)) / .12, 0, 1);
      var z = wide ? 1.04 : 1.1;
      g.set(pic, { scale: z - (z - 1) * B.clamp(p / .9, 0, 1) });
    }
    size(); draw(0);
    var h = B.hold(box, function () { return innerHeight * (wide ? .9 : .6); }, wide ? bar : undefined);
    ScrollTrigger.create({ trigger: h.el, start: h.start, end: h.end, scrub: true, onUpdate: function (s) { draw(s.progress); }, onRefresh: function (s) { size(); draw(s.progress); } });
    return function () { cap.style.opacity = end.style.opacity = ''; g.set(pic, { clearProps: 'all' }); svg.style.cssText = ''; h.undo(); };
  });

  /* service blocks: desktop only, on a phone each block is taller than the screen */
  g.matchMedia().add('(min-width:900px) and (min-height:640px)', function () {
    var deck = $('.deck'), cards = g.utils.toArray('.sc'), n = cards.length; deck.classList.add('pin');
    g.set(cards.slice(1), { yPercent: 101 });
    var h = B.hold(deck, function () { return innerHeight * (n - 1) * .35; }, bar);
    var tl = g.timeline({ scrollTrigger: { trigger: h.el, start: h.start, end: h.end, scrub: true } });
    cards.slice(1).forEach(function (c, i) {
      tl.to(c, { yPercent: 0, duration: .7, ease: 'power1.inOut' }, i + .3)
        .to(cards[i], { scale: .94, duration: .7, ease: 'power1.in' }, i + .3)
        .fromTo(c.querySelector('img'), { scale: 1.08 }, { scale: 1, duration: .7, ease: 'power1.out' }, i + .3);
    });
    tl.to({}, { duration: .3 });
    /* tabbing: scroll to where the block holding the focused button is on top */
    var off = B.onKey(deck, function (t) {
      var k = cards.indexOf(t.closest('.sc')), st = tl.scrollTrigger;
      return k < 0 ? null : Math.round(st.start + (st.end - st.start) * (k + .15) / tl.duration());
    });
    return function () { off(); deck.classList.remove('pin'); g.set(cards, { clearProps: 'all' }); h.undo(); };
  });
  g.fromTo('.hero-p img', { scale: 1.02 }, { scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
})();
