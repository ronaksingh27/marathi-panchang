/* Marathi Panchang – the only site-wide script. No framework, no tracking beyond optional anonymous counts. */
(function () {
  var d = document, b = d.body, L = b.dataset.lang || 'mr', ls;
  try { ls = window.localStorage; ls.getItem('x'); } catch (e) { ls = null; }
  function get(k) { try { return ls && ls.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { ls && ls.setItem(k, v); } catch (e) {} }
  var pre = L === 'en' ? '/en' : '';
  var path = location.pathname.replace(/^\/en(?=\/)/, '');
  var cities = /^\/([a-z-]+)\/(?:\d{4}\/\d\d\/(?:\d\d\/)?)?$/.exec(path);
  var NON = { 'festivals': 1, 'my-dates': 1, 'about': 1, 'methodology': 1, 'privacy': 1, 'contact': 1, 'disclaimer': 1, 'ekadashi-2027': 1, 'sankashti-2027': 1, 'purnima-amavasya-2027': 1 };
  var ew = b.dataset.ew;
  function ev(name) { if (ew && navigator.sendBeacon) navigator.sendBeacon(ew + '/e?n=' + name); }

  // Remember city and language; the home page opens straight to the saved city.
  if (cities && !NON[cities[1]]) set('city', cities[1]);
  var sw = d.querySelector('[data-lang-switch]');
  if (sw) sw.addEventListener('click', function () { set('lang', sw.dataset.langSwitch); });
  if (path === '/' && !/stay/.test(location.search) && location.hash !== '#city') {
    var c = get('city'), lg = get('lang') || L;
    if (c && c !== 'pune' || lg !== L) { location.replace((lg === 'en' ? '/en' : '') + (c ? '/' + c + '/' : '/') + (c ? '' : '?stay')); return; }
  }
  var form = d.querySelector('[data-city-form]');
  if (form) form.addEventListener('submit', function (e) { e.preventDefault(); var v = form.c.value; set('city', v); location.href = pre + '/' + v + '/'; });

  var n = +(get('visits') || 0) + 1; set('visits', n);
  if (n === 2) ev('return');

  // Time format, same as the server: "सकाळी 7:07" / "7:07 am".
  function fmt(m) {
    var t = new Date(m * 60000 + 5.5 * 3600000), H = t.getUTCHours(), M = ('0' + t.getUTCMinutes()).slice(-2), h = (H + 11) % 12 + 1;
    if (L === 'mr') return (H < 4 ? 'रात्री' : H < 12 ? 'सकाळी' : H < 16 ? 'दुपारी' : H < 19 ? 'सायं.' : 'रात्री') + ' ' + h + ':' + M;
    return h + ':' + M + ' ' + (H < 12 ? 'am' : 'pm');
  }
  // Like fmt, but says "tomorrow" when the time falls on the next calendar day.
  function fmtD(m, base) {
    var day = function (x) { return Math.floor((x + 330) / 1440); };
    return fmt(m) + (day(m) > day(base) ? (L === 'mr' ? ' (उद्या)' : ' (tomorrow)') : '');
  }

  // Live "now" marker on the sun arc, the status chip and the current tithi.
  var A = d.getElementById('arcdata');
  if (A) {
    var a = JSON.parse(A.textContent), D = JSON.parse((d.getElementById('daydata') || {}).textContent || '{}');
    var tick = function () {
      var now = Date.now() / 60000, st = d.getElementById('status'), g = d.getElementById('now');
      if (now < a.t0 - 180 || now > a.t1) { if (st && now > a.t1) st.innerHTML = '<a class="chip m" href="">' + (L === 'mr' ? 'नवीन दिवसासाठी पान पुन्हा उघडा' : 'Reload for the new day') + '</a>'; return; }
      if (g && now >= a.t0) {
        var x, y;
        if (now <= a.ts) { var f = (now - a.t0) / (a.ts - a.t0); x = a.X0 + f * (a.xs - a.X0); y = a.BASE - a.H * Math.sin(Math.PI * f); }
        else { var f2 = (now - a.ts) / (a.t1 - a.ts); x = a.xs + f2 * (a.X1 - a.xs); y = a.BASE + a.NH * Math.sin(Math.PI * f2); }
        var c1 = d.getElementById('nowc'), l1 = d.getElementById('nowl');
        c1.setAttribute('cx', x); c1.setAttribute('cy', y); l1.setAttribute('x1', x); l1.setAttribute('x2', x); g.style.display = '';
        c1.setAttribute('fill', now <= a.ts ? 'var(--sun)' : 'var(--night)');
      }
      if (st) {
        var cur = a.p.filter(function (p) { return now >= p.a && now < p.b; }).sort(function (p, q) { return (p.c === 'b' ? 0 : 1) - (q.c === 'b' ? 0 : 1); })[0];
        if (cur) st.innerHTML = '<span class="chip ' + cur.c + '">' + cur.l + ' ' + a.running + ' – ' + fmt(cur.b) + ' ' + a.until + '</span>';
        else {
          var nx = a.p.filter(function (p) { return p.a > now; }).sort(function (p, q) { return p.a - q.a; })[0];
          st.innerHTML = nx ? '<span class="chip ' + nx.c + '">' + (L === 'mr' ? 'पुढे: ' + nx.l + ' ' + fmt(nx.a) + ' पासून' : 'Next: ' + nx.l + ' from ' + fmt(nx.a)) + '</span>' : '';
        }
      }
      d.querySelectorAll('li.cg').forEach(function (li) { li.classList.toggle('now', now >= +li.dataset.s && now < +li.dataset.e); });
      if (D.t) {
        var tt = D.t.filter(function (t) { return t[1] > now; })[0], el = d.getElementById('tithiNow');
        if (tt && el && tt !== D.t[0]) el.innerHTML = tt[0] + '<small>' + fmtD(tt[1], now) + ' ' + a.until + '</small>';
        var nk = D.n.filter(function (t) { return t[1] > now; })[0], en = d.getElementById('nakNow');
        if (nk && en && nk !== D.n[0]) en.innerHTML = nk[0] + ' <span class="muted">' + fmtD(nk[1], now) + ' ' + a.until + '</span>';
      }
    };
    tick(); setInterval(tick, 60000);
  }

  // Share card: a clean image of the page's answer, sent through the Web Share API (WhatsApp, etc.).
  function card(title) {
    var cv = d.createElement('canvas'), W = 1080, H = 1080, x = cv.getContext('2d'); cv.width = W; cv.height = H;
    var dark = matchMedia('(prefers-color-scheme: dark)').matches;
    x.fillStyle = '#FAF5EA'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#E3A21A'; x.lineWidth = 10; x.beginPath(); x.moveTo(90, 330); x.quadraticCurveTo(540, -60, 990, 330); x.stroke();
    x.fillStyle = '#E3A21A'; x.beginPath(); x.arc(540, 150, 34, 0, 7); x.fill();
    x.strokeStyle = '#24214F'; x.lineWidth = 3; x.beginPath(); x.moveTo(60, 330); x.lineTo(1020, 330); x.stroke();
    x.fillStyle = '#24214F'; x.font = '700 54px system-ui, "Noto Sans Devanagari", sans-serif';
    wrap(x, title, 80, 420, 920, 66);
    var sub = d.querySelector('.sub'); x.font = '400 34px system-ui, "Noto Sans Devanagari", sans-serif'; x.fillStyle = '#9A6A00';
    if (sub) x.fillText(sub.childNodes[0].textContent.trim(), 80, 480);
    var txt = function (el) { if (!el) return ''; var c = el.cloneNode(true); c.querySelectorAll('small,span').forEach(function (s) { s.textContent = ' ' + s.textContent; }); return c.textContent.replace(/\s+/g, ' ').trim(); };
    var rows = [], ans = d.querySelectorAll('.answer > div');
    ans.forEach(function (r, i) { if (i < 2 || r.querySelector('dt').textContent.indexOf('(') > 0) rows.push([r.querySelector('dt').textContent, txt(r.querySelector('dd'))]); });
    var sr = ans[3] && ans[4] && ans[3].querySelector('dt') ? [ans[3].querySelector('dt').textContent + ' / ' + ans[4].querySelector('dt').textContent, txt(ans[3].querySelector('dd')) + ' / ' + txt(ans[4].querySelector('dd'))] : null;
    if (sr && !d.querySelector('[data-img]')) rows.push(sr);
    var rk = d.querySelector('dl.rows div'); if (rk) rows.push([rk.querySelector('dt').firstChild.textContent.trim(), txt(rk.querySelector('dd'))]);
    var y = 570;
    rows.slice(0, 4).forEach(function (r) { x.font = '400 32px system-ui, "Noto Sans Devanagari", sans-serif'; x.fillStyle = '#4C4870'; x.fillText(r[0], 80, y); x.fillStyle = '#24214F'; x.font = '700 40px system-ui, "Noto Sans Devanagari", sans-serif'; x.fillText(r[1].slice(0, 44), 80, y + 50); y += 104; });
    x.fillStyle = '#24214F'; x.fillRect(0, H - 90, W, 90); x.fillStyle = '#FAF5EA'; x.font = '600 34px system-ui, "Noto Sans Devanagari", sans-serif';
    x.fillText(location.host + location.pathname, 80, H - 32);
    return cv;
  }
  function wrap(x, s, X, Y, w, lh) { var words = s.split(' '), line = ''; words.forEach(function (wd) { var t = line + wd + ' '; if (x.measureText(t).width > w && line) { x.fillText(line, X, Y); line = wd + ' '; Y += lh; } else line = t; }); x.fillText(line, X, Y); }
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-share]'); if (!t) return;
    var title = t.dataset.title || d.title, url = location.href;
    set('shared', '1'); ev('share');
    var go = function (blob) {
      var file = blob && new File([blob], 'panchang.png', { type: 'image/png' });
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: title, text: title + '\n' + url }).catch(function () {});
      else if (navigator.share) navigator.share({ title: title, text: title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(title + '\n' + url).then(function () { t.textContent = L === 'mr' ? 'दुवा कॉपी केला' : 'Link copied'; });
    };
    if (t.dataset.img) fetch(t.dataset.img).then(function (r) { return r.blob(); }).then(go, function () { go(null); });
    else card(title).toBlob(go, 'image/png');
  });

  // Install: offer "Add to home screen" only on a second visit or after a share.
  var dp;
  addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); dp = e;
    if (n < 2 && !get('shared')) return;
    var btn = d.createElement('button'); btn.className = 'btn'; btn.type = 'button';
    btn.textContent = L === 'mr' ? 'होम स्क्रीनवर जोडा' : 'Add to home screen';
    btn.onclick = function () { dp.prompt(); dp.userChoice.then(function (r) { if (r.outcome === 'accepted') ev('install'); btn.remove(); }); };
    var m = d.querySelector('main'); m && m.appendChild(btn);
  });

  // Ads (only if slots exist): load after idle or first scroll, never during the first view.
  var ads = d.querySelectorAll('ins.adsbygoogle');
  if (ads.length) {
    var go = function () { if (go.done) return; go.done = 1; var s = d.createElement('script'); s.async = true; s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ads[0].dataset.adClient; d.head.appendChild(s);
      ads.forEach(function () { (window.adsbygoogle = window.adsbygoogle || []).push({}); }); };
    addEventListener('scroll', go, { once: true, passive: true });
    (window.requestIdleCallback || setTimeout)(function () { setTimeout(go, 3000); });
  }
  if ('serviceWorker' in navigator) addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function (r) {
      var c = get('city'); if (c && r.active) r.active.postMessage({ type: 'city', city: c, lang: L, dayPages: (' ' + (b.dataset.dp || '') + ' ').indexOf(' ' + c + ' ') >= 0 });
    }).catch(function () {});
  });
})();
