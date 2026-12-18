/**
 * S2 Maths Quest · HKUGA College
 * Playful, Gamified, All-Light, iPad-First Learning Controller
 */
(function () {
  var STORAGE_KEY = 's2_maths_quest_v2';
  var LEGACY_KEY = 's2_maths_hub_v1';

  var CHAPTER_THEMES = {
    ch2: { emoji: '🧮', accent: '#3b82f6', soft: '#dbeafe', deep: '#1d4ed8', short: 'Polynomials & Indices' },
    ch3: { emoji: '🧩', accent: '#8b5cf6', soft: '#ede9fe', deep: '#6d28d9', short: 'Identities' },
    ch4: { emoji: '🍕', accent: '#06b6d4', soft: '#cffafe', deep: '#0e7490', short: 'Algebraic Fractions' },
    ch5: { emoji: '📈', accent: '#f97316', soft: '#ffedd5', deep: '#c2410c', short: 'Linear Equations' },
    ch7: { emoji: '📊', accent: '#ec4899', soft: '#fce7f3', deep: '#be185d', short: 'Data Handling' },
    ch8: { emoji: '☕', accent: '#22c55e', soft: '#dcfce7', deep: '#15803d', short: 'Rates & Ratios' }
  };

  var LEVEL_TITLES = [
    'Rookie', 'Explorer', 'Problem Solver', 'Math Ninja',
    'Algebra Ace', 'Data Wizard', 'Ratio Royalty', 'Grand Master'
  ];

  var BADGE_DEFS = [
    { id: 'first-step', ico: '🎯', name: 'First Step', desc: 'Solve 1 check question' },
    { id: 'skill-master', ico: '⭐', name: 'Skill Master', desc: 'Finish all checks in any 1 skill' },
    { id: 'chapter-champ', ico: '🏆', name: 'Chapter Champion', desc: 'Finish all checks in any chapter' },
    { id: 'lab-explorer', ico: '🔬', name: 'Lab Explorer', desc: 'Open Explore labs in 3 chapters' },
    { id: 'ut-warrior', ico: '⚔️', name: 'UT Warrior', desc: 'Get 5 UT MC right on first try' },
    { id: 'streak-3', ico: '🔥', name: 'On Fire', desc: 'Reach a 3-day study streak' },
    { id: 'card-reader', ico: '📖', name: 'Note Taker', desc: 'Reveal 15 summary cards' },
    { id: 'xp-500', ico: '💎', name: 'XP Hero', desc: 'Earn 500 XP total' },
    { id: 'mix-hero', ico: '⚡', name: 'Mixed Master', desc: 'Complete all 8 Mixed Challenge questions' }
  ];

  var HOOT_GOOD = [
    'Hoot hoot! Spot on! 🎉',
    'Brilliant! You nailed it!',
    'Yes! Maths master in the making!',
    'Correct! Keep the streak going!'
  ];

  var HOOT_BAD = [
    'Almost! Check one step again 🔍',
    'Not quite – try the hint!',
    'Good try! Look at the signs carefully.',
    'Oops! Mistakes help us learn. Try again!'
  ];

  // Persisted progress + session-only UI state
  var state = {
    solved: {},
    xp: 0,
    streak: 1,
    lastActiveDate: '',
    cardsRead: {},
    utCorrect: {},
    labsOpened: {},
    badges: {},
    lastRoute: '',

    // Session-only state
    wrongAttempts: {},
    utChoice: {},
    utFirstTried: {},
    stepCounts: {},
    deckIdxByChapter: {},
    qIdxBySkill: {},
    activeSkillByChapter: {},
    subModeBySkill: {},
    utIdxByChapter: {},
    utFilterSec: 'All',
    mixIds: [],
    mixIdx: 0
  };

  /* ========================================================================
     Utilities, Dates, Storage & Migration
     ======================================================================== */
  function todayLocalStr(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function loadState() {
    var loaded = false;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.solved = parsed.solved || {};
          state.xp = typeof parsed.xp === 'number' ? parsed.xp : 0;
          state.streak = typeof parsed.streak === 'number' ? parsed.streak : 1;
          state.lastActiveDate = parsed.lastActiveDate || '';
          state.cardsRead = parsed.cardsRead || {};
          state.utCorrect = parsed.utCorrect || {};
          state.labsOpened = parsed.labsOpened || {};
          state.badges = parsed.badges || {};
          state.lastRoute = parsed.lastRoute || '';
          loaded = true;
        }
      } else {
        // Migrate v1 solved progress once
        var oldRaw = localStorage.getItem(LEGACY_KEY);
        if (oldRaw) {
          var oldParsed = JSON.parse(oldRaw);
          if (oldParsed && oldParsed.solved) {
            state.solved = oldParsed.solved;
            state.xp = Object.keys(state.solved).length * 10;
          }
        }
      }
    } catch (e) { /* ignore storage errors */ }

    var today = todayLocalStr(0);
    var yesterday = todayLocalStr(-1);
    if (state.lastActiveDate === today) {
      state.streak = Math.max(1, state.streak || 1);
    } else if (state.lastActiveDate === yesterday) {
      state.streak = (state.streak || 1) + 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
    saveState();
    return loaded;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        solved: state.solved,
        xp: state.xp,
        streak: state.streak,
        lastActiveDate: state.lastActiveDate,
        cardsRead: state.cardsRead,
        utCorrect: state.utCorrect,
        labsOpened: state.labsOpened,
        badges: state.badges,
        lastRoute: state.lastRoute
      }));
    } catch (e) { /* ignore storage errors */ }
  }

  window.renderMathIn = function (root) {
    if (typeof renderMathInElement === 'function' && root) {
      renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  };

  function getChapters() {
    return (window.S2_HUB && window.S2_HUB.chapters) ? window.S2_HUB.chapters : [];
  }

  function getChapter(id) {
    return getChapters().find(function (c) { return c.id === id; });
  }

  function getTheme(chId) {
    return CHAPTER_THEMES[chId] || { emoji: '🦉', accent: '#6366f1', soft: '#e0e7ff', deep: '#4338ca', short: 'S2 Maths Quest' };
  }

  function applyTheme(chId) {
    var t = getTheme(chId);
    var root = document.documentElement;
    root.style.setProperty('--ch', t.accent);
    root.style.setProperty('--ch-soft', t.soft);
    root.style.setProperty('--ch-deep', t.deep);
  }

  function normalizeInput(s) {
    return String(s || '')
      .trim()
      .replace(/−/g, '-')
      .replace(/,/g, '')
      .replace(/\s+/g, '')
      .toLowerCase();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getChapterProgress(ch) {
    var total = 0, done = 0;
    ch.skills.forEach(function (sk) {
      sk.checks.forEach(function (q) {
        total++;
        if (state.solved[q.id]) done++;
      });
    });
    return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getSkillProgress(sk) {
    var total = sk.checks.length, done = 0;
    sk.checks.forEach(function (q) { if (state.solved[q.id]) done++; });
    return { done: done, total: total };
  }

  function getLevelInfo() {
    var lv = Math.floor(state.xp / 100) + 1;
    var title = LEVEL_TITLES[Math.min(lv - 1, LEVEL_TITLES.length - 1)];
    return { lv: lv, title: title, intoLv: state.xp % 100 };
  }

  function mascotSay(type) {
    var list = type === 'good' ? HOOT_GOOD : HOOT_BAD;
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ========================================================================
     Gamification: XP, Toasts, Confetti & Badges
     ======================================================================== */
  function showToast(text) {
    var host = document.getElementById('toastHost');
    if (!host) return;
    var pill = document.createElement('div');
    pill.className = 'toast-pill';
    pill.textContent = text;
    host.appendChild(pill);
    setTimeout(function () {
      if (pill.parentNode) pill.parentNode.removeChild(pill);
    }, 2400);
  }

  function burstConfetti(n) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var host = document.getElementById('confettiHost');
    if (!host) return;
    var colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899', '#22c55e', '#facc15'];
    var count = n || 24;
    var batch = [];
    for (var i = 0; i < count; i++) {
      var piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.left = Math.round(Math.random() * 100) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (1.2 + Math.random() * 0.6).toFixed(2) + 's';
      piece.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
      host.appendChild(piece);
      batch.push(piece);
    }
    setTimeout(function () {
      batch.forEach(function (el) {
        if (el.parentNode) el.parentNode.removeChild(el);
      });
    }, 2000);
  }

  function checkBadges() {
    var chapters = getChapters();
    var solvedKeys = Object.keys(state.solved).filter(function (k) { return state.solved[k]; });
    var anySkillDone = false;
    var anyChapterDone = false;
    chapters.forEach(function (ch) {
      var chDone = ch.skills.length > 0;
      ch.skills.forEach(function (sk) {
        var sp = getSkillProgress(sk);
        if (sp.total > 0 && sp.done === sp.total) anySkillDone = true;
        else chDone = false;
      });
      if (chDone) anyChapterDone = true;
    });

    var mixDone = state.mixIds.length > 0 && state.mixIds.every(function (id) { return !!state.solved[id]; });

    var conditions = {
      'first-step': solvedKeys.length >= 1,
      'skill-master': anySkillDone,
      'chapter-champ': anyChapterDone,
      'lab-explorer': Object.keys(state.labsOpened).length >= 3,
      'ut-warrior': Object.keys(state.utCorrect).length >= 5,
      'streak-3': state.streak >= 3,
      'card-reader': Object.keys(state.cardsRead).length >= 15,
      'xp-500': state.xp >= 500,
      'mix-hero': mixDone
    };

    var newlyUnlocked = [];
    BADGE_DEFS.forEach(function (b) {
      if (conditions[b.id] && !state.badges[b.id]) {
        state.badges[b.id] = true;
        newlyUnlocked.push(b);
      }
    });

    if (newlyUnlocked.length) {
      saveState();
      renderTopbar();
      newlyUnlocked.forEach(function (b) {
        showToast('🏅 Badge unlocked: ' + b.name);
      });
      burstConfetti(80);
    }
  }

  function addXP(n, reason) {
    if (!n) return;
    state.xp += n;
    saveState();
    renderTopbar();
    var chip = document.getElementById('xpChip');
    if (chip) {
      chip.classList.remove('anim-pop');
      void chip.offsetWidth;
      chip.classList.add('anim-pop');
    }
    showToast('+' + n + ' XP · ' + (reason || 'Nice work!'));
    checkBadges();
  }

  /* ========================================================================
     Topbar, Chapter Sheet & Modals
     ======================================================================== */
  function renderTopbar() {
    var info = getLevelInfo();
    var xpVal = document.getElementById('xpVal');
    var lvVal = document.getElementById('lvVal');
    var streakVal = document.getElementById('streakVal');
    var badgesLbl = document.getElementById('badgesCountLbl');
    if (xpVal) xpVal.textContent = state.xp + ' XP';
    if (lvVal) lvVal.textContent = 'Lv ' + info.lv;
    if (streakVal) streakVal.textContent = state.streak;
    if (badgesLbl) badgesLbl.textContent = Object.keys(state.badges).length + '/' + BADGE_DEFS.length;
  }

  function openChapterSheet() {
    var sheet = document.getElementById('chapterSheet');
    var body = document.getElementById('chapterSheetBody');
    var chapters = getChapters();
    var html = chapters.map(function (ch) {
      var t = getTheme(ch.id);
      var p = getChapterProgress(ch);
      return '<button class="sheet-ch-btn" data-sheet-route="#/' + ch.id + '/learn" type="button">' +
        '<span style="display:flex;align-items:center;gap:10px">' +
        '<span style="width:40px;height:40px;border-radius:12px;background:' + t.soft + ';display:inline-flex;align-items:center;justify-content:center;font-size:1.35rem">' + t.emoji + '</span>' +
        '<span><div style="font-size:0.78rem;color:' + t.deep + '">Ch. ' + ch.number + ' · ' + ch.ut + '</div><div>' + t.short + '</div></span>' +
        '</span>' +
        '<span class="pill font-mono">' + p.done + '/' + p.total + '</span>' +
        '</button>';
    }).join('');

    html += '<button class="sheet-ch-btn" data-sheet-route="#/mix" type="button" style="background:#eef2ff;border-color:#c7d2fe">' +
      '<span style="display:flex;align-items:center;gap:10px">' +
      '<span style="width:40px;height:40px;border-radius:12px;background:#ffffff;display:inline-flex;align-items:center;justify-content:center;font-size:1.35rem">⚡</span>' +
      '<span><div style="font-size:0.78rem;color:#4338ca">CH. 2–8</div><div>Mixed UT Challenge</div></span>' +
      '</span><span class="pill pill-ch">8 Qs</span></button>';

    html += '<div style="margin-top:8px;padding-top:12px;border-top:2px solid var(--border)">' +
      '<button class="btn btn-ghost" id="resetProgressSheetBtn" type="button" style="width:100%">↺ Reset progress</button>' +
      '</div>';

    body.innerHTML = html;
    body.querySelectorAll('[data-sheet-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeChapterSheet();
        navigate(btn.dataset.sheetRoute);
      });
    });
    document.getElementById('resetProgressSheetBtn').addEventListener('click', handleReset);
    sheet.classList.add('open');
  }

  function closeChapterSheet() {
    document.getElementById('chapterSheet').classList.remove('open');
  }

  function openBadgesModal() {
    checkBadges();
    var modal = document.getElementById('badgesModal');
    var grid = document.getElementById('badgesGrid');
    grid.innerHTML = BADGE_DEFS.map(function (b) {
      var unlocked = !!state.badges[b.id];
      return '<div class="badge-card ' + (unlocked ? '' : 'locked') + '">' +
        '<div class="badge-card-ico">' + b.ico + '</div>' +
        '<div class="badge-card-name">' + b.name + '</div>' +
        '<div class="badge-card-desc">' + (unlocked ? b.desc : '🔒 ' + b.desc) + '</div>' +
        '</div>';
    }).join('');
    modal.classList.add('open');
  }

  function closeBadgesModal() {
    document.getElementById('badgesModal').classList.remove('open');
  }

  function handleReset() {
    if (window.confirm('Reset all solved questions, XP and badges? Your daily streak stays!')) {
      state.solved = {};
      state.xp = 0;
      state.cardsRead = {};
      state.utCorrect = {};
      state.labsOpened = {};
      state.badges = {};
      state.wrongAttempts = {};
      state.utChoice = {};
      state.utFirstTried = {};
      saveState();
      closeChapterSheet();
      renderApp();
      showToast('Progress reset');
    }
  }

  /* ========================================================================
     Hash Router
     ======================================================================== */
  function parseRoute() {
    var h = (window.location.hash || '#/').replace(/^#/, '');
    if (!h || h === '/') return { view: 'home', hash: '#/' };
    if (h === '/mix') return { view: 'mix', hash: '#/mix' };
    var parts = h.replace(/^\//, '').split('/');
    var chId = parts[0];
    var ch = getChapter(chId);
    if (!ch) return { view: 'home', hash: '#/' };
    var validSteps = ['learn', 'explore', 'practise', 'exam'];
    var step = validSteps.indexOf(parts[1]) !== -1 ? parts[1] : 'learn';
    return { view: ch.id, ch: ch, step: step, hash: '#/' + ch.id + '/' + step };
  }

  function navigate(route) {
    var target = route.charAt(0) === '#' ? route : '#' + route;
    if (window.location.hash === target) {
      renderApp();
      window.scrollTo(0, 0);
    } else {
      window.location.hash = target;
    }
  }

  /* ========================================================================
     Home View
     ======================================================================== */
  function renderHome(root) {
    var chapters = getChapters();
    var info = getLevelInfo();
    var unlockedCount = Object.keys(state.badges).length;
    var hasContinue = state.lastRoute && state.lastRoute !== '#/' && state.lastRoute !== '';

    root.innerHTML = `
      <div class="wrap home-page">
        <section class="quest-hero">
          <div class="hero-owl-row">
            <div class="hero-mascot" aria-hidden="true">🦉</div>
            <div class="hero-bubble">
              <div class="eyebrow">HKUGA COLLEGE · S2 MATHEMATICS</div>
              <h1>Hi! Ready for today's maths quest?</h1>
              ${state.streak > 1
                ? '<div class="hero-streak-tag">🔥 ' + state.streak + '-day streak! Keep it up!</div>'
                : '<div class="muted" style="font-size:0.92rem">Pick a chapter world below, play the labs &amp; earn XP!</div>'}
            </div>
          </div>

          <div class="hero-level-box">
            <div class="level-row">
              <span>Lv ${info.lv} · ${info.title}</span>
              <span class="font-mono" style="color:var(--ch-deep)">${info.intoLv}/100 XP to Lv ${info.lv + 1}</span>
            </div>
            <div class="prog-track"><div class="prog-fill" style="width:${info.intoLv}%"></div></div>
            <div class="hero-actions">
              ${hasContinue ? '<button class="btn btn-primary" id="continueBtn" type="button">▶ Continue</button>' : ''}
              <button class="btn ${hasContinue ? 'btn-soft' : 'btn-primary'}" id="openMixBtn" type="button">⚡ Mixed UT Challenge</button>
            </div>
          </div>
        </section>

        <section>
          <div class="section-title-row">
            <h2>Choose your world</h2>
            <span class="pill pill-ch">6 Chapters Ready</span>
          </div>
          <div class="world-grid">
            ${chapters.map(function (ch) {
              var t = getTheme(ch.id);
              var p = getChapterProgress(ch);
              var stars = (p.pct >= 34 ? 1 : 0) + (p.pct >= 67 ? 1 : 0) + (p.pct === 100 ? 1 : 0);
              var starsHtml = [1, 2, 3].map(function (n) {
                return '<span class="' + (n <= stars ? 'on' : '') + '">★</span>';
              }).join('');
              return `
                <button class="world-tile" type="button" data-world="${ch.id}"
                  style="--tile-ch:${t.accent};--tile-soft:${t.soft};--tile-deep:${t.deep}">
                  <div class="world-banner">
                    <span class="world-emoji" aria-hidden="true">${t.emoji}</span>
                    <div class="world-meta">
                      <span class="world-ch-pill">Ch. ${ch.number}</span>
                      <span class="world-ut-pill">${ch.ut}</span>
                    </div>
                  </div>
                  <div class="world-body">
                    <h3 class="world-short">${t.short}</h3>
                    <p class="world-full">${ch.title}</p>
                    <div class="world-prog-row">
                      <span class="stars" aria-label="${stars} of 3 stars">${starsHtml}</span>
                      <span class="font-mono" style="color:${t.deep}">${p.done}/${p.total}</span>
                    </div>
                    <div class="prog-track" style="height:10px">
                      <div class="prog-fill" style="width:${p.pct}%;background:${t.accent}"></div>
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card badges-strip">
          <div>
            <div class="eyebrow">ACHIEVEMENTS</div>
            <strong style="font-size:1.1rem">My badges (${unlockedCount}/${BADGE_DEFS.length})</strong>
          </div>
          <div class="badges-mini-list">
            ${BADGE_DEFS.map(function (b) {
              var ok = !!state.badges[b.id];
              return '<span class="badge-mini-ico ' + (ok ? '' : 'locked') + '" title="' + b.name + '">' + b.ico + '</span>';
            }).join('')}
          </div>
          <button class="btn btn-soft btn-sm" id="homeSeeBadgesBtn" type="button">See all</button>
        </section>

        <section>
          <div class="section-title-row">
            <h2>Coming in Term 2</h2>
            <span class="pill">Locked Worlds</span>
          </div>
          <div class="term2-grid">
            ${(window.S2_HUB.upcoming || []).map(function (u) {
              return `
                <div class="term2-tile">
                  <div class="term2-tile-top">
                    <span>🔒 Ch. ${u.number}</span>
                    <span>${u.ut}</span>
                  </div>
                  <div class="term2-tile-title">${u.title}</div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    var contBtn = root.querySelector('#continueBtn');
    if (contBtn) {
      contBtn.addEventListener('click', function () { navigate(state.lastRoute); });
    }
    root.querySelector('#openMixBtn').addEventListener('click', function () { navigate('#/mix'); });
    root.querySelector('#homeSeeBadgesBtn').addEventListener('click', openBadgesModal);
    root.querySelectorAll('[data-world]').forEach(function (tile) {
      tile.addEventListener('click', function () {
        navigate('#/' + tile.dataset.world + '/learn');
      });
    });
  }

  /* ========================================================================
     Chapter Shell (Compact Header + Sticky 4-Step Tabs + One Step View)
     ======================================================================== */
  function buildRingSvg(pct) {
    var r = 28;
    var c = 2 * Math.PI * r;
    var offset = c - (pct / 100) * c;
    return `
      <div class="ring-wrap" aria-label="${pct}% chapter checks completed">
        <svg class="ring-svg" width="72" height="72" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r="${r}" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="8"></circle>
          <circle id="chRingCircle" cx="36" cy="36" r="${r}" fill="none" stroke="var(--ch)" stroke-width="8"
            stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <span class="ring-label font-mono" id="chRingLabel">${pct}%</span>
      </div>
    `;
  }

  function refreshChapterRing(ch) {
    var p = getChapterProgress(ch);
    var circle = document.getElementById('chRingCircle');
    var lbl = document.getElementById('chRingLabel');
    if (circle) {
      var r = 28, c = 2 * Math.PI * r;
      circle.setAttribute('stroke-dashoffset', (c - (p.pct / 100) * c).toFixed(1));
    }
    if (lbl) lbl.textContent = p.pct + '%';
  }

  function renderChapterView(root, ch, step) {
    var t = getTheme(ch.id);
    var p = getChapterProgress(ch);
    var chapters = getChapters();
    var chIdx = chapters.findIndex(function (c) { return c.id === ch.id; });
    var nextCh = chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;

    var cardsDone = ch.summaryCards.every(function (c) { return !!state.cardsRead[c.id]; });
    var labDone = !!state.labsOpened[ch.id];
    var practiseDone = p.total > 0 && p.done === p.total;
    var examDone = ch.utQuestions.some(function (u) { return !!state.utCorrect[u.id] || state.utChoice[u.id] !== undefined; });

    var steps = [
      { id: 'learn', ico: '📖', label: 'Learn', done: cardsDone },
      { id: 'explore', ico: '🔬', label: 'Explore', done: labDone },
      { id: 'practise', ico: '✏️', label: 'Practise', done: practiseDone },
      { id: 'exam', ico: '🎯', label: 'Exam', done: examDone }
    ];
    var stepIdx = steps.findIndex(function (s) { return s.id === step; });
    var prevStep = stepIdx > 0 ? steps[stepIdx - 1] : null;
    var nextStep = stepIdx < steps.length - 1 ? steps[stepIdx + 1] : null;

    root.innerHTML = `
      <section class="ch-header-band">
        <div class="wrap ch-header-inner">
          <div class="ch-header-left">
            <div>
              <button class="btn btn-ghost btn-sm" id="backHomeBtn" type="button">← All worlds</button>
            </div>
            <div class="ch-title-row">
              <div class="ch-emoji-badge" aria-hidden="true">${t.emoji}</div>
              <div>
                <div class="eyebrow">Chapter ${ch.number} · ${ch.ut} Scope</div>
                <h1 class="ch-h1">${t.short}</h1>
                <p class="ch-full-sub">${ch.title}</p>
              </div>
            </div>
          </div>
          ${buildRingSvg(p.pct)}
        </div>
      </section>

      <nav class="step-tabs-bar" aria-label="Chapter learning steps">
        <div class="wrap">
          <div class="step-tabs">
            ${steps.map(function (st) {
              return '<button class="step-tab ' + (st.id === step ? 'active' : '') + '" data-step-tab="' + st.id + '" type="button">' +
                '<span aria-hidden="true">' + st.ico + '</span>' +
                '<span>' + st.label + '</span>' +
                (st.done ? '<span class="step-tick">✓</span>' : '') +
                '</button>';
            }).join('')}
          </div>
        </div>
      </nav>

      <section class="wrap step-main">
        <div id="stepBodyHost"></div>

        <div class="step-footer-nav">
          ${prevStep
            ? '<button class="btn btn-ghost" data-step-jump="' + prevStep.id + '" type="button">← Back: ' + prevStep.label + '</button>'
            : '<button class="btn btn-ghost" id="footerHomeBtn" type="button">← All worlds</button>'}
          ${nextStep
            ? '<button class="btn btn-primary" data-step-jump="' + nextStep.id + '" type="button">Next: ' + nextStep.label + ' ' + nextStep.ico + ' →</button>'
            : (nextCh
              ? '<button class="btn btn-primary" id="footerNextChBtn" type="button">Next World: Ch. ' + nextCh.number + ' →</button>'
              : '<button class="btn btn-primary" id="footerMixBtn" type="button">⚡ Mixed UT Challenge →</button>')}
        </div>
      </section>
    `;

    root.querySelector('#backHomeBtn').addEventListener('click', function () { navigate('#/'); });
    var fh = root.querySelector('#footerHomeBtn');
    if (fh) fh.addEventListener('click', function () { navigate('#/'); });
    var fnc = root.querySelector('#footerNextChBtn');
    if (fnc && nextCh) fnc.addEventListener('click', function () { navigate('#/' + nextCh.id + '/learn'); });
    var fmix = root.querySelector('#footerMixBtn');
    if (fmix) fmix.addEventListener('click', function () { navigate('#/mix'); });

    root.querySelectorAll('[data-step-tab], [data-step-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetStep = btn.dataset.stepTab || btn.dataset.stepJump;
        navigate('#/' + ch.id + '/' + targetStep);
      });
    });

    var host = root.querySelector('#stepBodyHost');
    if (step === 'learn') renderLearnStep(host, ch);
    else if (step === 'explore') renderExploreStep(host, ch);
    else if (step === 'practise') renderPractiseStep(host, ch);
    else if (step === 'exam') renderExamStep(host, ch);
  }

  /* ========================================================================
     Step 1: Learn (Flashcard Deck + Swipe + Collapsible Traps)
     ======================================================================== */
  function renderLearnStep(host, ch) {
    var cards = ch.summaryCards;
    var idx = state.deckIdxByChapter[ch.id] || 0;
    if (idx < 0 || idx >= cards.length) idx = 0;
    state.deckIdxByChapter[ch.id] = idx;
    var card = cards[idx];
    var isRevealed = !!state.cardsRead[card.id];

    host.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:18px">
        <article class="card deck-card" id="flashDeckCard">
          <div class="deck-top">
            <span class="pill pill-ch">Card ${idx + 1} of ${cards.length}</span>
            <div class="dot-row">
              ${cards.map(function (c, i) {
                var read = !!state.cardsRead[c.id];
                var cls = i === idx ? 'active' : (read ? 'done' : '');
                return '<button class="step-dot ' + cls + '" data-deck-dot="' + i + '" type="button" aria-label="Card ' + (i + 1) + '">' + (read && i !== idx ? '✓' : (i + 1)) + '</button>';
              }).join('')}
            </div>
          </div>

          <h2 class="deck-title">${card.title}</h2>

          <div class="think-box">
            <div class="think-label">🤔 Think first…</div>
            <div>${card.prompt}</div>
          </div>

          ${isRevealed ? `
            <div class="answer-box">
              <div>${card.answerHtml}</div>
              ${card.teacherNote ? '<div class="teacher-bubble"><span class="owl-ico" aria-hidden="true">🦉</span><div><strong>Teacher\'s tip:</strong> ' + card.teacherNote + '</div></div>' : ''}
            </div>
          ` : `
            <div>
              <button class="btn btn-primary" id="showCardAnsBtn" type="button">👀 Show answer</button>
            </div>
          `}

          <div class="deck-nav-row">
            <button class="btn btn-ghost" id="prevCardBtn" type="button" ${idx === 0 ? 'disabled' : ''}>← Prev card</button>
            <button class="btn btn-soft" id="nextCardBtn" type="button" ${idx === cards.length - 1 ? 'disabled' : ''}>Next card →</button>
          </div>
        </article>

        <details class="traps-details">
          <summary>
            <span>⚠️ Exam traps to avoid (${ch.examAlerts.length})</span>
            <span class="pill pill-red">Tap to open</span>
          </summary>
          <div class="traps-list">
            ${ch.examAlerts.map(function (a, i) {
              return '<div class="trap-card"><strong>Trap #' + (i + 1) + ':</strong> ' + a + '</div>';
            }).join('')}
          </div>
        </details>
      </div>
    `;

    var showBtn = host.querySelector('#showCardAnsBtn');
    if (showBtn) {
      showBtn.addEventListener('click', function () {
        var firstTime = !state.cardsRead[card.id];
        state.cardsRead[card.id] = true;
        saveState();
        renderLearnStep(host, ch);
        window.renderMathIn(host);
        if (firstTime) addXP(2, 'Card learned!');
      });
    }

    host.querySelectorAll('[data-deck-dot]').forEach(function (dot) {
      dot.addEventListener('click', function () {
        state.deckIdxByChapter[ch.id] = +dot.dataset.deckDot;
        renderLearnStep(host, ch);
        window.renderMathIn(host);
      });
    });

    host.querySelector('#prevCardBtn').addEventListener('click', function () {
      if (idx > 0) {
        state.deckIdxByChapter[ch.id] = idx - 1;
        renderLearnStep(host, ch);
        window.renderMathIn(host);
      }
    });

    host.querySelector('#nextCardBtn').addEventListener('click', function () {
      if (idx < cards.length - 1) {
        state.deckIdxByChapter[ch.id] = idx + 1;
        renderLearnStep(host, ch);
        window.renderMathIn(host);
      }
    });

    // Swipe support on iPad / touchscreens (threshold 50px)
    var cardEl = host.querySelector('#flashDeckCard');
    var startX = 0, startY = 0;
    cardEl.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches[0]) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });
    cardEl.addEventListener('touchend', function (e) {
      if (e.changedTouches && e.changedTouches[0]) {
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0 && idx < cards.length - 1) {
            state.deckIdxByChapter[ch.id] = idx + 1;
            renderLearnStep(host, ch);
            window.renderMathIn(host);
          } else if (dx > 0 && idx > 0) {
            state.deckIdxByChapter[ch.id] = idx - 1;
            renderLearnStep(host, ch);
            window.renderMathIn(host);
          }
        }
      }
    }, { passive: true });
  }

  /* ========================================================================
     Step 2: Explore (All-Light Interactive Lab)
     ======================================================================== */
  function renderExploreStep(host, ch) {
    host.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="explore-banner">
          <div>
            <h2 style="margin:0;font-size:1.35rem;font-weight:900">🔬 Try it yourself</h2>
            <div class="muted">Drag the sliders and tap the buttons – watch the maths change!</div>
          </div>
          <span class="pill pill-ch">Interactive Lab</span>
        </div>
        <div class="lab-shell" id="chapterLabHost"></div>
      </div>
    `;

    var labHost = host.querySelector('#chapterLabHost');
    if (window.S2_LABS && window.S2_LABS[ch.labId]) {
      window.S2_LABS[ch.labId](labHost);
    }

    if (!state.labsOpened[ch.id]) {
      state.labsOpened[ch.id] = true;
      saveState();
      addXP(5, 'Explored Ch. ' + ch.number + ' Lab!');
    }
    window.renderMathIn(host);
  }

  /* ========================================================================
     Single-Question Component (Used in Practise & Mixed Challenge)
     ======================================================================== */
  function renderSingleQuestionHtml(q, label, qIdx, totalQ, allList) {
    var isSolved = !!state.solved[q.id];
    var wrong = state.wrongAttempts[q.id];
    var letters = ['A', 'B', 'C', 'D'];

    var dotsHtml = allList.map(function (item, i) {
      var done = !!state.solved[item.id];
      var cls = i === qIdx ? 'active' : (done ? 'done' : '');
      return '<button class="step-dot ' + cls + '" data-q-dot="' + i + '" type="button">' + (done && i !== qIdx ? '✓' : (i + 1)) + '</button>';
    }).join('');

    var romanHtml = q.romanItems ? '<div class="roman-list">' + q.romanItems.map(function (r, i) {
      return '<div class="roman-row"><strong>' + ['I.', 'II.', 'III.'][i] + '</strong><div>' + r + '</div></div>';
    }).join('') + '</div>' : '';

    var bodyControl = '';
    if (q.type === 'mcq') {
      bodyControl = '<div class="quiz-options-grid">' + q.options.map(function (opt, idx) {
        var cls = '';
        if (isSolved && idx === q.answer) cls = 'correct';
        else if (wrong === idx) cls = 'wrong';
        return '<button class="quiz-option ' + cls + '" data-qid="' + q.id + '" data-opt="' + idx + '" type="button">' +
          '<span class="quiz-opt-badge">' + letters[idx] + '</span><span>' + opt + '</span></button>';
      }).join('') + '</div>';
    } else {
      var val = isSolved ? q.answer : (typeof wrong === 'string' ? wrong : '');
      bodyControl = '<div class="input-answer-row">' +
        '<input type="text" class="ans-input" data-input-qid="' + q.id + '" placeholder="Type your answer..." value="' + escapeHtml(val) + '">' +
        '<button class="btn btn-primary btn-sm" data-check-qid="' + q.id + '" type="button">Check</button>' +
        (q.hint ? '<button class="btn btn-soft btn-sm" data-hint-qid="' + q.id + '" type="button">💡 Hint</button>' : '') +
        '</div>' +
        '<div class="drill-hint-box" id="hint-' + q.id + '">' + (q.hint || '') + '</div>';
    }

    var fbCls = isSolved ? 'open good' : (wrong !== undefined ? 'open bad' : '');
    var fbHtml = isSolved
      ? '<span class="mascot">🦉</span><div class="bubble"><strong>' + mascotSay('good') + '</strong><div>' + q.explainHtml + '</div></div>'
      : (wrong !== undefined ? '<span class="mascot">🦉</span><div class="bubble"><strong>' + mascotSay('bad') + '</strong><div>Review the rule and try again.</div></div>' : '');

    return `
      <article class="card q-card" data-qcard="${q.id}">
        <div class="q-top-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="pill pill-ch">Question ${qIdx + 1} of ${totalQ}</span>
            <span class="pill">${label}</span>
            ${isSolved ? '<span class="pill pill-green">✓ Solved</span>' : ''}
          </div>
          <div class="dot-row">${dotsHtml}</div>
        </div>

        <div class="q-prompt">${q.promptHtml}</div>
        ${romanHtml}
        ${bodyControl}
        <div class="mascot-fb ${fbCls}" id="fb-${q.id}">${fbHtml}</div>
      </article>
    `;
  }

  function wireSingleQuestion(container, q, onSolvedChange) {
    var card = container.querySelector('[data-qcard="' + q.id + '"]');
    var fb = container.querySelector('#fb-' + q.id);

    container.querySelectorAll('[data-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chosen = +btn.dataset.opt;
        card.querySelectorAll('.quiz-option').forEach(function (b) { b.classList.remove('correct', 'wrong'); });
        if (chosen === q.answer) {
          var firstTime = !state.solved[q.id];
          btn.classList.add('correct');
          state.solved[q.id] = true;
          delete state.wrongAttempts[q.id];
          saveState();
          fb.className = 'mascot-fb open good';
          fb.innerHTML = '<span class="mascot">🦉</span><div class="bubble"><strong>' + mascotSay('good') + '</strong><div>' + q.explainHtml + '</div></div>';
          card.classList.remove('anim-shake', 'anim-pop');
          void card.offsetWidth;
          card.classList.add('anim-pop');
          burstConfetti(24);
          if (firstTime) addXP(10, 'Nice work!');
          if (onSolvedChange) onSolvedChange();
        } else {
          btn.classList.add('wrong');
          state.wrongAttempts[q.id] = chosen;
          fb.className = 'mascot-fb open bad';
          fb.innerHTML = '<span class="mascot">🦉</span><div class="bubble"><strong>' + mascotSay('bad') + '</strong><div>Check the steps and try another option!</div></div>';
          card.classList.remove('anim-shake');
          void card.offsetWidth;
          card.classList.add('anim-shake');
        }
        window.renderMathIn(fb);
      });
    });

    function checkText() {
      var inp = container.querySelector('[data-input-qid="' + q.id + '"]');
      var raw = inp.value;
      var norm = normalizeInput(raw);
      var accepted = (q.accept || [q.answer]).map(normalizeInput);
      if (accepted.indexOf(norm) !== -1) {
        var firstTime = !state.solved[q.id];
        state.solved[q.id] = true;
        delete state.wrongAttempts[q.id];
        saveState();
        fb.className = 'mascot-fb open good';
        fb.innerHTML = '<span class="mascot">🦉</span><div class="bubble"><strong>' + mascotSay('good') + '</strong><div>' + q.explainHtml + '</div></div>';
        card.classList.remove('anim-shake', 'anim-pop');
        void card.offsetWidth;
        card.classList.add('anim-pop');
        burstConfetti(24);
        if (firstTime) addXP(10, 'Nice work!');
        if (onSolvedChange) onSolvedChange();
      } else {
        state.wrongAttempts[q.id] = raw;
        fb.className = 'mascot-fb open bad';
        fb.innerHTML = '<span class="mascot">🦉</span><div class="bubble"><strong>' + mascotSay('bad') + '</strong><div>Check your signs or formatting, then try again!</div></div>';
        card.classList.remove('anim-shake');
        void card.offsetWidth;
        card.classList.add('anim-shake');
      }
      window.renderMathIn(fb);
    }

    var chkBtn = container.querySelector('[data-check-qid]');
    if (chkBtn) chkBtn.addEventListener('click', checkText);
    var inpEl = container.querySelector('[data-input-qid]');
    if (inpEl) {
      inpEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') checkText();
      });
    }
    var hintBtn = container.querySelector('[data-hint-qid]');
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        var box = container.querySelector('#hint-' + q.id);
        box.classList.toggle('open');
        window.renderMathIn(box);
      });
    }
  }

  /* ========================================================================
     Step 3: Practise (Skill Chips + Example / Your Turn Sub-Steps)
     ======================================================================== */
  function renderPractiseStep(host, ch) {
    var activeId = state.activeSkillByChapter[ch.id] || ch.skills[0].id;
    var skIdx = ch.skills.findIndex(function (s) { return s.id === activeId; });
    if (skIdx === -1) skIdx = 0;
    var sk = ch.skills[skIdx];
    state.activeSkillByChapter[ch.id] = sk.id;

    var sp = getSkillProgress(sk);
    if (!state.subModeBySkill[sk.id]) {
      state.subModeBySkill[sk.id] = sp.done === 0 ? 'example' : 'turn';
    }
    var subMode = state.subModeBySkill[sk.id];

    if (!state.stepCounts[sk.id]) state.stepCounts[sk.id] = 1;
    var shownSteps = Math.min(state.stepCounts[sk.id], sk.example.steps.length);

    var qIdx = state.qIdxBySkill[sk.id] || 0;
    if (qIdx < 0 || qIdx >= sk.checks.length) qIdx = 0;
    state.qIdxBySkill[sk.id] = qIdx;
    var q = sk.checks[qIdx];

    var bodyHtml = '';
    if (subMode === 'example') {
      var allShown = shownSteps >= sk.example.steps.length;
      bodyHtml = `
        <article class="card" style="display:flex;flex-direction:column;gap:16px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:1.22rem;font-weight:900">Skill ${sk.code} · ${sk.title}</h3>
            <span class="pill pill-ch font-mono">Step ${shownSteps} of ${sk.example.steps.length}</span>
          </div>

          <details class="method-details">
            <summary>
              <span>💡 Key method (${sk.methodNotes.length} tips)</span>
              <span class="pill pill-amber">Tap to open</span>
            </summary>
            <ul>${sk.methodNotes.map(function (m) { return '<li>' + m + '</li>'; }).join('')}</ul>
          </details>

          <div class="worked-q-box">${sk.example.questionHtml}</div>

          <div class="worked-steps">
            ${sk.example.steps.slice(0, shownSteps).map(function (st, idx) {
              return '<div class="worked-step"><div class="step-num-bubble">' + (idx + 1) + '</div>' +
                '<div><div>' + st.math + '</div><div class="step-why">' + st.why + '</div></div></div>';
            }).join('')}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <button class="btn btn-primary btn-sm" id="nextStepBtn" type="button" ${allShown ? 'disabled' : ''}>Reveal next step (${Math.min(shownSteps + 1, sk.example.steps.length)}/${sk.example.steps.length})</button>
            <button class="btn btn-soft btn-sm" id="allStepsBtn" type="button" ${allShown ? 'disabled' : ''}>Show all</button>
            <button class="btn btn-ghost btn-sm" id="resetStepsBtn" type="button">↺ Restart</button>
            ${allShown ? '<button class="btn btn-success btn-sm" id="readyTurnBtn" type="button" style="margin-left:auto">I\'m ready – Your turn ✏️ →</button>' : ''}
          </div>
        </article>
      `;
    } else {
      var nextSkill = skIdx < ch.skills.length - 1 ? ch.skills[skIdx + 1] : null;
      var isLastQ = qIdx === sk.checks.length - 1;
      var allSkillSolved = sp.done === sp.total && sp.total > 0;

      bodyHtml = `
        <div id="turnQuestionHost">
          ${renderSingleQuestionHtml(q, 'Skill ' + sk.code + ' · ' + (q.type === 'mcq' ? 'Multiple Choice' : 'Short Answer'), qIdx, sk.checks.length, sk.checks)}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <button class="btn btn-ghost" id="prevQBtn" type="button" ${qIdx === 0 ? 'disabled' : ''}>← Prev question</button>
          ${(isLastQ && allSkillSolved && nextSkill)
            ? '<button class="btn btn-success" id="nextSkillBtn" type="button">🎉 Skill complete! Try next skill →</button>'
            : '<button class="btn btn-primary" id="nextQBtn" type="button" ' + (isLastQ ? 'disabled' : '') + '>Next question →</button>'}
        </div>
      `;
    }

    host.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="skill-picker" role="tablist">
          ${ch.skills.map(function (s) {
            var p = getSkillProgress(s);
            var done = p.done === p.total && p.total > 0;
            return '<button class="skill-chip ' + (s.id === sk.id ? 'active' : '') + '" data-skill-id="' + s.id + '" type="button">' +
              '<span class="skill-code-tag">' + s.code + '</span>' +
              '<span>' + s.title + '</span>' +
              '<span class="skill-score-tag ' + (done ? 'done' : '') + '" data-skill-score="' + s.id + '">' + (done ? '✓ ' : '') + p.done + '/' + p.total + '</span>' +
              '</button>';
          }).join('')}
        </div>

        <div class="submode-row">
          <button class="submode-pill ${subMode === 'example' ? 'active' : ''}" data-submode="example" type="button">1 · Watch example</button>
          <button class="submode-pill ${subMode === 'turn' ? 'active' : ''}" data-submode="turn" type="button" id="turnTogglePill">2 · Your turn (${sp.done}/${sp.total})</button>
        </div>

        ${bodyHtml}
      </div>
    `;

    host.querySelectorAll('[data-skill-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeSkillByChapter[ch.id] = btn.dataset.skillId;
        renderPractiseStep(host, ch);
        window.renderMathIn(host);
      });
    });

    host.querySelectorAll('[data-submode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.subModeBySkill[sk.id] = btn.dataset.submode;
        renderPractiseStep(host, ch);
        window.renderMathIn(host);
      });
    });

    if (subMode === 'example') {
      host.querySelector('#nextStepBtn').addEventListener('click', function () {
        if (state.stepCounts[sk.id] < sk.example.steps.length) {
          state.stepCounts[sk.id]++;
          renderPractiseStep(host, ch);
          window.renderMathIn(host);
        }
      });
      host.querySelector('#allStepsBtn').addEventListener('click', function () {
        state.stepCounts[sk.id] = sk.example.steps.length;
        renderPractiseStep(host, ch);
        window.renderMathIn(host);
      });
      host.querySelector('#resetStepsBtn').addEventListener('click', function () {
        state.stepCounts[sk.id] = 1;
        renderPractiseStep(host, ch);
        window.renderMathIn(host);
      });
      var readyBtn = host.querySelector('#readyTurnBtn');
      if (readyBtn) {
        readyBtn.addEventListener('click', function () {
          state.subModeBySkill[sk.id] = 'turn';
          renderPractiseStep(host, ch);
          window.renderMathIn(host);
        });
      }
    } else {
      var qHost = host.querySelector('#turnQuestionHost');
      wireSingleQuestion(qHost, q, function () {
        var freshP = getSkillProgress(sk);
        var doneAll = freshP.done === freshP.total && freshP.total > 0;
        var chipSc = host.querySelector('[data-skill-score="' + sk.id + '"]');
        if (chipSc) {
          chipSc.textContent = (doneAll ? '✓ ' : '') + freshP.done + '/' + freshP.total;
          chipSc.classList.toggle('done', doneAll);
        }
        var pill = host.querySelector('#turnTogglePill');
        if (pill) pill.textContent = '2 · Your turn (' + freshP.done + '/' + freshP.total + ')';
        var dots = qHost.querySelectorAll('[data-q-dot]');
        sk.checks.forEach(function (item, idx) {
          if (dots[idx]) {
            var isD = !!state.solved[item.id];
            dots[idx].classList.toggle('done', isD && idx !== qIdx);
            if (isD && idx !== qIdx) dots[idx].textContent = '✓';
          }
        });
        refreshChapterRing(ch);
      });

      host.querySelectorAll('[data-q-dot]').forEach(function (dot) {
        dot.addEventListener('click', function () {
          state.qIdxBySkill[sk.id] = +dot.dataset.qDot;
          renderPractiseStep(host, ch);
          window.renderMathIn(host);
        });
      });

      host.querySelector('#prevQBtn').addEventListener('click', function () {
        if (qIdx > 0) {
          state.qIdxBySkill[sk.id] = qIdx - 1;
          renderPractiseStep(host, ch);
          window.renderMathIn(host);
        }
      });

      var nextQBtn = host.querySelector('#nextQBtn');
      if (nextQBtn) {
        nextQBtn.addEventListener('click', function () {
          if (qIdx < sk.checks.length - 1) {
            state.qIdxBySkill[sk.id] = qIdx + 1;
            renderPractiseStep(host, ch);
            window.renderMathIn(host);
          }
        });
      }

      var nextSkillBtn = host.querySelector('#nextSkillBtn');
      if (nextSkillBtn && nextSkill) {
        nextSkillBtn.addEventListener('click', function () {
          state.activeSkillByChapter[ch.id] = nextSkill.id;
          renderPractiseStep(host, ch);
          window.renderMathIn(host);
        });
      }
    }
  }

  /* ========================================================================
     Step 4: Exam (One UT Card at a Time + Hints + Marking Scheme)
     ======================================================================== */
  function renderUTCardHtml(u) {
    var letters = ['A', 'B', 'C', 'D'];
    var isBonus = u.section.indexOf('Bonus') !== -1;
    var diagramHtml = (u.diagramId && window.S2_DIAGRAMS && window.S2_DIAGRAMS[u.diagramId])
      ? '<div class="ut-diagram-wrap">' + window.S2_DIAGRAMS[u.diagramId]() + '</div>'
      : '';
    var romanHtml = u.romanItems ? '<div class="roman-list">' + u.romanItems.map(function (r, i) {
      return '<div class="roman-row"><strong>' + ['I.', 'II.', 'III.'][i] + '</strong><div>' + r + '</div></div>';
    }).join('') + '</div>' : '';
    var partsHtml = u.partsHtml ? '<div class="ut-parts">' + u.partsHtml.map(function (pt) {
      return '<div>' + pt + '</div>';
    }).join('') + '</div>' : '';

    var mcInteractive = '';
    if (u.options) {
      var chosen = state.utChoice[u.id];
      mcInteractive = '<div class="quiz-options-grid">' + u.options.map(function (opt, idx) {
        var cls = '';
        if (chosen !== undefined) {
          if (idx === u.answer) cls = 'correct';
          else if (chosen === idx) cls = 'wrong';
        }
        return '<button class="quiz-option ' + cls + '" data-ut-id="' + u.id + '" data-ut-opt="' + idx + '" type="button">' +
          '<span class="quiz-opt-badge">' + letters[idx] + '</span><span>' + opt + '</span></button>';
      }).join('') + '</div>';
    }

    return `
      <article class="card q-card" data-utcard="${u.id}">
        <div>
          <div class="ut-badges">
            <span class="pill ${isBonus ? 'pill-red' : 'pill-ch'}">${u.utLabel}</span>
            <span class="pill">${u.topic}</span>
            <span class="pill font-mono">${u.difficulty} · ${u.marks}M</span>
            ${u.noCalc ? '<span class="pill pill-amber">🚫 No calculator</span>' : ''}
          </div>
          <h3 style="margin:6px 0 0;font-size:1.18rem;font-weight:900">${u.title}</h3>
        </div>

        <div>${u.stemHtml}</div>
        ${diagramHtml}
        ${romanHtml}
        ${partsHtml}
        ${mcInteractive}

        <div class="ut-actions">
          <button class="btn btn-soft btn-sm" data-ut-hint="${u.id}" type="button">💡 Strategy hint</button>
          <button class="btn btn-primary btn-sm" data-ut-ms="${u.id}" type="button">📋 Marking scheme</button>
        </div>

        <div class="drill-hint-box" id="ut-hint-${u.id}"><strong>Strategy:</strong> ${u.strategyHint}</div>
        <div class="ms-sheet" id="ut-ms-${u.id}">
          <div class="ms-sheet-head"><span>Solution / Working</span><span style="text-align:right">Marks &amp; Remarks</span></div>
          ${u.markingScheme.map(function (row) {
            var hasMark = row.mark && row.mark !== '—';
            var isPenalty = /pp-|u-|withheld/i.test(row.mark || '');
            return '<div class="ms-line ' + (hasMark ? 'has-mark' : '') + '">' +
              '<div>' + row.work + '</div>' +
              '<div class="ms-mark-col">' + (hasMark ? '<span class="ms-mark-tag ' + (isPenalty ? 'penalty' : '') + '">' + row.mark + '</span>' : '<span class="muted">—</span>') + '</div>' +
              '</div>';
          }).join('')}
        </div>
      </article>
    `;
  }

  function renderExamStep(host, ch) {
    var filtered = ch.utQuestions.filter(function (u) {
      return state.utFilterSec === 'All' || u.section === state.utFilterSec;
    });
    var idx = state.utIdxByChapter[ch.id] || 0;
    if (idx < 0 || idx >= filtered.length) idx = 0;
    state.utIdxByChapter[ch.id] = idx;
    var activeU = filtered[idx];

    host.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:16px">
        <div>
          <h2 style="margin:0;font-size:1.35rem;font-weight:900">🎯 HKUGA Unit Test Practice</h2>
          <div class="muted">Real HKUGA-style UT questions. Try first, then check the marking scheme.</div>
        </div>

        <div class="ut-filter-row">
          ${['All', 'Section A (MC)', 'Section B (CQ)', 'Section C (Bonus)'].map(function (f) {
            return '<button class="btn btn-sm ' + (state.utFilterSec === f ? 'btn-primary' : 'btn-ghost') + '" data-ut-sec="' + f + '" type="button">' + f + '</button>';
          }).join('')}
        </div>

        ${filtered.length ? `
          <div class="ut-nav-pills">
            ${filtered.map(function (u, i) {
              var answered = !!state.utCorrect[u.id] || state.utChoice[u.id] !== undefined;
              var cls = i === idx ? 'active' : (answered ? 'done' : '');
              return '<button class="step-dot ' + cls + '" data-ut-nav="' + i + '" type="button">Q' + (i + 1) + (answered ? ' ✓' : '') + '</button>';
            }).join('')}
          </div>

          ${renderUTCardHtml(activeU)}

          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <button class="btn btn-ghost" id="utPrevBtn" type="button" ${idx === 0 ? 'disabled' : ''}>← Prev UT</button>
            <button class="btn btn-soft" id="utNextBtn" type="button" ${idx === filtered.length - 1 ? 'disabled' : ''}>Next UT →</button>
          </div>
        ` : '<div class="card">No questions match this section filter in Chapter ' + ch.number + '.</div>'}
      </div>
    `;

    host.querySelectorAll('[data-ut-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.utFilterSec = btn.dataset.utSec;
        state.utIdxByChapter[ch.id] = 0;
        renderExamStep(host, ch);
        window.renderMathIn(host);
      });
    });

    host.querySelectorAll('[data-ut-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.utIdxByChapter[ch.id] = +btn.dataset.utNav;
        renderExamStep(host, ch);
        window.renderMathIn(host);
      });
    });

    if (activeU) {
      var prevB = host.querySelector('#utPrevBtn');
      var nextB = host.querySelector('#utNextBtn');
      prevB.addEventListener('click', function () {
        if (idx > 0) {
          state.utIdxByChapter[ch.id] = idx - 1;
          renderExamStep(host, ch);
          window.renderMathIn(host);
        }
      });
      nextB.addEventListener('click', function () {
        if (idx < filtered.length - 1) {
          state.utIdxByChapter[ch.id] = idx + 1;
          renderExamStep(host, ch);
          window.renderMathIn(host);
        }
      });

      host.querySelectorAll('[data-ut-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var opt = +btn.dataset.utOpt;
          var firstClick = state.utFirstTried[activeU.id] === undefined;
          state.utFirstTried[activeU.id] = opt;
          state.utChoice[activeU.id] = opt;

          var card = host.querySelector('[data-utcard="' + activeU.id + '"]');
          card.querySelectorAll('[data-ut-opt]').forEach(function (b, i) {
            b.classList.remove('correct', 'wrong');
            if (i === activeU.answer) b.classList.add('correct');
            else if (i === opt) b.classList.add('wrong');
          });

          if (firstClick && opt === activeU.answer && !state.utCorrect[activeU.id]) {
            state.utCorrect[activeU.id] = true;
            saveState();
            burstConfetti(24);
            addXP(15, 'First-try UT ace!');
          }
          var navDot = host.querySelector('[data-ut-nav="' + idx + '"]');
          if (navDot && navDot.textContent.indexOf('✓') === -1) navDot.textContent = 'Q' + (idx + 1) + ' ✓';
        });
      });

      var hintBtn = host.querySelector('[data-ut-hint]');
      if (hintBtn) {
        hintBtn.addEventListener('click', function () {
          var box = host.querySelector('#ut-hint-' + activeU.id);
          box.classList.toggle('open');
          window.renderMathIn(box);
        });
      }
      var msBtn = host.querySelector('[data-ut-ms]');
      if (msBtn) {
        msBtn.addEventListener('click', function () {
          var box = host.querySelector('#ut-ms-' + activeU.id);
          box.classList.toggle('open');
          window.renderMathIn(box);
        });
      }
    }
  }

  /* ========================================================================
     Mixed UT Challenge View (#/mix)
     ======================================================================== */
  function buildMixQuestions(forceNew) {
    var all = [];
    getChapters().forEach(function (ch) {
      ch.skills.forEach(function (sk) {
        sk.checks.forEach(function (q) {
          all.push({ chapter: ch, skill: sk, q: q });
        });
      });
    });
    if (!forceNew && state.mixIds.length) {
      var found = state.mixIds.map(function (id) {
        return all.find(function (item) { return item.q.id === id; });
      }).filter(Boolean);
      if (found.length) return found;
    }
    var picked = [];
    getChapters().forEach(function (ch) {
      var pool = all.filter(function (x) { return x.chapter.id === ch.id; });
      pool.sort(function () { return Math.random() - 0.5; });
      picked = picked.concat(pool.slice(0, ch.number === 2 || ch.number === 5 ? 2 : 1));
    });
    state.mixIds = picked.map(function (p) { return p.q.id; });
    state.mixIdx = 0;
    return picked;
  }

  function renderMixView(root) {
    var items = buildMixQuestions(false);
    var idx = state.mixIdx || 0;
    if (idx < 0 || idx >= items.length) idx = 0;
    state.mixIdx = idx;
    var activeItem = items[idx];
    var solvedCount = items.filter(function (it) { return !!state.solved[it.q.id]; }).length;
    var qsOnly = items.map(function (it) { return it.q; });

    root.innerHTML = `
      <div class="wrap step-main">
        <div class="mix-header-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div>
              <div class="eyebrow">CH. 2–8 CUMULATIVE CHALLENGE</div>
              <h1 style="margin:2px 0 4px;font-size:1.65rem;font-weight:900">⚡ Mixed UT Challenge</h1>
              <div class="muted">8 questions from all 6 chapters · 🚫 No calculator</div>
            </div>
            <span class="pill pill-green font-mono" id="mixScorePill" style="font-size:0.95rem;padding:8px 14px">${solvedCount}/${items.length} solved</span>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" id="newMixBtn" type="button">🔀 New set</button>
            <button class="btn btn-ghost btn-sm" id="mixHomeBtn" type="button">← Home</button>
          </div>
        </div>

        <div id="mixQuestionHost">
          ${activeItem ? renderSingleQuestionHtml(activeItem.q, 'Q' + (idx + 1) + ' · Ch.' + activeItem.chapter.number + ' (' + activeItem.skill.code + ')', idx, items.length, qsOnly) : ''}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <button class="btn btn-ghost" id="mixPrevBtn" type="button" ${idx === 0 ? 'disabled' : ''}>← Prev</button>
          <button class="btn btn-primary" id="mixNextBtn" type="button" ${idx === items.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
      </div>
    `;

    root.querySelector('#newMixBtn').addEventListener('click', function () {
      buildMixQuestions(true);
      renderMixView(root);
      window.renderMathIn(root);
    });
    root.querySelector('#mixHomeBtn').addEventListener('click', function () { navigate('#/'); });
    root.querySelector('#mixPrevBtn').addEventListener('click', function () {
      if (idx > 0) {
        state.mixIdx = idx - 1;
        renderMixView(root);
        window.renderMathIn(root);
      }
    });
    root.querySelector('#mixNextBtn').addEventListener('click', function () {
      if (idx < items.length - 1) {
        state.mixIdx = idx + 1;
        renderMixView(root);
        window.renderMathIn(root);
      }
    });

    if (activeItem) {
      var qHost = root.querySelector('#mixQuestionHost');
      wireSingleQuestion(qHost, activeItem.q, function () {
        var sc = items.filter(function (it) { return !!state.solved[it.q.id]; }).length;
        var scPill = root.querySelector('#mixScorePill');
        if (scPill) scPill.textContent = sc + '/' + items.length + ' solved';
        checkBadges();
      });
      qHost.querySelectorAll('[data-q-dot]').forEach(function (dot) {
        dot.addEventListener('click', function () {
          state.mixIdx = +dot.dataset.qDot;
          renderMixView(root);
          window.renderMathIn(root);
        });
      });
    }
  }

  /* ========================================================================
     Topic Search Modal
     ======================================================================== */
  function setupSearch() {
    var modal = document.getElementById('searchModal');
    var input = document.getElementById('searchInput');
    var box = document.getElementById('searchResults');
    function plainMathText(s) {
      return String(s || '').replace(/\$/g, '').toLowerCase();
    }

    var index = [];
    getChapters().forEach(function (ch) {
      ch.summaryCards.forEach(function (c, cIdx) {
        index.push({
          route: '#/' + ch.id + '/learn',
          chId: ch.id,
          kind: 'learn',
          idx: cIdx,
          title: 'Ch.' + ch.number + ' Card: ' + c.title,
          sub: ch.title,
          text: plainMathText(c.title + ' ' + c.prompt)
        });
      });
      ch.skills.forEach(function (s) {
        index.push({
          route: '#/' + ch.id + '/practise',
          chId: ch.id,
          kind: 'practise',
          skillId: s.id,
          title: 'Skill ' + s.code + ': ' + s.title,
          sub: 'Ch.' + ch.number + ' · ' + ch.title,
          text: plainMathText(s.code + ' ' + s.title + ' ' + s.methodNotes.join(' '))
        });
      });
      ch.utQuestions.forEach(function (u, uIdx) {
        index.push({
          route: '#/' + ch.id + '/exam',
          chId: ch.id,
          kind: 'exam',
          idx: uIdx,
          title: u.utLabel + ': ' + u.title,
          sub: 'Ch.' + ch.number + ' · ' + u.topic,
          text: plainMathText(u.title + ' ' + u.topic + ' ' + u.utLabel)
        });
      });
    });

    function runFilter() {
      var q = input.value.trim().toLowerCase();
      var hits = q
        ? index.filter(function (it) { return it.text.indexOf(q) !== -1; }).slice(0, 12)
        : index.filter(function (it) { return it.kind === 'practise'; }).slice(0, 8);
      if (!hits.length) {
        box.innerHTML = '<div class="search-hit"><span class="search-hit-sub">No matching topics or UT questions found.</span></div>';
      } else {
        box.innerHTML = hits.map(function (h, i) {
          return '<button class="search-hit" data-hit="' + i + '" type="button">' +
            '<span class="search-hit-title">' + escapeHtml(h.title) + '</span>' +
            '<span class="search-hit-sub">' + escapeHtml(h.sub) + '</span></button>';
        }).join('');
        window.renderMathIn(box);
        box.querySelectorAll('[data-hit]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var h = hits[+btn.dataset.hit];
            if (h.kind === 'learn') state.deckIdxByChapter[h.chId] = h.idx;
            if (h.kind === 'practise') state.activeSkillByChapter[h.chId] = h.skillId;
            if (h.kind === 'exam') {
              state.utFilterSec = 'All';
              state.utIdxByChapter[h.chId] = h.idx;
            }
            closeSearch();
            navigate(h.route);
          });
        });
      }
    }

    function openSearch() {
      modal.classList.add('open');
      input.value = '';
      runFilter();
      setTimeout(function () { input.focus(); }, 20);
    }
    function closeSearch() {
      modal.classList.remove('open');
    }

    document.getElementById('openSearchBtn').addEventListener('click', openSearch);
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeSearch();
    });
    input.addEventListener('input', runFilter);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeSearch();
        closeChapterSheet();
        closeBadgesModal();
        document.getElementById('lightboxModal').classList.remove('open');
      }
      if ((e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) &&
          !e.target.matches('input, textarea')) {
        e.preventDefault();
        openSearch();
      }
    });
  }

  /* ========================================================================
     App Bootstrap & Render Loop
     ======================================================================== */
  function renderApp() {
    var route = parseRoute();
    applyTheme(route.view);
    renderTopbar();

    if (route.hash !== '#/') {
      state.lastRoute = route.hash;
      saveState();
    }

    var root = document.getElementById('mainContent');
    if (route.view === 'home') {
      renderHome(root);
    } else if (route.view === 'mix') {
      renderMixView(root);
    } else if (route.ch) {
      renderChapterView(root, route.ch, route.step);
    } else {
      renderHome(root);
    }
    window.renderMathIn(root);
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    setupSearch();
    checkBadges();

    document.getElementById('homeBtn').addEventListener('click', function () { navigate('#/'); });
    document.getElementById('chaptersBtn').addEventListener('click', openChapterSheet);
    document.getElementById('closeSheetBtn').addEventListener('click', closeChapterSheet);
    document.getElementById('sheetBackdrop').addEventListener('click', closeChapterSheet);
    document.getElementById('badgesBtn').addEventListener('click', openBadgesModal);
    document.getElementById('closeBadgesBtn').addEventListener('click', closeBadgesModal);
    document.getElementById('badgesModal').addEventListener('click', function (e) {
      if (e.target === this) closeBadgesModal();
    });

    // Automatic fallback to inline study-material image data if assets/ cannot be fetched
    document.addEventListener('error', function (e) {
      var el = e.target;
      if (!el || el.tagName !== 'IMG' || el.dataset.fallbackTried === '1') return;
      var rawSrc = el.getAttribute('src') || '';
      var key = rawSrc.replace(/^\.?\//, '');
      var map = window.S2_ASSET_DATA || {};
      if (map[key]) {
        el.dataset.fallbackTried = '1';
        el.src = map[key];
      }
    }, true);

    // Click-to-zoom lightbox for study-material figures
    var lbModal = document.getElementById('lightboxModal');
    var lbImg = document.getElementById('lightboxImg');
    var lbTitle = document.getElementById('lightboxTitle');
    function closeLightbox() { lbModal.classList.remove('open'); }
    document.addEventListener('click', function (e) {
      var img = e.target.closest('.study-figure-img');
      if (img) {
        lbImg.dataset.fallbackTried = '0';
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || 'Study diagram';
        lbTitle.textContent = img.dataset.zoomTitle || img.alt || 'Study Diagram';
        lbModal.classList.add('open');
      } else if (e.target === lbModal) {
        closeLightbox();
      }
    });
    document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);

    window.addEventListener('hashchange', function () {
      renderApp();
      window.scrollTo(0, 0);
    });

    renderApp();
  });
})();
