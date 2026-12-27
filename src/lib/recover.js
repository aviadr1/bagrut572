/* In <head>, before any other script file. When a script of this page is gone, usually because the site was updated since the page was
   opened, the activities on it do not respond. Loading the page again brings the new version. At most once in ten minutes per page,
   so that a script that is really broken never causes a loop. Old scripts are also kept for two days: scripts/keep-assets.mjs. */
(function () {
  var KEY = 'recover:' + location.pathname, going = false;
  function again() {
    if (going || navigator.onLine === false) return;
    try {
      if (Date.now() - Number(sessionStorage.getItem(KEY) || 0) < 600000) return;
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch (e) { return; }
    going = true;
    location.reload();
  }
  addEventListener('astro:hydration-error', again);
  addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'SCRIPT' && /\/_astro\//.test(t.src)) again();
  }, true);
})();
