(function () {
  var items = [];

  function all(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  function add(get, set, en) { items.push({ set: set, ru: get(), en: en }); }
  function txt(el, en) {
    add(function () { return el.textContent; }, function (v) { el.textContent = v; }, en);
  }
  function htm(el, en) {
    add(function () { return el.innerHTML; }, function (v) { el.innerHTML = v; }, en);
  }
  function tail(el, en) {
    var n = el.lastChild;
    add(function () { return n.nodeValue; }, function (v) { n.nodeValue = v; }, en);
  }
  function attr(el, name, en) {
    add(function () { return el.getAttribute(name); }, function (v) { el.setAttribute(name, v); }, en);
  }

  var nav = document.querySelector('header.top nav');
  nav.style.alignItems = 'center';
  var css = document.createElement('style');
  css.textContent =
    '.lang{font:inherit;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);' +
    'background:none;border:1px solid var(--line);padding:3px 11px;cursor:pointer}' +
    '.lang:hover,.lang:focus-visible{color:var(--acid);border-color:var(--acid)}';
  document.head.appendChild(css);
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'lang';
  nav.appendChild(button);

  all('header.top nav a').forEach(function (a, i) {
    txt(a, ['work', 'stack', 'about', 'contact'][i]);
  });
  attr(nav, 'aria-label', 'Sections');
  tail(document.querySelector('.brand'), 'Maximo Druchko');
  attr(document.querySelector('.avatar'), 'alt', 'Maximo Druchko avatar');
  attr(document.querySelector('meta[name="description"]'), 'content', 'Maximo Druchko: backend and frontend development.');
  add(function () { return document.title; }, function (v) { document.title = v; }, 'Maximo Druchko — portfolio');

  htm(document.querySelector('.hero h1'), 'Backend, <span class="acid">frontend</span>,<br>no compromises.');
  txt(document.querySelector('.hero p'), 'I design APIs and databases, build interfaces on top of them and take it all to production. Fewer layers, more results.');
  txt(document.querySelector('.pill'), '@maxemysius on X');

  all('.label').forEach(function (el, i) {
    tail(el, [' — work', ' — stack', ' — about', ' — contact'][i]);
  });

  var projects = [
    { h: 'Order tracking service for a delivery company',
      k: 'Backend · API · PostgreSQL',
      t: 'Replaced a spreadsheet in a messenger with a REST API and queues. One request instead of seven manual steps, a change history and an export for accounting.',
      m: '0.2 s', c: 'order list response time, down from 4 seconds' },
    { h: 'Monitoring dashboard for a coffee shop chain',
      k: 'Frontend · React · WebSocket',
      t: 'Sales, stock and the kitchen queue update without a reload. Tables with thousands of rows run without stutter.',
      m: '38 ms', c: 'from the till to the kitchen screen' },
    { h: 'Supplier price list import',
      k: 'Backend · background jobs',
      t: 'CSV and Excel files from twenty suppliers are brought to one schema. Row errors go into a report instead of killing the whole import.',
      m: '20', c: 'supplier formats in one schema' }
  ];
  all('.project').forEach(function (el, i) {
    var p = projects[i];
    txt(el.querySelector('h3'), p.h);
    txt(el.querySelector('.kind'), p.k);
    txt(el.querySelector('p:not(.kind)'), p.t);
    txt(el.querySelector('.metric'), p.m);
    txt(el.querySelector('.metric-label'), p.c);
  });

  var stack = [
    ['Backend', 'Python, FastAPI, Django, Node.js, task queues, REST and GraphQL.'],
    ['Data', 'PostgreSQL, Redis, migrations, indexes, schemas built for real load.'],
    ['Frontend', 'TypeScript, React, state and forms, WebSocket, accessibility.'],
    ['Infra', 'Docker, GitHub Actions, VPS deploys, logs and error monitoring.']
  ];
  all('.stack-grid > div').forEach(function (el, i) {
    txt(el.querySelector('h4'), stack[i][0]);
    txt(el.querySelector('p'), stack[i][1]);
  });

  var about = [
    "I don't trust code I haven't seen under load. Every line goes through production until someone knocks it over at three in the morning. That's when you learn what was actually written.",
    "Backend and frontend are one system to me: no screen loads faster than the slowest query beneath it. So I design the schema, write the API and draw the interface on top of it myself. I put no one else's layers in between.",
    "I don't spread code over five layers for the sake of looks. One module is enough until it stops fitting in my head. My tests fail for a reason and never lie about being green.",
    'I work on what makes the product better. In my view, everything else is noise.'
  ];
  all('.about > div p').forEach(function (el, i) { txt(el, about[i]); });

  txt(document.querySelector('.contact .note'), 'Message me on X.');
  txt(document.querySelector('footer.end .wrap span'), 'Maximo Druchko');

  function apply(lang) {
    items.forEach(function (it) { it.set(lang === 'en' ? it.en : it.ru); });
    document.documentElement.lang = lang;
    button.textContent = lang === 'en' ? 'RU' : 'EN';
    button.setAttribute('aria-label', lang === 'en' ? 'Переключить на русский' : 'Switch to English');
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var q = /[?&]lang=(ru|en)/.exec(location.search);
  var lang = q ? q[1] : (saved === 'ru' || saved === 'en') ? saved
    : ((navigator.language || '').slice(0, 2) === 'ru' ? 'ru' : 'en');
  apply(lang);

  button.addEventListener('click', function () {
    lang = lang === 'en' ? 'ru' : 'en';
    apply(lang);
    try { localStorage.setItem('lang', lang); } catch (e) {}
  });
})();
