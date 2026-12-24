/* Berfa quote form. Preview only: nothing is sent and every price is an example until the price sheet comes back. */
(function () {
  'use strict';
  var host = document.querySelector('[data-quote]'); if (!host) return;
  var d = document, IMG = (host.getAttribute('data-img') || 'shared/img/');

  /* ---- every word the form shows, in English and Welsh. The page's lang picks one.
     Option VALUES stay English in both, so the answers we receive read the same. ---- */
  var T = {
    en: {
      form: 'Get a guide price', st0: 'Job', st1: 'Size', st2: 'Details', st3: 'Photos', st4: 'Price',
      n0: 'Next: the size', n1: 'Next: the details', n2: 'Next: photos and postcode', n3: 'See your guide price', send: 'Send', back: 'Back', opt: '(optional)',
      g_maintenance: 'Garden maintenance', g_clearance: 'Garden clearance', g_landscaping: 'Landscaping and design',
      h0: 'What do you need?', lg_type: 'Type of work', say: 'One more question below: which of these is closest?', closest: 'Which of these is closest?',
      j_regular: 'Regular maintenance', js_regular: 'Visits through the year', j_tidy: 'One-off tidy-up', js_tidy: 'A single visit to get it back in order',
      j_hedgelow: 'Hedge cutting, up to head height', js_hedgelow: '', j_hedgehigh: 'Hedge cutting, above head height', js_hedgehigh: '',
      j_clearance: 'Garden clearance', js_clearance: '', j_lawn: 'New lawn', js_lawn: 'Fresh turf or seed', j_turf: 'Artificial turf', js_turf: 'Green all year',
      j_gravel: 'Gravel garden', js_gravel: 'Low upkeep', j_paving: 'Paving or patio', js_paving: 'Somewhere to sit or walk', j_fence: 'Fencing', js_fence: 'New or replacement',
      t_mow: 'Mowing', t_edges: 'Edges and borders', t_weed: 'Weeding', t_hedges: 'Hedges and shrubs', t_feed: 'Lawn feeding', t_cut: 'Cutting back shrubs', t_leaves: 'Clearing leaves',
      t_waste: 'Taking the waste away', t_bramble: 'Brambles and weeds', t_shrubs: 'Old shrubs or small trees', t_rubble: 'Rubbish or rubble', t_shed: 'An old shed or decking',
      t_oldlawn: 'Take up the old lawn', t_level: 'Level the ground', t_turf: 'Lay turf', t_seed: 'Sow seed', t_surface: 'Take up the old surface', t_edging: 'Add an edging', t_plants: 'Add plants',
      t_steps: 'Build steps or a low wall', t_oldfence: 'Take down the old fence', t_gate: 'Add a gate', t_top: 'Trim the top', t_sides: 'Trim both sides', t_clip: 'Take the clippings away', t_height: 'Bring the height down',
      h1len: 'How long is it?', h1area: 'How big is the area?', hintlen: 'A rough guess is fine. A parked car is about four and a half metres long.', hintarea: 'A rough guess is fine. About how many cars could park on it?',
      lblen: 'Length in metres', lbarea: 'Size in parking spaces', smaller: 'Smaller', bigger: 'Bigger', unsure: 'I’m not sure, I’ll send photos', noprob: 'No problem. We will work the size out from your photos.',
      fromphotos: 'From your photos', m30: '30 metres or more', m1: 'About {n} metre', mn: 'About {n} metres', p20: '20 parking spaces or more', p1: 'About {n} parking space', pn: 'About {n} parking spaces',
      run0: 'A short run', run1: 'A medium run', run2: 'A long run', ar0: 'A small area', ar1: 'A medium sized area', ar2: 'A large area',
      h2: 'What would you like done?', tick: 'Tick any that apply', often: 'How often?', o_week: 'Every week', o_two: 'Every two weeks', o_month: 'Every month', o_ns: 'Not sure yet',
      grown: 'How overgrown is it?', w_knee: 'Below the knee', w_waist: 'Up to the waist', w_above: 'Above waist high',
      sideq: 'Can we get to the garden without going through the house?', yes: 'Yes', no: 'No', ns: 'Not sure', note: 'Is there anything else we should know?',
      h3: 'Photos and postcode', addph: 'Add photos of the area', phhint: 'Two or three from different corners are plenty. They let us give you a firm price without a visit.',
      post: 'Postcode of the garden', posteg: 'For example, LL55 1AA', inarea: 'Good, that’s in the area we cover.', outarea: 'That’s outside the areas we usually cover. Send it anyway and we’ll tell you either way.',
      photo: 'Photo {n}', remove: 'Remove', removen: 'Remove photo {n}', again: 'Your answers are still here, but the photos need adding again.',
      h4: 'Your guide price', range: '{a} to {b}', avisit: 'a visit', fromph: 'We’ll price it from your photos',
      pv: 'This is a bigger job, so we’d like to see it before we give you a firm price. The visit doesn’t commit you to anything.',
      pg: 'A guide only. We look at your photos and answers, then send you a firm price. No visit needed.', pp: 'We’ll look at your photos and answers, then send you a price.',
      nophotos: 'You haven’t added any photos. We’ll text you to ask for a couple.', example: 'Example figure for this preview. Real prices come from Berfa.',
      day: 'A day that suits you', dayhint: 'We’ll confirm it with you', slot: 'Morning or afternoon?', d_morn: 'Morning', d_aft: 'Afternoon', d_either: 'Either', askvisit: 'Ask for a visit', sendfirm: 'Send for a firm price',
      name: 'Your name', phone: 'Mobile number', phonehint: 'We text or call this number with your price', email: 'Email',
      sofar: 'Your job so far', empty: 'Choose the type of work and it builds up here.', r_job: 'Job', r_size: 'Size', r_often: 'How often', r_todo: 'To do', r_side: 'Side access', r_photos: 'Photos', r_post: 'Postcode',
      added: '{n} added', s_yes: 'Yes', s_no: 'Through the house', s_unsure: 'Not sure',
      e_group: 'Choose the type of work you need', e_job: 'Choose the closest match', e_often: 'Choose how often, or “Not sure yet”', e_side: 'Choose yes, no or not sure',
      e_postbad: 'That doesn’t look like a full postcode. Try it like LL55 1AA', e_post: 'Enter the postcode of the garden', e_day: 'Choose a day, even a rough one', e_dayearly: 'Choose a day from tomorrow onwards',
      e_slot: 'Choose morning, afternoon or either', e_name: 'Enter your name', e_phonechars: 'Use numbers only, like 07700 900123', e_phoneshort: 'That number looks short. Check it has at least 10 digits',
      e_phone: 'Enter a number we can text or call', e_email: 'That email looks incomplete. Try it like name@example.com', e_sum: 'There are {n} things to fix above.',
      offline: 'You’re offline at the moment. Your answers are still here, so try again when you’re back online, or call 07715 548311.', sending: 'Sending…', thanks: 'Diolch, {n}',
      dv: 'We have your request for a visit.', dp: 'We have everything we need to price it.', l1: 'We check your answers and photos', lv2: 'We text or call to confirm the day', lv3: 'We visit, then send you a firm price',
      lp2: 'We text or call with a firm price', lp3: 'You say yes and we agree a day', preview: 'This is a preview, so nothing has been sent.', another: 'Start another',
      house: 'Your house', head: 'Head height', cars: 'Shown against parked cars', drawing: 'Drawing of the job, to scale', drawingof: 'Drawing: {j}, {s}'
    },
    cy: {
      form: 'Cael pris canllaw', st0: 'Gwaith', st1: 'Maint', st2: 'Manylion', st3: 'Lluniau', st4: 'Pris',
      n0: 'Nesaf: y maint', n1: 'Nesaf: y manylion', n2: 'Nesaf: lluniau a chod post', n3: 'Gweld eich pris canllaw', send: 'Anfon', back: 'Yn ôl', opt: '(dewisol)',
      g_maintenance: 'Cynnal a chadw gerddi', g_clearance: 'Clirio gerddi', g_landscaping: 'Tirlunio a dylunio',
      h0: 'Beth sydd ei angen arnoch chi?', lg_type: 'Math o waith', say: 'Un cwestiwn arall isod: pa un o’r rhain sydd agosaf?', closest: 'Pa un o’r rhain sydd agosaf?',
      j_regular: 'Cynnal a chadw rheolaidd', js_regular: 'Ymweliadau drwy’r flwyddyn', j_tidy: 'Tacluso unwaith', js_tidy: 'Un ymweliad i gael trefn ar yr ardd eto',
      j_hedgelow: 'Torri gwrych, hyd at uchder pen', j_hedgehigh: 'Torri gwrych, uwch nag uchder pen',
      j_clearance: 'Clirio gerddi', j_lawn: 'Lawnt newydd', js_lawn: 'Tyweirch neu hadau ffres', j_turf: 'Glaswellt artiffisial', js_turf: 'Gwyrdd drwy’r flwyddyn',
      j_gravel: 'Gardd raean', js_gravel: 'Ychydig o waith cynnal', j_paving: 'Palmant neu batio', js_paving: 'Rhywle i eistedd neu gerdded', j_fence: 'Ffensio', js_fence: 'Ffens newydd neu un yn lle’r hen un',
      t_mow: 'Torri’r gwair', t_edges: 'Ymylon a borderi', t_weed: 'Chwynnu', t_hedges: 'Gwrychoedd a llwyni', t_feed: 'Bwydo’r lawnt', t_cut: 'Torri llwyni’n ôl', t_leaves: 'Clirio dail',
      t_waste: 'Mynd â’r gwastraff i ffwrdd', t_bramble: 'Mieri a chwyn', t_shrubs: 'Hen lwyni neu goed bach', t_rubble: 'Sbwriel neu rwbel', t_shed: 'Hen sied neu ddecin',
      t_oldlawn: 'Codi’r hen lawnt', t_level: 'Lefelu’r tir', t_turf: 'Gosod tyweirch', t_seed: 'Hau hadau', t_surface: 'Codi’r hen wyneb', t_edging: 'Ychwanegu ymyl', t_plants: 'Ychwanegu planhigion',
      t_steps: 'Adeiladu grisiau neu wal isel', t_oldfence: 'Tynnu’r hen ffens i lawr', t_gate: 'Ychwanegu giât', t_top: 'Tocio’r top', t_sides: 'Tocio’r ddwy ochr', t_clip: 'Mynd â’r toriadau i ffwrdd', t_height: 'Gostwng yr uchder',
      h1len: 'Pa mor hir ydi o?', h1area: 'Pa mor fawr ydi’r ardal?', hintlen: 'Mae amcan bras yn iawn. Mae car wedi’i barcio tua phedwar metr a hanner o hyd.', hintarea: 'Mae amcan bras yn iawn. Tua faint o geir fyddai’n ffitio arni?',
      lblen: 'Hyd mewn metrau', lbarea: 'Maint mewn llefydd parcio', smaller: 'Llai', bigger: 'Mwy', unsure: 'Dwi ddim yn siŵr, mi wna i anfon lluniau', noprob: 'Dim problem. Mi wnawn ni gyfrifo’r maint o’ch lluniau.',
      fromphotos: 'O’ch lluniau', m30: '30 metr neu fwy', m1: 'Tua {n} metr', mn: 'Tua {n} metr', p20: '20 lle parcio neu fwy', p1: 'Tua {n} lle parcio', pn: 'Tua {n} lle parcio',
      run0: 'Darn byr', run1: 'Darn canolig', run2: 'Darn hir', ar0: 'Ardal fach', ar1: 'Ardal ganolig', ar2: 'Ardal fawr',
      h2: 'Beth hoffech chi i ni ei wneud?', tick: 'Ticiwch bob un sy’n berthnasol', often: 'Pa mor aml?', o_week: 'Bob wythnos', o_two: 'Bob pythefnos', o_month: 'Bob mis', o_ns: 'Ddim yn siŵr eto',
      grown: 'Pa mor wyllt ydi hi?', w_knee: 'Is na’r pen-glin', w_waist: 'Hyd at y canol', w_above: 'Uwch na’r canol',
      sideq: 'Allwn ni gyrraedd yr ardd heb fynd drwy’r tŷ?', yes: 'Gallwch', no: 'Na allwch', ns: 'Ddim yn siŵr', note: 'Oes yna unrhyw beth arall y dylen ni ei wybod?',
      h3: 'Lluniau a chod post', addph: 'Ychwanegwch luniau o’r ardal', phhint: 'Mae dau neu dri o gorneli gwahanol yn hen ddigon. Maen nhw’n ein helpu i roi pris pendant i chi heb ymweliad.',
      post: 'Cod post yr ardd', posteg: 'Er enghraifft, LL55 1AA', inarea: 'Da iawn, mae hwnna yn yr ardal rydyn ni’n ei gwasanaethu.', outarea: 'Mae hwnna y tu allan i’n hardaloedd arferol. Anfonwch o beth bynnag ac mi rown ni wybod i chi y naill ffordd neu’r llall.',
      photo: 'Llun {n}', remove: 'Tynnu', removen: 'Tynnu llun {n}', again: 'Mae eich atebion yn dal yma, ond mae angen ychwanegu’r lluniau eto.',
      h4: 'Eich pris canllaw', range: '{a} i {b}', avisit: 'yr ymweliad', fromph: 'Mi wnawn ni brisio’r gwaith o’ch lluniau',
      pv: 'Mae hwn yn waith mwy, felly mi hoffen ni ei weld cyn rhoi pris pendant i chi. Dydi’r ymweliad ddim yn eich ymrwymo i ddim byd.',
      pg: 'Canllaw yn unig. Byddwn yn edrych ar eich lluniau a’ch atebion, yna’n anfon pris pendant atoch chi. Does dim angen ymweliad.', pp: 'Byddwn yn edrych ar eich lluniau a’ch atebion, yna’n anfon pris atoch chi.',
      nophotos: 'Dydych chi ddim wedi ychwanegu lluniau. Mi wnawn ni anfon neges destun i ofyn am un neu ddau.', example: 'Ffigwr enghreifftiol ar gyfer y rhagolwg yma. Berfa sy’n gosod y prisiau go iawn.',
      day: 'Diwrnod sy’n eich siwtio chi', dayhint: 'Mi wnawn ni ei gadarnhau efo chi', slot: 'Bore neu brynhawn?', d_morn: 'Bore', d_aft: 'Prynhawn', d_either: 'Y naill neu’r llall', askvisit: 'Gofyn am ymweliad', sendfirm: 'Anfon i gael pris pendant',
      name: 'Eich enw', phone: 'Rhif ffôn symudol', phonehint: 'Byddwn yn tecstio neu’n ffonio’r rhif yma gyda’ch pris', email: 'E-bost',
      sofar: 'Eich gwaith hyd yma', empty: 'Dewiswch y math o waith ac mi fydd y manylion yn ymddangos yma.', r_job: 'Gwaith', r_size: 'Maint', r_often: 'Pa mor aml', r_todo: 'I’w wneud', r_side: 'Mynediad o’r ochr', r_photos: 'Lluniau', r_post: 'Cod post',
      added: '{n} wedi’u hychwanegu', s_yes: 'Oes', s_no: 'Drwy’r tŷ', s_unsure: 'Ddim yn siŵr',
      e_group: 'Dewiswch y math o waith sydd ei angen arnoch chi', e_job: 'Dewiswch yr un agosaf', e_often: 'Dewiswch pa mor aml, neu “Ddim yn siŵr eto”', e_side: 'Dewiswch “Gallwch”, “Na allwch” neu “Ddim yn siŵr”',
      e_postbad: 'Dydi hwnna ddim yn edrych fel cod post llawn. Rhowch gynnig arno fel LL55 1AA', e_post: 'Rhowch god post yr ardd', e_day: 'Dewiswch ddiwrnod, hyd yn oed un bras', e_dayearly: 'Dewiswch ddiwrnod o yfory ymlaen',
      e_slot: 'Dewiswch “Bore”, “Prynhawn” neu “Y naill neu’r llall”', e_name: 'Rhowch eich enw', e_phonechars: 'Defnyddiwch rifau yn unig, fel 07700 900123', e_phoneshort: 'Mae’r rhif yna’n edrych yn fyr. Gwiriwch fod ganddo o leiaf 10 digid',
      e_phone: 'Rhowch rif y gallwn ni ei decstio neu ei ffonio', e_email: 'Mae’r e-bost yna’n edrych yn anghyflawn. Rhowch gynnig arno fel enw@example.com', e_sum: 'Mae {n} o bethau i’w cywiro uchod.',
      offline: 'Rydych chi all-lein ar hyn o bryd. Mae eich atebion yn dal yma, felly rhowch gynnig arall arni pan fyddwch chi’n ôl ar-lein, neu ffoniwch 07715 548311.', sending: 'Wrthi’n anfon…', thanks: 'Diolch, {n}',
      dv: 'Mae eich cais am ymweliad wedi’n cyrraedd.', dp: 'Mae gennym ni bopeth sydd ei angen i roi pris.', l1: 'Rydyn ni’n edrych ar eich atebion a’ch lluniau', lv2: 'Rydyn ni’n tecstio neu’n ffonio i gadarnhau’r diwrnod', lv3: 'Rydyn ni’n ymweld, yna’n anfon pris pendant atoch chi',
      lp2: 'Rydyn ni’n tecstio neu’n ffonio efo pris pendant', lp3: 'Rydych chi’n dweud ‘iawn’ ac rydyn ni’n cytuno ar ddiwrnod', preview: 'Rhagolwg ydi hwn, felly does dim byd wedi’i anfon.', another: 'Dechrau un arall',
      house: 'Eich tŷ', head: 'Uchder pen', cars: 'O’i gymharu â cheir wedi’u parcio', drawing: 'Llun o’r gwaith, i raddfa', drawingof: 'Llun: {j}, {s}'
    }
  };
  var L = /^cy/i.test(d.documentElement.lang || '') ? T.cy : T.en, REV = {};
  function tx(k, v) { var s = L[k] == null ? T.en[k] : L[k], x; if (v) for (x in v) s = s.split('{' + x + '}').join(v[x]); return s; }
  Object.keys(T.en).forEach(function (k) { if (/^[towd]_/.test(k)) REV[T.en[k]] = k; });
  function loc(v) { return REV[v] ? tx(REV[v]) : v; }                   /* a stored English answer, shown in the page's language */
  function opts(keys) { return keys.map(function (k) { return { v: T.en[k], t: tx(k) }; }); }

  /* ---- the three services. Hedge cutting is a kind of garden maintenance ---- */
  var GROUPS = {
    maintenance: { img: 'maint', jobs: ['regular', 'tidy', 'hedgelow', 'hedgehigh'] },
    clearance: { img: 'clear', jobs: ['clearance'] },
    landscaping: { img: 'landscape', jobs: ['lawn', 'turf', 'gravel', 'paving', 'fence'] }
  };
  var JOBS = {
    regular: { by: 'area', pat: 'lawn', p: [[35, 50], [50, 80], [80, 130]], visit: 0, each: 1, tasks: ['t_mow', 't_edges', 't_weed', 't_hedges', 't_feed'] },
    tidy: { by: 'area', pat: 'rough', p: [[90, 140], [140, 260], [260, 450]], visit: 0, tasks: ['t_mow', 't_weed', 't_cut', 't_leaves', 't_waste'] },
    clearance: { by: 'area', pat: 'rough', p: [[250, 450], [450, 900], [900, 1800]], visit: 1, tasks: ['t_bramble', 't_shrubs', 't_rubble', 't_shed'] },
    lawn: { by: 'area', pat: 'lawn', p: [[400, 700], [700, 1600], [1600, 3200]], visit: 1, tasks: ['t_oldlawn', 't_level', 't_turf', 't_seed'] },
    turf: { by: 'area', pat: 'turf', p: [[900, 1600], [1600, 4000], [4000, 8000]], visit: 2, tasks: ['t_surface', 't_level', 't_edging'] },
    gravel: { by: 'area', pat: 'gravel', p: [[700, 1300], [1300, 3200], [3200, 6500]], visit: 2, tasks: ['t_surface', 't_level', 't_edging', 't_plants'] },
    paving: { by: 'area', pat: 'paving', p: [[1200, 2200], [2200, 6000], [6000, 12000]], visit: 2, tasks: ['t_surface', 't_level', 't_steps'] },
    fence: { by: 'length', pat: 'fence', p: [[400, 700], [700, 1800], [1800, 3500]], visit: 2, tasks: ['t_oldfence', 't_gate'] },
    hedgelow: { by: 'length', pat: 'hedge', p: [[50, 80], [80, 150], [150, 280]], visit: 0, tasks: ['t_top', 't_sides', 't_clip'] },
    hedgehigh: { by: 'length', pat: 'hedge', p: [[90, 150], [150, 300], [300, 600]], visit: 1, tasks: ['t_top', 't_sides', 't_height', 't_clip'] }
  };
  Object.keys(GROUPS).forEach(function (k) { GROUPS[k].t = tx('g_' + k); });
  Object.keys(JOBS).forEach(function (k) { JOBS[k].t = tx('j_' + k); JOBS[k].s = tx('js_' + k); });
  var S = { group: '', job: '', area: 6, len: 8, unsure: false, tasks: [], often: '', grown: '', side: '', note: '', files: [], post: '', date: '', slot: '' };
  var at = 0, uid = 0;

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var gbp = function (n) { return '£' + n.toLocaleString('en-GB'); };
  var J = function () { return JOBS[S.job]; };
  var byLen = function () { var j = J(); return !!j && j.by === 'length'; };
  var band = function () { return byLen() ? (S.len <= 5 ? 0 : S.len <= 15 ? 1 : 2) : (S.area <= 4 ? 0 : S.area <= 15 ? 1 : 2); };
  var needsVisit = function () { var j = J(); return !!j && (j.visit === 2 || (j.visit === 1 && !S.unsure && band() === 2)); };
  var price = function () {
    if (!J() || S.unsure) return null;
    var p = J().p[band()].slice();
    if (S.side === 'no') { p[0] += 30; p[1] += 60; }
    if (S.grown === T.en.w_above) { p[0] += 80; p[1] += 150; }
    return p;
  };
  var sizeText = function () {
    if (S.unsure) return tx('fromphotos');
    if (byLen()) return S.len >= 30 ? tx('m30') : tx(S.len === 1 ? 'm1' : 'mn', { n: S.len });
    return S.area >= 20 ? tx('p20') : tx(S.area === 1 ? 'p1' : 'pn', { n: S.area });
  };

  /* ---- building blocks ---- */
  function radios(name, legend, list, val, cls) {
    return '<fieldset class="q-set ' + (cls || '') + '" data-f="' + name + '"><legend>' + legend + '</legend><div class="q-opts">' + list.map(function (o) {
      return '<label class="q-opt"><input type="radio" name="' + name + '" value="' + esc(o.v) + '"' + (val === o.v ? ' checked' : '') + '><span><b>' + esc(o.t) + '</b>' + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  function checks(name, legend, keys) {
    return '<fieldset class="q-set" data-f="' + name + '"><legend>' + legend + '</legend><div class="q-opts">' + opts(keys).map(function (o) {
      return '<label class="q-opt q-tick"><input type="checkbox" name="' + name + '" value="' + esc(o.v) + '"' + (S.tasks.indexOf(o.v) > -1 ? ' checked' : '') + '><span><b>' + esc(o.t) + '</b></span></label>';
    }).join('') + '</div></fieldset>';
  }
  function field(name, label, attrs, hint, opt) {
    var id = 'q-' + name;
    return '<div class="q-f" data-f="' + name + '"><label for="' + id + '">' + label + (opt ? ' <span class="q-o">' + tx('opt') + '</span>' : '') + '</label>' +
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
        svg = '<rect x="16" y="12" width="252" height="44" class="dh"/><text x="28" y="39" class="dt dw">' + tx('house') + '</text><g class="dgate"><rect x="232" y="12" width="36" height="44" class="dp"/><path d="M232 12V56M232 56H268" class="dk"/></g><rect x="16" y="64" width="252" height="216" class="de"/>';
        for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) svg += '<rect class="bay" x="' + (16 + c * 36) + '" y="' + (64 + r * 72) + '" width="36" height="72" fill="url(#qp-' + j.pat + ')"/>';
        svg += '<g class="dcar"><rect x="22" y="72" width="24" height="56" rx="6"/><path d="M25 88h18M26 114h16"/></g>';
      } else {
        var h = j.pat === 'fence' ? 58 : S.job === 'hedgehigh' ? 122 : 52, y = 190 - h;
        svg = '<rect class="dbar" x="16" y="' + y + '" width="252" height="' + h + '" fill="url(#qp-' + j.pat + ')"/><path d="M16 126H268" class="dd"/><text x="268" y="118" text-anchor="end" class="dt dhh">' + tx('head') + '</text><path d="M8 190H276" class="dk"/>';
        for (var i = 0; i < 7; i++) svg += '<g class="dcar lc" transform="translate(' + (16 + i * 37.8) + ' 206)"><rect x="1" y="0" width="34" height="16" rx="5"/><path d="M9 0v16M25 0v16"/></g>';
        svg += '<text x="16" y="248" class="dt">' + tx('cars') + '</text>';
      }
      drawBox.innerHTML = '<svg viewBox="0 0 284 ' + (j.by === 'area' ? 292 : 260) + '" role="img" aria-label="' + tx('drawing') + '">' + DEFS + svg + '</svg>';
    }
    var sv = drawBox.firstChild;
    sv.setAttribute('aria-label', tx('drawingof', { j: j.t, s: sizeText().toLowerCase() }));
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

  /* ---- the five steps ---- */
  /* the same three drawings as ICONS in src/common.py: change both together */
  var IC = {
    maintenance: '<circle cx="8" cy="18.75" r="2.5"/><circle cx="19" cy="18.75" r="2.5"/><path d="M10.5 18.75h6"/><path d="M8 16.25V13h9c1.3 0 2 1.2 2 3.25"/><path d="M12 13v-3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3"/><path d="M8 13L4.5 4.5H1.75"/>',
    clearance: '<path d="M7.5 11H21l-2.5 5h-8z"/><path d="M2.25 11H7.5"/><circle cx="16.75" cy="19.5" r="2.25"/><path d="M18.5 16l-.74 1.48M10.5 16l-.75 5.75"/><path d="M12.75 11L16.6 5.2"/><path d="M13.6 9.7C12.69 5.22 13.72 3.73 18.75 2.25C19.15 7.48 18.12 8.97 13.6 9.7z"/>',
    landscaping: '<path d="M2.2 6.8L6.8 2.2"/><path d="M4.5 4.5L15.81 15.81"/><path d="M10.97 16.77L16.77 10.97L19.49 13.69C21.05 15.25 21.33 18.72 20.73 20.73C18.72 21.33 15.25 21.05 13.69 19.49z"/>'
  };
  var CK = '<svg class="q-ck" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/></svg>';
  var tiles = Object.keys(GROUPS).map(function (g) {
    return '<label class="q-tile"><input type="radio" name="group" value="' + g + '"><span class="q-pic"><img src="' + IMG + GROUPS[g].img + '-640.webp" alt="" width="640" height="480" loading="lazy" decoding="async"></span><span class="q-tt"><svg class="q-ic" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' + IC[g] + '</svg><span>' + GROUPS[g].t + '</span>' + CK + '</span></label>';
  }).join('');
  var H = [
    '<h3 tabindex="-1">' + tx('h0') + '</h3><fieldset data-f="group"><legend class="vh">' + tx('lg_type') + '</legend><div class="q-tiles">' + tiles + '</div></fieldset><p class="vh q-say" role="status"></p><div class="q-jobs"></div>',
    '<div class="q-dyn"></div>',
    '<div class="q-dyn"></div>',
    '<h3 tabindex="-1">' + tx('h3') + '</h3><div class="q-f" data-f="photos"><label for="q-photos">' + tx('addph') + ' <span class="q-o">' + tx('opt') + '</span></label><p class="q-h" id="q-photos-h">' + tx('phhint') + '</p><input id="q-photos" type="file" accept="image/*" multiple aria-describedby="q-photos-h"><ul class="q-thumbs"></ul></div>' +
      field('post', tx('post'), 'type="text" autocomplete="postal-code" autocapitalize="characters" spellcheck="false" maxlength="12" required class="q-short"', tx('posteg')) + '<p class="q-area" role="status"></p>',
    '<h3 tabindex="-1">' + tx('h4') + '</h3><div class="q-price"></div><div class="q-visit"></div>' +
      field('name', tx('name'), 'type="text" autocomplete="name" required') +
      field('phone', tx('phone'), 'type="tel" inputmode="tel" autocomplete="tel" required', tx('phonehint')) +
      field('email', tx('email'), 'type="email" autocomplete="email" spellcheck="false"', '', true)
  ];
  host.innerHTML = '<form class="q" novalidate aria-label="' + tx('form') + '"><ol class="q-prog">' + [0, 1, 2, 3, 4].map(function (i) {
    return '<li><button type="button" data-go="' + i + '" disabled><i>' + (i + 1) + '</i><span>' + tx('st' + i) + '</span></button></li>';
  }).join('') + '</ol><div class="q-body"><div class="q-main">' + H.map(function (h, i) {
    return '<section class="q-step" data-i="' + i + '"' + (i ? ' hidden' : '') + '>' + h + '<p class="q-sum" role="alert"></p><div class="q-nav">' + (i ? '<button type="button" class="q-back">' + tx('back') + '</button>' : '') +
      '<button type="' + (i === 4 ? 'submit' : 'button') + '" class="btn q-next">' + (i < 4 ? tx('n' + i) : tx('send')) + '</button></div></section>';
  }).join('') + '</div><aside class="q-side" aria-label="' + tx('sofar') + '"><h4>' + tx('sofar') + '</h4><div class="q-draw" hidden></div><dl class="q-rows"></dl><p class="q-empty">' + tx('empty') + '</p></aside></div></form>';

  var form = host.firstChild, steps = [].slice.call(form.querySelectorAll('.q-step')), drawBox = form.querySelector('.q-draw'), rows = form.querySelector('.q-rows'), aside = form.querySelector('.q-side');
  function $(s, c) { return (c || form).querySelector(s); }

  /* ---- motion: one place decides whether anything moves at all ---- */
  var seq = 0, busy = false, hT, hA;
  function still() { return !d.documentElement.classList.contains('m') || !!(window.Berfa && Berfa.still) || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function settle() {
    clearTimeout(hT); busy = false; if (hA) { hA.cancel(); hA = null; }
    steps.forEach(function (s) { s.classList.remove('q-out', 'q-pre', 'q-rev'); });
    aside.classList.remove('q-pre'); form.style.height = ''; form.classList.remove('q-sizing');
  }
  /* the card grows or shrinks to its new height instead of jumping. Heights are measured, so it works in every browser */
  function grow(h0) {
    var h1 = form.offsetHeight; /* reading it also fixes the start state of the step that is easing in */
    if (h1 === h0 || !form.animate) return;
    form.classList.add('q-sizing');
    hA = form.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 300, easing: getComputedStyle(form).getPropertyValue('--across').trim() || 'ease-in-out' });
  }
  function ease(fn, sel) {
    if (busy || form.hidden || still()) return fn();
    var h0 = form.offsetHeight, el;
    settle(); fn();
    el = sel && $(sel); if (el) el.classList.add('q-pre');
    grow(h0);
    if (el) el.classList.remove('q-pre');
    hT = setTimeout(settle, 380);
  }
  function roll(el, to) {
    var step = to >= 1000 ? 50 : to >= 200 ? 10 : 5, from = Math.round(to * .6 / step) * step, t0 = 0;
    el.textContent = gbp(from);
    requestAnimationFrame(function f(now) {
      if (!el.isConnected) return;
      t0 = t0 || now;
      var k = Math.min(1, (now - t0) / 500), e = 1 - Math.pow(1 - k, 3);
      el.textContent = gbp(k === 1 ? to : Math.round((from + (to - from) * e) / step) * step);
      if (k < 1) requestAnimationFrame(f);
    });
  }

  function side() {
    var r = [], j = J();
    if (j) r.push([tx('r_job'), j.t]); else if (S.group) r.push([tx('r_job'), GROUPS[S.group].t]);
    if (S.job && at > 0) r.push([tx('r_size'), sizeText()]);
    if (at > 1 && S.often) r.push([tx('r_often'), loc(S.often)]);
    if (S.tasks.length) r.push([tx('r_todo'), S.tasks.map(loc).join(', ')]);
    if (S.side) r.push([tx('r_side'), tx('s_' + S.side)]);
    if (S.files.length) r.push([tx('r_photos'), tx('added', { n: S.files.length })]);
    if (S.post) r.push([tx('r_post'), S.post]);
    rows.innerHTML = r.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('');
    $('.q-empty').hidden = r.length > 0;
    draw();
  }
  function jobList() {
    var g = GROUPS[S.group], box = $('.q-jobs');
    $('.q-say').textContent = g && g.jobs.length > 1 ? tx('say') : '';
    if (!g || g.jobs.length < 2) { box.innerHTML = ''; return; }
    box.innerHTML = radios('job', tx('closest'), g.jobs.map(function (k) { return { v: k, t: JOBS[k].t, s: JOBS[k].s }; }), S.job);
  }
  function setGroup(g) {
    if (S.group === g) return;
    S.group = g; S.job = GROUPS[g].jobs.length === 1 ? GROUPS[g].jobs[0] : ''; reset();
    $('input[name=group][value=' + g + ']').checked = true;
    ease(jobList, '.q-jobs .q-set'); clear($('[data-f=group]')); side();
  }
  function reset() { S.tasks = []; S.often = S.grown = ''; }
  function sizeStep() {
    var Ln = byLen(), v = Ln ? S.len : S.area, max = Ln ? 30 : 20;
    $('.q-dyn', steps[1]).innerHTML = '<h3 tabindex="-1">' + tx(Ln ? 'h1len' : 'h1area') + '</h3><p class="q-h" id="q-size-h">' + tx(Ln ? 'hintlen' : 'hintarea') + '</p>' +
      '<div class="q-size' + (S.unsure ? ' off' : '') + '"><label class="vh" for="q-size">' + tx(Ln ? 'lblen' : 'lbarea') + '</label><button type="button" class="q-pm" data-d="-1" aria-label="' + tx('smaller') + '">−</button>' +
      '<input id="q-size" type="range" min="1" max="' + max + '" value="' + v + '" aria-describedby="q-size-h"' + (S.unsure ? ' disabled' : '') + '><button type="button" class="q-pm" data-d="1" aria-label="' + tx('bigger') + '">+</button></div>' +
      '<output class="q-read" for="q-size"></output><label class="q-opt q-tick q-alone"><input type="checkbox" name="unsure"' + (S.unsure ? ' checked' : '') + '><span><b>' + tx('unsure') + '</b></span></label>';
    read();
  }
  function read() {
    var b = band(), r = $('#q-size');
    $('.q-read').innerHTML = S.unsure ? tx('noprob') : '<b>' + sizeText() + '</b> ' + tx((byLen() ? 'run' : 'ar') + b);
    r.setAttribute('aria-valuetext', sizeText()); r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
    side();
  }
  function detailStep() {
    var j = J(), h = '<h3 tabindex="-1">' + tx('h2') + '</h3>' + checks('tasks', tx('tick'), j.tasks);
    if (S.job === 'regular') h += radios('often', tx('often'), opts(['o_week', 'o_two', 'o_month', 'o_ns']), S.often, 'q-row');
    if (S.job === 'clearance' || S.job === 'tidy') h += radios('grown', tx('grown'), opts(['w_knee', 'w_waist', 'w_above']), S.grown, 'q-row');
    h += radios('side', tx('sideq'), [{ v: 'yes', t: tx('yes') }, { v: 'no', t: tx('no') }, { v: 'unsure', t: tx('ns') }], S.side, 'q-row');
    h += '<div class="q-f" data-f="note"><label for="q-note">' + tx('note') + ' <span class="q-o">' + tx('opt') + '</span></label><textarea id="q-note" name="note" rows="3">' + esc(S.note) + '</textarea></div>';
    $('.q-dyn', steps[2]).innerHTML = h;
  }
  function priceStep(anim) {
    var p = price(), v = needsVisit(), h;
    h = p ? '<p class="q-fig num">' + tx('range', { a: '<b>' + gbp(p[0]) + '</b>', b: '<b>' + gbp(p[1]) + '</b>' }) + (J().each ? ' <span>' + tx('avisit') + '</span>' : '') + '</p>' : '<p class="q-fig q-fig--t">' + tx('fromph') + '</p>';
    h += '<p>' + tx(v ? 'pv' : p ? 'pg' : 'pp') + '</p>';
    if (!v && !S.files.length) h += '<p class="q-note">' + tx('nophotos') + '</p>';
    if (p) h += '<p class="q-ex">' + tx('example') + '</p>';
    $('.q-price').innerHTML = h;
    if (p && anim) [].forEach.call(form.querySelectorAll('.q-fig b'), function (b, i) { roll(b, p[i]); });
    var day = new Date(Date.now() + 864e5), iso = day.getFullYear() + '-' + ('0' + (day.getMonth() + 1)).slice(-2) + '-' + ('0' + day.getDate()).slice(-2);
    $('.q-visit').innerHTML = v ? '<div class="q-pair">' + field('date', tx('day'), 'type="date" min="' + iso + '" value="' + S.date + '"', tx('dayhint')) + '</div>' + radios('slot', tx('slot'), opts(['d_morn', 'd_aft', 'd_either']), S.slot, 'q-row') : '';
    $('.q-next', steps[4]).textContent = tx(v ? 'askvisit' : 'sendfirm');
  }

  /* ---- moving between steps: the old one eases out (150ms), the new one eases in (280ms) from the side it came from ---- */
  function show(i, quiet, now) {
    var run = ++seq, fwd = i > at;
    if (quiet || now || i === at || form.hidden || still()) return swap(i, fwd, quiet, false);
    busy = true;
    steps[at].classList.add('q-out'); steps[at].classList.toggle('q-rev', !fwd);
    setTimeout(function () { if (run === seq) swap(i, fwd, false, true); }, 150);
  }
  function swap(i, fwd, quiet, anim) {
    var from = at, h0 = anim ? form.offsetHeight : 0;
    settle();
    at = i;
    if (i === 1) sizeStep();
    if (i === 2) detailStep();
    if (i === 4) priceStep(anim);
    steps.forEach(function (s, k) { s.hidden = k !== i; });
    form.setAttribute('data-at', i);
    [].forEach.call(form.querySelectorAll('.q-prog li'), function (li, k) {
      var b = li.firstChild;
      li.className = k < i ? 'done' : k === i ? 'now' : '';
      b.disabled = k >= i;
      if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    side(); save();
    if (anim) {
      steps[i].classList.add('q-pre'); steps[i].classList.toggle('q-rev', !fwd);
      if (!from) aside.classList.add('q-pre');
      grow(h0);
      steps[i].classList.remove('q-pre'); aside.classList.remove('q-pre');
      hT = setTimeout(settle, 380);
    }
    if (quiet) return;
    if (!(history.state && history.state.q === i)) history.pushState({ q: i }, '');
    var top = form.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .6) goTo(form);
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
    $('.q-sum', steps[3]).textContent = tx('again');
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
    if (at === 0) { if (!S.group) e.push(bad('group', tx('e_group'))); else if (!S.job) e.push(bad('job', tx('e_job'))); }
    if (at === 2) { if (S.job === 'regular' && !S.often) e.push(bad('often', tx('e_often'))); if (!S.side) e.push(bad('side', tx('e_side'))); }
    if (at === 3 && !/^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/.test(S.post)) e.push(bad('post', S.post ? tx('e_postbad') : tx('e_post')));
    if (at === 4) {
      var n = $('#q-name'), t = $('#q-phone'), m = $('#q-email');
      if (needsVisit()) { if (!S.date) e.push(bad('date', tx('e_day'))); else if (S.date < $('#q-date').min) e.push(bad('date', tx('e_dayearly'))); if (!S.slot) e.push(bad('slot', tx('e_slot'))); }
      if (!n.value.trim()) e.push(bad('name', tx('e_name')));
      if (/[^\d\s()+.-]/.test(t.value)) e.push(bad('phone', tx('e_phonechars')));
      else if (t.value.replace(/\D/g, '').length < 10) e.push(bad('phone', t.value ? tx('e_phoneshort') : tx('e_phone')));
      if (m.value && !/^\S+@\S+\.\S+$/.test(m.value)) e.push(bad('email', tx('e_email')));
    }
    var sum = $('.q-sum', steps[at]); sum.textContent = e.length > 1 ? tx('e_sum', { n: e.length }) : '';
    if (e.length) { e[0].focus(); return false; } return true;
  }
  function postcode() {
    var v = $('#q-post').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (v.length > 4) v = v.slice(0, -3) + ' ' + v.slice(-3);
    S.post = v; $('#q-post').value = v; var m = /^LL(\d+) \d/.exec(v), a = $('.q-area');
    a.textContent = !/ \d[A-Z]{2}$/.test(v) ? '' : m && +m[1] >= 54 && +m[1] <= 78 ? tx('inarea') : tx('outarea');
  }
  function drawThumbs() {
    var ul = $('.q-thumbs'); ul.innerHTML = '';
    S.files.forEach(function (f, i) {
      var li = d.createElement('li'), im = d.createElement('img'), b = d.createElement('button');
      im.src = f.url; im.alt = tx('photo', { n: i + 1 }); b.type = 'button'; b.textContent = tx('remove'); b.setAttribute('aria-label', tx('removen', { n: i + 1 }));
      b.addEventListener('click', function () { URL.revokeObjectURL(f.url); S.files.splice(i, 1); thumbs(); side(); $('#q-photos').focus(); });
      li.appendChild(im); li.appendChild(b); ul.appendChild(li);
    });
  }
  function thumbs() { ease(drawThumbs); }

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
    var t = e.target, pm = t.closest('.q-pm'), go = t.closest('[data-go]'), r;
    if (pm) { r = $('#q-size'); if (!r.disabled) { r.value = +r.value + +pm.getAttribute('data-d'); size(+r.value); } return; }
    if (busy) return;
    if (go) return show(+go.getAttribute('data-go'));
    if (t.closest('.q-back')) return show(at - 1);
    if (t.closest('.q-next') && t.closest('.q-next').type === 'button') { if (at === 3) postcode(); if (check()) show(at + 1); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    if (at < 4) { if (at === 3) postcode(); if (check()) show(at + 1); return; }
    if (!check()) return;
    if (navigator.onLine === false) { $('.q-sum', steps[4]).textContent = tx('offline'); return; }
    var b = $('.q-next', steps[4]), old = b.textContent;
    b.disabled = true; b.textContent = tx('sending');
    setTimeout(function () { b.disabled = false; b.textContent = old; done(); }, 900);
  });
  function done() {
    var v = needsVisit(), nm = ($('#q-name').value.trim().split(/\s+/)[0] || ''), p = d.createElement('div');
    settle();
    p.className = 'q-done';
    p.innerHTML = '<div class="q-dn"><h3 tabindex="-1">' + tx('thanks', { n: esc(nm) }) + '</h3><p>' + tx(v ? 'dv' : 'dp') + '</p><ol>' +
      (v ? ['l1', 'lv2', 'lv3'] : ['l1', 'lp2', 'lp3']).map(function (k) { return '<li>' + tx(k) + '</li>'; }).join('') + '</ol><p class="q-ex">' + tx('preview') + '</p><button type="button" class="btn q-again">' + tx('another') + '</button></div>';
    form.hidden = true; forget(); host.appendChild(p); goTo(p);
    requestAnimationFrame(function () { p.classList.add('on'); });
    $('h3', p).focus({ preventScroll: true });
    $('.q-again', p).addEventListener('click', function () {
      p.remove(); form.hidden = false;
      S.files.forEach(function (f) { URL.revokeObjectURL(f.url); });
      S = { group: '', job: '', area: 6, len: 8, unsure: false, tasks: [], often: '', grown: '', side: '', note: '', files: [], post: '', date: '', slot: '' };
      form.reset(); jobList(); drawThumbs(); $('.q-area').textContent = ''; show(0, false, true);
    });
  }

  /* a link elsewhere on the page can open the form with a service already chosen */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-q]'), k;
    if (!a) return;
    e.preventDefault();
    k = a.getAttribute('data-q'); if (k === 'hedge') k = 'maintenance';
    if (!form.hidden && GROUPS[k]) { setGroup(k); if (at) show(0, true); }
    goTo(host);
    setTimeout(function () { var h = $('.q-step:not([hidden]) h3'); if (h) h.focus({ preventScroll: true }); }, 60);
  });

  /* a link from another page can name the service (…?q=clearance#quote). It is in the address, so it also works in a
     new tab, where nothing has been stored yet. It is taken off the address once read, so a refresh keeps what they pick next. */
  function asked() {
    var u, k; try { u = new URL(location.href); k = u.searchParams.get('q'); } catch (x) { return ''; }
    if (k === null) return '';
    u.searchParams.delete('q'); try { history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (x) {}
    if (k === 'hedge') k = 'maintenance';
    return GROUPS[k] ? k : '';
  }

  var from = restore(), ask = asked();
  if (ask && S.group !== ask) {
    S.group = ask; S.job = GROUPS[ask].jobs.length === 1 ? GROUPS[ask].jobs[0] : ''; reset();
    $('input[name=group][value=' + ask + ']').checked = true; jobList(); from = 0;
  }
  live = true; show(from, true);
  if (!history.state) history.replaceState({ q: from }, '');
  host.classList.add('ready');
})();
