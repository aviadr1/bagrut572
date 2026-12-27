/* Runs in <head> on every page, after moved-import.js. Decides which course the page shows, before anything is drawn. The rules: docs/courses.md.
   SETUP comes from Base.astro: page (courses this page belongs to), topics (topic id to its courses), visible (courses students can choose), fallback. */
(function (SETUP) {
  var KEY = 'bagrut572:course', root = document.documentElement;
  var get = function (s, k) { try { return window[s].getItem(k); } catch (e) { return null; } };
  var put = function (s, k, v) { try { window[s].setItem(k, v); } catch (e) { /* blocked storage: the choice holds for this page */ } };
  var json = function (k) { try { return JSON.parse(get('localStorage', k)) || {}; } catch (e) { return {}; } };
  var visible = function (id) { return SETUP.visible.indexOf(id) >= 0 ? id : null; };
  var ids = Object.keys(SETUP.topics).sort(function (a, b) { return b.length - a.length; });
  /** The topic of an id of a topic, lesson, unit, exercise or formula group: they all start with it. */
  var topicOf = function (id) { return ids.filter(function (t) { return id === t || id.indexOf(t + '-') === 0 || id.indexOf(t + '/') === 0; })[0]; };

  /** Whose progress is saved here, for a student who never chose. Everything from before there were courses belongs to the fallback. */
  function fromProgress() {
    var p = json('bagrut572:progress'), last = json('bagrut572:last-unit').id, seen = typeof last === 'string' ? [last] : [];
    [p.results, p.lessons, p.quizzes, p.read, json('bagrut572:guided:v1')].forEach(function (o) { if (o && typeof o === 'object') seen = seen.concat(Object.keys(o)); });
    var watched = json('bagrut572:watched');
    if (Array.isArray(watched)) seen = seen.concat(watched);
    for (var i = 0; i < seen.length; i++) {
      var of = (SETUP.topics[topicOf(String(seen[i]))] || []).filter(visible)[0];
      if (of) return of;
    }
    var other = ['bagrut572:exam', 'bagrut572:exam-scores', 'bagrut572:plan:v1', 'bagrut572:triage:v1'].some(function (k) { return get('localStorage', k) !== null; });
    return seen.length || other ? visible(SETUP.fallback) : null;
  }
  /** The courses that the address asks for, or null. `by`: what in it says so. */
  function fromAddress() {
    var q = new URLSearchParams(location.search), asked = visible(q.get('course'));
    if (SETUP.page.length) return { by: 'page', courses: SETUP.page };
    if (asked) return { by: 'course', courses: [asked] };
    var id = ['unit', 'lesson', 'topic', 'set'].map(function (k) { return q.get(k); }).filter(Boolean)[0] || '', hash = '';
    try { hash = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* not ours */ }
    var t = topicOf(id) || topicOf(hash);
    if (t) return { by: 'topic', courses: SETUP.topics[t] };
    // Sets and challenges that were shared before there were courses.
    return q.get('set') || q.get('seed') ? { by: 'topic', courses: [SETUP.fallback] } : null;
  }

  var saved = visible(get('localStorage', KEY));
  if (!saved && (saved = fromProgress())) put('localStorage', KEY, saved);
  var own = visible(get('sessionStorage', KEY)) || saved, address = fromAddress(), home = location.pathname === '/', now = own;
  if (address && address.courses.indexOf(own) < 0) now = address.courses.filter(visible)[0] || address.courses[0];
  if (address && visible(now)) put('sessionStorage', KEY, now);
  if (home && address && address.by === 'course') { // a card on the home page is a choice
    put('localStorage', KEY, now);
    history.replaceState(history.state, '', '/' + location.hash);
  }
  /** 'none': nothing is known yet, and the home page asks. */
  root.dataset.course = now || (home ? 'none' : SETUP.fallback);

  window.course = {
    /** Shows another course on this page and in this tab. The saved choice stays. */
    show: function (id) { root.dataset.course = id; if (visible(id)) put('sessionStorage', KEY, id); },
    /** The student chooses a course. A page that belongs to no course stays open in the new one; any other gives way to the home page. */
    choose: function (id) {
      if (!visible(id)) return;
      var at = fromAddress();
      put('sessionStorage', KEY, id); put('localStorage', KEY, id);
      if (at && at.by === 'page') { if (at.courses.indexOf(id) < 0) location.assign('/'); else location.reload(); }
      else if (at) location.assign(location.pathname); else location.reload();
    }
  };
  // "Back" can bring a page out of memory as it was before the choice.
  addEventListener('pageshow', function (e) {
    var id = visible(get('sessionStorage', KEY));
    if (e.persisted && id && id !== root.dataset.course && !fromAddress()) location.reload();
  });
})
