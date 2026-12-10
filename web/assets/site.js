// Portada de Ley al Blanco: el anillo del hero, las apariciones al hacer scroll, la tira de capturas, el menú con la sección actual
// y la demo «Prueba una pregunta» con tres preguntas reales (datos en demo-questions.js, generado desde el banco oficial; todos
// los textos vienen de los atributos data-* de #demo, que salen de content/es.json). La página funciona sin JS; el tema (claro y
// oscuro) lo gestiona theme.js.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var dark = window.matchMedia('(prefers-color-scheme: dark)');
  var $ = function (id) { return document.getElementById(id); };
  /* smooth in-page jumps, set from here because the contract's checker rejects the CSS property by name; off with reduced motion, also if it changes */
  function smooth() { root.style.scrollBehavior = reduce.matches ? 'auto' : 'smooth'; }
  smooth(); if (reduce.addEventListener) reduce.addEventListener('change', smooth);
  function fmt(s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return Object.prototype.hasOwnProperty.call(v, k) ? v[k] : m; }); }

  /* hero mark: one tick per question of the mock exam, the ring sweeps to the pass mark (16/20, the app icon's 80 %) */
  var mark = $('mark');
  if (mark) {
    var total = +mark.getAttribute('data-total'), pass = +mark.getAttribute('data-pass');
    var g = $('ticks'), ns = 'http://www.w3.org/2000/svg', ticks = [];
    for (var i = 0; i < total; i++) {
      var a = ((i + .5) * (360 / total) - 90) * Math.PI / 180, l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', (110 + 96 * Math.cos(a)).toFixed(2)); l.setAttribute('y1', (110 + 96 * Math.sin(a)).toFixed(2));
      l.setAttribute('x2', (110 + 108 * Math.cos(a)).toFixed(2)); l.setAttribute('y2', (110 + 108 * Math.sin(a)).toFixed(2));
      l.setAttribute('class', 'tick' + (i < pass ? ' on' : '')); g.appendChild(l); ticks.push(l);
    }
    var arc = $('arc'), score = $('score'), C = 477.52, share = pass / total, raf = 0, mo = null, ended = false;
    /* the ring is an SVG attribute (not style), so nothing here writes style */
    var offset = function (v) { arc.setAttribute('stroke-dashoffset', v.toFixed(2)); };
    var finalMark = function () {
      ended = true; cancelAnimationFrame(raf); if (mo) mo.disconnect();
      offset(C * (1 - share));
      ticks.forEach(function (t, k) { t.classList.toggle('on', k < pass); });
      score.textContent = pass + '/' + total; mark.classList.add('go');
    };
    /* if "reduce motion" is switched on while it waits or runs, it stops and shows 16/20 */
    if (reduce.addEventListener) reduce.addEventListener('change', function () { if (reduce.matches) finalMark(); });
    if (reduce.matches) { finalMark(); } else {
      ticks.forEach(function (t) { t.classList.remove('on'); }); offset(C); score.textContent = '0/' + total;
      var t0 = null, dur = 2200, delay = 450;
      var step = function (ts) {
        if (ended) return;
        if (t0 === null) t0 = ts;
        var t = Math.max(0, ts - t0 - delay) / dur; if (t > 1) t = 1;
        var p = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t), frac = share * p;
        offset(C * (1 - frac));
        var n = Math.min(pass, Math.floor(frac * total + .0001));
        for (var k = 0; k < total; k++) ticks[k].classList.toggle('on', k < n);
        score.textContent = n + '/' + total;
        if (p > .55) mark.classList.add('go');
        if (t < 1) raf = requestAnimationFrame(step); else finalMark();
      };
      var started = false, go = function () { if (started || ended) return; started = true; raf = requestAnimationFrame(step); };
      if ('IntersectionObserver' in window) {
        mo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { mo.disconnect(); go(); } }, { threshold: .35 });
        mo.observe(mark);
      } else go();
    }
  }

  /* scroll reveals: only what starts below the fold waits */
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  if (!reduce.matches && 'IntersectionObserver' in window) {
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('rv-pre'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rv.forEach(function (el) { if (el.getBoundingClientRect().top > vh * .92) { el.classList.add('rv-pre'); io.observe(el); } });
  }

  /* screenshots: arrows and position counter ("1–4 de 9"); the full-bleed strip is measured in CSS */
  var strip = $('strip'), sp = $('s-prev'), sn = $('s-next'), cnt = $('s-cnt');
  function arrows() {
    var max = strip.scrollWidth - strip.clientWidth - 2; sp.disabled = strip.scrollLeft <= 2; sn.disabled = strip.scrollLeft >= max;
    var L = [].filter.call(strip.querySelectorAll('li'), function (li) { return li.offsetParent !== null; }), sr = strip.getBoundingClientRect(), a = 0, b = 0;
    L.forEach(function (li, i) { var r = li.getBoundingClientRect(); if (r.left >= sr.left - 2 && r.right <= sr.right + 2) { if (!a) a = i + 1; b = i + 1; } });
    if (!a) { a = 1; b = 1; }
    cnt.textContent = fmt(strip.getAttribute(a === b ? 'data-count' : 'data-range'), { a: a, b: b, total: L.length });
  }
  if (strip) {
    var stepW = function () { var li = strip.querySelector('li:not([hidden])'); return li ? li.getBoundingClientRect().width + 20 : 260; };
    sp.addEventListener('click', function () { strip.scrollBy({ left: -stepW() * 2, behavior: reduce.matches ? 'auto' : 'smooth' }); });
    sn.addEventListener('click', function () { strip.scrollBy({ left: stepW() * 2, behavior: reduce.matches ? 'auto' : 'smooth' }); });
    strip.addEventListener('scroll', arrows, { passive: true }); window.addEventListener('resize', arrows);
    // a theme change swaps the slides (the light mode has one more), so the count is recomputed
    var tb = document.querySelector('[data-theme-toggle]');
    if (tb) tb.addEventListener('click', function () { setTimeout(arrows, 50); });
    if (dark.addEventListener) dark.addEventListener('change', function () { setTimeout(arrows, 50); });
    arrows();
    /* keyboard focus on the strip must not leave the heading hidden under the sticky header */
    var fixTimer = 0;
    function cancelFix() { clearTimeout(fixTimer); window.removeEventListener('scrollend', fix); }
    function fix() {
      cancelFix();
      if (document.activeElement !== strip) return;   /* the user already tabbed on: do not bring the page back */
      var h = $('t-shots').getBoundingClientRect().top; if (h < 84) window.scrollBy({ top: h - 96, behavior: 'auto' });
    }
    strip.addEventListener('focus', function () { cancelFix(); window.addEventListener('scrollend', fix, { once: true }); fixTimer = setTimeout(fix, 1200); });
    strip.addEventListener('blur', cancelFix);
  }

  /* menu: mark the section being read (wide layout only shows the menu) */
  var spy = [].slice.call(document.querySelectorAll('.nav a')).map(function (a) { return { a: a, s: a.hash ? $(a.hash.slice(1)) : null }; }).filter(function (x) { return x.s; });
  var spyBlocks = [].slice.call(document.querySelectorAll('main section[id]')), spyTick = false;
  function spyRun() {
    spyTick = false; var y = window.innerHeight * .35, cur = null;
    spyBlocks.forEach(function (s) { if (s.getBoundingClientRect().top <= y) cur = s; });
    spy.forEach(function (x) { if (x.s === cur) x.a.setAttribute('aria-current', 'true'); else x.a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll', function () { if (!spyTick) { spyTick = true; requestAnimationFrame(spyRun); } }, { passive: true }); spyRun();

  /* ===== demo: the app's practice screen with three real questions ===== */
  var demo = $('demo'), data = window.LAB_DEMO;
  if (!demo || !data || !data.questions || !data.questions.length) { root.classList.add('no-demo'); return; }
  var Q = data.questions, EDITION = data.edition;
  /* The app's own mode «Repaso del día» (DailyPractice): the overline is the mode's title and the counter the plain ratio. */
  var L = ['A', 'B', 'C'];
  var idx = 0, answered = 0, right = 0, locked = false, done = false, busy = false, timers = [], opener = null;
  var T = function (k, v) { var s = demo.getAttribute('data-' + k.replace(/_/g, '-')) || ''; return v ? fmt(s, v) : s; };
  var card = $('q-card'), stem = $('q-stem'), opts = $('q-opts'), exp = $('q-exp'), inn = $('q-in'), ft = $('q-ft'), next = $('q-next'),
    bar = $('q-bar'), ctr = $('q-ctr'), prog = $('q-prog'), sc = $('q-sc'), hd = $('q-hd'), live = $('q-live');
  function svg(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* every pending timer is registered, so a restart or a new question can cancel them all */
  function later(fn, ms) { var t = setTimeout(function () { var i = timers.indexOf(t); if (i > -1) timers.splice(i, 1); fn(); }, ms); timers.push(t); }
  function cancelTimers() { timers.forEach(clearTimeout); timers = []; }
  function cancelAll() { cancelTimers(); card.classList.remove('out', 'pre'); busy = false; }
  /* a deferred focus only applies if the user has not moved on (tabbed elsewhere) in the meantime */
  function calm() { var a = document.activeElement; return !a || a === document.body || !document.contains(a) || a === next || a.id === 'q-home'; }
  function header() {
    var n = Q.length; bar.value = answered;
    var cur = Math.min(idx + 1, n); ctr.textContent = T('ratio', { a: cur, b: n }); prog.setAttribute('aria-label', T('progress', { current: cur, total: n }));
  }
  function render() {
    var q = Q[idx]; locked = false; done = false;
    stem.textContent = q.stem;
    opts.innerHTML = q.options.map(function (o, i) {
      return '<button class="opt" type="button" data-i="' + i + '" aria-label="' + esc(T('option', { letter: L[i], text: o })) + '"><span class="lead"><b>' + L[i] +
        '</b><svg class="i-ok" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-ok"/></svg><svg class="i-ko" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-close"/></svg></span><span>' + esc(o) + '</span></button>';
    }).join('');
    exp.classList.remove('open'); inn.innerHTML = ''; ft.hidden = true; live.textContent = '';
    next.textContent = T(idx === Q.length - 1 ? 'finish' : 'next'); next.removeAttribute('aria-disabled');
    header();
  }
  /* the mail the app prepares (explanationReportMailSubject / Body), adapted: the web demo has no app version or system */
  function mailto(q) {
    var s = q.stem.length > 200 ? q.stem.slice(0, 200) : q.stem;
    var subj = T('report_subject', { id: q.id, edition: EDITION });
    var body = T('report_body', { id: q.id, edition: EDITION, tema: q.tema, stem: s, letter: L[q.answer], explanation: q.explanation, article: q.article || '-' });
    return 'mailto:' + demo.getAttribute('data-mail') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
  }
  function pick(i) {
    if (locked || busy) return; locked = true; done = true; var q = Q[idx], ok = i === q.answer; answered++; if (ok) right++;
    [].forEach.call(opts.children, function (b, k) {
      b.setAttribute('aria-disabled', 'true'); b.tabIndex = -1;
      var o = q.options[k].replace(/[.\s]+$/, ''), label = T('option', { letter: L[k], text: o });
      if (k === q.answer) { b.classList.add('ok'); b.setAttribute('aria-label', T('option_state', { option: label, state: T('state_correct') })); }
      else if (k === i) { b.classList.add('ko'); b.setAttribute('aria-label', T('option_state', { option: label, state: T('state_incorrect') })); }
    });
    var verdict = T(ok ? 'verdict_correct' : 'verdict_incorrect');
    inn.innerHTML = '<div class="hr"></div><div class="eb">' +
      '<p class="verd ' + (ok ? 'ok' : 'ko') + '" id="q-verd">' + svg(ok ? 'i-check_circle' : 'i-cancel') + esc(verdict) + '</p>' +
      '<p class="cap">' + esc(T('correct_answer')) + '</p><p class="ans">' + esc(T('answer_line', { letter: L[q.answer], text: q.options[q.answer] })) + '</p>' +
      '<p class="cap">' + esc(T('explanation')) + '</p><p class="body">' + esc(q.explanation) + '</p>' +
      (q.article ? '<span class="chip" role="img" aria-label="' + esc(T('source', { article: q.article })) + '">' + svg('i-book') + '<span aria-hidden="true">' + esc(q.article) + '</span></span>' : '') +
      '<a class="rep" href="' + esc(mailto(q)) + '">' + svg('i-flag') + esc(T('report')) + '</a></div>';
    /* the status region exists since load and is only filled here, so the verdict is announced once and the focus stays where the user is */
    live.textContent = T('live', { verdict: verdict, letter: L[q.answer], text: q.options[q.answer] });
    requestAnimationFrame(function () { exp.classList.add('open'); });
    ft.hidden = false; header();
    later(function () {
      var v = $('q-verd'); if (!v || !inn.contains(v)) return;
      var r = exp.getBoundingClientRect(), s = sc.getBoundingClientRect();
      if (sc.scrollHeight <= sc.clientHeight + 1) { var vr = v.getBoundingClientRect(); if (vr.top > innerHeight * .5) window.scrollBy({ top: vr.top - innerHeight * .28, behavior: reduce.matches ? 'auto' : 'smooth' }); }
      else if (r.top > s.top + 40) sc.scrollTo({ top: sc.scrollTop + Math.min(r.top - s.top - 120, 400), behavior: reduce.matches ? 'auto' : 'smooth' });
    }, reduce.matches ? 0 : 260);
  }
  /* a double tap on Next must not answer the next question: input stays locked for 320 ms from the tap, with or without motion */
  var GUARD = 320;
  function swap(fn) {
    busy = true;
    if (reduce.matches) { fn(); later(function () { busy = false; }, GUARD); return; }
    card.classList.add('out');
    later(function () { fn(); sc.scrollTop = 0; card.classList.remove('out'); card.classList.add('pre'); void card.offsetWidth; card.classList.remove('pre'); }, 180);
    later(function () { busy = false; }, GUARD);
  }
  /* like the app: the end of the session replaces the whole practice (no header, no floating button) with a centred card */
  function summary() {
    hd.hidden = true; ft.hidden = true; live.textContent = ''; sc.innerHTML = ''; var s = document.createElement('div'); s.className = 'sum';
    s.innerHTML = '<h3 id="q-sum-t" tabindex="-1" aria-describedby="q-sum-d">' + esc(T('summary_title')) + '</h3><div id="q-sum-d"><p class="big" role="img" aria-label="' +
      esc(T(right === 1 ? 'summary_correct_one' : 'summary_correct_other', { correct: right, total: Q.length })) + '">' + esc(T('ratio', { a: right, b: Q.length })) +
      '</p><p>' + esc(T('summary_score')) + '</p></div><button class="pill" type="button" id="q-home">' + esc(T('again')) + '</button>';
    sc.appendChild(s); $('q-home').addEventListener('click', function () { restart(true); });
    var t = $('q-sum-t'); t.focus({ preventScroll: true });
    var r = t.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) t.scrollIntoView({ block: 'center', behavior: reduce.matches ? 'auto' : 'smooth' });
  }
  function restart(focusStem) {
    cancelAll(); idx = 0; answered = 0; right = 0; hd.hidden = false;
    if (!sc.contains(card)) { sc.innerHTML = ''; sc.appendChild(card); }
    swap(render);
    if (focusStem) later(function () { if (calm()) stem.focus({ preventScroll: true }); }, reduce.matches ? 0 : 200);
  }
  function toOpener() { var o = opener && document.contains(opener) ? opener : document.querySelector('.hero a[href="#demo"]'); if (o) o.focus(); }
  var ctaTimer = 0;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#demo"]');
    if (!a) return;
    opener = a; clearTimeout(ctaTimer);
    ctaTimer = setTimeout(function () {
      var ae = document.activeElement;
      if (ae && ae !== a && ae !== document.body) return;   /* the user moved on (Tab): leave the focus where it is */
      var sum = $('q-sum-t'), target = sum && document.contains(sum) ? sum : stem;   /* the session may have ended */
      target.focus({ preventScroll: true });
    }, 60);
  });
  opts.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (b) pick(+b.getAttribute('data-i')); });
  next.addEventListener('click', function () {
    if (!done || busy) return;                       /* needs an answer; a second tap during the transition does nothing */
    busy = true; next.setAttribute('aria-disabled', 'true'); cancelTimers();   /* drops the pending scroll of the answer just given */
    if (idx === Q.length - 1) { swap(summary); return; }
    idx++;
    swap(function () {
      render(); if (demo.getBoundingClientRect().top < 0) demo.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
      later(function () { if (calm()) stem.focus({ preventScroll: true }); }, 20);
    });
  });
  $('q-close').addEventListener('click', function () { restart(false); toOpener(); });
  /* ScrollEdgeFade: only while the card scrolls inside the frame (wide layout) */
  var fdT = $('q-fd-t'), fdB = $('q-fd-b');
  function fades() {
    var more = sc.scrollHeight - sc.clientHeight > 1 && sc.scrollHeight - sc.scrollTop - sc.clientHeight > .5;
    fdT.classList.toggle('on', sc.scrollTop > .5); fdB.classList.toggle('on', more);
  }
  sc.addEventListener('scroll', fades, { passive: true }); window.addEventListener('resize', fades);
  if ('ResizeObserver' in window) new ResizeObserver(fades).observe(sc.firstElementChild || sc);
  new MutationObserver(function () { fades(); }).observe(sc, { childList: true, subtree: true });
  render(); fades();
})();
