/* Opt-in reminders: shown only when a push Worker is configured. At most ~4 a month; one tap to stop. */
(function () {
  var d = document, box = d.getElementById('remind'); if (!box) return;
  var W = box.dataset.w, V = box.dataset.vapid, L = d.body.dataset.lang;
  var t = L === 'mr' ? { on: 'आठवण चालू आहे', off: 'आठवण बंद केली', no: 'या ब्राउझरमध्ये आठवण सुविधा नाही. iPhone वर आधी संकेतस्थळ होम स्क्रीनवर जोडा.' } : { on: 'Reminders are on', off: 'Reminders turned off', no: 'This browser cannot show reminders. On iPhone, add the site to your Home Screen first.' };
  var msg = box.querySelector('[data-msg]');
  function key(b) { var p = '='.repeat((4 - b.length % 4) % 4), s = atob((b + p).replace(/-/g, '+').replace(/_/g, '/')), o = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return o; }
  box.querySelectorAll('[data-pref]').forEach(function (btn) {
    btn.onclick = function () {
      if (!('PushManager' in window)) { msg.textContent = t.no; return; }
      Notification.requestPermission().then(function (p) {
        if (p !== 'granted') return;
        return navigator.serviceWorker.ready.then(function (r) {
          return r.pushManager.getSubscription().then(function (s) { return s || r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key(V) }); })
            .then(function (sub) {
              var prefs = {}; prefs[btn.dataset.pref] = true;
              return fetch(W + '/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sub: sub, prefs: prefs, lang: L }) })
                .then(function (x) { return x.json(); }).then(function (j) { r.active && r.active.postMessage({ type: 'pushid', id: j.id, w: W }); msg.textContent = t.on; });
            });
        });
      }).catch(function () { msg.textContent = t.no; });
    };
  });
  var stop = box.querySelector('[data-stop]');
  if (stop) stop.onclick = function () {
    navigator.serviceWorker.ready.then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) {
      if (!s) return; fetch(W + '/unsubscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ endpoint: s.endpoint }) }); return s.unsubscribe();
    }).then(function () { msg.textContent = t.off; });
  };
})();
