/* Arkansas Permit Test Prep. Plain JS, no build step.
   Progress is saved per profile in localStorage under "arpermit.v1.<profile>". */
(function () {
  "use strict";

  var QS = window.QUESTIONS, TOPICS = window.TOPICS, SIGNS = window.SIGNS,
      CHEATS = window.CHEATS, NUMBERS = window.NUMBERS;
  var QBY = {}, TBY = {};
  QS.forEach(function (q) { QBY[q.id] = q; });
  TOPICS.forEach(function (t) { TBY[t.id] = t; t.qs = QS.filter(function (q) { return q.topic === t.id; }); });
  // OFFICIAL: the State Police practice-test pool, in the state's wording. Everything else is ours, from the handbook.
  // Handbook passages marked "Test Question" (school bus law, p. 12-13), "REQUIRED" (distracted driving, p. 45-47;
  // tractor-trailers, p. 64-66) and "Test" (parking lights, p. 51).
  ["a15", "a16", "a17", "a18", "a19", "a20", "v8", "v12", "v13", "v14", "v16", "v17", "v18", "t1", "t2", "t3", "t4", "t5", "t6", "t7"]
    .forEach(function (id) { QBY[id].likely = true; });
  var LIKELY = QS.filter(function (q) { return q.likely; });
  var OFFICIAL = QS.filter(function (q) { return q.official; });
  // CORE = the official questions plus the handbook must-knows. EXTRA = the rest of the handbook questions.
  var CORE = QS.filter(function (q) { return q.official || q.likely; }), EXTRA = QS.filter(function (q) { return !q.official && !q.likely; });

  var PREFIX = "arpermit.v1.";
  var MOCK_N = 25, PASS = 20, ROUND_N = 10, DRILL_N = 15, CARD_RUN = 3;
  var LEVELS = [
    [0, "Learner"], [120, "Parking Lot Pro"], [300, "Neighborhood Cruiser"], [600, "Main Street Regular"],
    [1000, "Highway Bound"], [1600, "Road Scholar"], [2400, "Test Ready"], [3400, "Road Ready"]
  ];
  var BADGES = {
    first:    ["🎉", "First Round", "Finished your first round"],
    perfect:  ["💯", "Perfect Round", "Every question right in a round"],
    streak3:  ["🔥", "3-Day Streak", "Studied three days in a row"],
    streak7:  ["🚀", "7-Day Streak", "Studied seven days in a row"],
    clean:    ["🧹", "Clean Slate", "Cleared every missed card"],
    gold1:    ["🥇", "First Gold", "Three stars in a topic"],
    goldall:  ["👑", "All Gold", "Three stars in every topic"],
    explorer: ["🧭", "Seen It All", "Answered every question in the bank"],
    mockpass: ["✅", "Mock Test Passed", "Scored 20 or more on a mock test"],
    ace:      ["🏆", "Ace", "A perfect 25 on a mock test"],
    legend:   ["🌟", "Road Legend", "100% on both goals"]
  };
  // The three big goals, each with four medals earned by how much of the set is mastered.
  var GOALS = [
    { id: "core", name: "Core questions", icon: "🎯", list: CORE },
    { id: "extra", name: "Handbook extras", icon: "📖", list: EXTRA }
  ];
  var TIERS = [[0.5, "🥉", "Bronze"], [0.75, "🥈", "Silver"], [0.9, "🥇", "Gold"], [1, "💎", "Perfect"]];

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $app = document.getElementById("app"), $tabs = document.getElementById("tabs"),
      $overlay = document.getElementById("overlay"), $confetti = document.getElementById("confetti");

  var profile = null;   // "brianna" | "guest"
  var S = null;         // saved state for the profile
  var view = "login";
  var arg = null;       // view argument (e.g. topic id)
  var sess = null;      // running quiz
  var cards = null;     // running flashcard session
  var result = null;    // last finished quiz
  var confirmReset = false;
  var practiceSet = "core"; // which half of the Practice tab is showing

  /* ---------- storage ---------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: keep going unsaved */ } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }

  function fresh() {
    return { v: 1, xp: 0, streak: { day: "", n: 0 }, q: {}, deck: {}, deckSession: 0, cleared: 0, mocks: [], badges: {}, rounds: 0, tiers: { core: 0, extra: 0 }, epoch: 0, done: {} }; // done: when each missed card was cleared
  }
  // Turn any saved object (from this device or from the sync database) into a complete, valid state.
  function normalize(saved) {
    var s = fresh();
    if (saved && typeof saved === "object") {
      Object.keys(s).forEach(function (k) { if (saved[k] != null && typeof saved[k] === typeof s[k]) s[k] = saved[k]; });
      // drop anything that refers to a question no longer in the bank
      Object.keys(s.q).forEach(function (id) { if (!QBY[id] || !s.q[id] || typeof s.q[id] !== "object") delete s.q[id]; });
      Object.keys(s.deck).forEach(function (id) { if (!QBY[id] || !s.deck[id] || typeof s.deck[id] !== "object") delete s.deck[id]; });
      if (!Array.isArray(s.mocks)) s.mocks = [];
    }
    return s;
  }
  function load(p) {
    if (p === "guest") return fresh();
    try { return normalize(JSON.parse(lsGet(PREFIX + p) || "null")); } catch (e) { return fresh(); /* unreadable save */ }
  }
  function save() {
    if (!S || !profile || profile === "guest") return;
    lsSet(PREFIX + profile, JSON.stringify(S));
    if (syncOn) { clearTimeout(pushTimer); pushTimer = setTimeout(push, GH ? 20000 : 1500); }
  }

  /* ---------- sync across devices (optional) ----------
     Off unless sync-config.js gives a Supabase project URL and its public key. Progress is one row,
     keyed by profile, in the table "permit_progress". Every device merges what it has with what is
     stored, so the furthest-along progress wins question by question. */
  var SYNC = window.PERMIT_SYNC || {};
  // GitHub option: progress is one JSON file in a separate data repository. The access token sits in
  // sync-config.js encrypted with the sign-in code, and is unlocked in the browser when the code is typed.
  var GH = SYNC.github && SYNC.github.repo && SYNC.github.token ? SYNC.github : null;
  var ghToken = GH ? lsGet(PREFIX + "gh") : null, ghSha = null, conflictTries = 0, pinError = "";
  var syncOn = !!(GH || (SYNC.url && SYNC.key));
  var syncState = syncOn ? "idle" : "off", pushTimer = null, lastPushed = "";
  function b64e(str) { return btoa(unescape(encodeURIComponent(str))); }
  function b64d(b) { return decodeURIComponent(escape(atob(String(b).replace(/\s/g, "")))); }
  function unlock(pin) {
    var raw = Uint8Array.from(atob(GH.token), function (c) { return c.charCodeAt(0); });
    return crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]).then(function (k) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: raw.slice(0, 16), iterations: 310000, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    }).then(function (key) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(16, 28) }, key, raw.slice(28)); })
      .then(function (buf) { return new TextDecoder().decode(buf); });
  }
  function ghReq(method, body, keepalive) {
    return fetch("https://api.github.com/repos/" + GH.repo + "/contents/" + (GH.path || "brianna.json"), {
      method: method, cache: "no-store", keepalive: !!keepalive, body: body ? JSON.stringify(body) : undefined,
      headers: { Authorization: "Bearer " + ghToken, Accept: "application/vnd.github+json" }
    }).then(function (r) {
      if (r.status === 401) { ghToken = null; lsDel(PREFIX + "gh"); } // token no longer valid: ask for the code again next sign-in
      return r;
    });
  }
  // remoteGet resolves to the stored state (or null if nothing is stored yet); remotePut stores one.
  function remoteGet() {
    if (!GH) return syncReq("GET", "?id=eq." + profile + "&select=data").then(function (rows) { return (rows && rows[0] && rows[0].data) || null; });
    return ghReq("GET").then(function (r) {
      if (r.status === 404) { ghSha = null; return null; }
      if (!r.ok) throw new Error("sync " + r.status);
      return r.json().then(function (j) { ghSha = j.sha; return JSON.parse(b64d(j.content)); });
    });
  }
  function remotePut(state, keepalive) {
    if (!GH) return syncReq("POST", "?on_conflict=id", { id: profile, data: state, updated_at: new Date().toISOString() }, keepalive);
    var body = { message: "Save progress", content: b64e(JSON.stringify(state)) };
    if (ghSha) body.sha = ghSha;
    return ghReq("PUT", body, keepalive).then(function (r) {
      if (r.status === 409 || r.status === 422) { var e = new Error("conflict"); e.conflict = true; throw e; } // another device saved first
      if (!r.ok) throw new Error("sync " + r.status);
      return r.json().then(function (j) { ghSha = j.content.sha; });
    });
  }
  function canSync() { return syncOn && S && profile === "brianna" && (!GH || ghToken); }
  var SYNC_TEXT = { off: "Saved on this device only.", idle: "Syncs across devices.", busy: "Syncing…", ok: "Synced across devices ✓", error: "Couldn't reach the sync service. Saved on this device; it will try again." };
  function setSync(st) { syncState = st; var el = document.getElementById("syncnote"); if (el) el.textContent = SYNC_TEXT[st]; }
  function syncReq(method, query, body, keepalive) {
    return fetch(SYNC.url.replace(/\/+$/, "") + "/rest/v1/permit_progress" + query, {
      method: method, keepalive: !!keepalive, body: body ? JSON.stringify(body) : undefined,
      headers: { apikey: SYNC.key, Authorization: "Bearer " + SYNC.key, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }
    }).then(function (r) { if (!r.ok) throw new Error("sync " + r.status); return method === "GET" ? r.json() : null; });
  }
  function mergeStates(a, b) {
    // A reset starts a new "epoch": the newest reset wins outright, so old progress can't come back.
    if (a.epoch !== b.epoch) return a.epoch > b.epoch ? a : b;
    var m = fresh(), ids = {};
    m.epoch = a.epoch;
    Object.keys(a.q).forEach(function (id) { ids[id] = 1; });
    Object.keys(b.q).forEach(function (id) { ids[id] = 1; });
    Object.keys(ids).forEach(function (id) {
      var ra = a.q[id], rb = b.q[id], w = !rb || (ra && ra.t >= rb.t) ? a : b, r = w.q[id];
      m.q[id] = { s: Math.max(ra ? ra.s : 0, rb ? rb.s : 0), c: Math.max(ra ? ra.c : 0, rb ? rb.c : 0), ok: r.ok, t: r.t };
    });
    // Missed cards: anything missed on any device goes in the deck, unless it was cleared after that miss.
    var missAt = function (st, id) { var d = st.deck[id]; return d ? d.m || (st.q[id] && st.q[id].t) || 1 : 0; };
    Object.keys(a.done).concat(Object.keys(b.done)).forEach(function (id) { if (QBY[id]) m.done[id] = Math.max(a.done[id] || 0, b.done[id] || 0); });
    Object.keys(a.deck).concat(Object.keys(b.deck)).forEach(function (id) {
      var ma = missAt(a, id), mb = missAt(b, id), w = ma !== mb ? (ma > mb ? a : b) : ((a.deck[id] && a.deck[id].u || 0) >= (b.deck[id] && b.deck[id].u || 0) && a.deck[id] ? a : b);
      if (w.deck[id] && Math.max(ma, mb) > (m.done[id] || 0)) m.deck[id] = w.deck[id];
    });
    ["xp", "cleared", "rounds", "deckSession"].forEach(function (k) { m[k] = Math.max(a[k], b[k]); });
    var sa = a.streak, sb = b.streak;
    m.streak = sa.day === sb.day ? { day: sa.day, n: Math.max(sa.n, sb.n) } : (sa.day > sb.day ? sa : sb);
    var seen = {};
    m.mocks = a.mocks.concat(b.mocks).filter(function (x) { if (!x || seen[x.d]) return false; seen[x.d] = 1; return true; })
      .sort(function (x, y) { return x.d - y.d; }).slice(-30);
    [a.badges, b.badges].forEach(function (bs) { Object.keys(bs).forEach(function (k) { m.badges[k] = Math.min(m.badges[k] || Infinity, bs[k]); }); });
    Object.keys(m.tiers).forEach(function (k) { m.tiers[k] = Math.max(a.tiers[k] || 0, b.tiers[k] || 0); });
    return m;
  }
  function push(keepalive) {
    if (!canSync()) return;
    clearTimeout(pushTimer);
    var body = JSON.stringify(S);
    if (body === lastPushed) return;
    remotePut(S, keepalive).then(function () { lastPushed = body; conflictTries = 0; setSync("ok"); }, function (e) {
      if (e && e.conflict && conflictTries++ < 2) pull(); // fetch what the other device saved, merge, try again
      else setSync("error");
    });
  }
  function pull() {
    if (!canSync()) return;
    setSync("busy");
    remoteGet().then(function (remote) {
      if (remote && S && profile === "brianna") {
        var before = JSON.stringify(S);
        S = mergeStates(S, normalize(remote));
        if (JSON.stringify(S) !== before) {
          lsSet(PREFIX + profile, JSON.stringify(S));
          // don't redraw in the middle of a question or a flashcard
          if (view !== "quiz" && view !== "cardrun" && view !== "results" && view !== "carddone") render();
        }
      }
      setSync("ok");
      push();
    }, function () { setSync("error"); });
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) push(true); else pull(); });

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function dayStr(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function today() { return dayStr(new Date()); }
  function yesterday() { var d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); }
  function displayName() { return profile === "guest" ? "Guest" : "Brianna"; }

  // set: "core" = official questions + handbook must-knows, "extra" = the other handbook questions, empty = both
  function inSet(q, set) { return !set || (set === "core") === !!(q.official || q.likely); }
  var SETS = { core: ["Core questions", "The state's " + OFFICIAL.length + " official practice questions, word for word, plus " + LIKELY.length + " from passages the handbook marks “Required” or “Test”"], extra: ["Handbook extras", "Everything else the handbook covers, for going beyond the core"] };
  function topicStats(tid, set) {
    var qs = TBY[tid].qs.filter(function (q) { return inSet(q, set); }), ok = 0, seen = 0;
    qs.forEach(function (q) { var r = S.q[q.id]; if (r) { seen++; if (r.ok) ok++; } });
    return { ok: ok, seen: seen, total: qs.length, pct: qs.length ? ok / qs.length : 0 };
  }
  function starsFor(p) { return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.4 ? 1 : 0; }
  function masteredIn(list) {
    var ok = 0;
    list.forEach(function (q) { var r = S.q[q.id]; if (r && r.ok) ok++; });
    return ok;
  }
  // Official questions are the closest thing to the real test, so they count for most of the score.
  function readiness() { return 0.7 * masteredIn(CORE) / CORE.length + 0.3 * masteredIn(EXTRA) / EXTRA.length; }
  function levelOf(xp) { var i = 0; LEVELS.forEach(function (l, k) { if (xp >= l[0]) i = k; }); return i; }
  function streakNow() { return (S.streak.day === today() || S.streak.day === yesterday()) ? S.streak.n : 0; }
  function deckIds() { return Object.keys(S.deck); }
  function dueIds() { return deckIds().filter(function (id) { return (S.deck[id].due || 0) <= S.deckSession; }); }
  function snapshot() {
    var st = {};
    TOPICS.forEach(function (t) { st[t.id] = starsFor(topicStats(t.id).pct); });
    return { xp: S.xp, level: levelOf(S.xp), ready: readiness(), stars: st };
  }
  function readyWord(r) {
    return r >= 0.85 ? "Test ready" : r >= 0.6 ? "Almost there" : r >= 0.3 ? "Building up" : r > 0 ? "Getting started" : "Let's begin";
  }

  /* ---------- recording answers ---------- */
  function touchStreak() {
    var t = today();
    if (S.streak.day === t) return;
    S.streak.n = S.streak.day === yesterday() ? S.streak.n + 1 : 1;
    S.streak.day = t;
  }
  function record(id, correct) {
    var r = S.q[id] || (S.q[id] = { s: 0, c: 0, ok: false, t: 0 });
    r.s++; r.t = Date.now(); r.ok = correct;
    if (correct) {
      r.c++; S.xp += 10;
      var d = S.deck[id];
      if (d) { d.run++; d.due = S.deckSession + 1; d.u = Date.now(); if (d.run >= CARD_RUN) { delete S.deck[id]; S.done[id] = Date.now(); S.cleared++; } }
    } else {
      S.xp += 2;
      S.deck[id] = { run: 0, due: 0, m: Date.now(), u: Date.now() }; // m: when it was missed, u: last change
    }
    touchStreak();
    save();
  }
  function goalPct(g) { return masteredIn(g.list) / g.list.length; }
  function tierOf(p) { var n = 0; TIERS.forEach(function (t, i) { if (p >= t[0] - 1e-9) n = i + 1; }); return n; }
  // Medals stay earned even if a later miss drops the percentage. Returns celebrations for newly reached ones.
  function awardTiers() {
    var out = [];
    GOALS.forEach(function (g) {
      var p = goalPct(g), n = tierOf(p);
      if (n > (S.tiers[g.id] || 0)) {
        S.tiers[g.id] = n;
        var t = TIERS[n - 1];
        out.push({ emoji: t[1], kicker: "Goal medal", title: g.name + ": " + t[2], text: n === TIERS.length ? "Every single one mastered. 100%!" : Math.round(t[0] * 100) + "% mastered. Next: " + TIERS[n][2] + " at " + Math.round(TIERS[n][0] * 100) + "%" });
      }
    });
    return out;
  }
  function awardBadges(extra) {
    var got = [];
    function give(k) { if (!S.badges[k]) { S.badges[k] = Date.now(); got.push(k); } }
    (extra || []).forEach(give);
    if (S.rounds >= 1) give("first");
    if (S.streak.n >= 3) give("streak3");
    if (S.streak.n >= 7) give("streak7");
    if (S.cleared > 0 && deckIds().length === 0) give("clean");
    var golds = TOPICS.filter(function (t) { return starsFor(topicStats(t.id).pct) === 3; }).length;
    if (golds >= 1) give("gold1");
    if (golds === TOPICS.length) give("goldall");
    if (Object.keys(S.q).length >= QS.length) give("explorer");
    if (GOALS.every(function (g) { return (S.tiers[g.id] || 0) === TIERS.length; })) give("legend");
    return got;
  }

  /* ---------- choosing questions ---------- */
  function pickPractice(tid, n, set) {
    var pool = (tid ? TBY[tid].qs : QS).filter(function (q) { return inSet(q, set); }), wrong = [], unseen = [], ok = [];
    pool.forEach(function (q) { var r = S.q[q.id]; if (!r) unseen.push(q); else if (!r.ok) wrong.push(q); else ok.push(q); });
    shuffle(wrong); shuffle(unseen);
    var rank = function (q) { return q.official ? 2 : q.likely ? 1 : 0; };
    unseen.sort(function (a, b) { return rank(b) - rank(a); }); // official first, then handbook must-knows
    ok.sort(function (a, b) { return S.q[a.id].t - S.q[b.id].t; });
    var out = wrong.slice(0, 4).concat(unseen, wrong.slice(4), ok).slice(0, n);
    return shuffle(out).map(function (q) { return q.id; });
  }
  function pickMock() {
    // Like the state's practice test: 25 at random, here from the core set.
    return shuffle(CORE.slice()).slice(0, MOCK_N).map(function (q) { return q.id; });
  }
  function pickDrill() {
    var out = shuffle(deckIds()).slice(0, 10);
    var weak = TOPICS.slice().sort(function (a, b) { return topicStats(a.id).pct - topicStats(b.id).pct; }).slice(0, 3);
    var extra = [];
    weak.forEach(function (t) { pickPractice(t.id, 6).forEach(function (id) { if (out.indexOf(id) < 0 && extra.indexOf(id) < 0) extra.push(id); }); });
    shuffle(extra);
    while (out.length < DRILL_N && extra.length) out.push(extra.pop());
    return shuffle(out);
  }

  /* ---------- quiz flow ---------- */
  function startQuiz(mode, ids, title, topic, set) {
    if (!ids.length) return;
    var order = {};
    ids.forEach(function (id) { var q = QBY[id]; order[id] = q.order ? q.order.slice() : q.tf ? ["True", "False"] : shuffle(q.choices.slice()); });
    sess = { mode: mode, title: title, topic: topic || null, set: set || "", ids: ids, order: order, i: 0, picked: null, locked: false, answers: [], before: snapshot() };
    go("quiz");
  }
  function pick(choice) {
    if (!sess || sess.locked) return;
    sess.picked = choice;
    if (sess.mode === "mock") { render(); return; }
    commit();
    render();
    var fb = $app.querySelector(".feedback");
    if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }
  function commit() {
    var q = QBY[sess.ids[sess.i]], correct = sess.picked === q.choices[0];
    sess.locked = true;
    sess.answers.push({ id: q.id, picked: sess.picked, correct: correct });
    record(q.id, correct);
  }
  function next() {
    if (!sess) return;
    if (sess.mode === "mock") { if (sess.picked == null) return; commit(); }
    else if (!sess.locked) return;
    sess.i++; sess.picked = null; sess.locked = false;
    if (sess.i >= sess.ids.length) finish(); else render(true);
  }
  function finish() {
    var score = sess.answers.filter(function (a) { return a.correct; }).length, total = sess.answers.length;
    var extra = [], bonus = 0, passed = null;
    S.rounds++;
    if (sess.mode === "mock") {
      passed = score >= PASS;
      S.mocks.push({ d: Date.now(), score: score });
      if (S.mocks.length > 30) S.mocks = S.mocks.slice(-30);
      if (passed) { bonus += 50; extra.push("mockpass"); }
      if (score === MOCK_N) extra.push("ace");
    } else if (score === total && total >= ROUND_N) { bonus += 20; extra.push("perfect"); }
    S.xp += bonus;
    var medals = awardTiers();
    var newBadges = awardBadges(extra);
    var after = snapshot(), before = sess.before;
    result = {
      mode: sess.mode, title: sess.title, topic: sess.topic, set: sess.set, score: score, total: total, passed: passed, bonus: bonus,
      before: before, after: after,
      missed: sess.answers.filter(function (a) { return !a.correct; }),
      newStars: TOPICS.filter(function (t) { return after.stars[t.id] > before.stars[t.id]; }).map(function (t) { return t.id; }),
      newBadges: newBadges, levelUp: after.level > before.level
    };
    save();
    push();
    sess = null;
    go("results");
    var queue = [];
    if (result.levelUp) queue.push({ emoji: "⬆️", kicker: "Level up!", title: LEVELS[after.level][1], text: "Level " + (after.level + 1) + " of " + LEVELS.length });
    queue = queue.concat(medals);
    newBadges.forEach(function (k) { queue.push({ emoji: BADGES[k][0], kicker: "New badge", title: BADGES[k][1], text: BADGES[k][2] }); });
    var big = medals.length || result.levelUp || newBadges.length || result.newStars.length || passed || (result.mode !== "mock" && score === total);
    if (big) confetti();
    celebrate(queue);
  }

  /* ---------- flashcards ---------- */
  function startCards(all) {
    var ids = all ? deckIds() : dueIds();
    if (!ids.length) return;
    S.deckSession++;
    cards = { queue: shuffle(ids), i: 0, flipped: false, got: 0, mastered: 0, again: {}, before: snapshot() };
    save();
    go("cardrun");
  }
  function cardAnswer(got) {
    var id = cards.queue[cards.i], d = S.deck[id];
    if (d) {
      if (got) {
        cards.got++; S.xp += 5; d.run++; d.due = S.deckSession + 1; d.u = Date.now();
        if (d.run >= CARD_RUN) { delete S.deck[id]; S.done[id] = Date.now(); S.cleared++; cards.mastered++; }
      } else {
        d.run = 0; d.due = 0; d.u = Date.now();
        if (!cards.again[id]) { cards.again[id] = 1; cards.queue.push(id); }
      }
      touchStreak();
    }
    cards.i++; cards.flipped = false;
    save();
    if (cards.i >= cards.queue.length) {
      var medals = awardTiers(), newBadges = awardBadges(), lvl = levelOf(S.xp) > cards.before.level;
      cards.done = true; save(); push();
      go("carddone");
      var queue = [];
      if (lvl) queue.push({ emoji: "⬆️", kicker: "Level up!", title: LEVELS[levelOf(S.xp)][1], text: "Level " + (levelOf(S.xp) + 1) + " of " + LEVELS.length });
      queue = queue.concat(medals);
      newBadges.forEach(function (k) { queue.push({ emoji: BADGES[k][0], kicker: "New badge", title: BADGES[k][1], text: BADGES[k][2] }); });
      if (queue.length || cards.mastered) confetti();
      celebrate(queue);
    } else render(true);
  }

  /* ---------- "what next" ---------- */
  function nextBest() {
    var due = dueIds().length, r = readiness();
    if (!Object.keys(S.q).length) return { act: "mixed", label: "Start your first round", sub: ROUND_N + " quick questions" };
    if (due >= 5) return { act: "cards", label: "Review " + due + " missed cards", sub: "Turn your misses into wins" };
    if (r >= 0.8 && !S.mocks.some(function (m) { return m.score >= PASS; })) return { act: "mock", label: "Take a mock test", sub: "25 questions, just like test day" };
    var t = TOPICS.slice().sort(function (a, b) { return topicStats(a.id).pct - topicStats(b.id).pct; })[0];
    if (topicStats(t.id).pct >= 0.9) return { act: "mock", label: "Take a mock test", sub: "Keep your skills sharp" };
    return { act: "topic:" + t.id, label: "Practice " + t.name, sub: "Your weakest topic right now" };
  }

  /* ---------- rendering ---------- */
  function go(v, a) { view = v; arg = a == null ? null : a; confirmReset = false; render(true); }

  function starsHtml(n, cls) {
    var s = "";
    for (var i = 1; i <= 3; i++) s += '<span class="star' + (i <= n ? " on" : "") + '">★</span>';
    return '<span class="stars ' + (cls || "") + '" aria-label="' + n + ' of 3 stars">' + s + "</span>";
  }
  function ring(from, to, size) {
    var C = 2 * Math.PI * 52;
    return '<div class="ring" style="--size:' + size + 'px"><svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="ring-bg" cx="60" cy="60" r="52"/>' +
      '<circle class="ring-fg" cx="60" cy="60" r="52" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - from)).toFixed(1) + '" data-to="' + (C * (1 - to)).toFixed(1) + '"/></svg>' +
      '<div class="ring-label"><b data-count-from="' + Math.round(from * 100) + '" data-count-to="' + Math.round(to * 100) + '">' + Math.round(from * 100) + '</b><span>%</span></div></div>';
  }
  function topicRow(t, act, set) {
    var st = topicStats(t.id, set);
    if (!st.total) return "";
    return '<button class="row" data-act="' + act + ":" + t.id + (set ? ":" + set : "") + '">' +
      '<span class="row-icon" aria-hidden="true">' + t.icon + "</span>" +
      '<span class="row-main"><span class="row-title">' + esc(t.name) + "</span>" +
      '<span class="bar"><span style="width:' + Math.round(st.pct * 100) + '%"></span></span>' +
      '<span class="row-sub">' + st.ok + " of " + st.total + " mastered</span></span>" +
      starsHtml(starsFor(st.pct)) + "</button>";
  }
  function signHtml(q) {
    if (q.img) return '<div class="sign photo"><img src="' + esc(q.img) + '" alt="Picture for this question"></div>';
    return q.sign && SIGNS[q.sign] ? '<div class="sign">' + SIGNS[q.sign] + "</div>" : "";
  }
  function sourceHtml(q) { return q.official ? "Official practice test question" : "Handbook page " + q.p; }

  var VIEWS = {
    login: function () {
      return '<section class="login">' +
        '<div class="hero-sign" aria-hidden="true">' + SIGNS.signalAhead + "</div>" +
        "<h1>Arkansas Permit Test Prep</h1>" +
        '<p class="lead">Who\'s studying?</p>' +
        '<button class="btn big" data-act="login:brianna">Brianna</button>' +
        '<button class="btn big ghost" data-act="login:guest">Guest</button>' +
        '<p class="fine">Brianna\'s progress is saved on this device. Guest is just for trying it out.</p></section>';
    },

    pin: function () {
      return '<section class="login"><div class="big-emoji" aria-hidden="true">🔑</div><h1>Hi, Brianna</h1><p class="lead">Enter your code</p>' +
        '<input id="pin" class="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="Code">' +
        (pinError ? '<p class="pin-error" role="alert">' + pinError + "</p>" : "") +
        '<button class="btn big" data-act="pinok">Continue</button><button class="btn big ghost" data-act="go:login">Back</button>' +
        '<p class="fine">The code unlocks saving across your devices.</p></section>';
    },

    home: function () {
      var r = readiness(), lv = levelOf(S.xp), nb = nextBest(), nextAt = LEVELS[lv + 1] ? LEVELS[lv + 1][0] : null;
      var lvPct = nextAt ? (S.xp - LEVELS[lv][0]) / (nextAt - LEVELS[lv][0]) : 1, streak = streakNow();
      var earned = Object.keys(BADGES).filter(function (k) { return S.badges[k]; });
      var h = '<header class="top"><div><p class="kicker">' + (profile === "guest" ? "Guest mode: nothing is saved" : "Welcome back") + "</p><h1>Hi, " + displayName() + "</h1></div>" +
        '<button class="icon-btn" data-act="go:more" aria-label="Settings">⚙️</button></header>';
      h += '<section class="card ready">' + ring(0, r, 132) +
        '<div><p class="kicker">Readiness</p><p class="ready-word">' + readyWord(r) + "</p>" +
        '<p class="muted">' + masteredIn(CORE) + " of " + CORE.length + " core questions mastered, " + masteredIn(EXTRA) + " of " + EXTRA.length + " handbook extras</p></div></section>";
      h += '<section class="stats"><div class="stat"><b>' + (streak ? "🔥 " + streak : "–") + "</b><span>day streak</span></div>" +
        '<div class="stat"><b>' + S.xp + "</b><span>XP</span></div>" +
        '<div class="stat"><b>' + deckIds().length + "</b><span>missed cards</span></div></section>";
      h += '<section class="card level"><div class="level-head"><span>Level ' + (lv + 1) + "</span><b>" + LEVELS[lv][1] + "</b></div>" +
        '<div class="bar thick"><span style="width:' + Math.round(lvPct * 100) + '%"></span></div>' +
        '<p class="muted">' + (nextAt ? (nextAt - S.xp) + " XP to " + LEVELS[lv + 1][1] : "Top level reached") + "</p></section>";
      h += '<button class="btn big cta" data-act="' + nb.act + '"><span>' + esc(nb.label) + "</span><small>" + esc(nb.sub) + "</small></button>";
      h += "<h2>Goals</h2>" + '<div class="list goals">' + GOALS.map(function (g) {
        var p = goalPct(g), have = S.tiers[g.id] || 0, nextT = TIERS[have];
        return '<button class="row goal' + (have === TIERS.length ? " done" : "") + '" data-act="mixed:' + g.id + '"><span class="row-icon" aria-hidden="true">' + g.icon + '</span>' +
          '<span class="row-main"><span class="row-title">' + g.name + '</span>' +
          '<span class="medals" aria-label="' + have + ' of ' + TIERS.length + ' medals">' + TIERS.map(function (t, i) { return '<span class="medal' + (i < have ? " on" : "") + '" title="' + t[2] + " at " + Math.round(t[0] * 100) + '%">' + t[1] + "</span>"; }).join("") + "</span>" +
          '<span class="bar thick"><span style="width:' + Math.round(p * 100) + '%"></span></span>' +
          '<span class="row-sub">' + masteredIn(g.list) + " of " + g.list.length + " mastered (" + Math.floor(p * 100) + "%)" + (nextT ? " · " + nextT[2] + " at " + Math.round(nextT[0] * 100) + "%" : " · all medals earned") + "</span></span></button>";
      }).join("") + "</div>";
      h += "<h2>Topics</h2>" + '<div class="list">' + TOPICS.map(function (t) { return topicRow(t, "topic"); }).join("") + "</div>";
      h += "<h2>Badges</h2>" + '<div class="badges">' + Object.keys(BADGES).map(function (k) {
        var on = S.badges[k];
        return '<div class="badge' + (on ? " on" : "") + '"><span aria-hidden="true">' + (on ? BADGES[k][0] : "🔒") + "</span><b>" + BADGES[k][1] + "</b><small>" + BADGES[k][2] + "</small></div>";
      }).join("") + "</div>";
      h += '<p class="fine">' + earned.length + " of " + Object.keys(BADGES).length + " badges earned</p>";
      return h;
    },

    practice: function () {
      var set = practiceSet, list = set === "core" ? CORE : EXTRA;
      return '<header class="top"><div><p class="kicker">' + ROUND_N + ' questions a round</p><h1>Practice</h1></div></header>' +
        '<div class="seg" role="tablist">' + ["core", "extra"].map(function (k) {
          return '<button role="tab" aria-selected="' + (k === set) + '" class="' + (k === set ? "on" : "") + '" data-act="pset:' + k + '">' + (k === "core" ? "Core" : "Handbook extras") + "</button>";
        }).join("") + "</div>" +
        '<section class="card setinfo"><p class="ready-word">' + SETS[set][0] + '</p><p class="muted">' + SETS[set][1] + '.</p>' +
        '<div class="bar thick"><span style="width:' + Math.round(masteredIn(list) / list.length * 100) + '%"></span></div>' +
        '<p class="muted">' + masteredIn(list) + " of " + list.length + " mastered</p></section>" +
        '<button class="btn big cta" data-act="mixed:' + set + '"><span>Mixed round</span><small>' + (set === "core" ? "Start here. These are closest to the real test" : "For when the core feels easy") + "</small></button>" +
        "<h2>Or pick a topic</h2>" + '<div class="list">' + TOPICS.map(function (t) { return topicRow(t, "topic", set); }).join("") + "</div>";
    },

    quiz: function () {
      var q = QBY[sess.ids[sess.i]], n = sess.ids.length, mock = sess.mode === "mock", correct = q.choices[0];
      var h = '<header class="quiz-top"><button class="icon-btn" data-act="quit" aria-label="Quit">✕</button>' +
        '<div class="bar thick"><span style="width:' + Math.round((sess.i + (sess.locked ? 1 : 0)) / n * 100) + '%"></span></div>' +
        '<span class="count">' + (sess.i + 1) + "/" + n + "</span></header>";
      h += '<section class="question" data-qid="' + q.id + '">' + signHtml(q) + (q.official ? '<p class="tag">Official question</p>' : q.likely ? '<p class="tag gold">Handbook must-know</p>' : "") + (q.tf ? '<p class="kicker">True or false?</p>' : "") + '<h1 class="q">' + esc(q.q) + "</h1></section>";
      h += '<div class="choices' + (q.tf ? " tf" : "") + '">' + sess.order[q.id].map(function (c, ci) {
        var cls = "choice";
        if (sess.locked) { if (c === correct) cls += " right"; else if (c === sess.picked) cls += " wrong"; else cls += " dim"; }
        else if (c === sess.picked) cls += " sel";
        return '<button class="' + cls + '" data-act="pick" data-choice="' + esc(c) + '"' + (sess.locked ? " disabled" : "") + '><kbd aria-hidden="true">' + (ci + 1) + "</kbd>" + esc(c) + "</button>";
      }).join("") + "</div>";
      if (sess.locked) {
        var ok = sess.picked === correct;
        h += '<section class="feedback ' + (ok ? "good" : "bad") + '"><b>' + (ok ? "Correct! +10 XP" : "Not quite") + "</b>" + (q.why ? "<p>" + esc(q.why) + "</p>" : "") + "<small>" + sourceHtml(q) + (ok ? "" : " · added to your missed cards") + "</small></section>";
      }
      h += '<p class="fine keys">Keyboard: ' + (q.tf ? "T or F" : "1, 2 or 3") + " to answer, Enter for next</p>";
      var last = sess.i === n - 1;
      if (sess.locked || mock) h += '<div class="sticky"><button class="btn big" data-act="next"' + (mock && sess.picked == null ? " disabled" : "") + ">" + (last ? "Finish" : "Next") + "</button></div>";
      return h;
    },

    results: function () {
      var R = result, mock = R.mode === "mock", pct = R.total ? R.score / R.total : 0;
      var head = mock ? (R.passed ? "You passed!" : "Not yet") : pct === 1 ? "Perfect!" : pct >= 0.8 ? "Great round!" : pct >= 0.5 ? "Good work" : "Keep at it";
      var h = '<section class="result-head ' + (mock ? (R.passed ? "pass" : "fail") : "") + '"><p class="kicker">' + esc(R.title) + "</p><h1>" + head + "</h1>" +
        '<p class="score"><b data-count-from="0" data-count-to="' + R.score + '">0</b><span> / ' + R.total + "</span></p>" +
        (mock ? '<p class="muted">Pass mark: ' + PASS + " of " + MOCK_N + "</p>" : "") + "</section>";
      h += '<section class="card ready">' + ring(R.before.ready, R.after.ready, 110) +
        '<div><p class="kicker">Readiness</p><p class="ready-word">' + readyWord(R.after.ready) + "</p>" +
        '<p class="xp-gain">+<b data-count-from="0" data-count-to="' + (R.after.xp - R.before.xp) + '">0</b> XP' + (R.bonus ? " (includes +" + R.bonus + " bonus)" : "") + "</p></div></section>";
      if (R.newStars.length) {
        h += '<section class="card newstars"><p class="kicker">New stars</p>' + R.newStars.map(function (tid) {
          return '<div class="newstar"><span>' + TBY[tid].icon + " " + esc(TBY[tid].name) + "</span>" + starsHtml(R.after.stars[tid], "pop") + "</div>";
        }).join("") + "</section>";
      }
      if (R.missed.length) {
        h += "<h2>Review what you missed</h2>" + R.missed.map(function (a) {
          var q = QBY[a.id];
          return '<article class="card miss">' + signHtml(q) + '<p class="miss-q">' + esc(q.q) + '</p><p class="miss-you">You said: ' + esc(a.picked) + '</p><p class="miss-a">Answer: ' + esc(q.choices[0]) + '</p>' + (q.why ? '<p class="muted">' + esc(q.why) + "</p>" : "") + "</article>";
        }).join("");
        h += '<button class="btn big" data-act="cards">Practice these as flashcards</button>';
      }
      h += '<button class="btn big' + (R.missed.length ? " ghost" : "") + '" data-act="' + (mock ? "mock" : R.mode === "drill" ? "drill" : R.topic ? "topic:" + R.topic + (R.set ? ":" + R.set : "") : "mixed" + (R.set ? ":" + R.set : "")) + '">' + (mock ? "Take another mock test" : "Another round") + "</button>" +
        '<button class="btn big ghost" data-act="go:home">Home</button>';
      return h;
    },

    cards: function () {
      var all = deckIds().length, due = dueIds().length;
      var h = '<header class="top"><div><p class="kicker">Questions you missed</p><h1>Missed cards</h1></div></header>';
      if (!all) {
        return h + '<section class="card empty"><div class="big-emoji" aria-hidden="true">✨</div><h2>No missed cards</h2>' +
          '<p class="muted">Any question you get wrong shows up here as a flashcard. Get it right ' + CARD_RUN + " times and it's gone for good.</p>" +
          '<button class="btn big" data-act="mixed">Practice a round</button></section>';
      }
      h += '<section class="card deck"><div class="deck-count"><b>' + all + "</b><span>in your deck</span></div>" +
        '<div class="deck-count"><b>' + due + "</b><span>ready now</span></div>" +
        '<div class="deck-count"><b>' + S.cleared + "</b><span>cleared</span></div></section>";
      if (due) h += '<button class="btn big cta" data-act="cardsgo"><span>Review ' + due + " card" + (due === 1 ? "" : "s") + "</span><small>Flip, check yourself, be honest</small></button>";
      else h += '<section class="card empty"><div class="big-emoji" aria-hidden="true">😌</div><h2>All caught up</h2><p class="muted">Your ' + all + " card" + (all === 1 ? " is" : "s are") + ' resting until your next session. Spacing them out is what makes them stick.</p></section>' +
        '<button class="btn big ghost" data-act="cardsall">Review them anyway</button>';
      h += '<p class="fine">Get a card right ' + CARD_RUN + " times in a row to clear it.</p>";
      return h;
    },

    cardrun: function () {
      var id = cards.queue[cards.i], q = QBY[id], n = cards.queue.length, d = S.deck[id] || { run: 0 };
      var h = '<header class="quiz-top"><button class="icon-btn" data-act="go:cards" aria-label="Close">✕</button>' +
        '<div class="bar thick"><span style="width:' + Math.round(cards.i / n * 100) + '%"></span></div><span class="count">' + (cards.i + 1) + "/" + n + "</span></header>";
      h += '<button class="flip' + (cards.flipped ? " flipped" : "") + '" data-act="flip" aria-label="Flip card"><span class="flip-inner">' +
        '<span class="face front">' + signHtml(q) + (q.tf ? '<span class="kicker">True or false?</span>' : "") + '<span class="q">' + esc(q.q) + '</span><span class="hint">Tap to see the answer</span></span>' +
        '<span class="face back"><span class="kicker">Answer</span><span class="q">' + esc(q.choices[0]) + '</span><span class="why">' + esc(q.why) + '</span><span class="hint">' + sourceHtml(q) + "</span></span></span></button>";
      h += '<p class="fine dots">Streak on this card: ' + [0, 1, 2].map(function (i) { return '<span class="dot' + (i < d.run ? " on" : "") + '"></span>'; }).join("") + "</p>";
      h += '<p class="fine keys">Keyboard: Space to flip, → got it, ← still learning</p>';
      h += '<div class="sticky two"' + (cards.flipped ? "" : " hidden") + '><button class="btn big bad" data-act="cardno">Still learning</button><button class="btn big good" data-act="cardyes">Got it</button></div>';
      return h;
    },

    carddone: function () {
      var left = deckIds().length;
      return '<section class="result-head"><div class="big-emoji" aria-hidden="true">' + (left ? "👏" : "🧹") + "</div><h1>" + (left ? "Nice work" : "Deck cleared!") + "</h1>" +
        '<p class="muted">You knew ' + cards.got + " card" + (cards.got === 1 ? "" : "s") + (cards.mastered ? " and cleared " + cards.mastered + " for good" : "") + ".</p></section>" +
        '<section class="card deck"><div class="deck-count"><b>' + left + '</b><span>left in deck</span></div><div class="deck-count"><b>' + S.cleared + "</b><span>cleared</span></div></section>" +
        '<button class="btn big" data-act="mixed">Practice a round</button><button class="btn big ghost" data-act="go:home">Home</button>';
    },

    cheat: function () {
      return '<header class="top"><div><p class="kicker">The short version</p><h1>Cheat sheet</h1></div></header>' +
        '<button class="row" data-act="go:numbers"><span class="row-icon" aria-hidden="true">🔢</span><span class="row-main"><span class="row-title">Numbers to know</span><span class="row-sub">Every distance, speed and limit in one list</span></span><span class="chev" aria-hidden="true">›</span></button>' +
        "<h2>By topic</h2>" + '<div class="list">' + TOPICS.map(function (t) {
          return '<button class="row" data-act="cheat:' + t.id + '"><span class="row-icon" aria-hidden="true">' + t.icon + '</span><span class="row-main"><span class="row-title">' + esc(t.name) + '</span><span class="row-sub">' + CHEATS[t.id].length + ' key facts</span></span><span class="chev" aria-hidden="true">›</span></button>';
        }).join("") + "</div>";
    },

    cheattopic: function () {
      var t = TBY[arg];
      return '<header class="top"><button class="back" data-act="go:cheat">‹ Cheat sheet</button></header><h1>' + t.icon + " " + esc(t.name) + "</h1>" +
        '<div class="facts">' + CHEATS[t.id].map(function (f) { return '<div class="fact"><b>' + esc(f[0]) + "</b><p>" + esc(f[1]) + "</p></div>"; }).join("") + "</div>" +
        '<div class="sticky"><button class="btn big" data-act="topic:' + t.id + '">Quiz me on this</button></div>';
    },

    numbers: function () {
      return '<header class="top"><button class="back" data-act="go:' + (arg || "cheat") + '">‹ Back</button></header><h1>🔢 Numbers to know</h1>' +
        '<div class="numbers">' + NUMBERS.map(function (n) { return '<div class="num"><b>' + esc(n[0]) + "</b><p>" + esc(n[1]) + "</p></div>"; }).join("") + "</div>";
    },

    test: function () {
      var best = S.mocks.reduce(function (m, x) { return Math.max(m, x.score); }, 0), lastFew = S.mocks.slice(-5);
      var h = '<header class="top"><div><p class="kicker">For the day before</p><h1>Test day prep</h1></div></header>';
      h += '<button class="btn big cta" data-act="mock"><span>Mock test</span><small>' + MOCK_N + " core questions, no hints, pass at " + PASS + "</small></button>";
      if (lastFew.length) {
        h += '<section class="card mocks"><p class="kicker">Recent mock tests · best ' + best + "/" + MOCK_N + '</p><div class="mock-row">' + lastFew.map(function (m) {
          return '<span class="mock ' + (m.score >= PASS ? "pass" : "fail") + '">' + m.score + "</span>";
        }).join("") + "</div></section>";
      }
      h += '<button class="row" data-act="drill"><span class="row-icon" aria-hidden="true">⚡</span><span class="row-main"><span class="row-title">Last-minute drill</span><span class="row-sub">Your missed cards and weakest topics, ' + DRILL_N + ' questions</span></span><span class="chev" aria-hidden="true">›</span></button>';
      h += '<button class="row" data-act="go:numbers:test"><span class="row-icon" aria-hidden="true">🔢</span><span class="row-main"><span class="row-title">Numbers to know</span><span class="row-sub">One last look at every number</span></span><span class="chev" aria-hidden="true">›</span></button>';
      h += '<a class="row" href="https://quiz.ark.org/quiz/1" target="_blank" rel="noopener"><span class="row-icon" aria-hidden="true">🏛️</span><span class="row-main"><span class="row-title">Official State Police practice test</span><span class="row-sub">Free, 25 questions, drawn from the real test. Opens in a new tab</span></span><span class="chev" aria-hidden="true">↗</span></a>';
      h += '<section class="card tips"><p class="kicker">What to expect</p><ul>' +
        "<li>Questions are <b>True/False</b> or <b>pick one of three</b>. The ones marked Official here are the state's own.</li>" +
        "<li>Read the whole question. Words like <b>never</b>, <b>always</b> and <b>within</b> change the answer.</li>" +
        "<li>Know the numbers cold: parking distances, following distance, alcohol limits.</li>" +
        "<li>Bring your glasses or contacts if you wear them. There's a vision test too.</li>" +
        "<li>Sleep beats cramming. Do one drill in the morning and stop.</li></ul></section>";
      return h;
    },

    more: function () {
      var h = '<header class="top"><button class="back" data-act="go:home">‹ Home</button></header><h1>Settings</h1>' +
        '<section class="card"><p class="kicker">Signed in as</p><p class="ready-word">' + displayName() + '</p><button class="btn ghost" data-act="logout">Switch user</button></section>';
      if (profile !== "guest") h += '<section class="card"><p class="kicker">Saving</p><p class="muted" id="syncnote">' + SYNC_TEXT[syncState] + "</p></section>";
      if (profile !== "guest") {
        h += '<section class="card"><p class="kicker">Start over</p><p class="muted">Erases Brianna\'s progress, cards, XP and badges' + (syncOn ? " on every device" : " on this device") + '.</p>' +
          (confirmReset ? '<button class="btn bad" data-act="resetyes">Yes, erase everything</button> <button class="btn ghost" data-act="resetno">Cancel</button>'
                        : '<button class="btn ghost" data-act="reset">Reset progress</button>') + "</section>";
      }
      h += '<section class="card"><p class="kicker">About the questions</p><p class="muted">The core set is ' + CORE.length + " questions: the " + OFFICIAL.length + " marked “Official” are the Arkansas State Police practice test's own questions, word for word (the state says they are drawn from the real knowledge test and the study guide), and the " + LIKELY.length + " marked “Handbook must-know” come from passages the handbook marks “Required” or “Test”. The mock test uses only the core set. The " + EXTRA.length + " handbook extras were written from the official Arkansas Driver License Study Guide (Volume 1, Edition 10, November 2026) to cover the rest of it. The real test can include questions that are in neither set. The pass mark used here (" + PASS + " of " + MOCK_N + ") is the commonly reported one; the handbook itself doesn't state it.</p></section>";
      return h;
    }
  };

  var TABS = [["home", "🏠", "Home"], ["practice", "✏️", "Practice"], ["cards", "🃏", "Cards"], ["cheat", "📋", "Cheat sheet"], ["test", "🎯", "Test day"]];
  var TAB_OF = { cheattopic: "cheat", numbers: "cheat", more: "home", results: null, carddone: "cards" };

  function render(scrollTop) {
    if (!S && view !== "login" && view !== "pin") view = "login";
    $app.className = "view-" + view;
    $app.innerHTML = VIEWS[view]();
    var focus = view === "login" || view === "pin" || view === "quiz" || view === "cardrun";
    $tabs.hidden = focus;
    if (!focus) {
      var cur = view in TAB_OF ? TAB_OF[view] : view, due = dueIds().length;
      if (view === "numbers" && arg === "test") cur = "test";
      $tabs.innerHTML = TABS.map(function (t) {
        return '<button data-act="go:' + t[0] + '"' + (t[0] === cur ? ' class="on" aria-current="page"' : "") + '><span class="tab-icon" aria-hidden="true">' + t[1] + "</span>" +
          (t[0] === "cards" && due ? '<i class="pip" aria-label="' + due + ' cards ready">' + due + "</i>" : "") + "<span>" + t[2] + "</span></button>";
      }).join("");
    }
    if (scrollTop) {
      window.scrollTo(0, 0);
      $app.classList.remove("enter"); void $app.offsetWidth; $app.classList.add("enter");
    }
    animateIn();
  }

  function animateIn() {
    var rings = $app.querySelectorAll(".ring-fg[data-to]"), counts = $app.querySelectorAll("[data-count-to]");
    function setFinal() {
      rings.forEach(function (r) { r.setAttribute("stroke-dashoffset", r.getAttribute("data-to")); });
    }
    if (reduced) { setFinal(); counts.forEach(function (c) { c.textContent = c.getAttribute("data-count-to"); }); return; }
    requestAnimationFrame(function () { requestAnimationFrame(setFinal); });
    counts.forEach(function (c) {
      var from = +c.getAttribute("data-count-from"), to = +c.getAttribute("data-count-to");
      if (from === to) { c.textContent = to; return; }
      var t0 = null, dur = 900;
      function step(ts) {
        if (!c.isConnected) return;
        if (t0 == null) t0 = ts;
        var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        c.textContent = Math.round(from + (to - from) * e);
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- celebrations ---------- */
  var celebQueue = [];
  function celebrate(list) {
    celebQueue = celebQueue.concat(list);
    if ($overlay.hidden) showNextCeleb();
  }
  function showNextCeleb() {
    var c = celebQueue.shift();
    if (!c) { $overlay.hidden = true; $overlay.innerHTML = ""; return; }
    $overlay.hidden = false;
    $overlay.innerHTML = '<div class="celeb" role="dialog" aria-modal="true" aria-label="' + esc(c.kicker + ": " + c.title) + '"><div class="celeb-emoji" aria-hidden="true">' + c.emoji + '</div><p class="kicker">' + esc(c.kicker) + "</p><h2>" + esc(c.title) + '</h2><p class="muted">' + esc(c.text) + '</p><button class="btn big" data-act="celebok">Nice!</button></div>';
    var b = $overlay.querySelector("button"); if (b) b.focus();
  }
  function confetti() {
    if (reduced || !$confetti.getContext) return;
    var ctx = $confetti.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = window.innerWidth, H = window.innerHeight;
    $confetti.width = W * dpr; $confetti.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ["#FFCB05", "#3D5AFE", "#1E9E62", "#FF7A00", "#E0484D", "#B36BFF"], parts = [];
    for (var i = 0; i < 150; i++) parts.push({ x: Math.random() * W, y: -20 - Math.random() * H * 0.5, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4, w: 6 + Math.random() * 7, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: colors[i % colors.length] });
    var t0 = performance.now(), run = ++confetti.run;
    $confetti.style.display = "block";
    (function frame(t) {
      if (run !== confetti.run) return;
      var el = t - t0;
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = el > 2200 ? Math.max(0, 1 - (el - 2200) / 600) : 1;
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (el < 2800) requestAnimationFrame(frame); else { ctx.clearRect(0, 0, W, H); $confetti.style.display = "none"; }
    })(t0);
  }
  confetti.run = 0;

  /* ---------- actions ---------- */
  function act(name, a, b, el) {
    switch (name) {
      case "login":
        if (a === "brianna" && GH && !ghToken) { pinError = ""; go("pin"); break; }
        profile = a; S = load(a);
        if (a !== "guest") lsSet(PREFIX + "last", a);
        go("home"); pull(); break;
      case "pinok":
        var pinEl = document.getElementById("pin"), pin = pinEl ? pinEl.value.trim() : "";
        if (!pin) break;
        unlock(pin).then(function (tok) { ghToken = tok; lsSet(PREFIX + "gh", tok); act("login", "brianna"); },
          function () { pinError = "That code didn't work. Try again."; render(); var p2 = document.getElementById("pin"); if (p2) p2.focus(); });
        break;
      case "logout":
        if (GH) { push(); ghToken = null; lsDel(PREFIX + "gh"); } // the code is asked for again at the next sign-in
        save(); profile = null; S = null; sess = cards = result = null; lsDel(PREFIX + "last"); go("login"); break;
      case "go": go(a, b); break;
      case "pset": practiceSet = a; render(); break;
      case "mixed": startQuiz("practice", pickPractice(null, ROUND_N, a), a ? SETS[a][0] : "Mixed round", null, a); break;
      case "topic": startQuiz("practice", pickPractice(a, ROUND_N, b), TBY[a].name, a, b); break;
      case "mock": startQuiz("mock", pickMock(), "Mock test"); break;
      case "drill": startQuiz("drill", pickDrill(), "Last-minute drill"); break;
      case "pick": pick(el.getAttribute("data-choice")); break;
      case "next": next(); break;
      case "quit":
        if (sess && sess.answers.length && sess.mode !== "mock") finish();
        else { sess = null; go("home"); }
        break;
      case "cards": go("cards"); break;
      case "cardsgo": startCards(false); break;
      case "cardsall": startCards(true); break;
      case "flip":
        cards.flipped = !cards.flipped;
        el.classList.toggle("flipped", cards.flipped);
        var bar = $app.querySelector(".sticky.two"); if (bar) bar.hidden = !cards.flipped;
        break;
      case "cardyes": cardAnswer(true); break;
      case "cardno": cardAnswer(false); break;
      case "cheat": go("cheattopic", a); break;
      case "celebok": showNextCeleb(); break;
      case "reset": confirmReset = true; render(); break;
      case "resetno": confirmReset = false; render(); break;
      case "resetyes": S = fresh(); S.epoch = Date.now(); save(); go("home"); break;
    }
  }
  // Keyboard, for use on a computer: 1-3 (or T/F) answer, Enter goes on; Space flips a card, arrows grade it.
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key.toLowerCase(), hit = null;
    if (!$overlay.hidden) { if (k === "enter" || k === " ") hit = $overlay.querySelector("[data-act=celebok]"); }
    else if (view === "pin") { if (k === "enter") hit = $app.querySelector("[data-act=pinok]"); }
    else if (view === "quiz" && sess) {
      var btns = $app.querySelectorAll(".choice:not([disabled])");
      if (/^[1-3]$/.test(k)) hit = btns[+k - 1];
      else if ((k === "t" || k === "f") && QBY[sess.ids[sess.i]].tf) hit = btns[k === "t" ? 0 : 1];
      else if (k === "enter") hit = $app.querySelector("[data-act=next]:not([disabled])");
    } else if (view === "cardrun" && cards) {
      if (k === " " || k === "enter") hit = $app.querySelector("[data-act=flip]");
      else if (cards.flipped && k === "arrowright") hit = $app.querySelector("[data-act=cardyes]");
      else if (cards.flipped && k === "arrowleft") hit = $app.querySelector("[data-act=cardno]");
    }
    if (hit) { e.preventDefault(); hit.click(); }
  });
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var parts = el.getAttribute("data-act").split(":");
    act(parts[0], parts[1], parts[2], el);
  });

  /* ---------- boot ---------- */
  var last = lsGet(PREFIX + "last");
  if (last === "brianna" && (!GH || ghToken)) { profile = last; S = load(last); view = "home"; }
  render(true);
  pull();
})();
