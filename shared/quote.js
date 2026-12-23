/* Berfa quote form. Preview only: nothing is sent and every price is an example until the price sheet comes back. */
(function () {
  'use strict';
  var host = document.querySelector('[data-quote]'); if (!host) return;
  var d = document, IMG = (host.getAttribute('data-img') || 'shared/img/');
  var ALL = 'Is there anything else we should know?';

  var GROUPS = {
    maintenance: { t: 'Garden maintenance', img: 'maint', jobs: ['regular', 'tidy'] },
    landscaping: { t: 'Landscaping', img: 'landscape', jobs: ['lawn', 'turf', 'gravel', 'paving', 'fence'] },
    hedge: { t: 'Hedge cutting', img: 'hedge', jobs: ['hedgelow', 'hedgehigh'] },
    clearance: { t: 'Garden clearance', img: 'clear', jobs: ['clearance'] }
  };
  /* p: example prices for small, medium, large. visit: which sizes need one (1 = large only, 2 = always). */
  var JOBS = {
    regular: { t: 'Regular maintenance', s: 'Visits through the year', by: 'area', pat: 'lawn', p: [[35, 50], [50, 80], [80, 130]], visit: 0, each: 1, tasks: ['Mowing', 'Edges and borders', 'Weeding', 'Hedges and shrubs', 'Lawn feeding'] },
    tidy: { t: 'One-off tidy-up', s: 'A single visit to get it back in order', by: 'area', pat: 'rough', p: [[90, 140], [140, 260], [260, 450]], visit: 0, tasks: ['Mowing', 'Weeding', 'Cutting back shrubs', 'Clearing leaves', 'Taking the waste away'] },
    clearance: { t: 'Garden clearance', s: '', by: 'area', pat: 'rough', p: [[250, 450], [450, 900], [900, 1800]], visit: 1, tasks: ['Brambles and weeds', 'Old shrubs or small trees', 'Rubbish or rubble', 'An old shed or decking'] },
    lawn: { t: 'New lawn', s: 'Fresh turf or seed', by: 'area', pat: 'lawn', p: [[400, 700], [700, 1600], [1600, 3200]], visit: 1, tasks: ['Take up the old lawn', 'Level the ground', 'Lay turf', 'Sow seed'] },
    turf: { t: 'Artificial turf', s: 'Green all year', by: 'area', pat: 'turf', p: [[900, 1600], [1600, 4000], [4000, 8000]], visit: 2, tasks: ['Take up the old surface', 'Level the ground', 'Add an edging'] },
    gravel: { t: 'Gravel garden', s: 'Low upkeep', by: 'area', pat: 'gravel', p: [[700, 1300], [1300, 3200], [3200, 6500]], visit: 2, tasks: ['Take up the old surface', 'Level the ground', 'Add an edging', 'Add plants'] },
    paving: { t: 'Paving or patio', s: 'Somewhere to sit or walk', by: 'area', pat: 'paving', p: [[1200, 2200], [2200, 6000], [6000, 12000]], visit: 2, tasks: ['Take up the old surface', 'Level the ground', 'Build steps or a low wall'] },
    fence: { t: 'Fencing', s: 'New or replacement', by: 'length', pat: 'fence', p: [[400, 700], [700, 1800], [1800, 3500]], visit: 2, tasks: ['Take down the old fence', 'Add a gate'] },
    hedgelow: { t: 'Hedge, up to head height', s: '', by: 'length', pat: 'hedge', p: [[50, 80], [80, 150], [150, 280]], visit: 0, tasks: ['Trim the top', 'Trim both sides', 'Take the clippings away'] },
    hedgehigh: { t: 'Hedge, above head height', s: '', by: 'length', pat: 'hedge', p: [[90, 150], [150, 300], [300, 600]], visit: 1, tasks: ['Trim the top', 'Trim both sides', 'Bring the height down', 'Take the clippings away'] }
  };
  var STEPS = ['Job', 'Size', 'Details', 'Photos', 'Price'];
  var NEXT = ['Next: the size', 'Next: the details', 'Next: photos and postcode', 'See your guide price', ''];
  var S = { group: '', job: '', area: 6, len: 8, unsure: false, tasks: [], often: '', grown: '', side: '', note: '', files: [], post: '', date: '', slot: '' };
  var at = 0, uid = 0;

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var gbp = function (n) { return '£' + n.toLocaleString('en-GB'); };
  var J = function () { return JOBS[S.job]; };
  var byLen = function () { return J() && J().by === 'length'; };
  var band = function () { return byLen() ? (S.len <= 5 ? 0 : S.len <= 15 ? 1 : 2) : (S.area <= 4 ? 0 : S.area <= 15 ? 1 : 2); };
  var needsVisit = function () { var j = J(); return !!j && (j.visit === 2 || (j.visit === 1 && !S.unsure && band() === 2)); };
  var price = function () {
    if (!J() || S.unsure) return null;
    var p = J().p[band()].slice();
    if (S.side === 'no') { p[0] += 30; p[1] += 60; }
    if (S.grown === 'Above waist high') { p[0] += 80; p[1] += 150; }
    return p;
  };
  var sizeText = function () {
    if (S.unsure) return 'From your photos';
    if (byLen()) return S.len >= 30 ? '30 metres or more' : 'About ' + S.len + (S.len === 1 ? ' metre' : ' metres');
    return S.area >= 20 ? '20 parking spaces or more' : 'About ' + S.area + (S.area === 1 ? ' parking space' : ' parking spaces');
  };

  /* ---- building blocks ---- */
  function radios(name, legend, list, val, cls) {
    return '<fieldset class="q-set ' + (cls || '') + '" data-f="' + name + '"><legend>' + legend + '</legend><div class="q-opts">' + list.map(function (o) {
      var v = o.v || o, t = o.t || o;
      return '<label class="q-opt"><input type="radio" name="' + name + '" value="' + esc(v) + '"' + (val === v ? ' checked' : '') + '><span><b>' + esc(t) + '</b>' + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  function checks(name, legend, list) {
    return '<fieldset class="q-set" data-f="' + name + '"><legend>' + legend + '</legend><div class="q-opts">' + list.map(function (o) {
      return '<label class="q-opt q-tick"><input type="checkbox" name="' + name + '" value="' + esc(o) + '"' + (S.tasks.indexOf(o) > -1 ? ' checked' : '') + '><span><b>' + esc(o) + '</b></span></label>';
    }).join('') + '</div></fieldset>';
  }
  function field(name, label, attrs, hint, opt) {
    var id = 'q-' + name;
    return '<div class="q-f" data-f="' + name + '"><label for="' + id + '">' + label + (opt ? ' <span class="q-o">(optional)</span>' : '') + '</label>' +
      (hint ? '<p class="q-h" id="' + id + '-h">' + hint + '</p>' : '') + '<input id="' + id + '" name="' + name + '" ' + attrs + (hint ? ' aria-describedby="' + id + '-h"' : '') + '></div>';
  }

  /* ---- the drawing ---- */
  var DEFS = '<defs>' +
    '<pattern id="qp-lawn" width="36" height="72" patternUnits="userSpaceOnUse" x="16"><rect width="36" height="72" class="d1"/><rect width="18" height="72" class="d2"/></pattern>' +
    '<pattern id="qp-turf" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" class="d1"/><path d="M3 9V5M9 5V1" class="dl"/></pattern>' +
    '<pattern id="qp-gravel" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" class="d3"/><circle cx="3" cy="4" r="1.6" class="d4"/><circle cx="9" cy="9" r="1.9" class="d4"/><circle cx="9.5" cy="2.5" r="1" class="d4"/></pattern>' +
    '<pattern id="qp-paving" width="36" height="24" patternUnits="userSpaceOnUse" x="16" y="64"><rect width="36" height="24" class="d3"/><path d="M0 0H36M0 12H36M12 0V12M30 12V24" class="dg"/></pattern>' +
    '<pattern id="qp-rough" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" class="d1"/><path d="M5 11l-3-7M5 11V2M5 11l3-6M17 22l-3-7M17 22v-9M17 22l3-6" class="dl"/></pattern>' +
    '<pattern id="qp-hedge" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" class="d2"/><path d="M2 6q3-5 6 0M8 13q3-5 6 0" class="dl"/></pattern>' +
    '<pattern id="qp-fence" width="12" height="80" patternUnits="userSpaceOnUse" x="16"><rect width="12" height="80" class="d3"/><path d="M0 0V80" class="dg"/></pattern></defs>';
  function draw() {
    var j = J(), svg;
    if (!j) { drawBox.innerHTML = ''; drawBox.hidden = true; drawBox.removeAttribute('data-k'); return; }
    drawBox.hidden = false;
    var k = j.by + j.pat + (S.job === 'hedgehigh' ? 'h' : '');
    if (drawBox.getAttribute('data-k') !== k) {
      drawBox.setAttribute('data-k', k);
      if (j.by === 'area') {
        svg = '<rect x="16" y="12" width="252" height="44" class="dh"/><text x="28" y="39" class="dt dw">Your house</text><g class="dgate"><rect x="232" y="12" width="36" height="44" class="dp"/><path d="M232 12V56M232 56H268" class="dk"/></g><rect x="16" y="64" width="252" height="216" class="de"/>';
        for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) svg += '<rect class="bay" x="' + (16 + c * 36) + '" y="' + (64 + r * 72) + '" width="36" height="72" fill="url(#qp-' + j.pat + ')"/>';
        svg += '<g class="dcar"><rect x="22" y="72" width="24" height="56" rx="6"/><path d="M25 88h18M26 114h16"/></g>';
      } else {
        var h = j.pat === 'fence' ? 58 : S.job === 'hedgehigh' ? 122 : 52, y = 190 - h;
        svg = '<rect class="dbar" x="16" y="' + y + '" width="252" height="' + h + '" fill="url(#qp-' + j.pat + ')"/><path d="M16 126H268" class="dd"/><text x="268" y="118" text-anchor="end" class="dt dhh">Head height</text><path d="M8 190H276" class="dk"/>';
        for (var i = 0; i < 7; i++) svg += '<g class="dcar lc" transform="translate(' + (16 + i * 37.8) + ' 206)"><rect x="1" y="0" width="34" height="16" rx="5"/><path d="M9 0v16M25 0v16"/></g>';
        svg += '<text x="16" y="248" class="dt">Shown against parked cars</text>';
      }
      drawBox.innerHTML = '<svg viewBox="0 0 284 ' + (j.by === 'area' ? 292 : 260) + '" role="img" aria-label="Drawing of the job, to scale">' + DEFS + svg + '</svg>';
    }
    var sv = drawBox.firstChild;
    sv.setAttribute('aria-label', 'Drawing: ' + j.t + ', ' + sizeText().toLowerCase());
    if (j.by === 'area') {
      var n = S.unsure ? 0 : S.area >= 20 ? 21 : S.area;
      sv.querySelectorAll('.bay').forEach(function (b, i) { b.classList.toggle('on', i < n); });
      sv.querySelector('.dgate').classList.toggle('on', S.side === 'yes');
    } else {
      var f = S.unsure ? .12 : S.len / 30;
      sv.querySelector('.dbar').style.transform = 'scaleX(' + f + ')';
      sv.querySelectorAll('.lc').forEach(function (b, i) { b.classList.toggle('on', !S.unsure && i * 4.5 < S.len - 1); });
    }
  }

  /* ---- steps ---- */
  var tiles = Object.keys(GROUPS).map(function (g) {
    return '<label class="q-tile"><input type="radio" name="group" value="' + g + '"><span class="q-pic"><img src="' + IMG + GROUPS[g].img + '-640.webp" alt="" width="640" height="480" loading="lazy" decoding="async"></span><span class="q-tt">' + GROUPS[g].t + '</span></label>';
  }).join('');
  var H = [
    '<h3 tabindex="-1">What do you need?</h3><fieldset data-f="group"><legend class="vh">Type of work</legend><div class="q-tiles">' + tiles + '</div></fieldset><p class="vh q-say" role="status"></p><div class="q-jobs"></div>',
    '<div class="q-dyn"></div>', '<div class="q-dyn"></div>',
    '<h3 tabindex="-1">Photos and postcode</h3>' +
      '<div class="q-f" data-f="photos"><label for="q-photos">Add photos of the area <span class="q-o">(optional)</span></label><p class="q-h" id="q-photos-h">Two or three from different corners are plenty. They let us give you a firm price without a visit.</p><input id="q-photos" type="file" accept="image/*" multiple aria-describedby="q-photos-h"><ul class="q-thumbs"></ul></div>' +
      field('post', 'Postcode of the garden', 'type="text" autocomplete="postal-code" autocapitalize="characters" spellcheck="false" maxlength="12" required class="q-short"', 'For example, LL55 1AA') + '<p class="q-area" role="status"></p>',
    '<h3 tabindex="-1">Your guide price</h3><div class="q-price"></div><div class="q-visit"></div>' +
      field('name', 'Your name', 'type="text" autocomplete="name" required') +
      field('phone', 'Mobile number', 'type="tel" inputmode="tel" autocomplete="tel" required', 'We text or call this number with your price') +
      field('email', 'Email', 'type="email" autocomplete="email" spellcheck="false"', '', true)
  ];
  host.innerHTML = '<form class="q" novalidate aria-label="Get a guide price"><ol class="q-prog">' + STEPS.map(function (s, i) { return '<li><button type="button" data-go="' + i + '" disabled><i>' + (i + 1) + '</i><span>' + s + '</span></button></li>'; }).join('') + '</ol>' +
    '<div class="q-body"><div class="q-main">' + H.map(function (h, i) {
      return '<section class="q-step" data-i="' + i + '"' + (i ? ' hidden' : '') + '>' + h + '<p class="q-sum" role="alert"></p><div class="q-nav">' + (i ? '<button type="button" class="q-back">Back</button>' : '') +
        '<button type="' + (i === 4 ? 'submit' : 'button') + '" class="btn q-next">' + (NEXT[i] || 'Send') + '</button></div></section>';
    }).join('') + '</div><aside class="q-side" aria-label="Your job so far"><h4>Your job so far</h4><div class="q-draw" hidden></div><dl class="q-rows"></dl><p class="q-empty">Choose the type of work and it builds up here.</p></aside></div></form>';

  var form = host.firstChild, steps = [].slice.call(form.querySelectorAll('.q-step'));
  var drawBox = form.querySelector('.q-draw'), rows = form.querySelector('.q-rows');
  var $ = function (s, c) { return (c || form).querySelector(s); };

  function side() {
    var r = [];
    if (S.job) r.push(['Job', J().t]);
    else if (S.group) r.push(['Job', GROUPS[S.group].t]);
    if (S.job && at > 0) r.push(['Size', sizeText()]);
    if (at > 1 && S.often) r.push(['How often', S.often]);
    if (at > 1 && S.tasks.length) r.push(['To do', S.tasks.join(', ')]);
    if (at > 1 && S.side) r.push(['Side access', { yes: 'Yes', no: 'Through the house', unsure: 'Not sure' }[S.side]]);
    if (S.files.length) r.push(['Photos', S.files.length + ' added']);
    if (S.post) r.push(['Postcode', S.post]);
    rows.innerHTML = r.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('');
    $('.q-empty').hidden = r.length > 0; draw();
  }
  function jobList() {
    var g = GROUPS[S.group], box = $('.q-jobs'), say = $('.q-say');
    say.textContent = g && g.jobs.length > 1 ? 'One more question below: which of these is closest?' : '';
    if (!g || g.jobs.length < 2) { box.innerHTML = ''; return; }
    box.innerHTML = radios('job', 'Which of these is closest?', g.jobs.map(function (k) { return { v: k, t: JOBS[k].t, s: JOBS[k].s }; }), S.job);
  }
  function setGroup(g) {
    if (S.group === g) return;
    S.group = g; S.job = GROUPS[g].jobs.length === 1 ? GROUPS[g].jobs[0] : ''; reset();
    var r = $('input[name=group][value=' + g + ']'); if (r) r.checked = true;
    jobList(); clear($('[data-f=group]')); side();
  }
  function reset() { S.tasks = []; S.often = S.grown = ''; }

  function sizeStep() {
    var L = byLen(), v = L ? S.len : S.area, max = L ? 30 : 20;
    $('.q-dyn', steps[1]).innerHTML = '<h3 tabindex="-1">' + (L ? 'How long is it?' : 'How big is the area?') + '</h3><p class="q-h" id="q-size-h">' + (L ? 'A rough guess is fine. A parked car is about four and a half metres long.' : 'A rough guess is fine. About how many cars could park on it?') + '</p>' +
      '<div class="q-size' + (S.unsure ? ' off' : '') + '"><label class="vh" for="q-size">' + (L ? 'Length in metres' : 'Size in parking spaces') + '</label><button type="button" class="q-pm" data-d="-1" aria-label="Smaller">−</button><input id="q-size" type="range" min="1" max="' + max + '" value="' + v + '" aria-describedby="q-size-h"' + (S.unsure ? ' disabled' : '') + '><button type="button" class="q-pm" data-d="1" aria-label="Bigger">+</button></div>' +
      '<output class="q-read" for="q-size"></output><label class="q-opt q-tick q-alone"><input type="checkbox" name="unsure"' + (S.unsure ? ' checked' : '') + '><span><b>I’m not sure, I’ll send photos</b></span></label>';
    read();
  }
  function read() {
    var b = band(), r = $('#q-size'), t;
    if (S.unsure) t = 'No problem. We will work the size out from your photos.';
    else t = '<b>' + sizeText() + '</b> ' + (byLen() ? ['A short run', 'A medium run', 'A long run'][b] : ['A small area', 'A medium sized area', 'A large area'][b]);
    $('.q-read').innerHTML = t;
    r.setAttribute('aria-valuetext', sizeText()); r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
    side();
  }
  function detailStep() {
    var j = J(), h = '<h3 tabindex="-1">What would you like done?</h3>' + checks('tasks', 'Tick any that apply', j.tasks);
    if (S.job === 'regular') h += radios('often', 'How often?', ['Every week', 'Every two weeks', 'Every month', 'Not sure yet'], S.often, 'q-row');
    if (S.job === 'clearance' || S.job === 'tidy') h += radios('grown', 'How overgrown is it?', ['Below the knee', 'Up to the waist', 'Above waist high'], S.grown, 'q-row');
    h += radios('side', 'Can we get to the garden without going through the house?', [{ v: 'yes', t: 'Yes' }, { v: 'no', t: 'No' }, { v: 'unsure', t: 'Not sure' }], S.side, 'q-row');
    h += '<div class="q-f" data-f="note"><label for="q-note">' + ALL + ' <span class="q-o">(optional)</span></label><textarea id="q-note" name="note" rows="3">' + esc(S.note) + '</textarea></div>';
    $('.q-dyn', steps[2]).innerHTML = h;
  }
  function priceStep() {
    var p = price(), v = needsVisit(), h;
    if (p) h = '<p class="q-fig num">' + gbp(p[0]) + ' to ' + gbp(p[1]) + (J().each ? ' <span>a visit</span>' : '') + '</p>';
    else h = '<p class="q-fig q-fig--t">We’ll price it from your photos</p>';
    h += '<p>' + (v ? 'This is a bigger job, so we’d like to see it before we give you a firm price. The visit doesn’t commit you to anything.' : p ? 'A guide only. We look at your photos and answers, then send you a firm price. No visit needed.' : 'We’ll look at your photos and answers, then send you a price.') + '</p>';
    if (!v && !S.files.length) h += '<p class="q-note">You haven’t added any photos. We’ll text you to ask for a couple.</p>';
    if (p) h += '<p class="q-ex">Example figure for this preview. Real prices come from Berfa.</p>';
    $('.q-price').innerHTML = h;
    var t = new Date(Date.now() + 864e5), iso = t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
    $('.q-visit').innerHTML = v ? '<div class="q-pair">' + field('date', 'A day that suits you', 'type="date" min="' + iso + '" value="' + S.date + '"', 'We’ll confirm it with you') + '</div>' + radios('slot', 'Morning or afternoon?', ['Morning', 'Afternoon', 'Either'], S.slot, 'q-row') : '';
    $('.q-next', steps[4]).textContent = v ? 'Ask for a visit' : 'Send for a firm price';
  }

  function show(i, quiet) {
    var fwd = i > at; at = i;
    if (i === 1) sizeStep(); if (i === 2) detailStep(); if (i === 4) priceStep();
    steps.forEach(function (s, k) { s.hidden = k !== i; });
    steps[i].classList.toggle('fwd', fwd); steps[i].classList.toggle('rev', !fwd);
    form.setAttribute('data-at', i);
    [].forEach.call(form.querySelectorAll('.q-prog li'), function (li, k) {
      li.className = k < i ? 'done' : k === i ? 'now' : ''; var b = li.firstChild; b.disabled = k >= i;
      if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    side(); save();
    if (quiet) return;
    if (!(history.state && history.state.q === i)) history.pushState({ q: i }, '');
    var top = form.getBoundingClientRect().top; if (top < 0 || top > innerHeight * .6) goTo(form);
    $('h3', steps[i]).focus({ preventScroll: true });
  }

  /* ---- a refresh or the Back button never loses an answer ---- */
  var KEY = 'berfa-quote-' + location.pathname, live = false;
  function save() {
    if (!live) return; var o = { at: at, pics: S.files.length }; Object.keys(S).forEach(function (k) { if (k !== 'files') o[k] = S[k]; });
    ['name', 'phone', 'email'].forEach(function (k) { o['c_' + k] = $('#q-' + k).value; });
    try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (x) {}
  }
  function forget() { try { sessionStorage.removeItem(KEY); } catch (x) {} }
  function reach(i) { return !S.job ? 0 : i > 2 && !S.side ? 2 : i > 3 && !S.post ? 3 : i; }
  function restore() {
    var o; try { o = JSON.parse(sessionStorage.getItem(KEY)); } catch (x) {}
    if (!o || !GROUPS[o.group]) return 0;
    Object.keys(S).forEach(function (k) { if (k !== 'files' && k in o) S[k] = o[k]; });
    $('input[name=group][value=' + S.group + ']').checked = true; jobList();
    ['name', 'phone', 'email'].forEach(function (k) { $('#q-' + k).value = o['c_' + k] || ''; });
    if (S.post) { $('#q-post').value = S.post; postcode(); }
    if (!o.pics) return reach(o.at);
    $('.q-sum', steps[3]).textContent = 'Your answers are still here, but the photos need adding again.';
    return reach(Math.min(o.at, 3));
  }
  addEventListener('popstate', function (e) {
    if (form.hidden || !e.state || typeof e.state.q !== 'number') return;
    show(reach(e.state.q), true); var r = form.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) $('h3', steps[at]).focus({ preventScroll: true });
  });
  function goTo(el) { if (window.Berfa && Berfa.go) Berfa.go(el); else el.scrollIntoView(); }

  /* ---- mistakes, said next to the field ---- */
  function clear(f) { if (!f) return; var e = $('.q-err', f); if (e) e.remove(); if (f.tagName === 'FIELDSET') f.removeAttribute('aria-describedby'); f.classList.remove('bad'); [].forEach.call(f.querySelectorAll('[aria-invalid]'), function (x) { x.removeAttribute('aria-invalid'); var k = (x.getAttribute('aria-describedby') || '').replace(/\s*q-e\d+/, ''); if (k) x.setAttribute('aria-describedby', k); else x.removeAttribute('aria-describedby'); }); }
  function bad(name, msg) {
    var f = $('[data-f=' + name + ']', steps[at]); clear(f);
    var id = 'q-e' + (++uid), p = d.createElement('p'), x = f.querySelector('input,textarea'); p.className = 'q-err'; p.id = id; p.textContent = msg;
    f.classList.add('bad'); f.appendChild(p); if (f.tagName === 'FIELDSET') f.setAttribute('aria-describedby', id); x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', ((x.getAttribute('aria-describedby') || '') + ' ' + id).trim()); return x;
  }
  function check() {
    var e = [];
    if (at === 0) { if (!S.group) e.push(bad('group', 'Choose the type of work you need')); else if (!S.job) e.push(bad('job', 'Choose the closest match')); }
    if (at === 2) { if (S.job === 'regular' && !S.often) e.push(bad('often', 'Choose how often, or “Not sure yet”')); if (!S.side) e.push(bad('side', 'Choose yes, no or not sure')); }
    if (at === 3 && !/^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/.test(S.post)) e.push(bad('post', S.post ? 'That doesn’t look like a full postcode. Try it like LL55 1AA' : 'Enter the postcode of the garden'));
    if (at === 4) {
      var n = $('#q-name'), t = $('#q-phone'), m = $('#q-email');
      if (needsVisit()) { if (!S.date) e.push(bad('date', 'Choose a day, even a rough one')); else if (S.date < $('#q-date').min) e.push(bad('date', 'Choose a day from tomorrow onwards')); if (!S.slot) e.push(bad('slot', 'Choose morning, afternoon or either')); }
      if (!n.value.trim()) e.push(bad('name', 'Enter your name'));
      if (/[^\d\s()+.-]/.test(t.value)) e.push(bad('phone', 'Use numbers only, like 07700 900123'));
      else if (t.value.replace(/\D/g, '').length < 10) e.push(bad('phone', t.value ? 'That number looks short. Check it has at least 10 digits' : 'Enter a number we can text or call'));
      if (m.value && !/^\S+@\S+\.\S+$/.test(m.value)) e.push(bad('email', 'That email looks incomplete. Try it like name@example.com'));
    }
    var sum = $('.q-sum', steps[at]); sum.textContent = e.length > 1 ? 'There are ' + e.length + ' things to fix above.' : '';
    if (e.length) { e[0].focus(); return false; } return true;
  }
  function postcode() {
    var v = $('#q-post').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (v.length > 4) v = v.slice(0, -3) + ' ' + v.slice(-3);
    S.post = v; $('#q-post').value = v; var m = /^LL(\d+) \d/.exec(v), a = $('.q-area');
    a.textContent = !/ \d[A-Z]{2}$/.test(v) ? '' : m && +m[1] >= 54 && +m[1] <= 78 ? 'Good, that’s in the area we cover.' : 'That’s outside the areas we usually cover. Send it anyway and we’ll tell you either way.';
  }
  function thumbs() {
    var ul = $('.q-thumbs'); ul.innerHTML = '';
    S.files.forEach(function (f, i) {
      var li = d.createElement('li'), im = d.createElement('img'), b = d.createElement('button');
      im.src = f.url; im.alt = 'Photo ' + (i + 1); b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', 'Remove photo ' + (i + 1));
      b.addEventListener('click', function () { URL.revokeObjectURL(f.url); S.files.splice(i, 1); thumbs(); side(); $('#q-photos').focus(); });
      li.appendChild(im); li.appendChild(b); ul.appendChild(li);
    });
  }

  /* a typed field reports its change as the next button is being pressed; hold the message
     until the click has landed, so nothing moves the button from under the finger */
  var press = false, held = [];
  form.addEventListener('mousedown', function () { press = true; }, true);
  d.addEventListener('mouseup', function () { setTimeout(function () { press = false; held.splice(0).forEach(function (fn) { fn(); }); }, 0); }, true);
  form.addEventListener('change', function (e) {
    var t = e.target, f = t.closest('[data-f]');
    if (press && /^(q-post|q-name|q-phone|q-email|q-note|q-date)$/.test(t.id)) {
      var old = f && f.querySelector('.q-err');
      held.push(function () { if (old && old.isConnected) clear(f); if (t.name === 'post') postcode(); });
      if (t.name === 'date') S.date = t.value;
      return;
    }
    clear(f);
    if (t.name === 'group') return setGroup(t.value);
    if (t.name === 'job') { if (S.job !== t.value) reset(); S.job = t.value; }
    if (t.name === 'tasks') S.tasks = [].map.call(form.querySelectorAll('[name=tasks]:checked'), function (x) { return x.value; });
    if (/^(often|grown|side|slot|date)$/.test(t.name)) S[t.name] = t.value;
    if (t.name === 'post') postcode();
    if (t.name === 'unsure') { S.unsure = t.checked; $('#q-size').disabled = t.checked; $('.q-size').classList.toggle('off', t.checked); return read(); }
    if (t.id === 'q-photos') { [].forEach.call(t.files, function (x) { if (/^image\//.test(x.type) && S.files.length < 8) S.files.push({ url: URL.createObjectURL(x) }); }); t.value = ''; thumbs(); }
    side();
  });
  function size(v) { if (byLen()) S.len = v; else S.area = v; read(); }
  form.addEventListener('input', function (e) { if (e.target.id === 'q-size') size(+e.target.value); if (e.target.name === 'note') S.note = e.target.value; save(); });
  form.addEventListener('change', function () { setTimeout(save, 0); });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('q-pm')) { var r = $('#q-size'); if (r.disabled) return; r.value = +r.value + +b.getAttribute('data-d'); size(+r.value); }
    else if (b.hasAttribute('data-go')) show(+b.getAttribute('data-go'));
    else if (b.classList.contains('q-back')) show(at - 1);
    else if (b.classList.contains('q-next') && b.type === 'button') { if (at === 3) postcode(); if (check()) show(at + 1); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (at < 4) { if (at === 3) postcode(); if (check()) show(at + 1); return; }
    if (!check()) return;
    var b = $('.q-next', steps[4]), sum = $('.q-sum', steps[4]), old = b.textContent;
    if (!navigator.onLine) { sum.textContent = 'You’re offline at the moment. Your answers are still here, so try again when you’re back online, or call 07715 548311.'; return; }
    b.disabled = true; b.textContent = 'Sending…';
    setTimeout(function () { b.disabled = false; b.textContent = old; done(); }, 900);
  });
  function done() {
    var v = needsVisit(), nm = $('#q-name').value.trim().split(/\s+/)[0];
    var li = v ? ['We check your answers and photos', 'We text or call to confirm the day', 'We visit, then send you a firm price'] : ['We check your answers and photos', 'We text or call with a firm price', 'You say yes and we agree a day'];
    var p = d.createElement('div'); p.className = 'q-done'; p.innerHTML = '<div class="q-dn"><h3 tabindex="-1">Diolch, ' + esc(nm) + '</h3><p>' + (v ? 'We have your request for a visit.' : 'We have everything we need to price it.') + '</p><ol>' + li.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><p class="q-ex">This is a preview, so nothing has been sent.</p><button type="button" class="btn q-again">Start another</button></div>';
    form.hidden = true; forget(); host.appendChild(p); goTo(p); requestAnimationFrame(function () { p.classList.add('on'); }); $('h3', p).focus({ preventScroll: true });
    $('.q-again', p).addEventListener('click', function () { p.remove(); form.hidden = false; S.files.forEach(function (f) { URL.revokeObjectURL(f.url); }); S = { group: '', job: '', area: 6, len: 8, unsure: false, tasks: [], often: '', grown: '', side: '', note: '', files: [], post: '', date: '', slot: '' }; form.reset(); jobList(); thumbs(); $('.q-area').textContent = ''; show(0); });
  }

  /* service links elsewhere on the page open the form with that job chosen */
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-q]'); if (!a) return;
    e.preventDefault(); if (!form.hidden && GROUPS[a.getAttribute('data-q')]) { setGroup(a.getAttribute('data-q')); if (at) show(0, true); }
    goTo(host); setTimeout(function () { var h = $('.q-step:not([hidden]) h3'); if (h) h.focus({ preventScroll: true }); }, 60);
  });
  var from = restore(); live = true; show(from, true); if (!history.state) history.replaceState({ q: from }, '');
  host.classList.add('ready');
})();
