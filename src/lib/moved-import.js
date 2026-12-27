/* Runs first in <head>. Takes in progress sent by old-address/index.html, once, and never loses what is already saved here. */
(function () {
  var m = /^#moved=([^&]*)(?:&to=(.*))?$/.exec(location.hash);
  if (!m) return;
  var DONE = 'bagrut572:moved';
  // Records that can be joined. Anything else (a running exam, a plan, settings) is taken only when missing here.
  var JOIN = { 'bagrut572:progress': 1, 'bagrut572:guided:v1': 1, 'bagrut572:exam-scores': 1, 'bagrut572:mistakes:v1': 1, 'bagrut572:watched': 1 };
  var isObj = function (x) { return typeof x === 'object' && x !== null && !Array.isArray(x); };
  function join(here, old, key) {
    if (Array.isArray(here) && Array.isArray(old)) return here.concat(old.filter(function (x) { return here.indexOf(x) < 0; }));
    if (isObj(here) && isObj(old)) {
      var out = Object.assign({}, here);
      Object.keys(old).forEach(function (k) { out[k] = Object.prototype.hasOwnProperty.call(here, k) ? join(here[k], old[k], k) : old[k]; });
      return out;
    }
    return key === 'best' && old > here ? old : here;
  }
  try {
    if (!localStorage.getItem(DONE)) {
      var data = JSON.parse(decodeURIComponent(m[1]));
      Object.keys(data).forEach(function (k) {
        if (typeof data[k] !== 'string' || !(/^bagrut572:/.test(k) || k === 'theme' || k === 'sound')) return;
        var here = localStorage.getItem(k), value = data[k];
        if (here !== null) {
          if (!JOIN[k]) return;
          try { value = JSON.stringify(join(JSON.parse(here), JSON.parse(value))); } catch (e) { return; }
        }
        localStorage.setItem(k, value);
      });
      localStorage.setItem(DONE, '1');
    }
  } catch (e) { /* damaged link or blocked storage: the site still opens */ }
  var hash = '';
  try { hash = m[2] ? decodeURIComponent(m[2]) : ''; } catch (e) {}
  history.replaceState(null, '', location.pathname + location.search);
  if (hash.charAt(0) === '#') location.replace(hash);
})();
