/* Areas map (src/areamap.py, d/map.css). No words in here: every string lives in the HTML.
   1. Plays the first show once, when the map scrolls into view.
   2. Links the list and the map: a town in the list lights its place on the map, and the other way round. */
(function () {
  var s = document.querySelector('.am');
  if (!s) return;
  var map = s.querySelector('.am-map');
  var B = window.Berfa || {};
  s.classList.add('am-js');

  if (map) {
    if (B.still || !('IntersectionObserver' in window)) {
      map.classList.add('is-in');
    } else {
      var io = new IntersectionObserver(function (e) {
        for (var i = 0; i < e.length; i++) {
          if (e[i].isIntersecting) { map.classList.add('is-in'); io.disconnect(); break; }
        }
      }, { threshold: 0.35 });
      io.observe(map);
    }
  }

  var held = null;
  var buttons = [];

  function show(t) {
    var all = s.querySelectorAll('[data-town]');
    for (var i = 0; i < all.length; i++) {
      all[i].classList.toggle('on', !!t && all[i].getAttribute('data-town') === t);
    }
  }

  /* each list row becomes a real button, built from the words already in the row */
  var rows = s.querySelectorAll('.am-list li[data-town]');
  Array.prototype.forEach.call(rows, function (li) {
    var t = li.getAttribute('data-town');
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    while (li.firstChild) b.appendChild(li.firstChild);
    li.appendChild(b);
    li.classList.add('is-b');
    buttons.push([t, b]);
    b.addEventListener('focus', function () { show(t); });
    b.addEventListener('blur', function () { show(held); });
    b.addEventListener('click', function () {
      held = held === t ? null : t;
      for (var i = 0; i < buttons.length; i++) {
        buttons[i][1].setAttribute('aria-pressed', String(buttons[i][0] === held));
      }
      show(held);
    });
  });

  var spots = s.querySelectorAll('[data-town]');
  Array.prototype.forEach.call(spots, function (el) {
    var t = el.getAttribute('data-town');
    el.addEventListener('pointerenter', function () { show(t); });
    el.addEventListener('pointerleave', function () { show(held); });
  });
})();
