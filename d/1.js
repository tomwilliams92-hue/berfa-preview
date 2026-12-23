/* Design 1: the hero photo opens to full screen, the four steps hold while the photos change (desktop), the work slides sideways. */
(function () {
  var B = window.Berfa; if (!B || !B.film || !window.heroSize) { document.documentElement.classList.remove('early'); if (window.heroUndo) heroUndo(); return; }
  var g = gsap, q = function (s) { return document.querySelector(s); };
  var hw = q('.hw'), hero = q('.hero'), pic = q('.hero-p'), im = pic.querySelector('img'),
    next = q('.hero-2'), head = q('.hd');

  /* the hero's film layout is worked out in the page itself, before the first paint (see d1.py), so nothing jumps when this file arrives */
  var box = {}, size = function () { box = window.heroSize(); };
  size();
  ScrollTrigger.addEventListener('refreshInit', size);
  var vh = function (n) { return function () { return innerHeight * n; }; }, h1 = B.hold(hw, vh(1));
  B.onKey(q('.hero-t'), function () { return 0; });
  g.timeline({ scrollTrigger: { trigger: h1.el, start: h1.start, end: h1.end, scrub: true, invalidateOnRefresh: true,
      onUpdate: function (t) { next.classList.toggle('on', t.progress > .66); q('.hero-t').style.pointerEvents = t.progress > .1 ? 'none' : ''; },
      onToggle: function (t) { head.classList.toggle('away', t.isActive); } } })
    .fromTo(pic, { clipPath: function () { return box.clip; } }, { clipPath: 'inset(0px 0px 0px 0px)', duration: .5, ease: 'power1.inOut' }, 0)
    .fromTo(im, { x: function () { return box.x; }, y: function () { return box.y; }, scale: function () { return box.k; } },
      { x: function () { return box.x1; }, y: function () { return box.y1; }, scale: 1, duration: .5, ease: 'power1.inOut' }, 0)
    .to('.hero-t', { y: -48, opacity: 0, duration: .14, ease: 'power1.in' }, 0)
    .to({}, { duration: .5 }, .5);

  /* one matchMedia for the desktop holds: the steps, then the work */
  g.matchMedia().add('(min-width:900px)', function () {
    var st = g.utils.toArray('.st'), at = 0;
    st.forEach(function (s, i) { s.classList.toggle('on', !i); s.classList.toggle('past', !i); });
    var h2 = B.hold(q('.how'), vh(1.2));
    ScrollTrigger.create({ trigger: h2.el, start: h2.start, end: h2.end,
      onUpdate: function (t) {
        var n = Math.min(st.length - 1, Math.floor(t.progress * st.length));
        if (n === at) return; at = n;
        st.forEach(function (s, i) { s.classList.toggle('on', i === n); s.classList.toggle('past', i <= n); });
      } });
    var track = q('.track'), dist = function () { return Math.max(0, track.scrollWidth - document.documentElement.clientWidth); };
    var h3 = B.hold(q('.work'), dist);
    var tw = g.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: h3.el, start: h3.start, end: h3.end, scrub: true, invalidateOnRefresh: true } });
    var off = B.onKey(track, function (t) {
      var a = t.getBoundingClientRect(), b = track.getBoundingClientRect(), x = a.left - b.left + a.width / 2 - innerWidth / 2;
      return tw.scrollTrigger.start + B.clamp(x, 0, dist());
    });
    return function () { off(); h3.undo(); h2.undo(); };
  });

  g.fromTo('.ft-p img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.ft-end', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  ScrollTrigger.refresh();
})();
