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
/* Heading layouts A, B and C for comparing on the preview: bar buttons, remembered on this device, or #hl-b in the address. */
(() => {
  const btns = document.querySelectorAll('[data-hl]'); if (!btns.length) return;
  const fromHash = () => (location.hash.match(/^#hl-([abc])$/) || [])[1];
  let saved; try { saved = (String(localStorage.getItem('berfaHl')).match(/^[abc]$/) || [])[0]; } catch (e) {}
  const set = (v, keep) => {
    document.body.classList.remove('hl-a', 'hl-b', 'hl-c'); document.body.classList.add('hl-' + v);
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.hl === v));
    if (!keep) return;
    try { localStorage.setItem('berfaHl', v); } catch (e) {}
    history.replaceState(null, '', '#hl-' + v);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
  set(fromHash() || saved || 'b');
  btns.forEach(b => b.addEventListener('click', () => set(b.dataset.hl, true)));
  addEventListener('hashchange', () => { const v = fromHash(); if (v) set(v); });
})();
