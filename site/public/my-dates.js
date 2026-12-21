/* "My dates": family dates by tithi, stored only on this device. */
(function () {
  var d = document, S = JSON.parse(d.getElementById('md-strings').textContent), L = S.lang;
  var list = d.getElementById('md-list'), form = d.getElementById('md-form'), table = null;
  function load() { try { return JSON.parse(localStorage.getItem('mydates') || '[]'); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem('mydates', JSON.stringify(a)); } catch (e) {} }
  var TN = L === 'mr'
    ? ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी']
    : ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'];
  var GM = L === 'mr' ? ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function tname(x) {
    var idx = x.paksha * 15 + x.tithi;
    var t = idx === 14 ? (L === 'mr' ? 'पौर्णिमा' : 'Purnima') : idx === 29 ? (L === 'mr' ? 'अमावास्या' : 'Amavasya') : TN[x.tithi];
    return S.months[x.month] + ' ' + (x.paksha ? (L === 'mr' ? 'वद्य' : 'Krishna') : (L === 'mr' ? 'शुद्ध' : 'Shukla')) + ' ' + t;
  }
  // table rows: [date, month, adhik, tithiAtSunrise, [all tithis touching the day]]
  function dateFor(x) {
    if (!table) return null;
    var idx = x.paksha * 15 + x.tithi, r = table.filter(function (t) { return t[1] === x.month && !t[2] && t[3] === idx; })[0];
    if (!r) r = table.filter(function (t) { return t[1] === x.month && !t[2] && t[4].indexOf(idx) >= 0; })[0];
    return r && r[0];
  }
  function show(iso) { if (!iso) return '—'; var p = iso.split('-'); return +p[2] + ' ' + GM[+p[1] - 1] + ' ' + p[0]; }
  function render() {
    var a = load(); list.innerHTML = '';
    if (!a.length) { var li = d.createElement('li'); li.className = 'muted'; li.textContent = S.none; list.appendChild(li); return; }
    a.forEach(function (x, i) {
      var li = d.createElement('li'), iso = dateFor(x);
      li.innerHTML = '<strong></strong><br><span class="muted"></span><br>' + S.in2027 + ': <strong>' + show(iso) + '</strong> ';
      li.querySelector('strong').textContent = x.name; li.querySelector('.muted').textContent = tname(x);
      var del = d.createElement('button'); del.className = 'btn'; del.type = 'button'; del.textContent = S.del;
      del.onclick = function () { var b = load(); b.splice(i, 1); save(b); render(); };
      li.appendChild(del);
      if (S.push && iso) {
        var rb = d.createElement('button'); rb.className = 'btn'; rb.type = 'button'; rb.textContent = x.remind ? S.reminded : S.remind;
        rb.onclick = function () { remind(x, iso).then(function (ok) { if (ok) { var b = load(); b[i].remind = true; save(b); render(); } }); };
        li.appendChild(rb);
      }
      list.appendChild(li);
    });
  }
  function remind(x, iso) {
    if (!('PushManager' in window) || !navigator.serviceWorker) { alert(S.noPush); return Promise.resolve(false); }
    return Notification.requestPermission().then(function (p) {
      if (p !== 'granted') return false;
      return navigator.serviceWorker.ready.then(function (r) {
        return r.pushManager.getSubscription().then(function (s) { return s || r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key(S.vapid) }); });
      }).then(function (sub) {
        return fetch(S.push + '/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sub: sub, lang: L, events: [{ date: iso, title: x.name }] }) })
          .then(function (r) { return r.json(); }).then(function (j) { navigator.serviceWorker.ready.then(function (r) { r.active && r.active.postMessage({ type: 'pushid', id: j.id, w: S.push }); }); return !!j.ok; });
      });
    }).catch(function () { return false; });
  }
  function key(b64) { var p = '='.repeat((4 - b64.length % 4) % 4), s = atob((b64 + p).replace(/-/g, '+').replace(/_/g, '/')), o = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return o; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = load(); a.push({ name: form.name.value.trim(), month: +form.month.value, paksha: +form.paksha.value, tithi: +form.tithi.value });
    save(a); form.reset(); render();
    if (navigator.sendBeacon && d.body.dataset.ew) navigator.sendBeacon(d.body.dataset.ew + '/e?n=mydates');
  });
  d.getElementById('md-export').onclick = function () {
    var blob = new Blob([JSON.stringify({ app: 'marathi-panchang', v: 1, dates: load() }, null, 1)], { type: 'application/json' });
    var a = d.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'majhe-divas.json'; a.click();
  };
  d.getElementById('md-import').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    f.text().then(function (t) {
      var j = JSON.parse(t), ok = j && Array.isArray(j.dates) && j.dates.every(function (x) { return typeof x.name === 'string' && x.month >= 0 && x.month < 12 && (x.paksha === 0 || x.paksha === 1) && x.tithi >= 0 && x.tithi < 15; });
      if (!ok) throw 0;
      save(load().concat(j.dates.map(function (x) { return { name: x.name.slice(0, 60), month: x.month, paksha: x.paksha, tithi: x.tithi }; }))); render();
    }).catch(function () { alert(S.bad); });
  };
  fetch('/tithi-2027.json').then(function (r) { return r.json(); }).then(function (t) { table = t; render(); }, render);
})();
