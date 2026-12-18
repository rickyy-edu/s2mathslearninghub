/**
 * S2 Mathematics · Interactive Learning Studio Controller
 * Dual-polarity vertical chapter studio inspired by math.jonasleung119.dev
 */
(function () {
  var STORAGE_KEY = 's2_maths_hub_v1';

  var CHAPTER_THEMES = {
    ch2: { accent: '#0071e3', soft: 'rgba(0, 113, 227, 0.10)', dark: '#2997ff', mins: '25m', short: 'Polynomials & Indices' },
    ch3: { accent: '#5856d6', soft: 'rgba(88, 86, 214, 0.10)', dark: '#8b89ff', mins: '22m', short: 'Identities' },
    ch4: { accent: '#008299', soft: 'rgba(0, 130, 153, 0.10)', dark: '#22c4de', mins: '22m', short: 'Algebraic Fractions' },
    ch5: { accent: '#c94a00', soft: 'rgba(201, 74, 0, 0.10)', dark: '#ff7a2f', mins: '25m', short: 'Linear Equations' },
    ch7: { accent: '#7c3aed', soft: 'rgba(124, 58, 237, 0.10)', dark: '#a78bfa', mins: '24m', short: 'Data Handling (II)' },
    ch8: { accent: '#1e824c', soft: 'rgba(30, 130, 76, 0.10)', dark: '#34d378', mins: '26m', short: 'Rates & Proportions' }
  };

  var state = {
    view: 'home',
    utFilterHome: 'All',
    utFilterSec: 'All',
    activeSkillByChapter: {},
    stepCounts: {},
    revealedSummary: {},
    solved: {},
    wrongAttempts: {},
    utChoice: {},
    mixIds: []
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed.solved) state.solved = parsed.solved;
      }
    } catch (e) { /* ignore storage errors */ }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ solved: state.solved }));
    } catch (e) { /* ignore */ }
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
    return CHAPTER_THEMES[chId] || { accent: '#0071e3', soft: 'rgba(0, 113, 227, 0.10)', dark: '#2997ff', mins: '20m', short: '' };
  }

  function applyChapterAccent(viewId) {
    var t = getTheme(viewId);
    var root = document.documentElement;
    root.style.setProperty('--ch-accent', t.accent);
    root.style.setProperty('--ch-accent-soft', t.soft);
    root.style.setProperty('--ch-accent-dark', t.dark);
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

  /* ========================================================================
     Navigation, Secondary Subnav & Mobile Drawer
     ======================================================================== */
  function renderPrimaryNav() {
    var nav = document.getElementById('primaryNavLinks');
    var chapters = getChapters();
    var html = '<button class="apple-nav-link ' + (state.view === 'home' ? 'active' : '') + '" data-nav="home" type="button">Overview</button>';
    chapters.forEach(function (ch) {
      var p = getChapterProgress(ch);
      html += '<button class="apple-nav-link ' + (state.view === ch.id ? 'active' : '') + '" data-nav="' + ch.id + '" type="button">' +
        (p.done > 0 ? '<span class="nav-done-dot" title="' + p.done + '/' + p.total + ' mastered"></span>' : '') +
        '<span>Ch. ' + ch.number + '</span></button>';
    });
    html += '<button class="apple-nav-link ' + (state.view === 'ut-mix' ? 'active' : '') + '" data-nav="ut-mix" type="button">UT4 Quiz</button>';
    nav.innerHTML = html;

    nav.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigate(btn.dataset.nav);
      });
    });

    // Mobile drawer contents
    var drawerInner = document.getElementById('mobileDrawerInner');
    var dHtml = '<div class="drawer-section-lbl">Study Hub</div>' +
      '<button class="drawer-link" data-dnav="home" type="button"><span>Overview (All 6 Chapters)</span><span class="apple-chip">Home</span></button>' +
      '<button class="drawer-link" data-dnav="ut-mix" type="button"><span>UT4 Mixed Revision Quiz</span><span class="apple-chip amber">Ch. 2–8</span></button>' +
      '<div class="drawer-section-lbl">Completed Chapters</div>';
    chapters.forEach(function (ch) {
      var t = getTheme(ch.id);
      var p = getChapterProgress(ch);
      dHtml += '<button class="drawer-link" data-dnav="' + ch.id + '" type="button">' +
        '<span style="display:flex;align-items:center;gap:9px"><span style="width:9px;height:9px;border-radius:999px;background:' + t.accent + ';display:inline-block"></span><span>Ch. ' + ch.number + ' · ' + ch.title + '</span></span>' +
        '<span class="apple-chip font-mono">' + p.done + '/' + p.total + '</span></button>';
    });
    dHtml += '<div style="margin-top:14px"><button class="apple-pill-btn apple-pill-outline" id="drawerResetBtn" type="button" style="width:100%">Reset All Progress</button></div>';
    drawerInner.innerHTML = dHtml;
    drawerInner.querySelectorAll('[data-dnav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeDrawer();
        navigate(btn.dataset.dnav);
      });
    });
    var drReset = document.getElementById('drawerResetBtn');
    if (drReset) drReset.addEventListener('click', handleReset);
  }

  function renderSubnav(ch) {
    var slot = document.getElementById('subnavSlot');
    if (!ch) { slot.innerHTML = ''; return; }
    var t = getTheme(ch.id);
    slot.innerHTML = `
      <div class="chapter-subnav">
        <div class="chapter-subnav-inner">
          <div class="subnav-left">
            <span class="subnav-dot"></span>
            <span>Ch. ${ch.number} · ${t.short}</span>
          </div>
          <div class="subnav-right">
            <div class="subnav-jumps">
              <a class="subnav-jump active" href="#summary">Summary</a>
              <a class="subnav-jump" href="#lab">Interactive Lab</a>
              <a class="subnav-jump" href="#skills">Skills &amp; Drills</a>
              <a class="subnav-jump" href="#traps">Exam Traps</a>
              <a class="subnav-jump" href="#ut">UT Papers</a>
            </div>
            <a class="apple-pill-btn apple-pill-accent apple-pill-sm" href="#skills">Practice Quiz</a>
          </div>
        </div>
      </div>
    `;
  }

  function closeDrawer() {
    document.getElementById('mobileDrawer').classList.remove('open');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  }

  function navigate(view, sectionId, skillId) {
    state.view = view;
    if (skillId && view.indexOf('ch') === 0) {
      state.activeSkillByChapter[view] = skillId;
    }
    applyChapterAccent(view);
    renderApp();
    if (sectionId) {
      setTimeout(function () {
        var el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ========================================================================
     Home Overview (Atmospheric Hero + Mastery Strip + 6 Bento Cards)
     ======================================================================== */
  function renderHome(root) {
    var chapters = getChapters();
    var totalChecks = 0, solvedChecks = 0, totalUT = 0;
    chapters.forEach(function (ch) {
      var p = getChapterProgress(ch);
      totalChecks += p.total;
      solvedChecks += p.done;
      totalUT += ch.utQuestions.length;
    });
    var overallPct = totalChecks ? Math.round((solvedChecks / totalChecks) * 100) : 0;

    var filtered = chapters.filter(function (ch) {
      return state.utFilterHome === 'All' || ch.ut === state.utFilterHome;
    });

    var html = `
      <section class="hero-band">
        <div class="hero-dot-grid" aria-hidden="true"></div>
        <div class="hero-aura-orb" aria-hidden="true"></div>
        <div class="hero-aura-orb secondary" aria-hidden="true"></div>
        <div class="apple-container hero-inner">
          <span class="apple-chip accent">HKUGA College · S2 Mathematics (Band 1 EMI)</span>
          <h1 class="hero-h1">
            S2 Mathematics
            <span class="hero-gradient-line">Interactive Learning Studio</span>
          </h1>
          <p class="hero-sub">Master Chapters 2–5 and 7–8 at your own pace with active-recall summaries, real-life dark interactive labs, step-by-step drills, and official-style Unit Test papers.</p>
          <div class="hero-cta-row">
            <button class="apple-pill-btn apple-pill-accent" id="heroStartCh2" type="button">Start Chapter 2 →</button>
            <button class="apple-pill-btn apple-pill-dark" id="openMixBtn" type="button">⚡ UT4 Mixed Quiz</button>
          </div>

          <div class="home-progress-strip">
            <div style="flex:1;min-width:220px">
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:6px">
                <span>Term 1 Mastery Progress (6 Chapters · ${totalUT} UT Types)</span>
                <span class="font-mono">${solvedChecks} / ${totalChecks} checks (${overallPct}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${overallPct}%"></div></div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${['All', 'UT1', 'UT2', 'UT3'].map(function (f) {
                return '<button class="apple-pill-btn apple-pill-sm ' + (state.utFilterHome === f ? 'apple-pill-dark' : 'apple-pill-subtle') + '" data-ut-filter="' + f + '" type="button">' + f + '</button>';
              }).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="section-band band-gray">
        <div class="apple-container">
          <div class="band-toolbar">
            <div>
              <div class="section-eyebrow">CURRICULUM MODULES</div>
              <h2 class="section-h2">Choose a Chapter to Study</h2>
              <p class="section-lead">Each chapter follows a clear rhythm: Summary cards, an Interactive Lab, Skill drills, Exam Traps, and UT Paper questions.</p>
            </div>
          </div>

          <div class="bento-grid-3">
            ${filtered.map(function (ch) {
              var t = getTheme(ch.id);
              var p = getChapterProgress(ch);
              return `
                <article class="chapter-bento-card" style="--card-accent:${t.accent}" data-open-ch="${ch.id}">
                  <div class="chapter-bento-top">
                    <span class="apple-chip" style="background:${t.soft};color:${t.accent}">Ch. ${ch.number} · ${ch.ut}</span>
                    <span class="apple-chip font-mono">${t.mins} · ${ch.book}</span>
                  </div>
                  <h3>${ch.title}</h3>
                  <p>${ch.subtitle}</p>
                  <div style="margin-top:4px">
                    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);margin-bottom:5px">
                      <span>${ch.skills.length} skills · ${ch.utQuestions.length} UT types</span>
                      <strong class="font-mono">${p.done}/${p.total}</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill" style="width:${p.pct}%;background:${t.accent}"></div></div>
                  </div>
                  <div class="chapter-bento-footer">
                    <span class="apple-chip amber">⚡ Interactive Lab</span>
                    <div style="display:flex;gap:6px">
                      <button class="apple-pill-btn apple-pill-sm apple-pill-subtle" data-jump-ut="${ch.id}" type="button">UT Types</button>
                      <button class="apple-pill-btn apple-pill-sm" style="background:${t.accent};color:#fff" data-open-btn="${ch.id}" type="button">Open →</button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="section-band-compact band-white">
        <div class="apple-container">
          <div class="band-toolbar" style="margin-bottom:18px">
            <div>
              <div class="section-eyebrow">COMING NEXT IN TERM 2</div>
              <h2 class="section-h2" style="font-size:1.65rem">Term 2 Curriculum Roadmap</h2>
            </div>
            <span class="apple-chip">UT5 · UT6 · UT7</span>
          </div>
          <div class="bento-grid-3">
            ${(window.S2_HUB.upcoming || []).map(function (u) {
              return `
                <div class="roadmap-card">
                  <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;color:var(--text-tertiary);margin-bottom:4px">
                    <span>Ch. ${u.number} · ${u.book}</span><span>${u.ut}</span>
                  </div>
                  <div style="font-weight:700;font-size:14.5px;color:var(--text-secondary)">${u.title}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;

    root.innerHTML = html;
    root.querySelectorAll('[data-ut-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.utFilterHome = b.dataset.utFilter;
        renderApp();
      });
    });
    root.querySelectorAll('[data-open-ch]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-jump-ut]')) return;
        navigate(card.dataset.openCh);
      });
    });
    root.querySelectorAll('[data-jump-ut]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        navigate(btn.dataset.jumpUt, 'ut');
      });
    });
    root.querySelector('#heroStartCh2').addEventListener('click', function () { navigate('ch2'); });
    root.querySelector('#openMixBtn').addEventListener('click', function () { navigate('ut-mix'); });
  }

  /* ========================================================================
     Single-Page Vertical Chapter Studio
     ======================================================================== */
  function renderChapterView(root, ch) {
    var t = getTheme(ch.id);
    var p = getChapterProgress(ch);
    var chapters = getChapters();
    var idx = chapters.findIndex(function (c) { return c.id === ch.id; });
    var prevCh = idx > 0 ? chapters[idx - 1] : null;
    var nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    var activeSkillId = state.activeSkillByChapter[ch.id] || ch.skills[0].id;
    var sk = ch.skills.find(function (s) { return s.id === activeSkillId; }) || ch.skills[0];
    state.activeSkillByChapter[ch.id] = sk.id;

    root.innerHTML = `
      <!-- 1. Atmospheric Chapter Hero -->
      <section class="hero-band">
        <div class="hero-dot-grid" aria-hidden="true"></div>
        <div class="hero-aura-orb" aria-hidden="true"></div>
        <div class="apple-container hero-inner">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px">
            <span class="apple-chip accent">Chapter ${ch.number} · ${ch.ut} Scope</span>
            <span class="apple-chip">${ch.book} · ${t.mins} study</span>
            <span class="apple-chip amber">No Calculator</span>
          </div>
          <h1 class="hero-h1" style="font-size:clamp(2.1rem,4.6vw,3.45rem)">${ch.title}</h1>
          <p class="hero-sub">${ch.subtitle}</p>
          <div class="hero-cta-row">
            <a class="apple-pill-btn apple-pill-accent" href="#lab">Launch Interactive Lab ↓</a>
            <a class="apple-pill-btn apple-pill-outline" href="#skills">Skills &amp; Checks</a>
            <a class="apple-pill-btn apple-pill-outline" href="#ut">UT Paper Types (${ch.utQuestions.length})</a>
            <span class="apple-chip green font-mono" style="margin-left:auto;padding:7px 14px">
              Mastered: <strong id="chapterMasteryVal" style="margin-left:4px">${p.done} / ${p.total}</strong>
            </span>
          </div>
          <div class="progress-track" style="margin-top:14px;max-width:340px">
            <div id="chapterMasteryFill" class="progress-fill" style="width:${p.pct}%"></div>
          </div>
        </div>
      </section>

      <!-- 2. Summary Notes (Active-Recall Bento Band) -->
      <section class="section-band band-white" id="summary">
        <div class="apple-container">
          <div class="band-toolbar">
            <div>
              <div class="section-eyebrow">PART 1 · CHAPTER KNOWLEDGE SUMMARY</div>
              <h2 class="section-h2">Key Concepts &amp; Formulae</h2>
              <p class="section-lead">Test yourself on each prompt first, then reveal the concise formula card and textbook diagrams.</p>
            </div>
            <div style="display:flex;gap:8px">
              <button class="apple-pill-btn apple-pill-subtle apple-pill-sm" id="revealAllBtn" type="button">Reveal All</button>
              <button class="apple-pill-btn apple-pill-outline apple-pill-sm" id="hideAllBtn" type="button">Hide All</button>
            </div>
          </div>
          <div class="bento-grid-2" id="summaryCardsGrid"></div>
        </div>
      </section>

      <!-- 3. Dark Interactive Explorer Studio -->
      <section class="section-band band-dark" id="lab">
        <div class="apple-container">
          <div class="lab-shell--dark" id="chapterLabHost"></div>
        </div>
      </section>

      <!-- 4. Skills, Worked Examples & Check-Understanding Drills -->
      <section class="section-band band-gray" id="skills">
        <div class="apple-container">
          <div class="band-toolbar">
            <div>
              <div class="section-eyebrow">PART 3 · SKILLS &amp; QUICK CHECKS</div>
              <h2 class="section-h2">Step-by-Step Examples &amp; Drills</h2>
              <p class="section-lead">Switch between the ${ch.skills.length} core skills in Chapter ${ch.number}, reveal each worked step, and verify your understanding.</p>
            </div>
          </div>
          <div id="skillsSectionHost"></div>
        </div>
      </section>

      <!-- 5. Exam Radar (Common Traps & Presentation Penalties) -->
      <section class="section-band band-white" id="traps">
        <div class="apple-container">
          <div class="band-toolbar">
            <div>
              <div class="section-eyebrow">PART 4 · EXAM RADAR</div>
              <h2 class="section-h2">Common Mistakes &amp; Marking Alerts</h2>
              <p class="section-lead">Avoid losing easy <code>pp-1</code> presentation marks and <code>u-1</code> unit marks in HKUGA Unit Tests.</p>
            </div>
          </div>
          <div class="exam-radar-grid">
            ${ch.examAlerts.map(function (a, i) {
              return '<div class="trap-card"><div style="font-size:11.5px;font-weight:700;color:var(--apple-red);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:6px">✕ Exam Alert #' + (i + 1) + '</div><div>' + a + '</div></div>';
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 6. Official-Style UT Paper Question Types -->
      <section class="section-band band-gray" id="ut">
        <div class="apple-container">
          <div id="utSectionHost"></div>
        </div>
      </section>

      <!-- 7. Previous / Next Chapter Pager -->
      <section class="section-band-compact band-white">
        <div class="apple-container">
          <div class="chapter-pager">
            ${prevCh
              ? '<button class="pager-card" data-pager="' + prevCh.id + '" type="button"><div style="font-size:12px;color:var(--text-tertiary);font-weight:600">← Previous Chapter</div><div style="font-size:18px;font-weight:700;margin-top:4px">Ch. ' + prevCh.number + ' · ' + prevCh.title + '</div></button>'
              : '<button class="pager-card" data-pager="home" type="button"><div style="font-size:12px;color:var(--text-tertiary);font-weight:600">← Back to Studio</div><div style="font-size:18px;font-weight:700;margin-top:4px">All Chapters Overview</div></button>'}
            ${nextCh
              ? '<button class="pager-card next" data-pager="' + nextCh.id + '" type="button"><div style="font-size:12px;color:var(--text-tertiary);font-weight:600">Next Chapter →</div><div style="font-size:18px;font-weight:700;margin-top:4px">Ch. ' + nextCh.number + ' · ' + nextCh.title + '</div></button>'
              : '<button class="pager-card next" data-pager="ut-mix" type="button"><div style="font-size:12px;color:var(--text-tertiary);font-weight:600">Ready to Test Yourself? →</div><div style="font-size:18px;font-weight:700;margin-top:4px">Launch UT4 Mixed Revision Quiz</div></button>'}
          </div>
        </div>
      </section>
    `;

    renderSummaryCards(root.querySelector('#summaryCardsGrid'), ch);
    root.querySelector('#revealAllBtn').addEventListener('click', function () {
      ch.summaryCards.forEach(function (c) { state.revealedSummary[c.id] = true; });
      renderSummaryCards(root.querySelector('#summaryCardsGrid'), ch);
      window.renderMathIn(root.querySelector('#summaryCardsGrid'));
    });
    root.querySelector('#hideAllBtn').addEventListener('click', function () {
      ch.summaryCards.forEach(function (c) { state.revealedSummary[c.id] = false; });
      renderSummaryCards(root.querySelector('#summaryCardsGrid'), ch);
      window.renderMathIn(root.querySelector('#summaryCardsGrid'));
    });

    var labHost = root.querySelector('#chapterLabHost');
    if (window.S2_LABS && window.S2_LABS[ch.labId]) {
      window.S2_LABS[ch.labId](labHost);
    }

    renderSkillsSection(root.querySelector('#skillsSectionHost'), ch);
    renderUTSection(root.querySelector('#utSectionHost'), ch);

    root.querySelectorAll('[data-pager]').forEach(function (b) {
      b.addEventListener('click', function () { navigate(b.dataset.pager); });
    });
  }

  function renderSummaryCards(grid, ch) {
    grid.innerHTML = ch.summaryCards.map(function (card) {
      var isOpen = !!state.revealedSummary[card.id];
      return `
        <article class="formula-card ${isOpen ? 'revealed' : ''}" data-card-id="${card.id}">
          <div class="formula-card-head">
            <h3>${card.title}</h3>
            <button class="apple-pill-btn apple-pill-sm ${isOpen ? 'apple-pill-subtle' : 'apple-pill-accent'}" data-toggle-card="${card.id}" type="button">${isOpen ? 'Hide' : 'Reveal'}</button>
          </div>
          <div class="formula-prompt-box">${card.prompt}</div>
          <div class="formula-reveal-box">
            ${card.answerHtml}
            ${card.teacherNote ? '<div class="teacher-note">' + card.teacherNote + '</div>' : ''}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-toggle-card]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = btn.dataset.toggleCard;
        state.revealedSummary[cid] = !state.revealedSummary[cid];
        var cardEl = grid.querySelector('[data-card-id="' + cid + '"]');
        cardEl.classList.toggle('revealed', state.revealedSummary[cid]);
        btn.textContent = state.revealedSummary[cid] ? 'Hide' : 'Reveal';
        btn.className = 'apple-pill-btn apple-pill-sm ' + (state.revealedSummary[cid] ? 'apple-pill-subtle' : 'apple-pill-accent');
      });
    });
  }

  function renderSkillsSection(host, ch) {
    var activeId = state.activeSkillByChapter[ch.id] || ch.skills[0].id;
    var sk = ch.skills.find(function (s) { return s.id === activeId; }) || ch.skills[0];
    state.activeSkillByChapter[ch.id] = sk.id;

    if (!state.stepCounts[sk.id]) state.stepCounts[sk.id] = 1;
    var shownSteps = state.stepCounts[sk.id];
    var spActive = getSkillProgress(sk);

    host.innerHTML = `
      <div class="apple-segmented" role="tablist">
        ${ch.skills.map(function (s) {
          var sp = getSkillProgress(s);
          var done = sp.done === sp.total && sp.total > 0;
          return '<button class="apple-seg-btn ' + (s.id === sk.id ? 'active' : '') + '" data-skill="' + s.id + '" type="button">' +
            '<span>' + s.code + ' ' + s.title + '</span>' +
            '<span class="seg-score ' + (done ? 'done' : '') + '">' + sp.done + '/' + sp.total + '</span></button>';
        }).join('')}
      </div>

      <div class="worked-card">
        <div class="worked-header">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="apple-pill-btn apple-pill-sm apple-pill-accent" style="pointer-events:none">Skill ${sk.code}</span>
            <h3 style="font-size:20px;font-weight:700">${sk.title}</h3>
          </div>
          <span class="apple-chip font-mono">Step ${Math.min(shownSteps, sk.example.steps.length)} of ${sk.example.steps.length}</span>
        </div>

        <div class="method-notes-box">
          <strong>Key Method &amp; Reminders:</strong>
          <ul>${sk.methodNotes.map(function (m) { return '<li>' + m + '</li>'; }).join('')}</ul>
        </div>

        <div class="worked-question-box">${sk.example.questionHtml}</div>

        <div class="worked-steps-list">
          ${sk.example.steps.slice(0, shownSteps).map(function (st, idx) {
            return '<div class="worked-step"><div class="step-badge-num">' + (idx + 1) + '</div><div><div>' + st.math + '</div><div class="worked-step-why">' + st.why + '</div></div></div>';
          }).join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button class="apple-pill-btn apple-pill-accent apple-pill-sm" id="nextStepBtn" type="button" ${shownSteps >= sk.example.steps.length ? 'disabled' : ''}>Reveal Step ${Math.min(shownSteps + 1, sk.example.steps.length)} of ${sk.example.steps.length}</button>
          <button class="apple-pill-btn apple-pill-outline apple-pill-sm" id="allStepsBtn" type="button" ${shownSteps >= sk.example.steps.length ? 'disabled' : ''}>Show All Steps</button>
          <button class="apple-pill-btn apple-pill-subtle apple-pill-sm" id="resetStepsBtn" type="button">Reset</button>
        </div>
      </div>

      <div class="quiz-shell">
        <div class="quiz-shell-head">
          <div>
            <div class="section-eyebrow" style="margin-bottom:2px">CHECK YOUR UNDERSTANDING</div>
            <strong style="font-size:17px">Skill ${sk.code} Quick Drills (<span id="skillDrillScore" class="font-mono">${spActive.done}/${spActive.total}</span>)</strong>
          </div>
          <div class="quiz-dots" id="skillQuizDots">
            ${sk.checks.map(function (q, idx) {
              return '<span class="quiz-dot ' + (state.solved[q.id] ? 'done' : '') + '">' + (idx + 1) + '</span>';
            }).join('')}
          </div>
        </div>
        ${sk.checks.map(function (q, idx) {
          return renderQuizItemHtml(q, 'Check ' + (idx + 1));
        }).join('')}
      </div>
    `;

    host.querySelectorAll('[data-skill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeSkillByChapter[ch.id] = btn.dataset.skill;
        renderSkillsSection(host, ch);
        window.renderMathIn(host);
      });
    });

    host.querySelector('#nextStepBtn').addEventListener('click', function () {
      if (state.stepCounts[sk.id] < sk.example.steps.length) {
        state.stepCounts[sk.id]++;
        renderSkillsSection(host, ch);
        window.renderMathIn(host);
      }
    });
    host.querySelector('#allStepsBtn').addEventListener('click', function () {
      state.stepCounts[sk.id] = sk.example.steps.length;
      renderSkillsSection(host, ch);
      window.renderMathIn(host);
    });
    host.querySelector('#resetStepsBtn').addEventListener('click', function () {
      state.stepCounts[sk.id] = 1;
      renderSkillsSection(host, ch);
      window.renderMathIn(host);
    });

    wireQuizItems(host, sk.checks, function () {
      var sp = getSkillProgress(sk);
      var segScore = host.querySelector('[data-skill="' + sk.id + '"] .seg-score');
      if (segScore) {
        segScore.textContent = sp.done + '/' + sp.total;
        segScore.classList.toggle('done', sp.done === sp.total);
      }
      var drillSc = host.querySelector('#skillDrillScore');
      if (drillSc) drillSc.textContent = sp.done + '/' + sp.total;
      var dots = host.querySelectorAll('#skillQuizDots .quiz-dot');
      sk.checks.forEach(function (q, i) {
        if (dots[i]) dots[i].classList.toggle('done', !!state.solved[q.id]);
      });

      var cp = getChapterProgress(ch);
      var mVal = document.getElementById('chapterMasteryVal');
      var mFill = document.getElementById('chapterMasteryFill');
      if (mVal) mVal.textContent = cp.done + ' / ' + cp.total;
      if (mFill) mFill.style.width = cp.pct + '%';
      renderPrimaryNav();
    });
  }

  function renderQuizItemHtml(q, label) {
    var isSolved = !!state.solved[q.id];
    var wrong = state.wrongAttempts[q.id];
    var letters = ['A', 'B', 'C', 'D'];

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
        '<button class="apple-pill-btn apple-pill-accent apple-pill-sm" data-check-qid="' + q.id + '" type="button">Check</button>' +
        (q.hint ? '<button class="apple-pill-btn apple-pill-subtle apple-pill-sm" data-hint-qid="' + q.id + '" type="button">Need a Hint?</button>' : '') +
        '</div>' +
        '<div class="drill-hint-box" id="hint-' + q.id + '">' + (q.hint || '') + '</div>';
    }

    var fbCls = isSolved ? 'open good' : (wrong !== undefined ? 'open bad' : '');
    var fbText = isSolved
      ? '<div class="quiz-feedback-head">✓ Correct!</div><div>' + q.explainHtml + '</div>'
      : (wrong !== undefined ? '<div class="quiz-feedback-head">✗ Not quite — review the hint and try again.</div>' : '');

    return `
      <div class="quiz-item-block" data-qcard="${q.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
          <span class="apple-chip accent">${label} · ${q.type === 'mcq' ? 'Multiple Choice' : 'Short Answer'}</span>
          ${isSolved ? '<span class="apple-chip green">✓ Mastered</span>' : ''}
        </div>
        <div style="margin-bottom:12px;font-weight:500">${q.promptHtml}</div>
        ${romanHtml}
        ${bodyControl}
        <div class="quiz-feedback ${fbCls}" id="fb-${q.id}">${fbText}</div>
      </div>
    `;
  }

  function wireQuizItems(root, questions, onProgressChange) {
    var byId = {};
    questions.forEach(function (q) { byId[q.id] = q; });

    root.querySelectorAll('[data-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = byId[btn.dataset.qid];
        var chosen = +btn.dataset.opt;
        var card = root.querySelector('[data-qcard="' + q.id + '"]');
        var fb = root.querySelector('#fb-' + q.id);

        card.querySelectorAll('.quiz-option').forEach(function (b) { b.classList.remove('correct', 'wrong'); });
        if (chosen === q.answer) {
          btn.classList.add('correct');
          state.solved[q.id] = true;
          delete state.wrongAttempts[q.id];
          saveState();
          fb.className = 'quiz-feedback open good';
          fb.innerHTML = '<div class="quiz-feedback-head">✓ Correct!</div><div>' + q.explainHtml + '</div>';
          if (onProgressChange) onProgressChange();
        } else {
          btn.classList.add('wrong');
          state.wrongAttempts[q.id] = chosen;
          fb.className = 'quiz-feedback open bad';
          fb.innerHTML = '<div class="quiz-feedback-head">✗ Not quite — review the rule and try another option.</div>';
        }
        window.renderMathIn(fb);
      });
    });

    function checkText(qid) {
      var q = byId[qid];
      var inp = root.querySelector('[data-input-qid="' + qid + '"]');
      var fb = root.querySelector('#fb-' + qid);
      var raw = inp.value;
      var norm = normalizeInput(raw);
      var accepted = (q.accept || [q.answer]).map(normalizeInput);
      if (accepted.indexOf(norm) !== -1) {
        state.solved[qid] = true;
        delete state.wrongAttempts[qid];
        saveState();
        fb.className = 'quiz-feedback open good';
        fb.innerHTML = '<div class="quiz-feedback-head">✓ Correct!</div><div>' + q.explainHtml + '</div>';
        if (onProgressChange) onProgressChange();
      } else {
        state.wrongAttempts[qid] = raw;
        fb.className = 'quiz-feedback open bad';
        fb.innerHTML = '<div class="quiz-feedback-head">✗ Check formatting or working, then try again.</div>';
      }
      window.renderMathIn(fb);
    }

    root.querySelectorAll('[data-check-qid]').forEach(function (btn) {
      btn.addEventListener('click', function () { checkText(btn.dataset.checkQid); });
    });
    root.querySelectorAll('[data-input-qid]').forEach(function (inp) {
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') checkText(inp.dataset.inputQid);
      });
    });
    root.querySelectorAll('[data-hint-qid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = root.querySelector('#hint-' + btn.dataset.hintQid);
        box.classList.toggle('open');
        window.renderMathIn(box);
      });
    });
  }

  /* ---------- Official-Style UT Paper Questions ---------- */
  function renderUTSection(host, ch) {
    var filtered = ch.utQuestions.filter(function (u) {
      return state.utFilterSec === 'All' || u.section === state.utFilterSec;
    });

    host.innerHTML = `
      <div class="band-toolbar">
        <div>
          <div class="section-eyebrow">PART 5 · OFFICIAL UT PAPER TYPES</div>
          <h2 class="section-h2">HKUGA Unit Test Archetypes</h2>
          <p class="section-lead">Non-calculator questions modelled on past UT1–UT4 papers, complete with Strategy Hints and red/accent Marking Schemes.</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          ${['All', 'Section A (MC)', 'Section B (CQ)', 'Section C (Bonus)'].map(function (f) {
            return '<button class="apple-pill-btn apple-pill-sm ' + (state.utFilterSec === f ? 'apple-pill-dark' : 'apple-pill-outline') + '" data-ut-sec="' + f + '" type="button">' + f + '</button>';
          }).join('')}
        </div>
      </div>

      <div class="ut-list">
        ${filtered.length ? filtered.map(renderUTCardHtml).join('') : '<div class="bento-card">No questions in this section filter for Chapter ' + ch.number + '.</div>'}
      </div>
    `;

    host.querySelectorAll('[data-ut-sec]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.utFilterSec = b.dataset.utSec;
        renderUTSection(host, ch);
        window.renderMathIn(host);
      });
    });

    wireUTCards(host, filtered);
  }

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
      mcInteractive = '<div class="quiz-options-grid" style="margin-top:12px">' + u.options.map(function (opt, idx) {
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
      <article class="ut-card" data-utcard="${u.id}">
        <div class="ut-card-header">
          <div class="ut-badges">
            <span class="apple-chip ${isBonus ? 'red' : 'accent'}">${u.utLabel}</span>
            <span class="apple-chip">${u.topic}</span>
            <span class="apple-chip font-mono">${u.difficulty} · ${u.marks}M</span>
            ${u.noCalc ? '<span class="apple-chip amber">No Calculator</span>' : ''}
          </div>
          <strong style="font-size:15.5px">${u.title}</strong>
        </div>

        <div>${u.stemHtml}</div>
        ${diagramHtml}
        ${romanHtml}
        ${partsHtml}
        ${mcInteractive}

        <div class="ut-actions">
          <button class="apple-pill-btn apple-pill-subtle apple-pill-sm" data-ut-hint="${u.id}" type="button">💡 Strategy Hint</button>
          <button class="apple-pill-btn apple-pill-dark apple-pill-sm" data-ut-ms="${u.id}" type="button">📋 Official Marking Scheme</button>
        </div>

        <div class="drill-hint-box" id="ut-hint-${u.id}"><strong>Strategy:</strong> ${u.strategyHint}</div>
        <div class="ms-sheet" id="ut-ms-${u.id}">
          <div class="ms-sheet-head"><span>Solution / Working</span><span style="text-align:right">Marks &amp; Remarks</span></div>
          ${u.markingScheme.map(function (row) {
            var hasMark = row.mark && row.mark !== '—';
            var isPenalty = /pp-|u-|withheld/i.test(row.mark || '');
            return '<div class="ms-line ' + (hasMark ? 'has-mark' : '') + '">' +
              '<div>' + row.work + '</div>' +
              '<div class="ms-mark-col">' + (hasMark ? '<span class="ms-mark-tag ' + (isPenalty ? 'penalty' : '') + '">' + row.mark + '</span>' : '<span style="color:var(--text-tertiary)">—</span>') + '</div>' +
              '</div>';
          }).join('')}
        </div>
      </article>
    `;
  }

  function wireUTCards(root, list) {
    var byId = {};
    list.forEach(function (u) { byId[u.id] = u; });

    root.querySelectorAll('[data-ut-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var u = byId[btn.dataset.utId];
        var opt = +btn.dataset.utOpt;
        state.utChoice[u.id] = opt;
        var card = root.querySelector('[data-utcard="' + u.id + '"]');
        card.querySelectorAll('[data-ut-opt]').forEach(function (b, idx) {
          b.classList.remove('correct', 'wrong');
          if (idx === u.answer) b.classList.add('correct');
          else if (idx === opt) b.classList.add('wrong');
        });
      });
    });

    root.querySelectorAll('[data-ut-hint]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = root.querySelector('#ut-hint-' + btn.dataset.utHint);
        box.classList.toggle('open');
        window.renderMathIn(box);
      });
    });

    root.querySelectorAll('[data-ut-ms]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = root.querySelector('#ut-ms-' + btn.dataset.utMs);
        box.classList.toggle('open');
        window.renderMathIn(box);
      });
    });
  }

  /* ========================================================================
     Cross-Chapter UT4 Mixed Revision Quiz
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
    return picked;
  }

  function renderUTMixView(root) {
    var items = buildMixQuestions(false);
    var solvedCount = items.filter(function (it) { return !!state.solved[it.q.id]; }).length;

    root.innerHTML = `
      <section class="hero-band">
        <div class="hero-dot-grid" aria-hidden="true"></div>
        <div class="hero-aura-orb" aria-hidden="true"></div>
        <div class="apple-container hero-inner">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <span class="apple-chip red">Term 1 Cumulative Drill</span>
            <span class="apple-chip amber">No Calculator</span>
          </div>
          <h1 class="hero-h1" style="font-size:clamp(2rem,4.2vw,3.1rem)">UT4 Mixed Revision Quiz</h1>
          <p class="hero-sub">8 randomized cross-chapter questions covering Chapters 2, 3, 4, 5, 7, and 8.</p>
          <div class="hero-cta-row">
            <button class="apple-pill-btn apple-pill-accent" id="newMixBtn" type="button">🔀 New Mixed Set</button>
            <button class="apple-pill-btn apple-pill-outline" id="backDashBtn" type="button">← Back to Overview</button>
            <span class="apple-chip green font-mono" style="margin-left:auto;padding:7px 14px">
              Mastered: <strong id="mixScore" style="margin-left:4px">${solvedCount} / ${items.length}</strong>
            </span>
          </div>
        </div>
      </section>

      <section class="section-band band-gray">
        <div class="apple-container">
          <div class="quiz-shell">
            <div class="quiz-shell-head">
              <div>
                <div class="section-eyebrow" style="margin-bottom:2px">CUMULATIVE CHALLENGE</div>
                <strong style="font-size:17px">Chapters 2–5 &amp; 7–8 Mixed Set</strong>
              </div>
              <div class="quiz-dots" id="mixDots">
                ${items.map(function (it, i) {
                  return '<span class="quiz-dot ' + (state.solved[it.q.id] ? 'done' : '') + '">' + (i + 1) + '</span>';
                }).join('')}
              </div>
            </div>
            ${items.map(function (it, idx) {
              return renderQuizItemHtml(it.q, 'Q' + (idx + 1) + ' · Ch.' + it.chapter.number + ' (' + it.skill.code + ')');
            }).join('')}
          </div>
        </div>
      </section>
    `;

    root.querySelector('#newMixBtn').addEventListener('click', function () {
      buildMixQuestions(true);
      renderUTMixView(root);
      window.renderMathIn(root);
    });
    root.querySelector('#backDashBtn').addEventListener('click', function () { navigate('home'); });

    wireQuizItems(root, items.map(function (it) { return it.q; }), function () {
      var sc = items.filter(function (it) { return !!state.solved[it.q.id]; }).length;
      var scEl = root.querySelector('#mixScore');
      if (scEl) scEl.textContent = sc + ' / ' + items.length;
      var dots = root.querySelectorAll('#mixDots .quiz-dot');
      items.forEach(function (it, i) {
        if (dots[i]) dots[i].classList.toggle('done', !!state.solved[it.q.id]);
      });
      renderPrimaryNav();
    });
  }

  /* ========================================================================
     Spotlight Search Modal, Scroll Progress & Reset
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
      ch.summaryCards.forEach(function (c) {
        index.push({ chId: ch.id, sec: 'summary', title: 'Ch.' + ch.number + ' Summary: ' + c.title, sub: ch.title, text: plainMathText(c.title + ' ' + c.prompt) });
      });
      ch.skills.forEach(function (s) {
        index.push({ chId: ch.id, sec: 'skills', skillId: s.id, title: 'Skill ' + s.code + ': ' + s.title, sub: 'Ch.' + ch.number + ' · ' + ch.title, text: plainMathText(s.code + ' ' + s.title + ' ' + s.methodNotes.join(' ')) });
      });
      ch.utQuestions.forEach(function (u) {
        index.push({ chId: ch.id, sec: 'ut', title: u.utLabel + ': ' + u.title, sub: 'Ch.' + ch.number + ' · ' + u.topic, text: plainMathText(u.title + ' ' + u.topic + ' ' + u.utLabel) });
      });
    });

    function runFilter() {
      var q = input.value.trim().toLowerCase();
      var hits = q
        ? index.filter(function (it) { return it.text.indexOf(q) !== -1; }).slice(0, 12)
        : index.filter(function (it) { return it.sec === 'skills'; }).slice(0, 8);
      if (!hits.length) {
        box.innerHTML = '<div class="search-hit"><span class="search-hit-sub">No matching topics or UT types found.</span></div>';
      } else {
        box.innerHTML = hits.map(function (h, i) {
          return '<button class="search-hit" data-hit="' + i + '" type="button"><span class="search-hit-title">' + escapeHtml(h.title) + '</span><span class="search-hit-sub">' + escapeHtml(h.sub) + '</span></button>';
        }).join('');
        window.renderMathIn(box);
        box.querySelectorAll('[data-hit]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var h = hits[+btn.dataset.hit];
            closeSearch();
            navigate(h.chId, h.sec, h.skillId);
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
        document.getElementById('lightboxModal').classList.remove('open');
        closeDrawer();
      }
      if ((e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) &&
          !e.target.matches('input, textarea')) {
        e.preventDefault();
        openSearch();
      }
    });
  }

  function setupScrollTracking() {
    window.addEventListener('scroll', function () {
      var bar = document.getElementById('scrollProgress');
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (bar) bar.style.width = pct + '%';

      // Scroll-spy for secondary chapter subnav
      var jumps = document.querySelectorAll('.subnav-jump');
      if (!jumps.length) return;
      var ids = ['summary', 'lab', 'skills', 'traps', 'ut'];
      var current = 'summary';
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      });
      jumps.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    }, { passive: true });
  }

  function handleReset() {
    if (window.confirm('Reset all saved skill-check progress?')) {
      state.solved = {};
      state.wrongAttempts = {};
      state.utChoice = {};
      saveState();
      renderApp();
    }
  }

  function renderApp() {
    renderPrimaryNav();
    var root = document.getElementById('mainContent');
    if (state.view === 'home') {
      renderSubnav(null);
      renderHome(root);
    } else if (state.view === 'ut-mix') {
      renderSubnav(null);
      renderUTMixView(root);
    } else {
      var ch = getChapter(state.view);
      if (ch) {
        renderSubnav(ch);
        renderChapterView(root, ch);
      } else {
        renderSubnav(null);
        renderHome(root);
      }
    }
    window.renderMathIn(root);
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    applyChapterAccent('home');
    setupSearch();
    setupScrollTracking();

    document.getElementById('brandHomeBtn').addEventListener('click', function () {
      closeDrawer();
      navigate('home');
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', function () {
      var drawer = document.getElementById('mobileDrawer');
      var open = drawer.classList.toggle('open');
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.getElementById('resetProgressBtn').addEventListener('click', handleReset);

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

    renderApp();
  });
})();
