/* Service pages: carry the chosen service over to the guide price form on the homepage.
   shared/quote.js restores its state from sessionStorage ('berfa-quote-' + the homepage path) and does not read ?q=,
   so the service is written there before the link is followed. ?q= is on the link as well for when quote.js learns to read it. */
(function () {
  var main = document.querySelector('main[data-svc]'); if (!main) return;
  var key = main.getAttribute('data-svc');

  // links the shared shell makes (menu, phone bar, footer) don't know which page they are on
  [].forEach.call(document.querySelectorAll('a[href$="#quote"]:not([data-q])'), function (a) {
    var u; try { u = new URL(a.href); } catch (err) { return; }
    if (u.origin !== location.origin || u.searchParams.get('q')) return;
    u.searchParams.set('q', key); a.href = u.href; a.setAttribute('data-q', key);
  });

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-q]'); if (!a) return;
    try {
      var k = a.getAttribute('data-q'), store = 'berfa-quote-' + new URL(a.href).pathname, was = null;
      try { was = JSON.parse(sessionStorage.getItem(store)); } catch (err) {}
      if (was && was.group === k) return;                      // already on this service: keep their answers
      var next = was && typeof was === 'object' ? was : {};
      next.group = k; next.job = ''; next.tasks = []; next.at = 0; next.pics = 0;
      sessionStorage.setItem(store, JSON.stringify(next));
    } catch (err) {}
  });
})();
