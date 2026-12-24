/* Reviews carousel: moves only when the visitor moves it (buttons, swipe or arrow keys). */
(() => {
  const t = document.getElementById('car'); if (!t) return;
  const nav = t.parentElement.querySelector('.car-n'), [prev, next] = nav.querySelectorAll('button');
  const out = document.getElementById('car-i'), n = t.children.length;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const x = i => t.children[i].offsetLeft - t.children[0].offsetLeft;
  let at = 0;
  const show = i => {
    at = i; if (out.textContent !== String(i + 1)) out.textContent = i + 1;
    prev.setAttribute('aria-disabled', i === 0); next.setAttribute('aria-disabled', i === n - 1);
  };
  const go = i => {
    i = Math.max(0, Math.min(n - 1, i)); if (i === at) return;
    show(i); t.scrollTo({ left: x(i), behavior: still.matches ? 'auto' : 'smooth' });
  };
  prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
  t.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at + d); }
  });
  let w; t.addEventListener('scroll', () => { clearTimeout(w); w = setTimeout(() => show(Math.round(t.scrollLeft / x(1))), 90); }, { passive: true });
  addEventListener('resize', () => { t.scrollLeft = x(at); });
  nav.hidden = false; show(0);
})();
(function(){
  var b=document.querySelector('.pb'),e=document.querySelector('#contact .acts');
  if(!b||!e||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(x){b.classList.toggle('rest',x[0].isIntersecting)}).observe(e);
})();
/* Heading layouts A, B and C for comparing on the preview: remembered on this device, or #hl-b in the address.
   A change is always shown: the heading on screen stays put while it changes, or the page goes to the first one it affects. */
(() => {
  const btns = document.querySelectorAll('[data-hl]'); if (!btns.length) return;
  const B = window.Berfa, about = document.getElementById('about'), box = document.querySelector('.hl-p'), note = box && box.querySelector('.hl-n');
  const fromHash = () => (location.hash.match(/^#hl-([abc])$/) || [])[1];
  let saved, now; try { saved = (String(localStorage.getItem('berfaHl')).match(/^[abc]$/) || [])[0]; } catch (e) {}
  const set = v => {
    now = v;
    document.body.classList.remove('hl-a', 'hl-b', 'hl-c'); document.body.classList.add('hl-' + v);
    btns.forEach(b => {
      const me = b.dataset.hl === v; b.setAttribute('aria-pressed', me);
      if (me && note && note.textContent !== b.dataset.n) note.textContent = b.dataset.n;
    });
  };
  const jump = y => { scrollTo({ top: y, behavior: 'instant' }); if (B && B.lenis) B.lenis.scrollTo(y, { immediate: true, force: true }); };
  const toAbout = () => { if (B && B.go) B.go(about); else about.scrollIntoView(); };
  /* A and B differ only in About; C changes every two-line heading */
  const onScreen = v => {
    const all = v === 'c' || now === 'c' ? [...document.querySelectorAll('main h2')].filter(h => h.querySelector('.lt')) : [about.querySelector('h2')];
    return all.find(h => { const r = h.getBoundingClientRect(); return r.top >= 64 && r.bottom <= innerHeight - 64; });
  };
  const pick = v => {
    const h = onScreen(v), was = h && h.getBoundingClientRect().top;
    set(v);
    try { localStorage.setItem('berfaHl', v); } catch (e) {}
    history.replaceState(history.state, '', '#hl-' + v);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    if (!h) return toAbout();
    const by = h.getBoundingClientRect().top - was; if (Math.abs(by) > 1) jump(scrollY + by);
  };
  set(fromHash() || saved || 'b');
  btns.forEach(b => b.addEventListener('click', () => pick(b.dataset.hl)));
  addEventListener('hashchange', () => { const v = fromHash(); if (v) pick(v); });
  /* a link to one layout opens on the first heading it changes */
  const nav = performance.getEntriesByType('navigation')[0];
  if (fromHash() && !(nav && /reload|back_forward/.test(nav.type))) addEventListener('load', () => setTimeout(() => jump(about.getBoundingClientRect().top + scrollY - 64), 60));
  if (!box || !('IntersectionObserver' in window)) return;
  const seen = new Set(), io = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    box.classList.toggle('on', !seen.size);
  }, { rootMargin: '-72px 0px 0px 0px' });
  box.hidden = false;
  document.querySelectorAll('.hero,.sw--end').forEach(x => io.observe(x));
})();
