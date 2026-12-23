/* Design 2: the side index follows the page, the statement inks in, four spreads turn over and one job photograph changes. */
(function () {
  /* the side index is a second way round the page on wide screens; it only exists when scripts run */
  var ix = document.getElementById('ix');
  var index = ix.content.firstElementChild, room = matchMedia('(min-width:1240px)');
  var place = function () { if (room.matches) ix.parentNode.insertBefore(index, ix); else index.remove(); };
  room.addEventListener('change', place); place();
  var B = window.Berfa, links = [].slice.call(index.querySelectorAll('a'));
  var head = document.querySelector('.hd'), acts = document.querySelector('[data-hero-action]');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { head.classList.toggle('cta', !e[0].isIntersecting && e[0].boundingClientRect.top < 100); }, { rootMargin: '-64px 0px 0px 0px' }).observe(acts);
    /* the side index steps aside while the full-screen spreads are beside it */
    new IntersectionObserver(function (e) { index.classList.toggle('away', e[0].isIntersecting); }, { rootMargin: '-10% 0px -20% 0px' }).observe(document.querySelector('.pages'));
  } else head.classList.add('cta');
  /* side index: the last section to have passed the upper part of the screen; the foot of the page is Contact */
  var mark = function () {
    var on = null, end = scrollY + innerHeight >= document.documentElement.scrollHeight - 120;
    links.forEach(function (a) { var s = document.getElementById(a.hash.slice(1)); if (s && s.getBoundingClientRect().top < innerHeight * .4) on = a; });
    if (end) on = links[links.length - 1];
    links.forEach(function (a) { if (a === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', mark, { passive: true }); mark();

  /* reviews: one at a time, turned by hand; without scripts all six are simply printed */
  var rvs = document.querySelector('.rvs'), cards = [].slice.call(rvs.children), ctl = document.querySelector('.rvp-c'), folio = ctl.querySelector('.rvp-n'), at = 0;
  var turn = function (n) { at = (n + cards.length) % cards.length; cards.forEach(function (c, i) { c.hidden = i !== at; }); folio.textContent = (at + 1) + ' of ' + cards.length; };
  /* the page keeps the height of the longest review, so the buttons stay where they are */
  var size = function () {
    rvs.style.minHeight = '';
    var h = Math.max.apply(null, cards.map(function (c, i) { turnOnly(i); return rvs.offsetHeight; }));
    rvs.style.minHeight = h + 'px';
  };
  var turnOnly = function (n) { cards.forEach(function (c, i) { c.hidden = i !== n; }); };
  ctl.hidden = false; size(); turn(0);
  ctl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) turn(at + +b.getAttribute('data-d')); });
  var width = innerWidth;
  addEventListener('resize', function () { if (innerWidth !== width) { width = innerWidth; size(); turn(at); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); turn(at); });

  /* our work: one photograph, chosen by pointing at, tabbing to or tapping a job name */
  var list = document.querySelector('.jobs'), jobs = [].slice.call(list.children);
  var choose = function (li) { jobs.forEach(function (x) { x.classList.toggle('on', x === li); x.querySelector('button').setAttribute('aria-pressed', x === li); }); };
  var wide = matchMedia('(min-width:900px)');
  var arrange = function () {
    list.classList.toggle('pick', wide.matches);
    jobs.forEach(function (li) {
      var h = li.querySelector('h3'), b = h.querySelector('button');
      if (wide.matches && !b) {
        b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent; h.textContent = ''; h.appendChild(b);
        ['pointerenter', 'focus', 'click'].forEach(function (t) { b.addEventListener(t, function () { choose(li); }); });
        li.querySelector('img').loading = 'eager';
      } else if (!wide.matches && b) h.textContent = b.textContent;
    });
    if (wide.matches) choose(list.querySelector('.on') || jobs[0]);
  };
  wide.addEventListener('change', arrange); arrange();

  if (!B || !B.film) return;
  var g = gsap, say = document.querySelector('.say');
  say.innerHTML = say.textContent.split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
  /* the waiting words stay dark enough to read, and are all dark long before mid-screen */
  g.fromTo('.say span', { opacity: .68 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: say, start: 'top 98%', end: 'top 74%', scrub: true } });

  /* the set piece: each printed page turns over the one before */
  var box = document.querySelector('.pages'), pages = [].slice.call(box.children), phone = matchMedia('(max-width:899px)').matches;
  box.classList.add('run');
  /* every paper panel takes the height of the fullest; if a screen is too short to hold it, the pages stay stacked */
  var fit = function () {
    box.style.removeProperty('--panel');
    var h = Math.max.apply(null, pages.map(function (p) { return p.querySelector('.pg-t').scrollHeight; }));
    if (phone) box.style.setProperty('--panel', h + 'px');
    return box.offsetHeight - h >= (phone ? 96 : 0);
  };
  if (!fit()) { box.classList.remove('run'); box.style.removeProperty('--panel'); return; }
  ScrollTrigger.addEventListener('refreshInit', fit);
  var hold = B.hold(box, function () { return innerHeight * (phone ? 1.8 : 2.4); }, function () { return 64; });
  var tl = g.timeline({ scrollTrigger: { trigger: hold.el, start: hold.start, end: hold.end, scrub: true, invalidateOnRefresh: true } });
  var shut = { clipPath: 'inset(0% 0% 0% 100%)' }, open = { clipPath: 'inset(0% 0% 0% 0%)', duration: .55, ease: 'power1.inOut' };
  pages.forEach(function (p, i) {
    if (!i) return;
    var from = (i - 1) + .45, img = p.querySelector('img');
    tl.fromTo(phone ? p.querySelector('.pg-p') : p, shut, open, from)
      .fromTo(img, { xPercent: 12 }, { xPercent: 0, duration: .55, ease: 'power1.inOut' }, from)
      .to(pages[i - 1].querySelector('img'), { xPercent: -12, duration: .55, ease: 'power1.inOut' }, from);
    if (phone) { tl.fromTo(p.querySelector('.pg-t'), { yPercent: 101 }, { yPercent: 0, duration: .55, ease: 'power1.inOut' }, from); return; }
    var edge = document.createElement('li');
    edge.className = 'edge'; edge.setAttribute('aria-hidden', 'true'); box.appendChild(edge);
    tl.fromTo(edge, { x: function () { return box.offsetWidth; } }, { x: -8, duration: .55, ease: 'power1.inOut', immediateRender: false }, from)
      .set(edge, { visibility: 'visible' }, from).set(edge, { visibility: 'hidden' }, from + .55);
  });
  tl.to({}, { duration: .45 });
  /* tabbing to a page's link turns to that page */
  B.onKey(box, function (t) {
    var i = pages.indexOf(t.closest('.pg')), st = tl.scrollTrigger;
    return i < 0 ? null : st.start + (i + .2) / tl.duration() * (st.end - st.start);
  });
})();
