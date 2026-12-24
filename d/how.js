/* How it works: sets data-stage (1 to 4) on the section from the step nearest the
   reading line, so the garden drawing follows the steps in both directions.
   No words in here: every string lives in src/how.py. */
(function () {
  var B = window.Berfa, s = document.getElementById('how');
  if (!s || !s.classList.contains('hw') || !B || B.still || !('IntersectionObserver' in window)) return;
  var steps = [].slice.call(s.querySelectorAll('.hw-step'));
  if (!steps.length) return;

  function set() {
    var line = innerHeight * 0.6, k = 1;
    steps.forEach(function (el, i) { if (el.getBoundingClientRect().top < line) k = i + 1; });
    if (s.dataset.stage !== String(k)) s.dataset.stage = k;
  }

  set();
  requestAnimationFrame(function () { requestAnimationFrame(function () { s.classList.add('live'); }); });
  /* Follow every scroll while the section is near the screen. Watching the steps alone missed
     jumps from the menu, which can pass all of them without one crossing the line. */
  var near = false, due = false;
  function tick() { due = false; set(); }
  function ask() { if (near && !due) { due = true; requestAnimationFrame(tick); } }
  new IntersectionObserver(function (x) { near = x[x.length - 1].isIntersecting; set(); }, { rootMargin: '50% 0px' }).observe(s);
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask, { passive: true });
})();
