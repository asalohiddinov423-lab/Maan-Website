/* MAAN: menyu, til va kalkulyator */
(function () {
  'use strict';
  var M = window.MAAN || {};
  var CFG = window.MAAN_CONFIG || {};
  var T = M.t || {};
  var LANG = M.lang || 'ru';
  var UNIT = { ru: 'см', uz: 'sm' }[LANG] || 'см';
  var CUR = { ru: 'сум', uz: 'so‘m' }[LANG] || 'сум';
  var LOCALE = { ru: 'ru-RU', uz: 'uz-UZ' }[LANG] || 'ru-RU';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function track(name, params) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); } catch (e) {}
    try { if (window.ym) window.ym(106367104, 'reachGoal', name); } catch (e) {}
  }

  /* ---------- menyu, til, qo'ng'iroq ---------- */
  var burger = $('.hdr__burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('#nav a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); });
    });
  }
  $$('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () { track('call_click'); });
  });
  $$('a[data-tg]').forEach(function (a) {
    a.addEventListener('click', function () { track('telegram_click'); });
  });
  $$('a[data-route]').forEach(function (a) {
    a.addEventListener('click', function () { track('route_click'); });
  });

  /* ---------- sarlavha: pastga tushganda qoraymaydi -> to'q ---------- */
  var hdr = $('.hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('is-solid', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- bo'limlar sekin paydo bo'ladi ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && rv.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- xizmatlar ro'yxati: ustiga borganda rasm almashadi ---------- */
  var panel = $$('.srvimg img');
  if (panel.length) {
    var rows = $$('.srv[data-img]');
    var showSvc = function (name) {
      panel.forEach(function (im) { im.classList.toggle('on', im.getAttribute('data-name') === name); });
      rows.forEach(function (r) { r.classList.toggle('on', r.getAttribute('data-img') === name); });
    };
    rows.forEach(function (r) {
      var n = r.getAttribute('data-img');
      r.addEventListener('mouseenter', function () { showSvc(n); });
      r.addEventListener('focus', function () { showSvc(n); });
    });
  }

  /* ---------- bajarilgan ishlar: bo'limlar va katta ko'rish ---------- */
  var works = $('#works');
  if (works) {
    var PAGE = 16;
    var lis = $$('#wlist li', works);
    var empty = $('.wempty', works), moreBox = $('.wmore', works), moreBtn = $('button', moreBox);
    var fS = $$('.wf--s button', works), fT = $$('.wf--t button', works);
    var sel = { s: '', t: '' }, limit = PAGE, matched = [];
    var cnt = function (b, key, other) {
      var v = b.getAttribute('data-v'), n = 0;
      lis.forEach(function (li) { if ((!v || li.getAttribute('data-' + key) === v) && (!other.val || li.getAttribute('data-' + other.key) === other.val)) n++; });
      return n;
    };
    var apply = function () {
      var shown = 0, total = 0;
      matched = [];
      lis.forEach(function (li) {
        var ok = (!sel.s || li.getAttribute('data-s') === sel.s) && (!sel.t || li.getAttribute('data-t') === sel.t);
        if (ok) { total++; matched.push($('.wph', li)); }
        var vis = ok && shown < limit;
        if (vis) shown++;
        li.hidden = !vis;
      });
      [[fS, 's', { key: 't', val: sel.t }], [fT, 't', { key: 's', val: sel.s }]].forEach(function (g) {
        g[0].forEach(function (b) {
          var n = cnt(b, g[1], g[2]);
          $('sup', b).textContent = n;
          b.disabled = n === 0 && b.getAttribute('data-v') !== sel[g[1]];
          b.setAttribute('aria-pressed', b.getAttribute('data-v') === sel[g[1]] ? 'true' : 'false');
        });
      });
      empty.hidden = total > 0;
      moreBox.hidden = total <= shown;
      moreBtn.textContent = works.getAttribute('data-more') + ' (' + (total - shown) + ')';
    };
    [[fS, 's'], [fT, 't']].forEach(function (g) {
      g[0].forEach(function (b) {
        b.addEventListener('click', function () {
          sel[g[1]] = b.getAttribute('data-v');
          limit = PAGE;
          apply();
          track('works_filter', { key: g[1], v: sel[g[1]] });
        });
      });
    });
    moreBtn.addEventListener('click', function () { limit += PAGE; apply(); });
    apply();

    var lb, lbImg, lbCap, lbNum, lbBtn, list = [], cur = 0, opener = null;
    var arrow = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var buildLb = function () {
      lb = document.createElement('div');
      lb.className = 'lb';
      lb.hidden = true;
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<button type="button" class="lb__btn lb__x" aria-label="' + esc(works.getAttribute('data-l-close')) + '">' + arrow('<path d="M6 6l12 12M18 6 6 18"/>') + '</button>' +
        '<button type="button" class="lb__btn lb__p" aria-label="' + esc(works.getAttribute('data-l-prev')) + '">' + arrow('<path d="M15 5l-7 7 7 7"/>') + '</button>' +
        '<img class="lb__img" alt="">' +
        '<div class="lb__bar"><b></b><span></span></div>' +
        '<button type="button" class="lb__btn lb__n" aria-label="' + esc(works.getAttribute('data-l-next')) + '">' + arrow('<path d="M9 5l7 7-7 7"/>') + '</button>';
      document.body.appendChild(lb);
      lbImg = $('.lb__img', lb); lbCap = $('.lb__bar b', lb); lbNum = $('.lb__bar span', lb); lbBtn = $('.lb__x', lb);
      lb.addEventListener('click', function (e) {
        if (e.target.closest('.lb__x') || e.target === lb) close();
        else if (e.target.closest('.lb__p')) step(-1);
        else if (e.target.closest('.lb__n')) step(1);
      });
      var x0 = null;
      lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, { passive: true });
    };
    var show = function (i) {
      cur = (i + list.length) % list.length;
      var b = list[cur];
      lbImg.src = b.getAttribute('data-full');
      lbImg.alt = $('img', b).alt;
      lbCap.textContent = b.getAttribute('data-cap') || '';
      lbNum.textContent = (cur + 1) + ' / ' + list.length;
      [1, -1].forEach(function (d) { var n = list[(cur + d + list.length) % list.length]; if (n) new Image().src = n.getAttribute('data-full'); });
    };
    var step = function (d) { show(cur + d); };
    var onKey = function (e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    var close = function () {
      if (!lb || lb.hidden) return;
      lb.hidden = true;
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if (opener) opener.focus();
    };
    works.addEventListener('click', function (e) {
      var b = e.target.closest('.wph');
      if (!b) return;
      if (!lb) buildLb();
      opener = b;
      list = matched.slice();
      show(list.indexOf(b));
      lb.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      document.addEventListener('keydown', onKey);
      lbBtn.focus();
      track('works_open');
    });
  }

  /* ---------- so'rov formasi (Telegramga yuboriladi) ---------- */
  var LT = M.lead || {};
  function leadHtml(source, o) {
    o = o || {};
    return '<form class="lead" data-lead data-source="' + source + '" novalidate>' +
      (o.head ? '<h3>' + esc(LT.h) + '</h3><p class="lead__p">' + esc(LT.p) + '</p>' : '') +
      '<div class="lead__row">' +
      '<label class="field"><span>' + esc(LT.name) + '</span><input name="name" autocomplete="name" maxlength="80" required></label>' +
      '<label class="field"><span>' + esc(LT.phone) + '</span><input name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="+998 90 123 45 67" maxlength="30" data-phone required></label></div>' +
      (o.comment ? '<label class="field"><span>' + esc(LT.comment) + '</span><input name="comment" maxlength="300"></label>' : '') +
      '<input class="lead__hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="lead__act"><button class="btn btn--yellow" type="submit">' + esc(LT.send) + '</button><p class="lead__msg" role="status" aria-live="polite"></p></div></form>';
  }
  // Telefon faqat O'zbekiston formatida: +998 90 123 45 67 (qo'lda yozilgan, qo'yilgan yoki avtoto'ldirilgan raqam ham shu ko'rinishga keladi)
  var P0 = '+998 ';
  function localDigits(v) {
    v = String(v);
    var d = v.replace(/\D/g, '');
    if (/^\s*\+\s*998/.test(v)) d = d.slice(3);
    if (d.length > 9 && d.indexOf('998') === 0) d = d.slice(3);
    return d.slice(0, 9);
  }
  function fmtPhone(d) {
    return P0 + [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ');
  }
  function phoneOk(v) { return /^[2-9]\d{8}$/.test(localDigits(v)); }
  function caretAt(fmt, n) { // n-raqamdan keyingi o'rin
    var pos = P0.length, seen = 0;
    while (pos < fmt.length && seen < n) { if (/\d/.test(fmt.charAt(pos))) seen++; pos++; }
    return pos;
  }
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t.matches || !t.matches('input[data-phone]')) return;
    var raw = t.value, pos = t.selectionStart == null ? raw.length : t.selectionStart;
    var d = localDigits(raw), left = pos <= P0.length ? 0 : localDigits(raw.slice(0, pos)).length;
    t.value = d || document.activeElement === t ? fmtPhone(d) : '';
    try { var c = pos >= raw.length ? t.value.length : caretAt(t.value, left); t.setSelectionRange(c, c); } catch (x) {}
  });
  document.addEventListener('focusin', function (e) {
    var t = e.target;
    if (t.matches && t.matches('input[data-phone]') && !t.value) { t.value = P0; setTimeout(function () { try { t.setSelectionRange(P0.length, P0.length); } catch (x) {} }, 0); }
  });
  document.addEventListener('focusout', function (e) {
    var t = e.target;
    if (t.matches && t.matches('input[data-phone]') && !localDigits(t.value)) t.value = '';
  });
  document.addEventListener('keydown', function (e) { // "+998 " qismini o'chirib bo'lmaydi
    var t = e.target;
    if (!t.matches || !t.matches('input[data-phone]')) return;
    if (e.key === 'Backspace' && t.selectionStart === t.selectionEnd && t.selectionStart <= P0.length) e.preventDefault();
  });

  function sendLead(f) {
    var msg = $('.lead__msg', f), btn = $('button[type=submit]', f);
    var name = f.elements.name.value.trim(), phone = f.elements.phone.value.trim();
    function say(t, bad) { msg.textContent = t; msg.setAttribute('data-s', bad ? 'err' : ''); }
    if (name.length < 2) { say(LT.errName, true); f.elements.name.focus(); return; }
    if (!phoneOk(phone)) { say(LT.errPhone, true); f.elements.phone.focus(); return; }
    var source = f.getAttribute('data-source');
    var payload = {
      name: name, phone: phone, comment: f.elements.comment ? f.elements.comment.value.trim() : '',
      website: f.elements.website.value, source: source, lang: LANG, page: location.href.split('#')[0],
      calc: source === 'calc' ? calcData() : null,
    };
    btn.disabled = true; say(LT.sending, false);
    fetch(CFG.leadUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
      .catch(function () { return false; })
      .then(function (ok) {
        if (!ok) { btn.disabled = false; say(LT.errSend, true); return; }
        f.outerHTML = '<div class="lead lead--ok" role="status"><h3>' + esc(LT.okTitle) + '</h3><p class="lead__p">' + esc(LT.okText) + '</p></div>';
        track('lead_sent', { source: source });
      });
  }
  document.addEventListener('submit', function (e) {
    var f = e.target.closest ? e.target.closest('form[data-lead]') : null;
    if (!f) return;
    e.preventDefault();
    sendLead(f);
  });
  if (CFG.leadUrl) $$('[data-lead-mount]').forEach(function (m) { m.innerHTML = leadHtml('contact', { head: true, comment: true }); });

  /* ---------- kalkulyator ---------- */
  var S = { step: 1, service: null, type: null, w: 200, h: 60, qty: 1, text: '', lh: 0, font: 'arial', install: 'yes', design: 'need', speed: 'normal', city: 'tash', region: '', done: false };
  var dlg, paneEl, asideEl, stepEl, barEl, backBtn, nextBtn;

  // Hajmli harflar: turlar ro'yxati tartibiga mos uslublar (CSS: .lt--<nom>)
  var LSTYLE = ['front', 'side', 'rgb', 'infinity', 'vol', 'halo', 'led', 'pvc', 'film', 'retro', 'contour', 'pseudo'];
  var SAMPLE = 'MAAN';
  // Shriftlar: o'lchamlar assets/js/letterfonts.js da (haqiqiy shrift fayllaridan), ko'rinish uchun css
  var LFONTS = [
    { id: 'arial', name: 'Arial Black', css: "'Arial Black','Archivo Black',Arial,sans-serif", w: 400 },
    { id: 'montser', name: 'Montserrat', css: "'Montserrat',sans-serif", w: 800 },
    { id: 'roboto', name: 'Roboto', css: "'Roboto',Arial,sans-serif", w: 900 },
    { id: 'impact', name: 'Impact', css: "Impact,'Anton',sans-serif", w: 400 },
    { id: 'gothic', name: 'Century Gothic', css: "'Century Gothic','Poppins',sans-serif", w: 700 },
  ];
  var cvx, assetsLoaded = false;

  function svcBySlug(slug) { return (M.services || []).filter(function (s) { return s.slug === slug; })[0]; }
  function isLetters() { return S.service === 'letters'; }
  function area() { return Math.max(0, (S.w * S.h) / 10000); }
  function letterCount() { var m = S.text.match(/[\p{L}\p{N}]/gu); return m ? m.length : 0; }
  function fontById(id) { return LFONTS.filter(function (f) { return f.id === id; })[0] || LFONTS[0]; }
  function fontMetrics() { var F = window.MAAN_FONTS; return F && F[S.font]; }
  // Yozuv uzunligi, bosh harf balandligi birligida (1 = harf balandligi): harflar kengligi + kerning - chetlardagi bo'shliq
  function wordRatio(txt) {
    var F = fontMetrics(), chars = Array.from(txt);
    if (F && chars.length) {
      var sum = 0, i, g, k;
      for (i = 0; i < chars.length; i++) {
        g = F.ch[chars[i]] || F.ch.o;
        sum += g[0];
        if (i) { k = F.k[chars[i - 1] + chars[i]]; if (k) sum += k; }
      }
      sum -= (F.ch[chars[0]] || F.ch.o)[1] + (F.ch[chars[chars.length - 1]] || F.ch.o)[2];
      return Math.max(0, sum) / 1000;
    }
    try { // o'lchamlar fayli hali yuklanmagan bo'lsa
      cvx = cvx || document.createElement('canvas').getContext('2d');
      cvx.font = '800 100px Onest, system-ui, sans-serif';
      var cap = cvx.measureText('H').actualBoundingBoxAscent || 70;
      return cvx.measureText(txt).width / cap;
    } catch (e) { return chars.length * 0.85; }
  }
  // Ko'rinish uchun: so'zning em dagi kengligi
  function emWidth(txt) {
    var F = fontMetrics(), chars = Array.from(txt);
    if (!F) return Math.max(chars.length, 1) * 0.7;
    var sum = 0;
    chars.forEach(function (c) { sum += (F.ch[c] || F.ch.o)[0]; });
    return Math.max(sum / 1000 * F.e, 0.5) + 0.25;
  }
  function syncLetters() {
    var n = letterCount();
    S.h = S.lh;
    S.qty = Math.max(1, n);
    S.w = n && S.lh > 0 ? Math.round(wordRatio(S.text.trim()) * S.lh) : 0;
  }
  function loadAssets() {
    if (assetsLoaded) return;
    assetsLoaded = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@800&family=Roboto:wght@900&family=Archivo+Black&family=Anton&family=Poppins:wght@700&display=swap';
    document.head.appendChild(l);
    var s = document.createElement('script');
    s.src = (M.base || '/') + 'assets/js/letterfonts.js';
    s.onload = function () { if (dlg && dlg.open && !S.done && isLetters()) { syncLetters(); render(true); } };
    document.head.appendChild(s);
  }
  function setService(slug) {
    var was = S.service;
    S.service = slug;
    if (was !== slug) { S.type = svcBySlug(slug).types[0]; }
    if (isLetters()) { syncLetters(); S.fromLetters = true; }
    else if (S.fromLetters) { S.w = 200; S.h = 60; S.qty = 1; S.fromLetters = false; }
  }
  function fitFs(word, width, max) { return Math.max(10, Math.min(max, Math.floor(width / emWidth(word)))); }
  function ltFont() { var f = fontById(S.font); return 'font-family:' + f.css + ';font-weight:' + f.w + ';font-synthesis:none;'; }
  function ltWord() { return S.text.trim() || SAMPLE; }
  function fmtNum(n, d) { return n.toLocaleString(LOCALE, { maximumFractionDigits: d == null ? 2 : d }); }

  // Narx faqat assets/config.js da pricing to'ldirilgan bo'lsa chiqadi.
  // byType: variantlar tartibi bo'yicha (m² narxi); min: eng kam summa.
  function estimate() {
    var p = (CFG.pricing || {})[S.service], s = svcBySlug(S.service);
    if (!p || !s) return null;
    var idx = s.types.indexOf(S.type);
    var per = (p.byType && idx > -1 && p.byType[idx]) || p.perM2;
    if (!per) return null;
    var ex = CFG.extras || {};
    var v = Math.max(area() * per, p.min || 0) * (isLetters() ? 1 : S.qty);
    var mult = 1 + (S.install === 'yes' ? ex.installPct || 0 : 0) + (S.speed === 'fast' ? ex.fastPct || 0 : 0);
    v = v * mult + (S.design === 'need' ? ex.designFlat || 0 : 0);
    return Math.round(v / 1000) * 1000;
  }

  function buildDialog() {
    dlg = document.createElement('dialog');
    dlg.className = 'calc';
    dlg.setAttribute('aria-labelledby', 'calc-title');
    dlg.innerHTML =
      '<div class="calc__top"><span class="calc__title" id="calc-title">' + esc(T.title) + '</span><span class="calc__step" id="calc-step"></span>' +
      '<button class="calc__x" type="button" data-close aria-label="' + esc(T.close) + '">' + M.icons.close + '</button></div>' +
      '<div class="calc__bar"><i id="calc-bar"></i></div>' +
      '<div class="calc__main"><div class="calc__pane" id="calc-pane"></div><aside class="calc__aside" id="calc-aside" aria-live="polite"></aside></div>' +
      '<div class="calc__foot"><button class="btn btn--line" type="button" id="calc-back">' + esc(T.back) + '</button><button class="btn btn--yellow" type="button" id="calc-next">' + esc(T.next) + '</button></div>';
    document.body.appendChild(dlg);
    paneEl = $('#calc-pane', dlg); asideEl = $('#calc-aside', dlg); stepEl = $('#calc-step', dlg); barEl = $('#calc-bar', dlg);
    backBtn = $('#calc-back', dlg); nextBtn = $('#calc-next', dlg);
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', fitAll);

    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    backBtn.addEventListener('click', function () { if (S.step > 1) { S.step--; render(); } });
    nextBtn.addEventListener('click', onNext);
    paneEl.addEventListener('click', onPaneClick);
    paneEl.addEventListener('input', onPaneInput);
  }

  function open(slug, type) {
    if (!dlg) buildDialog();
    loadAssets();
    S.done = false;
    if (slug && svcBySlug(slug)) {
      setService(slug); S.step = 2;
      if (type) S.type = type;
    } else { S.step = S.service ? 2 : 1; }
    if (S.service && !S.type) S.type = svcBySlug(S.service).types[0];
    dlg.showModal();
    document.documentElement.style.overflow = 'hidden';
    render();
    track('calc_open', { service: S.service || '' });
  }

  function validStep() {
    if (S.step === 1) return !!S.service;
    if (S.step === 2) return isLetters() ? letterCount() > 0 && S.lh >= 1 && S.lh <= 500 : S.w > 0 && S.h > 0 && S.qty > 0;
    if (S.step === 3) return S.city !== 'other' || S.region !== '';
    return true;
  }

  function onNext() {
    if (S.done) { dlg.close(); return; }
    if (!validStep()) { if (S.step === 2) { var bad = $(isLetters() ? (letterCount() > 0 ? '#c-lh' : '#c-t') : '#c-w', dlg); if (bad) bad.focus(); } return; }
    if (S.step === 3) { S.done = true; track('calc_done', { service: S.service }); render(); return; }
    S.step++; render();
  }

  function onPaneClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.svc) { setService(b.dataset.svc); S.step = 2; render(); return; }
    if (b.dataset.type != null) { S.type = b.dataset.type; render(true); return; }
    if (b.dataset.font) { S.font = b.dataset.font; syncLetters(); render(true); return; }
    if (b.dataset.k) {
      S[b.dataset.k] = b.dataset.v; render(true);
      if (b.dataset.k === 'city' && b.dataset.v === 'other') { var rg = $('#c-reg', dlg); if (rg && rg.scrollIntoView) rg.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      return;
    }
    if (b.dataset.act === 'copy') { copyText(buildMessage(), b); return; }
    if (b.dataset.act === 'tg') { copyText(buildMessage()); window.open('https://t.me/' + M.telegram, '_blank', 'noopener'); track('calc_to_telegram'); return; }
    if (b.dataset.act === 'again') { S.done = false; S.step = 1; S.service = null; S.type = null; render(); return; }
  }

  function onPaneInput(e) {
    var t = e.target;
    if (t.id === 'c-t') { S.text = t.value; syncLetters(); updateLetters(); renderAside(); updateDraw(); updateNav(); return; }
    if (t.id === 'c-lh') { S.lh = parseFloat(String(t.value).replace(',', '.')) || 0; syncLetters(); updateLetters(); renderAside(); updateDraw(); updateNav(); return; }
    if (t.id === 'c-w') S.w = parseFloat(t.value) || 0;
    else if (t.id === 'c-h') S.h = parseFloat(t.value) || 0;
    else if (t.id === 'c-q') S.qty = Math.max(1, parseInt(t.value, 10) || 1);
    else return;
    renderAside(); updateDraw(); updateNav();
  }

  function pills(items, cur, attr) {
    return items.map(function (it) { return '<button type="button" aria-pressed="' + (cur === it.v) + '" data-k="' + attr + '" data-v="' + it.v + '">' + esc(it.l) + '</button>'; }).join('');
  }
  function seg(label, key, items) {
    return '<div class="grp"><span class="lbl">' + esc(label) + '</span><div class="seg">' + pills(items, S[key], key) + '</div></div>';
  }

  function drawSvg() {
    var w = Math.max(S.w, 1), h = Math.max(S.h, 1);
    var aw = 230, ah = 100, sc = Math.min(aw / w, ah / h);
    var rw = w * sc, rh = h * sc, rx = 160 - rw / 2 + 14, ry = 18 + (ah - rh) / 2;
    return '<svg viewBox="0 0 320 170" role="img" aria-label="' + esc(S.w + ' × ' + S.h + ' ' + UNIT) + '">' +
      '<rect class="rect" x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rh.toFixed(1) + '" stroke-width="1.5"/>' +
      '<g stroke="currentColor" stroke-width="1" fill="none">' +
      '<path d="M' + rx.toFixed(1) + ' ' + (ry + rh + 16).toFixed(1) + 'h' + rw.toFixed(1) + 'M' + rx.toFixed(1) + ' ' + (ry + rh + 10).toFixed(1) + 'v12M' + (rx + rw).toFixed(1) + ' ' + (ry + rh + 10).toFixed(1) + 'v12"/>' +
      '<path d="M' + (rx - 16).toFixed(1) + ' ' + ry.toFixed(1) + 'v' + rh.toFixed(1) + 'M' + (rx - 22).toFixed(1) + ' ' + ry.toFixed(1) + 'h12M' + (rx - 22).toFixed(1) + ' ' + (ry + rh).toFixed(1) + 'h12"/></g>' +
      '<text x="' + (rx + rw / 2).toFixed(1) + '" y="' + (ry + rh + 34).toFixed(1) + '" text-anchor="middle">' + esc(fmtNum(S.w, 1)) + ' ' + UNIT + '</text>' +
      '<text transform="translate(' + (rx - 24).toFixed(1) + ' ' + (ry + rh / 2).toFixed(1) + ') rotate(-90)" text-anchor="middle">' + esc(fmtNum(S.h, 1)) + ' ' + UNIT + '</text></svg>';
  }
  // Hajmli harflar: foydalanuvchi yozgan so'z tanlangan turdagi uslubda ko'rinadi
  function letterPreview(narrow) {
    var word = ltWord(), i = Math.max(0, (svcBySlug('letters').types || []).indexOf(S.type));
    var fs = fitFs(word, narrow ? 196 : Math.min(420, Math.max(220, window.innerWidth - 110)), narrow ? 52 : 64);
    return '<div class="lpv' + (S.text.trim() ? '' : ' is-empty') + '"><div class="lpv__stage"><span class="lt lt--' + LSTYLE[i] + '" style="' + ltFont() + 'font-size:' + fs + 'px">' + esc(word) + '</span></div>' +
      '<div class="lpv__dim"><i></i><span>' + (S.w ? '≈ ' + esc(fmtNum(S.w, 0)) + ' × ' + esc(fmtNum(S.h, 1)) + ' ' + UNIT : S.lh > 0 ? esc(fmtNum(S.lh, 1)) + ' ' + UNIT : '—') + '</span><i></i></div>' +
      '<small>' + esc(T.lCap) + '</small></div>';
  }
  function drawInner(narrow) { return isLetters() ? letterPreview(narrow) : drawSvg() + '<small>' + esc(T.previewCap) + '</small>'; }
  function drawBox(cls) { return '<div class="draw js-draw ' + cls + (isLetters() ? ' draw--lt' : '') + '" data-narrow="' + (cls === 'draw--aside' ? 1 : 0) + '">' + drawInner(cls === 'draw--aside') + '</div>'; }
  function updateDraw() { $$('.js-draw', dlg).forEach(function (d) { d.innerHTML = drawInner(d.getAttribute('data-narrow') === '1'); }); fitAll(); }
  // Yozuv ko'rinish oynasiga sig'maganda shriftni haqiqiy o'lchamga qarab kichraytiradi
  function fitAll() {
    if (!dlg) return;
    $$('.lpv__stage, .ltype__pv', dlg).forEach(function (st) {
      var t = st.firstElementChild;
      if (!t || !st.clientWidth) return;
      var avail = st.clientWidth - 16, w = t.getBoundingClientRect().width, fs = parseFloat(t.style.fontSize);
      if (w > avail && fs) t.style.fontSize = Math.max(9, Math.floor(fs * avail / w)) + 'px';
    });
  }

  // Matn o'zgarganda turlar kartalaridagi namuna va hisoblagich yangilanadi (maydon fokusini yo'qotmasdan)
  function updateLetters() {
    var word = ltWord();
    $$('.ltype .lt', dlg).forEach(function (n) { n.textContent = word; n.style.fontSize = fitFs(word, 112, 30) + 'px'; });
    fitAll();
    var c = $('#c-cnt b', dlg); if (c) c.textContent = letterCount();
  }
  // Turlar: rasmli kartochkalar (agar xizmatda suratlar bo'lsa), aks holda oddiy tugmalar
  function typePicker(s) {
    var imgs = s.typeImgs;
    if (imgs) {
      return '<div class="ltypes ltypes--img">' + s.types.map(function (x, i) {
        var im = imgs[i];
        return '<button type="button" class="ltype" data-type="' + esc(x) + '" aria-pressed="' + (S.type === x) + '"><span class="ltype__pv ltype__pv--img">' +
          (im ? '<img src="' + esc(im.src) + '" alt="" loading="lazy" decoding="async" style="object-position:50% ' + (im.pos == null ? 50 : im.pos) + '%">' : '') + '</span><span class="ltype__n">' + esc(x) + '</span></button>';
      }).join('') + '</div>';
    }
    return '<div class="pills">' + s.types.map(function (x) { return '<button type="button" data-type="' + esc(x) + '" aria-pressed="' + (S.type === x) + '">' + esc(x) + '</button>'; }).join('') + '</div>';
  }

  function lettersPane(s) {
    var word = ltWord(), types = s.types;
    return '<h3>' + esc(s.name) + '</h3>' +
      '<label class="field field--text"><span>' + esc(T.lText) + '</span><input id="c-t" type="text" maxlength="40" autocomplete="off" spellcheck="false" placeholder="' + esc(T.lTextPh) + '" value="' + esc(S.text) + '"></label>' +
      '<label class="field field--lh"><span>' + esc(T.lHeight) + '</span><input id="c-lh" type="number" inputmode="decimal" min="1" max="500" step="any" placeholder="' + esc(T.lHeightPh) + '" value="' + esc(S.lh || '') + '"></label>' +
      '<p class="hint">' + esc(T.lHeightHint) + '</p>' +
      '<span class="lbl">' + esc(T.lFont) + '</span><div class="pills pills--f">' +
      LFONTS.map(function (f) { return '<button type="button" data-font="' + f.id + '" aria-pressed="' + (S.font === f.id) + '" style="font-family:' + f.css + ';font-weight:' + f.w + ';font-synthesis:none">' + esc(f.name) + '</button>'; }).join('') + '</div>' +
      '<p class="hint">' + esc(T.lFontHint) + '</p>' +
      drawBox('draw--pane') +
      '<span class="lbl">' + esc(T.type) + '</span><p class="hint">' + esc(T.lTypeHint) + '</p><div class="ltypes">' +
      types.map(function (x, i) {
        return '<button type="button" class="ltype" data-type="' + esc(x) + '" aria-pressed="' + (S.type === x) + '"><span class="ltype__pv"><span class="lt lt--' + LSTYLE[i] + '" style="' + ltFont() + 'font-size:' + fitFs(word, 112, 30) + 'px">' + esc(word) + '</span></span><span class="ltype__n">' + esc(x) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="lcount" id="c-cnt">' + esc(T.lCount) + ': <b>' + letterCount() + '</b> ' + esc(T.lPcs) + '</p>';
  }

  function labels() {
    return {
      install: S.install === 'yes' ? T.installYes : T.installNo,
      design: S.design === 'have' ? T.designHave : T.designNeed,
      speed: S.speed === 'fast' ? T.speedFast : T.speedNormal,
      city: S.city === 'tash' ? T.cityTash : (S.region !== '' && T.regions[+S.region]) || T.cityOther,
    };
  }

  function summaryRows() {
    var s = S.service && svcBySlug(S.service), rows = [];
    if (s) rows.push([T.msgService, s.name]);
    if (s && S.type) rows.push([T.type, S.type]);
    if (S.step >= 2 && s && isLetters()) {
      rows.push([T.msgText, S.text.trim() || '—']);
      rows.push([T.lHeight.split(',')[0], S.lh ? fmtNum(S.lh, 1) + ' ' + UNIT : '—']);
      rows.push([T.lFont, fontById(S.font).name]);
      rows.push([T.lCount, letterCount() + ' ' + T.lPcs]);
      if (S.w) rows.push([T.lApprox, '≈ ' + fmtNum(S.w, 0) + ' ' + UNIT]);
    } else if (S.step >= 2 && s) {
      rows.push([T.msgSize, fmtNum(S.w, 1) + ' × ' + fmtNum(S.h, 1) + ' ' + UNIT + ' (' + fmtNum(area()) + ' ' + T.m2 + ')']);
      rows.push([T.qty, S.qty + ' ' + T.pcs]);
    }
    if (S.step >= 3) { var L = labels(); rows.push([T.install, L.install]); rows.push([T.design, L.design]); rows.push([T.speed, L.speed]); rows.push([T.city, L.city]); }
    return rows;
  }
  function sumHtml(rows) {
    return '<dl class="sum">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  function estHtml() {
    var est = estimate();
    return '<div class="est"><span>' + esc(T.est) + '</span>' + (est ? '<strong>≈ ' + esc(fmtNum(est, 0)) + ' ' + CUR + '</strong><p>' + esc(T.estNote) + '</p>' : '<p>' + esc(T.estNone) + '</p>') + '</div>';
  }

  function renderAside() {
    if (!asideEl) return;
    var s = S.service && svcBySlug(S.service);
    asideEl.innerHTML = (S.step === 2 && s ? drawBox('draw--aside') : '') + sumHtml(summaryRows()) + (S.step >= 2 && s ? estHtml() : '');
  }

  function updateNav() {
    nextBtn.disabled = !validStep();
  }

  function buildMessage() {
    var s = svcBySlug(S.service) || { name: '' }, L = labels();
    var size = isLetters()
      ? [T.msgText + ': ' + S.text.trim(),
        T.lHeight.split(',')[0] + ': ' + fmtNum(S.lh, 1) + ' ' + UNIT,
        T.lFont + ': ' + fontById(S.font).name,
        T.lCount + ': ' + letterCount(),
        T.lApprox + ': ≈ ' + fmtNum(S.w, 0) + ' ' + UNIT]
      : [T.msgSize + ': ' + fmtNum(S.w, 1) + ' × ' + fmtNum(S.h, 1) + ' ' + UNIT + ' (' + fmtNum(area()) + ' ' + T.m2 + ')',
        T.msgQty + ': ' + S.qty];
    return [T.msgHead, '',
      T.msgService + ': ' + s.name,
      T.msgType + ': ' + (S.type || '-')].concat(size, [
      T.msgInstall + ': ' + L.install,
      T.msgDesign + ': ' + L.design,
      T.msgSpeed + ': ' + L.speed,
      T.msgCity + ': ' + L.city]).join('\n');
  }

  // Menejerga tushunarli bo'lishi uchun qiymatlar kodlar bilan yuboriladi, server o'zbekcha yozadi
  function calcData() {
    var sv = svcBySlug(S.service) || {}, idx = (sv.types || []).indexOf(S.type);
    return { service: sv.nameUz || '', type: (sv.typesUz && sv.typesUz[idx]) || '', w: S.w, h: S.h, qty: S.qty,
      text: isLetters() ? S.text.trim().slice(0, 80) : '', lh: isLetters() ? S.lh : 0, font: isLetters() ? fontById(S.font).name : '',
      install: S.install, design: S.design, speed: S.speed, city: S.city,
      region: S.city === 'other' && S.region !== '' ? (M.regionsUz || [])[+S.region] || '' : '', est: estimate() || 0 };
  }

  function copyText(text, btn) {
    function ok() { if (btn) { var o = btn.textContent; btn.textContent = T.copied; setTimeout(function () { btn.textContent = o; }, 1600); } }
    function fallback() { var pre = $('#c-msg', dlg); if (pre) { var r = document.createRange(); r.selectNodeContents(pre); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } }
    try { navigator.clipboard.writeText(text).then(ok, fallback); } catch (e) { fallback(); }
  }

  function render(keepFocus) {
    var s = S.service && svcBySlug(S.service), html = '';
    var scroll = paneEl.scrollTop;
    stepEl.textContent = S.done ? T.result : T.step + ' ' + S.step + ' ' + T.of + ' 3';
    barEl.style.width = (S.done ? 100 : S.step * 33.3) + '%';
    backBtn.style.visibility = (S.step > 1 && !S.done) ? 'visible' : 'hidden';
    nextBtn.textContent = S.done ? T.close : T.next;
    nextBtn.disabled = false;
    var wide = S.done || S.step === 1;
    asideEl.style.display = wide ? 'none' : '';
    dlg.querySelector('.calc__main').style.gridTemplateColumns = wide ? '1fr' : '';

    if (S.done) {
      html = '<div class="done"><h3>' + esc(T.doneTitle) + '</h3><p class="muted">' + esc(T.doneText) + '</p>' +
        (CFG.leadUrl ? leadHtml('calc') + '<p class="done__or">' + esc(T.or) + '</p>' : '') +
        '<div class="done__btns"><a class="btn btn--yellow btn--lg" href="tel:' + M.phone + '">' + M.icons.phone + '<span>' + esc(M.phoneDisplay) + '</span></a>' +
        '<button class="btn btn--line btn--lg" type="button" data-act="tg">' + M.icons.telegram + '<span>' + esc(T.tg) + '</span></button></div>' +
        '<pre id="c-msg">' + esc(buildMessage()) + '</pre>' + estHtml() +
        '<div class="done__btns"><button class="btn btn--line" type="button" data-act="copy">' + esc(T.copy) + '</button><button class="btn btn--line" type="button" data-act="again">' + esc(T.again) + '</button></div></div>';
    } else if (S.step === 1) {
      html = '<h3>' + esc(T.s1) + '</h3><div class="svcs">' + M.services.map(function (x) {
        return '<button type="button" data-svc="' + x.slug + '" aria-pressed="' + (S.service === x.slug) + '">' +
          '<span class="svc__img"><img src="' + esc(x.img) + '" alt="" width="320" height="200" loading="lazy" decoding="async" style="object-position:50% ' + (x.pos == null ? 50 : x.pos) + '%"></span>' +
          '<span class="svc__n">' + esc(x.name) + '</span></button>';
      }).join('') + '</div>';
    } else if (S.step === 2 && s && isLetters()) {
      html = lettersPane(s);
    } else if (S.step === 2 && s) {
      html = '<h3>' + esc(s.name) + '</h3>' +
        '<span class="lbl">' + esc(T.type) + '</span>' + typePicker(s) +
        '<span class="lbl">' + esc(T.msgSize) + '</span><div class="sizes">' +
        '<label class="field"><span>' + esc(T.width) + '</span><input id="c-w" type="number" inputmode="decimal" min="1" step="any" value="' + esc(S.w || '') + '"></label>' +
        '<label class="field"><span>' + esc(T.height) + '</span><input id="c-h" type="number" inputmode="decimal" min="1" step="any" value="' + esc(S.h || '') + '"></label>' +
        '<label class="field"><span>' + esc(T.qty) + '</span><input id="c-q" type="number" inputmode="numeric" min="1" step="1" value="' + esc(S.qty) + '"></label></div>' +
        drawBox('draw--pane');
    } else if (S.step === 3) {
      html = '<h3>' + esc(T.s3) + '</h3>' +
        seg(T.install, 'install', [{ v: 'yes', l: T.installYes }, { v: 'no', l: T.installNo }]) +
        seg(T.design, 'design', [{ v: 'need', l: T.designNeed }, { v: 'have', l: T.designHave }]) +
        seg(T.speed, 'speed', [{ v: 'normal', l: T.speedNormal }, { v: 'fast', l: T.speedFast }]) +
        seg(T.city, 'city', [{ v: 'tash', l: T.cityTash }, { v: 'other', l: T.cityOther }]) +
        (S.city === 'other' ? '<div class="grp" id="c-reg"><span class="lbl">' + esc(T.region) + '</span><div class="pills">' +
          pills(T.regions.map(function (n, i) { return { v: String(i), l: n }; }), S.region, 'region') + '</div></div>' : '');
    }
    paneEl.innerHTML = html;
    paneEl.scrollTop = keepFocus ? scroll : 0;
    renderAside();
    fitAll();
    if (!S.done) updateNav();
    if (S.step === 2 && isLetters() && !S.done && !S.text && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      var ti = $('#c-t', dlg); if (ti) ti.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-calc]');
    if (!b) return;
    e.preventDefault();
    document.body.classList.remove('nav-open');
    open(b.getAttribute('data-calc') || null, b.getAttribute('data-type') || null);
  });
})();
