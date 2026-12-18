/**
 * Interactive Chapter Explorers (window.S2_LABS) & Official-Style SVG Diagrams (window.S2_DIAGRAMS)
 * Structured by syllabus knowledge points with real-life scenarios & authentic study-material figures.
 */
(function () {
  function tex(el) {
    if (window.renderMathIn) window.renderMathIn(el);
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    return b === 0 ? a : gcd(b, a % b);
  }
  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }

  /**
   * Shared Knowledge-Module Explorer Shell
   * config: { title, modules: [{ id, code, label, goal, render(stageEl) }] }
   */
  function renderExplorer(container, config) {
    var activeId = config.modules[0].id;

    container.innerHTML = `
      <div class="lab-header">
        <div>
          <span class="meta-pill sky">INTERACTIVE EXPLORER</span>
          <h3>${config.title}</h3>
        </div>
      </div>
      <div class="explorer-mod-bar" role="tablist">
        ${config.modules.map(function (m) {
          return '<button class="explorer-mod-btn ' + (m.id === activeId ? 'active' : '') + '" data-mod="' + m.id + '" type="button">' +
            '<span class="explorer-mod-code">' + m.code + '</span><span>' + m.label + '</span></button>';
        }).join('')}
      </div>
      <div class="explorer-goal-strip" id="explorerGoal"></div>
      <div id="explorerStage"></div>
    `;

    function drawMod() {
      var mod = config.modules.find(function (m) { return m.id === activeId; }) || config.modules[0];
      container.querySelectorAll('.explorer-mod-btn').forEach(function (b) {
        b.classList.toggle('active', b.dataset.mod === mod.id);
      });
      var goalEl = container.querySelector('#explorerGoal');
      goalEl.innerHTML = '<div><strong>Knowledge Focus (' + mod.code + '):</strong> ' + mod.goal + '</div>';
      var stageEl = container.querySelector('#explorerStage');
      stageEl.innerHTML = '';
      mod.render(stageEl);
      tex(goalEl);
      tex(stageEl);
    }

    container.querySelectorAll('.explorer-mod-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeId = btn.dataset.mod;
        drawMod();
      });
    });

    drawMod();
  }

  /* ========================================================================
     1. SVG Diagram Generators for UT Questions (Ch. 5 & Ch. 7)
     ======================================================================== */
  window.S2_DIAGRAMS = {
    'ut5-graph-mc': function () {
      var W = 320, H = 300, pad = 34;
      var xMin = -3, xMax = 3, yMin = -3, yMax = 4;
      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); }

      var grid = '';
      for (var x = xMin; x <= xMax; x++) {
        grid += '<line x1="' + sx(x) + '" y1="' + sy(yMin) + '" x2="' + sx(x) + '" y2="' + sy(yMax) + '" stroke="var(--border-hairline)" stroke-width="1"/>';
        if (x !== 0) grid += '<text x="' + sx(x) + '" y="' + (sy(0) + 14) + '" font-size="10" text-anchor="middle" fill="var(--text-secondary)">' + x + '</text>';
      }
      for (var y = yMin; y <= yMax; y++) {
        grid += '<line x1="' + sx(xMin) + '" y1="' + sy(y) + '" x2="' + sx(xMax) + '" y2="' + sy(y) + '" stroke="var(--border-hairline)" stroke-width="1"/>';
        if (y !== 0) grid += '<text x="' + (sx(0) - 8) + '" y="' + (sy(y) + 3) + '" font-size="10" text-anchor="end" fill="var(--text-secondary)">' + y + '</text>';
      }
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" aria-label="Graph of two linear segments">' +
        grid +
        '<line x1="' + sx(xMin) + '" y1="' + sy(0) + '" x2="' + (sx(xMax) + 10) + '" y2="' + sy(0) + '" stroke="currentColor" stroke-width="1.8"/>' +
        '<line x1="' + sx(0) + '" y1="' + sy(yMin) + '" x2="' + sx(0) + '" y2="' + (sy(yMax) - 10) + '" stroke="currentColor" stroke-width="1.8"/>' +
        '<text x="' + (sx(0) - 8) + '" y="' + (sy(0) + 14) + '" font-size="10" text-anchor="end" fill="var(--text-secondary)">O</text>' +
        '<text x="' + (sx(xMax) + 14) + '" y="' + (sy(0) + 4) + '" font-size="11" font-style="italic" fill="currentColor">x</text>' +
        '<text x="' + (sx(0) + 6) + '" y="' + (sy(yMax) - 10) + '" font-size="11" font-style="italic" fill="currentColor">y</text>' +
        '<line x1="' + sx(0) + '" y1="' + sy(-1) + '" x2="' + sx(2.5) + '" y2="' + sy(4) + '" stroke="#0288D1" stroke-width="2.6"/>' +
        '<text x="' + (sx(1.75) + 6) + '" y="' + sy(3.3) + '" font-size="11" font-weight="700" fill="#0288D1">ax + by = c</text>' +
        '<line x1="' + sx(-2.5) + '" y1="' + sy(2) + '" x2="' + sx(-1) + '" y2="' + sy(-1) + '" stroke="#E11D48" stroke-width="2.6"/>' +
        '<text x="' + sx(-2.85) + '" y="' + sy(2.4) + '" font-size="11" font-weight="700" fill="#E11D48">dx + ey = f</text>' +
        '</svg>';
    },

    'ut5-quadrant': function () {
      var W = 280, H = 220;
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" aria-label="Two lines in Quadrant I">' +
        '<line x1="20" y1="165" x2="262" y2="165" stroke="currentColor" stroke-width="1.8"/>' +
        '<line x1="60" y1="195" x2="60" y2="16" stroke="currentColor" stroke-width="1.8"/>' +
        '<text x="50" y="179" font-size="11" fill="var(--text-secondary)">0</text>' +
        '<text x="266" y="169" font-size="12" font-style="italic" fill="currentColor">x</text>' +
        '<text x="66" y="22" font-size="12" font-style="italic" fill="currentColor">y</text>' +
        '<line x1="60" y1="90" x2="245" y2="45" stroke="#0288D1" stroke-width="2.5"/>' +
        '<text x="155" y="42" font-size="11" font-weight="700" fill="#0288D1">y = ax + b</text>' +
        '<line x1="60" y1="138" x2="245" y2="180" stroke="#E11D48" stroke-width="2.5"/>' +
        '<text x="155" y="152" font-size="11" font-weight="700" fill="#E11D48">y = px + q</text>' +
        '</svg>';
    },

    'ut5-grid-cq': function () {
      var W = 330, H = 270, pad = 32;
      var xMin = -6, xMax = 10, yMin = -4, yMax = 16;
      function sx(x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); }
      function sy(y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); }
      var grid = '';
      for (var x = xMin; x <= xMax; x += 2) {
        grid += '<line x1="' + sx(x) + '" y1="' + sy(yMin) + '" x2="' + sx(x) + '" y2="' + sy(yMax) + '" stroke="var(--border-hairline)" stroke-width="1"/>';
        if (x !== 0) grid += '<text x="' + sx(x) + '" y="' + (sy(0) + 13) + '" font-size="9.5" text-anchor="middle" fill="var(--text-secondary)">' + x + '</text>';
      }
      for (var y = yMin; y <= yMax; y += 2) {
        grid += '<line x1="' + sx(xMin) + '" y1="' + sy(y) + '" x2="' + sx(xMax) + '" y2="' + sy(y) + '" stroke="var(--border-hairline)" stroke-width="1"/>';
        if (y !== 0 && y % 4 === 0) grid += '<text x="' + (sx(0) - 6) + '" y="' + (sy(y) + 3) + '" font-size="9.5" text-anchor="end" fill="var(--text-secondary)">' + y + '</text>';
      }
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" aria-label="Coordinate plane with y=2x">' +
        grid +
        '<line x1="' + sx(xMin) + '" y1="' + sy(0) + '" x2="' + (sx(xMax) + 10) + '" y2="' + sy(0) + '" stroke="currentColor" stroke-width="1.8"/>' +
        '<line x1="' + sx(0) + '" y1="' + sy(yMin) + '" x2="' + sx(0) + '" y2="' + (sy(yMax) - 10) + '" stroke="currentColor" stroke-width="1.8"/>' +
        '<text x="' + (sx(0) - 6) + '" y="' + (sy(0) + 13) + '" font-size="9.5" text-anchor="end" fill="var(--text-secondary)">O</text>' +
        '<line x1="' + sx(-2) + '" y1="' + sy(-4) + '" x2="' + sx(8) + '" y2="' + sy(16) + '" stroke="#0288D1" stroke-width="2.5"/>' +
        '<text x="' + (sx(6.4) + 6) + '" y="' + sy(13.5) + '" font-size="11" font-weight="700" fill="#0288D1">y = 2x</text>' +
        '</svg>';
    },

    'ut7-entry-exit': function () {
      function makeHist(title, data, color) {
        var W = 285, H = 200, padL = 34, padR = 14, padT = 26, padB = 38;
        var times = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
        var maxV = 250;
        var plotW = W - padL - padR, plotH = H - padT - padB;
        var bw = plotW / 5;
        var bars = '';
        for (var i = 0; i < 5; i++) {
          var bh = (data[i] / maxV) * plotH;
          var x = padL + i * bw;
          var y = padT + plotH - bh;
          bars += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="' + color + '" fill-opacity="0.65" stroke="currentColor" stroke-width="1.2"/>' +
            '<text x="' + (x + bw / 2) + '" y="' + (y - 4) + '" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">' + data[i] + '</text>';
        }
        var ticks = '';
        for (var j = 0; j < times.length; j++) {
          ticks += '<text x="' + (padL + j * bw) + '" y="' + (padT + plotH + 14) + '" font-size="9" text-anchor="middle" fill="var(--text-secondary)">' + times[j] + '</text>';
        }
        return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '">' +
          '<text x="' + (W / 2) + '" y="16" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">' + title + '</text>' +
          '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.5"/>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.5"/>' +
          bars + ticks +
          '<text x="' + (W / 2) + '" y="' + (H - 5) + '" font-size="10" text-anchor="middle" fill="var(--text-secondary)">Time</text>' +
          '</svg>';
      }
      return makeHist('Entry Time', [210, 130, 180, 120, 90], '#0288D1') +
        makeHist('Exit Time', [80, 150, 120, 170, 210], '#EA580C');
    },

    'ut7-misleading-bar': function () {
      var W = 310, H = 225, padL = 44, padR = 20, padT = 30, padB = 38;
      var plotH = H - padT - padB;
      var yMin = 40, yMax = 85;
      function sy(v) { return padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH; }
      var grid = '';
      [40, 50, 60, 70, 80].forEach(function (v) {
        grid += '<line x1="' + padL + '" y1="' + sy(v) + '" x2="' + (W - padR) + '" y2="' + sy(v) + '" stroke="var(--border-hairline)" stroke-width="1"/>' +
          '<text x="' + (padL - 6) + '" y="' + (sy(v) + 4) + '" font-size="10" text-anchor="end" fill="var(--text-secondary)">' + v + '</text>';
      });
      var items = [{ yr: '2022', v: 50 }, { yr: '2023', v: 80 }, { yr: '2024', v: 65 }];
      var bars = '';
      items.forEach(function (it, idx) {
        var bx = padL + 28 + idx * 75;
        var by = sy(it.v);
        bars += '<rect x="' + bx + '" y="' + by + '" width="42" height="' + (sy(40) - by) + '" fill="#64748B" fill-opacity="0.72" stroke="currentColor" stroke-width="1.2"/>' +
          '<text x="' + (bx + 21) + '" y="' + (padT + plotH + 15) + '" font-size="10.5" text-anchor="middle" fill="currentColor">' + it.yr + '</text>';
      });
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '">' +
        '<text x="' + (W / 2) + '" y="16" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">Sales of a company (2022–2024)</text>' +
        grid +
        '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.6"/>' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.6"/>' +
        bars +
        '<text x="14" y="' + (padT + plotH / 2) + '" font-size="10" text-anchor="middle" transform="rotate(-90 14 ' + (padT + plotH / 2) + ')" fill="var(--text-secondary)">Sales ($1 000)</text>' +
        '</svg>';
    },

    'ut7-freq-poly': function () {
      var W = 340, H = 200, padL = 42, padR = 18, padT = 28, padB = 38;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var xs = [0.45, 1.45, 2.45, 3.45, 4.45, 5.45];
      var ys = [0, 6, 12, 18, 4, 0];
      function sx(i) { return padL + (i + 0.5) * (plotW / 6); }
      function sy(v) { return padT + plotH - (v / 20) * plotH; }
      var pts = xs.map(function (x, i) { return sx(i) + ',' + sy(ys[i]); }).join(' ');
      var dots = xs.map(function (x, i) {
        return '<circle cx="' + sx(i) + '" cy="' + sy(ys[i]) + '" r="3.8" fill="#B45309"/>' +
          '<text x="' + sx(i) + '" y="' + (padT + plotH + 14) + '" font-size="9.5" text-anchor="middle" fill="var(--text-secondary)">' + x + '</text>';
      }).join('');
      var yGrid = [0, 5, 10, 15, 20].map(function (v) {
        return '<line x1="' + padL + '" y1="' + sy(v) + '" x2="' + (W - padR) + '" y2="' + sy(v) + '" stroke="var(--border-hairline)"/>' +
          '<text x="' + (padL - 6) + '" y="' + (sy(v) + 3) + '" font-size="9.5" text-anchor="end" fill="var(--text-secondary)">' + v + '</text>';
      }).join('');
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '">' +
        '<text x="' + (W / 2) + '" y="16" font-size="11.5" font-weight="800" text-anchor="middle" fill="currentColor">Reference Frequency Polygon (with 0-freq anchors)</text>' +
        yGrid +
        '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.5"/>' +
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.5"/>' +
        '<polyline fill="none" stroke="#B45309" stroke-width="2.4" points="' + pts + '"/>' +
        dots +
        '<text x="' + (W / 2) + '" y="' + (H - 4) + '" font-size="10" text-anchor="middle" fill="var(--text-secondary)">Weight (kg) — Class Marks</text>' +
        '</svg>';
    },

    'ut7-cf-compare': function () {
      function makeCF(title, vals, maxY, highlight32, color) {
        var W = 300, H = 225, padL = 38, padR = 16, padT = 28, padB = 38;
        var plotW = W - padL - padR, plotH = H - padT - padB;
        var xs = [14.5, 19.5, 24.5, 29.5, 34.5];
        function sx(xVal) { return padL + 16 + ((xVal - 14.5) / 20) * (plotW - 24); }
        function sy(yVal) { return padT + plotH - (yVal / maxY) * plotH; }

        var grid = '';
        for (var g = 0; g <= maxY; g += 10) {
          grid += '<line x1="' + padL + '" y1="' + sy(g) + '" x2="' + (W - padR) + '" y2="' + sy(g) + '" stroke="var(--border-hairline)"/>' +
            '<text x="' + (padL - 5) + '" y="' + (sy(g) + 3) + '" font-size="9.5" text-anchor="end" fill="var(--text-secondary)">' + g + '</text>';
        }
        xs.forEach(function (xv) {
          grid += '<line x1="' + sx(xv) + '" y1="' + padT + '" x2="' + sx(xv) + '" y2="' + (padT + plotH) + '" stroke="var(--border-hairline)"/>' +
            '<text x="' + sx(xv) + '" y="' + (padT + plotH + 14) + '" font-size="9.5" text-anchor="middle" fill="var(--text-secondary)">' + xv + '</text>';
        });
        var pts = xs.map(function (xv, i) { return sx(xv) + ',' + sy(vals[i]); }).join(' ');
        var dots = xs.map(function (xv, i) {
          return '<circle cx="' + sx(xv) + '" cy="' + sy(vals[i]) + '" r="3.5" fill="' + color + '"/>';
        }).join('');
        var guide = '<line x1="' + sx(32) + '" y1="' + (padT + plotH) + '" x2="' + sx(32) + '" y2="' + sy(highlight32) + '" stroke="#E11D48" stroke-dasharray="4 3" stroke-width="1.4"/>' +
          '<line x1="' + padL + '" y1="' + sy(highlight32) + '" x2="' + sx(32) + '" y2="' + sy(highlight32) + '" stroke="#E11D48" stroke-dasharray="4 3" stroke-width="1.4"/>' +
          '<text x="' + (padL + 6) + '" y="' + (sy(highlight32) - 4) + '" font-size="9.5" font-weight="700" fill="#E11D48">t=32 → ' + highlight32 + '</text>';
        return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '">' +
          '<text x="' + (W / 2) + '" y="16" font-size="11.5" font-weight="800" text-anchor="middle" fill="currentColor">' + title + '</text>' +
          grid +
          '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.5"/>' +
          '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="currentColor" stroke-width="1.5"/>' +
          '<polyline fill="none" stroke="' + color + '" stroke-width="2.5" points="' + pts + '"/>' +
          dots + guide +
          '<text x="' + (W / 2) + '" y="' + (H - 4) + '" font-size="10" text-anchor="middle" fill="var(--text-secondary)">Time (min)</text>' +
          '</svg>';
      }
      return makeCF('Company A (N = 80)', [0, 12, 36, 64, 80], 80, 72, '#0288D1') +
        makeCF('Company B (N = 70)', [0, 8, 22, 42, 70], 70, 56, '#15803D');
    }
  };

  /* ========================================================================
     2. Six Structured Knowledge-Mapped Interactive Explorers
     ======================================================================== */
  window.S2_LABS = {
    /* -------------------- CHAPTER 2 EXPLORER -------------------- */
    'lab-ch2': function (container) {
      renderExplorer(container, {
        title: 'Polynomials, Indices & 3D Packaging Explorer',
        modules: [
          {
            id: 'm21',
            code: '2.1',
            label: 'Index Laws & Parity',
            goal: 'See how exponents add on multiplication, multiply on power-of-power, and why $(-a)^n$ flips sign by parity.',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">LIVE INDEX LAWS &amp; NEGATIVE BASE</div>
                  <div class="lab-dark-math" id="ch2IdxBanner"></div>
                  <div class="lab-dark-sub" id="ch2IdxSub"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <div class="lab-control-group"><label>$m =$ <span id="ch2MVal" class="font-mono">3</span></label><input type="range" id="ch2M" min="1" max="6" value="3"></div>
                    <div class="lab-control-group"><label>$n =$ <span id="ch2NVal" class="font-mono">4</span></label><input type="range" id="ch2N" min="1" max="6" value="4"></div>
                  </div>
                  <div id="ch2IdxVisual" style="font-size:14.5px;line-height:1.8"></div>
                </div>
              `;
              function upd() {
                var m = +st.querySelector('#ch2M').value, n = +st.querySelector('#ch2N').value;
                st.querySelector('#ch2MVal').textContent = m;
                st.querySelector('#ch2NVal').textContent = n;
                var neg = n % 2 === 0 ? '+a^{' + n + '}' : '-a^{' + n + '}';
                var divE = m > n ? 'a^{' + (m - n) + '}' : (m === n ? '1' : '\\dfrac{1}{a^{' + (n - m) + '}}');
                st.querySelector('#ch2IdxBanner').innerHTML = '$a^{' + m + '} \\times a^{' + n + '} = a^{' + (m + n) + '} \\quad|\\quad (a^{' + m + '})^{' + n + '} = a^{' + (m * n) + '} \\quad|\\quad (-a)^{' + n + '} = ' + neg + '$';
                st.querySelector('#ch2IdxSub').innerHTML = 'Division check: $a^{' + m + '} \\div a^{' + n + '} = ' + divE + '$ &nbsp;|&nbsp; Notice $n=' + n + '$ is <strong>' + (n % 2 === 0 ? 'even (+)' : 'odd (−)') + '</strong>.';
                st.querySelector('#ch2IdxVisual').innerHTML =
                  '<div><strong>Computer Memory Example ($2^n$):</strong> $2^{' + m + '} \\times 2^{' + n + '} = ' + Math.pow(2, m) + ' \\times ' + Math.pow(2, n) + ' = ' + Math.pow(2, m + n) + ' = 2^{' + (m + n) + '}$</div>';
                tex(st);
              }
              st.querySelector('#ch2M').addEventListener('input', upd);
              st.querySelector('#ch2N').addEventListener('input', upd);
              upd();
            }
          },
          {
            id: 'm22',
            code: '2.2',
            label: 'Polynomial Anatomy',
            goal: 'Click any term to inspect its signed coefficient, variable powers, and why term degree sums all exponents.',
            render: function (st) {
              var terms = [
                { label: '$4x^3y$', coeff: '$4$', vars: '$x^3 y^1$', deg: '$3 + 1 = 4$' },
                { label: '$-6x^2y^3$', coeff: '$-6$ (keep the minus sign!)', vars: '$x^2 y^3$', deg: '$2 + 3 = 5$ (highest → polynomial degree $= 5$)' },
                { label: '$5x$', coeff: '$5$', vars: '$x^1$', deg: '$1$' },
                { label: '$-9$', coeff: '$-9$ (constant term)', vars: 'None', deg: '$0$' }
              ];
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">SELECTED TERM X-RAY</div>
                  <div class="lab-dark-math" id="ch2TermBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <p style="margin:0 0 10px;font-size:14px">Polynomial: $4x^3y - 6x^2y^3 + 5x - 9$ (click a term):</p>
                  <div class="lab-controls" id="ch2TermChips" style="gap:7px">
                    <button class="term-chip selected" data-term="0">$+4x^3y$</button>
                    <button class="term-chip" data-term="1">$-6x^2y^3$</button>
                    <button class="term-chip" data-term="2">$+5x$</button>
                    <button class="term-chip" data-term="3">$-9$</button>
                  </div>
                  <div id="ch2TermInfo" style="font-size:14.5px;line-height:1.7"></div>
                </div>
              `;
              function sel(i) {
                var t = terms[i];
                st.querySelector('#ch2TermBanner').innerHTML = t.label + ' &nbsp;→&nbsp; Coefficient: ' + t.coeff + ' &nbsp;|&nbsp; Degree: ' + t.deg;
                st.querySelector('#ch2TermInfo').innerHTML = '<div><strong>Variables:</strong> ' + t.vars + '</div><div><strong>Degree of term:</strong> ' + t.deg + '</div>';
                tex(st);
              }
              st.querySelectorAll('#ch2TermChips .term-chip').forEach(function (b) {
                b.addEventListener('click', function () {
                  st.querySelectorAll('#ch2TermChips .term-chip').forEach(function (x) { x.classList.remove('selected'); });
                  b.classList.add('selected');
                  sel(+b.dataset.term);
                });
              });
              sel(0);
            }
          },
          {
            id: 'm23',
            code: '2.4',
            label: 'Real-Life: 3D Gift Box Volume',
            goal: 'See how $(x - 2)(x + 3)^2$ models a square-base gift box and how doubling $x$ scales its volume.',
            render: function (st) {
              var doubled = false;
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">BOX VOLUME POLYNOMIAL · DESCENDING POWERS</div>
                  <div class="lab-dark-math" id="ch2BoxBanner"></div>
                  <div class="lab-dark-sub" id="ch2BoxSub"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <div class="lab-controls">
                      <div class="lab-control-group" style="flex:1"><label>Base parameter $x =$ <span id="ch2BoxXVal" class="font-mono">5</span> cm</label><input type="range" id="ch2BoxX" min="3" max="8" value="5"></div>
                      <button class="btn btn-sm btn-sky" id="ch2DoubleBtn">Compare with $2x$</button>
                    </div>
                    <div id="ch2BoxStats" class="stat-mini-row"></div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;justify-content:center" id="ch2BoxSvg"></div>
                </div>
              `;
              function drawBox() {
                var x = +st.querySelector('#ch2BoxX').value;
                st.querySelector('#ch2BoxXVal').textContent = x;
                var curX = doubled ? 2 * x : x;
                var w = curX + 3, h = curX - 2, vol = h * w * w;
                var origW = x + 3, origH = x - 2, origV = origH * origW * origW;
                var dV = 7 * x * x * x + 12 * x * x - 3 * x;
                st.querySelector('#ch2BoxBanner').innerHTML = '$V(x) = (x - 2)(x + 3)^2 = (x^3 + 4x^2 - 3x - 18)\\text{ cm}^3$';
                st.querySelector('#ch2BoxSub').innerHTML = doubled
                  ? 'Doubled $x \\to ' + curX + '$: New $V = ' + vol + '\\text{ cm}^3$ &nbsp;|&nbsp; Change $= (7x^3 + 12x^2 - 3x) = ' + dV + '\\text{ cm}^3$'
                  : 'At $x = ' + x + '$: Square base $= ' + w + '\\times ' + w + '\\text{ cm}$, Height $= ' + h + '\\text{ cm}$';
                st.querySelector('#ch2BoxStats').innerHTML =
                  '<div class="stat-mini"><small>Original V(x)</small><strong>' + origV + ' cm³</strong></div>' +
                  '<div class="stat-mini"><small>V(2x) Doubled</small><strong>' + (origV + dV) + ' cm³</strong></div>' +
                  '<div class="stat-mini"><small>Change ΔV</small><strong>+' + dV + ' cm³</strong></div>';

                var sc = Math.min(1, curX / 12);
                var bw = 55 + sc * 55, bh = 38 + sc * 58;
                var x0 = 90 - bw / 2, y0 = 155 - bh;
                st.querySelector('#ch2BoxSvg').innerHTML = '<svg viewBox="0 0 210 185" width="205">' +
                  '<polygon points="' + x0 + ',' + y0 + ' ' + (x0 + bw) + ',' + y0 + ' ' + (x0 + bw + 26) + ',' + (y0 - 20) + ' ' + (x0 + 26) + ',' + (y0 - 20) + '" fill="rgba(41,151,255,0.22)" stroke="#2997ff" stroke-width="1.6"/>' +
                  '<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="rgba(41,151,255,0.34)" stroke="#2997ff" stroke-width="1.6"/>' +
                  '<polygon points="' + (x0 + bw) + ',' + y0 + ' ' + (x0 + bw + 26) + ',' + (y0 - 20) + ' ' + (x0 + bw + 26) + ',' + (y0 + bh - 20) + ' ' + (x0 + bw) + ',' + (y0 + bh) + '" fill="rgba(41,151,255,0.16)" stroke="#2997ff" stroke-width="1.6"/>' +
                  '<text x="' + (x0 + bw / 2) + '" y="' + (y0 + bh + 16) + '" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">' + w + ' cm</text>' +
                  '<text x="' + (x0 + bw + 34) + '" y="' + (y0 + bh / 2) + '" font-size="11" font-weight="700" fill="#2997ff">h=' + h + '</text>' +
                  '</svg>';
                tex(st);
              }
              st.querySelector('#ch2BoxX').addEventListener('input', drawBox);
              st.querySelector('#ch2DoubleBtn').addEventListener('click', function () {
                doubled = !doubled;
                st.querySelector('#ch2DoubleBtn').textContent = doubled ? 'Back to Original x' : 'Compare with 2x';
                st.querySelector('#ch2DoubleBtn').className = 'btn btn-sm ' + (doubled ? 'btn-dark' : 'btn-sky');
                drawBox();
              });
              drawBox();
            }
          }
        ]
      });
    },

    /* -------------------- CHAPTER 3 EXPLORER -------------------- */
    'lab-ch3': function (container) {
      renderExplorer(container, {
        title: 'Identities & Geometric Area Proof Explorer',
        modules: [
          {
            id: 'm31',
            code: '3.1',
            label: 'Identity vs Equation',
            goal: 'Test any $x$-value to see why an identity holds universally while an equation fails outside its roots.',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">UNIVERSAL TRUTH TESTER</div>
                  <div class="lab-dark-math" id="ch3TestBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <div class="lab-control-group" style="flex:1"><label>Slide test value $x =$ <span id="ch3XVal" class="font-mono">2</span></label><input type="range" id="ch3X" min="-3" max="5" value="2"></div>
                  </div>
                  <div id="ch3TestOut" class="lab-grid-2"></div>
                </div>
              `;
              function upd() {
                var x = +st.querySelector('#ch3X').value;
                st.querySelector('#ch3XVal').textContent = x;
                var idL = (x + 2) * (x + 2), idR = x * x + 4 * x + 4;
                var eqL = (x + 2) * (x + 2), eqR = x * x + 4;
                st.querySelector('#ch3TestBanner').innerHTML = 'At $x = ' + x + '$: Identity gives $' + idL + ' = ' + idR + '$ &nbsp;|&nbsp; Fake identity gives $' + eqL + (eqL === eqR ? ' = ' : ' \\neq ') + eqR + '$';
                st.querySelector('#ch3TestOut').innerHTML =
                  '<div style="padding:12px;border-radius:12px;background:rgba(41,151,255,0.16);border:1px solid rgba(41,151,255,0.35)"><strong>Identity:</strong> $(x+2)^2 \\equiv x^2+4x+4$<br>L.H.S. $= ' + idL + '$, R.H.S. $= ' + idR + '$ (Always equal!)</div>' +
                  '<div style="padding:12px;border-radius:12px;background:' + (eqL === eqR ? 'rgba(255,149,0,0.16);border:1px solid rgba(255,149,0,0.38)' : 'rgba(255,69,58,0.16);border:1px solid rgba(255,69,58,0.38)') + '"><strong>NOT an identity:</strong> $(x+2)^2 = x^2+4$<br>L.H.S. $= ' + eqL + '$, R.H.S. $= ' + eqR + '$ ' + (eqL === eqR ? '(Only matches at $x=0$!)' : '(Counter-example proved!)') + '</div>';
                tex(st);
              }
              st.querySelector('#ch3X').addEventListener('input', upd);
              upd();
            }
          },
          {
            id: 'm32',
            code: '3.4',
            label: 'Real-Life: Patio Expansion (a+b)²',
            goal: 'Extend a square garden patio ($a \\times a\\text{ m}$) by $b\\text{ m}$ on two edges — see where the $2ab$ term lives!',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">PERFECT SQUARE EXPANSION · PATIO AREA</div>
                  <div class="lab-dark-math" id="ch3GeoBanner"></div>
                  <div class="lab-dark-sub" id="ch3GeoSub"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <div class="lab-controls">
                      <div class="lab-control-group"><label>Patio side $a =$ <span id="ch3AVal" class="font-mono">6</span> m</label><input type="range" id="ch3A" min="3" max="8" value="6"></div>
                      <div class="lab-control-group"><label>Extension $b =$ <span id="ch3BVal" class="font-mono">3</span> m</label><input type="range" id="ch3B" min="1" max="5" value="3"></div>
                    </div>
                    <div id="ch3GeoStats" class="stat-mini-row"></div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;justify-content:center" id="ch3GeoSvg"></div>
                </div>
              `;
              function drawGeo() {
                var a = +st.querySelector('#ch3A').value, b = +st.querySelector('#ch3B').value;
                st.querySelector('#ch3AVal').textContent = a;
                st.querySelector('#ch3BVal').textContent = b;
                var tot = a + b, scale = 150 / tot, wa = a * scale, wb = b * scale;
                st.querySelector('#ch3GeoBanner').innerHTML = '$(' + a + ' + ' + b + ')^2 = ' + a + '^2 + 2(' + a + ')(' + b + ') + ' + b + '^2 = ' + (a * a) + ' + ' + (2 * a * b) + ' + ' + (b * b) + ' = ' + (tot * tot) + '\\text{ m}^2$';
                st.querySelector('#ch3GeoSub').innerHTML = 'Forgetting $2ab$ misses the TWO violet extension strips ($2 \\times ' + (a * b) + ' = ' + (2 * a * b) + '\\text{ m}^2$)!';
                st.querySelector('#ch3GeoStats').innerHTML =
                  '<div class="stat-mini"><small>Original a²</small><strong>' + (a * a) + ' m²</strong></div>' +
                  '<div class="stat-mini"><small>2 Strips (2ab)</small><strong>' + (2 * a * b) + ' m²</strong></div>' +
                  '<div class="stat-mini"><small>Corner Tile b²</small><strong>' + (b * b) + ' m²</strong></div>';
                st.querySelector('#ch3GeoSvg').innerHTML = '<svg viewBox="0 0 175 175" width="170">' +
                  '<rect x="12" y="12" width="' + wa + '" height="' + wa + '" fill="#2997ff" fill-opacity="0.28" stroke="#2997ff" stroke-width="1.6"/>' +
                  '<text x="' + (12 + wa / 2) + '" y="' + (16 + wa / 2) + '" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">a²=' + (a * a) + '</text>' +
                  '<rect x="' + (12 + wa) + '" y="12" width="' + wb + '" height="' + wa + '" fill="#8b89ff" fill-opacity="0.28" stroke="#8b89ff" stroke-width="1.6"/>' +
                  '<text x="' + (12 + wa + wb / 2) + '" y="' + (16 + wa / 2) + '" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">ab=' + (a * b) + '</text>' +
                  '<rect x="12" y="' + (12 + wa) + '" width="' + wa + '" height="' + wb + '" fill="#8b89ff" fill-opacity="0.28" stroke="#8b89ff" stroke-width="1.6"/>' +
                  '<text x="' + (12 + wa / 2) + '" y="' + (16 + wa + wb / 2) + '" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">ab=' + (a * b) + '</text>' +
                  '<rect x="' + (12 + wa) + '" y="' + (12 + wa) + '" width="' + wb + '" height="' + wb + '" fill="#30d158" fill-opacity="0.28" stroke="#30d158" stroke-width="1.6"/>' +
                  '<text x="' + (12 + wa + wb / 2) + '" y="' + (16 + wa + wb / 2) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b²=' + (b * b) + '</text>' +
                  '</svg>';
                tex(st);
              }
              st.querySelector('#ch3A').addEventListener('input', drawGeo);
              st.querySelector('#ch3B').addEventListener('input', drawGeo);
              drawGeo();
            }
          },
          {
            id: 'm33',
            code: '3.3',
            label: 'Real-Life: Courtyard Cut-Out (a²−b²)',
            goal: 'Rearrange an L-shaped courtyard ($a^2 - b^2$) into an $(a+b)\\times(a-b)$ rectangle & compute fast mental prices.',
            render: function (st) {
              var rearranged = false;
              var a = 8, b = 3;
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">DIFFERENCE OF TWO SQUARES · VISUAL PROOF</div>
                  <div class="lab-dark-math" id="ch3DiffBanner"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <button class="btn btn-sm btn-sky" id="ch3RearrangeBtn">Rearrange L-Shape into (a+b)(a−b)</button>
                    <p style="font-size:13.5px;margin:10px 0 6px"><strong>Fast Mental Calculation (No Calculator):</strong></p>
                    <div class="lab-controls" style="gap:6px">
                      <button class="term-chip selected" data-calc="100,3">$103 \\times 97$</button>
                      <button class="term-chip" data-calc="50,2">$52 \\times 48$</button>
                      <button class="term-chip" data-calc="200,5">$205 \\times 195$</button>
                    </div>
                    <div id="ch3CalcOut" style="font-size:14.5px"></div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;justify-content:center" id="ch3DiffSvg"></div>
                </div>
              `;
              function drawDiff() {
                st.querySelector('#ch3DiffBanner').innerHTML = '$a^2 - b^2 = ' + a + '^2 - ' + b + '^2 = (' + a + ' + ' + b + ')(' + a + ' - ' + b + ') = ' + (a + b) + ' \\times ' + (a - b) + ' = ' + (a * a - b * b) + '$';
                var u = 14;
                if (!rearranged) {
                  st.querySelector('#ch3DiffSvg').innerHTML = '<svg viewBox="0 0 185 150" width="180">' +
                    '<rect x="18" y="16" width="' + (a * u) + '" height="' + ((a - b) * u) + '" fill="#2997ff" fill-opacity="0.28" stroke="#2997ff" stroke-width="1.6"/>' +
                    '<rect x="18" y="' + (16 + (a - b) * u) + '" width="' + ((a - b) * u) + '" height="' + (b * u) + '" fill="#8b89ff" fill-opacity="0.28" stroke="#8b89ff" stroke-width="1.6"/>' +
                    '<rect x="' + (18 + (a - b) * u) + '" y="' + (16 + (a - b) * u) + '" width="' + (b * u) + '" height="' + (b * u) + '" fill="none" stroke="#ff453a" stroke-dasharray="4 3" stroke-width="1.5"/>' +
                    '<text x="' + (18 + (a - b) * u + b * u / 2) + '" y="' + (16 + (a - b) * u + b * u / 2 + 4) + '" font-size="10" text-anchor="middle" fill="#ff453a">−b²</text>' +
                    '</svg>';
                } else {
                  st.querySelector('#ch3DiffSvg').innerHTML = '<svg viewBox="0 0 190 150" width="185">' +
                    '<rect x="14" y="34" width="' + (a * u) + '" height="' + ((a - b) * u) + '" fill="#2997ff" fill-opacity="0.28" stroke="#2997ff" stroke-width="1.6"/>' +
                    '<rect x="' + (14 + a * u) + '" y="34" width="' + (b * u) + '" height="' + ((a - b) * u) + '" fill="#8b89ff" fill-opacity="0.28" stroke="#8b89ff" stroke-width="1.6"/>' +
                    '<text x="' + (14 + (a + b) * u / 2) + '" y="24" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">a + b = ' + (a + b) + '</text>' +
                    '<text x="14" y="' + (34 + (a - b) * u + 18) + '" font-size="11" font-weight="700" fill="#2997ff">height = a − b = ' + (a - b) + '</text>' +
                    '</svg>';
                }
                tex(st);
              }
              function showCalc(m, d) {
                st.querySelector('#ch3CalcOut').innerHTML = '$(' + m + ' + ' + d + ')(' + m + ' - ' + d + ') = ' + m + '^2 - ' + d + '^2 = ' + (m * m) + ' - ' + (d * d) + ' = \\mathbf{' + (m * m - d * d) + '}$';
                tex(st.querySelector('#ch3CalcOut'));
              }
              st.querySelector('#ch3RearrangeBtn').addEventListener('click', function () {
                rearranged = !rearranged;
                st.querySelector('#ch3RearrangeBtn').textContent = rearranged ? 'Reset to L-Shape (a² − b²)' : 'Rearrange L-Shape into (a+b)(a−b)';
                drawDiff();
              });
              st.querySelectorAll('[data-calc]').forEach(function (b) {
                b.addEventListener('click', function () {
                  st.querySelectorAll('[data-calc]').forEach(function (x) { x.classList.remove('selected'); });
                  b.classList.add('selected');
                  var parts = b.dataset.calc.split(',');
                  showCalc(+parts[0], +parts[1]);
                });
              });
              drawDiff();
              showCalc(100, 3);
            }
          }
        ]
      });
    },

    /* -------------------- CHAPTER 4 EXPLORER -------------------- */
    'lab-ch4': function (container) {
      renderExplorer(container, {
        title: 'Algebraic Fractions, Formulae & Subject Explorer',
        modules: [
          {
            id: 'm41',
            code: '4.1',
            label: 'Cancellation Trap Lab',
            goal: 'Test legal factor cancellation vs illegal term cancellation using a live numerical check.',
            render: function (st) {
              var cases = [
                { ok: false, expr: '\\dfrac{x+3}{x} = 3', msg: '<strong>ILLEGAL!</strong> $x$ in $x+3$ is an added term, not a factor. Test $x=2$: $\\dfrac{2+3}{2} = 2.5 \\neq 3$.' },
                { ok: true, expr: '\\dfrac{x(x+3)}{x} = x+3', msg: '<strong>LEGAL!</strong> $x$ multiplies $(x+3)$. Test $x=2$: $\\dfrac{2(5)}{2} = 5 = 2+3$.' },
                { ok: true, expr: '\\dfrac{x^2-9}{x-3} = x+3', msg: '<strong>LEGAL!</strong> $x^2-9 = (x+3)(x-3)$. Test $x=2$: $\\dfrac{4-9}{2-3} = 5 = 2+3$.' },
                { ok: false, expr: '\\dfrac{4m-1}{1-4m} = 1', msg: '<strong>ILLEGAL SIGN!</strong> $1-4m = -(4m-1)$, so the answer is $-1$, NOT $+1$. Test $m=2$: $\\dfrac{7}{-7} = -1$.' }
              ];
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">FRACTION CANCELLATION RULE</div>
                  <div class="lab-dark-math" id="ch4TrapBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls" id="ch4CancelBtns" style="gap:7px">
                    ${cases.map(function (c, i) {
                      return '<button class="term-chip ' + (i === 0 ? 'selected' : '') + '" data-idx="' + i + '">$' + c.expr + '$</button>';
                    }).join('')}
                  </div>
                  <div id="ch4CancelOut"></div>
                </div>
              `;
              function show(i) {
                var c = cases[i];
                st.querySelector('#ch4TrapBanner').innerHTML = '$' + c.expr + '$ &nbsp;→&nbsp; ' + (c.ok ? 'VALID FACTOR CANCELLATION' : 'TRAP: CANNOT CANCEL ACROSS + / − OR WRONG SIGN');
                st.querySelector('#ch4CancelOut').innerHTML = '<div class="quiz-feedback open ' + (c.ok ? 'good' : 'bad') + '" style="margin-top:0">' + c.msg + '</div>';
                tex(st);
              }
              st.querySelectorAll('#ch4CancelBtns .term-chip').forEach(function (b) {
                b.addEventListener('click', function () {
                  st.querySelectorAll('#ch4CancelBtns .term-chip').forEach(function (x) { x.classList.remove('selected'); });
                  b.classList.add('selected');
                  show(+b.dataset.idx);
                });
              });
              show(0);
            }
          },
          {
            id: 'm42',
            code: '4.4a',
            label: 'Real-Life: Taxi Fare & Temp Formulae',
            goal: 'Substitute real-life measurements into formulae: HK Urban Taxi Fare & Celsius-Fahrenheit conversion.',
            render: function (st) {
              var mode = 'taxi';
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker" id="ch4FormKicker">REAL-LIFE FORMULA SUBSTITUTION</div>
                  <div class="lab-dark-math" id="ch4FormBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <button class="btn btn-sm btn-sky" data-fm="taxi">🚕 HK Taxi Fare ($d$ km)</button>
                    <button class="btn btn-sm btn-subtle" data-fm="temp">🌡 Temperature ($°C \\to °F$)</button>
                  </div>
                  <div id="ch4FormBody"></div>
                </div>
              `;
              function renderFm() {
                st.querySelectorAll('[data-fm]').forEach(function (b) {
                  b.className = 'btn btn-sm ' + (b.dataset.fm === mode ? 'btn-sky' : 'btn-subtle');
                });
                var body = st.querySelector('#ch4FormBody');
                if (mode === 'taxi') {
                  body.innerHTML = '<div class="lab-controls"><div class="lab-control-group" style="flex:1"><label>Trip distance $d =$ <span id="ch4DVal" class="font-mono">8</span> km</label><input type="range" id="ch4D" min="2" max="20" step="1" value="8"></div></div><div id="ch4TaxiOut" class="stat-mini-row"></div>';
                  function updTaxi() {
                    var d = +body.querySelector('#ch4D').value;
                    body.querySelector('#ch4DVal').textContent = d;
                    var p = (29 + 2.1 * (d - 2)).toFixed(1);
                    st.querySelector('#ch4FormBanner').innerHTML = '$P = 29 + 2.1(d - 2) = 29 + 2.1(' + d + ' - 2) = \\mathbf{\\$' + p + '}$';
                    body.querySelector('#ch4TaxiOut').innerHTML =
                      '<div class="stat-mini"><small>Base (first 2 km)</small><strong>$29.0</strong></div>' +
                      '<div class="stat-mini"><small>Extra (' + (d - 2) + ' km)</small><strong>$' + (2.1 * (d - 2)).toFixed(1) + '</strong></div>' +
                      '<div class="stat-mini"><small>Total Fare P</small><strong>$' + p + '</strong></div>';
                    tex(st);
                  }
                  body.querySelector('#ch4D').addEventListener('input', updTaxi);
                  updTaxi();
                } else {
                  body.innerHTML = '<div class="lab-controls"><div class="lab-control-group" style="flex:1"><label>Celsius $C =$ <span id="ch4CVal" class="font-mono">25</span> °C</label><input type="range" id="ch4C" min="0" max="40" step="5" value="25"></div></div><div id="ch4TempOut" class="stat-mini-row"></div>';
                  function updTemp() {
                    var c = +body.querySelector('#ch4C').value;
                    body.querySelector('#ch4CVal').textContent = c;
                    var f = (9 / 5) * c + 32;
                    st.querySelector('#ch4FormBanner').innerHTML = '$F = \\dfrac{9}{5}C + 32 = \\dfrac{9}{5}(' + c + ') + 32 = \\mathbf{' + f + '^\\circ\\text{F}}$';
                    body.querySelector('#ch4TempOut').innerHTML =
                      '<div class="stat-mini"><small>Input C</small><strong>' + c + ' °C</strong></div>' +
                      '<div class="stat-mini"><small>Output F</small><strong>' + f + ' °F</strong></div>';
                    tex(st);
                  }
                  body.querySelector('#ch4C').addEventListener('input', updTemp);
                  updTemp();
                }
              }
              st.querySelectorAll('[data-fm]').forEach(function (b) {
                b.addEventListener('click', function () { mode = b.dataset.fm; renderFm(); });
              });
              renderFm();
            }
          },
          {
            id: 'm43',
            code: '4.4b',
            label: 'Change of Subject Stepper',
            goal: 'Walk step by step through isolating a target variable — including putting the final subject on the L.H.S. (avoid pp-1).',
            render: function (st) {
              var presets = {
                ut: [
                  'Given: $A = \\dfrac{3k}{k - 1}$ (make $k$ subject)',
                  'Step 1 (clear denominator): $A(k - 1) = 3k$',
                  'Step 2 (expand): $Ak - A = 3k$',
                  'Step 3 (group $k$ on L.H.S.): $Ak - 3k = A$',
                  'Step 4 (factorize $k$): $k(A - 3) = A$',
                  'Step 5 (divide; $k$ on L.H.S.!): $k = \\dfrac{A}{A - 3}$'
                ],
                temp: [
                  'Given: $F = \\dfrac{9}{5}C + 32$ (make $C$ subject)',
                  'Step 1 (subtract $32$): $F - 32 = \\dfrac{9}{5}C$',
                  'Step 2 (multiply by $\\frac{5}{9}$): $\\dfrac{5}{9}(F - 32) = C$',
                  'Step 3 (swap so $C$ is on L.H.S.!): $C = \\dfrac{5(F - 32)}{9}$'
                ]
              };
              var key = 'ut', cur = 1;
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">ACTIVE CHANGE-OF-SUBJECT STEP</div>
                  <div class="lab-dark-math" id="ch4SubBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <button class="btn btn-sm btn-sky" data-sub="ut">UT Classic: $A = \\frac{3k}{k-1}$</button>
                    <button class="btn btn-sm btn-subtle" data-sub="temp">Real-Life: $F = \\frac{9}{5}C + 32$</button>
                  </div>
                  <div id="ch4SubSteps" style="margin:8px 0 12px;font-size:14.5px"></div>
                  <div class="stepper-actions">
                    <button class="btn btn-sm btn-sky" id="ch4NextBtn">Next Step</button>
                    <button class="btn btn-sm btn-subtle" id="ch4ResetBtn">Reset</button>
                  </div>
                </div>
              `;
              function drawSteps() {
                var arr = presets[key];
                st.querySelectorAll('[data-sub]').forEach(function (b) {
                  b.className = 'btn btn-sm ' + (b.dataset.sub === key ? 'btn-sky' : 'btn-subtle');
                });
                st.querySelector('#ch4SubBanner').innerHTML = arr[cur - 1];
                st.querySelector('#ch4SubSteps').innerHTML = arr.slice(0, cur).map(function (s) {
                  return '<div style="padding:5px 0;border-bottom:1px dashed var(--border-dark-subtle)">' + s + '</div>';
                }).join('');
                st.querySelector('#ch4NextBtn').disabled = cur >= arr.length;
                tex(st);
              }
              st.querySelectorAll('[data-sub]').forEach(function (b) {
                b.addEventListener('click', function () { key = b.dataset.sub; cur = 1; drawSteps(); });
              });
              st.querySelector('#ch4NextBtn').addEventListener('click', function () {
                if (cur < presets[key].length) { cur++; drawSteps(); }
              });
              st.querySelector('#ch4ResetBtn').addEventListener('click', function () { cur = 1; drawSteps(); });
              drawSteps();
            }
          }
        ]
      });
    },

    /* -------------------- CHAPTER 5 EXPLORER -------------------- */
    'lab-ch5': function (container) {
      renderExplorer(container, {
        title: 'Linear Systems, Mobile Plans & Drink Mixing Explorer',
        modules: [
          {
            id: 'm51',
            code: '5.3',
            label: 'Special Cases Grapher',
            goal: 'Explore Unique, No Solution (Parallel), and Infinitely Many (Coincident) linear systems.',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker" id="ch5Kicker">SYSTEM STATUS</div>
                  <div class="lab-dark-math" id="ch5Status"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <div class="lab-controls">
                      <button class="btn btn-sm btn-subtle" data-preset="unique">Unique Solution</button>
                      <button class="btn btn-sm btn-subtle" data-preset="parallel">No Solution</button>
                      <button class="btn btn-sm btn-subtle" data-preset="same">Infinitely Many</button>
                    </div>
                    <div style="color:#2997ff;font-weight:700;margin-bottom:6px">Line 1: $y = m_1 x + c_1$</div>
                    <div class="lab-controls">
                      <div class="lab-control-group"><label>$m_1 =$ <span id="ch5M1Val" class="font-mono">1</span></label><input type="range" id="ch5M1" min="-3" max="3" step="0.5" value="1"></div>
                      <div class="lab-control-group"><label>$c_1 =$ <span id="ch5C1Val" class="font-mono">1</span></label><input type="range" id="ch5C1" min="-4" max="4" step="1" value="1"></div>
                    </div>
                    <div style="color:#ff7a2f;font-weight:700;margin:8px 0 6px">Line 2: $y = m_2 x + c_2$</div>
                    <div class="lab-controls" style="margin-bottom:0">
                      <div class="lab-control-group"><label>$m_2 =$ <span id="ch5M2Val" class="font-mono">-1</span></label><input type="range" id="ch5M2" min="-3" max="3" step="0.5" value="-1"></div>
                      <div class="lab-control-group"><label>$c_2 =$ <span id="ch5C2Val" class="font-mono">3</span></label><input type="range" id="ch5C2" min="-4" max="4" step="1" value="3"></div>
                    </div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;justify-content:center" id="ch5GraphWrap"></div>
                </div>
              `;
              function draw() {
                var m1 = +st.querySelector('#ch5M1').value, c1 = +st.querySelector('#ch5C1').value;
                var m2 = +st.querySelector('#ch5M2').value, c2 = +st.querySelector('#ch5C2').value;
                st.querySelector('#ch5M1Val').textContent = m1; st.querySelector('#ch5C1Val').textContent = c1;
                st.querySelector('#ch5M2Val').textContent = m2; st.querySelector('#ch5C2Val').textContent = c2;
                var W = 270, H = 250, pad = 24;
                function sx(x) { return pad + ((x + 5) / 10) * (W - 2 * pad); }
                function sy(y) { return H - pad - ((y + 5) / 10) * (H - 2 * pad); }
                var grid = '';
                for (var i = -5; i <= 5; i++) {
                  grid += '<line x1="' + sx(i) + '" y1="' + sy(-5) + '" x2="' + sx(i) + '" y2="' + sy(5) + '" stroke="rgba(255,255,255,0.12)"/>' +
                    '<line x1="' + sx(-5) + '" y1="' + sy(i) + '" x2="' + sx(5) + '" y2="' + sy(i) + '" stroke="rgba(255,255,255,0.12)"/>';
                }
                var interDot = '', kicker = '', statusHtml = '';
                var eqText = '$\\begin{cases} y = ' + m1 + 'x + (' + c1 + ') \\\\ y = ' + m2 + 'x + (' + c2 + ') \\end{cases}$ &nbsp;→&nbsp; ';
                if (Math.abs(m1 - m2) < 1e-9) {
                  if (c1 === c2) {
                    kicker = 'INFINITELY MANY SOLUTIONS · COINCIDENT LINES';
                    statusHtml = eqText + 'Same slope ($' + m1 + '$) and same y-intercept ($' + c1 + '$).';
                  } else {
                    kicker = 'NO SOLUTION · PARALLEL LINES';
                    statusHtml = eqText + 'Same slope ($' + m1 + '$), different intercepts ($' + c1 + ' \\neq ' + c2 + '$).';
                  }
                } else {
                  var xi = (c2 - c1) / (m1 - m2), yi = m1 * xi + c1;
                  kicker = '1 UNIQUE SOLUTION · INTERSECTING LINES';
                  statusHtml = eqText + 'Intersection: $x = ' + (Math.round(xi * 100) / 100) + ', \\; y = ' + (Math.round(yi * 100) / 100) + '$';
                  if (xi >= -5 && xi <= 5 && yi >= -5 && yi <= 5) interDot = '<circle cx="' + sx(xi) + '" cy="' + sy(yi) + '" r="5" fill="#30d158" stroke="#fff" stroke-width="1.8"/>';
                }
                st.querySelector('#ch5GraphWrap').innerHTML =
                  '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '">' + grid +
                  '<line x1="' + sx(-5) + '" y1="' + sy(0) + '" x2="' + sx(5) + '" y2="' + sy(0) + '" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>' +
                  '<line x1="' + sx(0) + '" y1="' + sy(-5) + '" x2="' + sx(0) + '" y2="' + sy(5) + '" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>' +
                  '<line x1="' + sx(-5) + '" y1="' + sy(m1 * -5 + c1) + '" x2="' + sx(5) + '" y2="' + sy(m1 * 5 + c1) + '" stroke="#2997ff" stroke-width="2.6"/>' +
                  '<line x1="' + sx(-5) + '" y1="' + sy(m2 * -5 + c2) + '" x2="' + sx(5) + '" y2="' + sy(m2 * 5 + c2) + '" stroke="#ff7a2f" stroke-width="2.4" stroke-dasharray="' + (m1 === m2 && c1 === c2 ? '6 4' : 'none') + '"/>' +
                  interDot + '</svg>';
                st.querySelector('#ch5Kicker').textContent = kicker;
                st.querySelector('#ch5Status').innerHTML = statusHtml;
                tex(st);
              }
              ['#ch5M1', '#ch5C1', '#ch5M2', '#ch5C2'].forEach(function (s) { st.querySelector(s).addEventListener('input', draw); });
              st.querySelectorAll('[data-preset]').forEach(function (b) {
                b.addEventListener('click', function () {
                  var p = b.dataset.preset;
                  if (p === 'unique') { st.querySelector('#ch5M1').value = 1; st.querySelector('#ch5C1').value = 1; st.querySelector('#ch5M2').value = -1; st.querySelector('#ch5C2').value = 3; }
                  if (p === 'parallel') { st.querySelector('#ch5M1').value = 1; st.querySelector('#ch5C1').value = 2; st.querySelector('#ch5M2').value = 1; st.querySelector('#ch5C2').value = -2; }
                  if (p === 'same') { st.querySelector('#ch5M1').value = 0.5; st.querySelector('#ch5C1').value = 1; st.querySelector('#ch5M2').value = 0.5; st.querySelector('#ch5C2').value = 1; }
                  draw();
                });
              });
              draw();
            }
          },
          {
            id: 'm52',
            code: '5.1',
            label: 'Real-Life: Mobile Plan Break-Even',
            goal: 'Find where two mobile data plans cost the exact same (the graphical intersection!) and decide which plan saves money.',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">BREAK-EVEN INTERSECTION · COST EQUATIONS</div>
                  <div class="lab-dark-math" id="ch5PlanBanner"></div>
                  <div class="lab-dark-sub" id="ch5PlanSub"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <div class="lab-controls">
                      <div class="lab-control-group"><label>Plan A per-GB rate: $<span id="ch5RaVal" class="font-mono">15</span>/GB</label><input type="range" id="ch5Ra" min="10" max="25" step="5" value="15"></div>
                      <div class="lab-control-group" style="flex:1"><label>Your monthly data usage: <span id="ch5GbVal" class="font-mono">8</span> GB</label><input type="range" id="ch5Gb" min="0" max="14" step="1" value="8"></div>
                    </div>
                    <div id="ch5PlanStats" class="stat-mini-row"></div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;justify-content:center" id="ch5PlanSvg"></div>
                </div>
              `;
              function drawPlan() {
                var rA = +st.querySelector('#ch5Ra').value, gb = +st.querySelector('#ch5Gb').value;
                st.querySelector('#ch5RaVal').textContent = rA; st.querySelector('#ch5GbVal').textContent = gb;
                var fA = 60, fB = 120, rB = 5;
                var xInt = (fB - fA) / (rA - rB), yInt = fA + rA * xInt;
                var cA = fA + rA * gb, cB = fB + rB * gb;
                st.querySelector('#ch5PlanBanner').innerHTML = '$\\text{Plan A: } y = ' + rA + 'x + 60 \\quad|\\quad \\text{Plan B: } y = 5x + 120$';
                st.querySelector('#ch5PlanSub').innerHTML = 'Break-even at $x = ' + xInt.toFixed(1) + '\\text{ GB}$ ($\\$' + yInt.toFixed(0) + '$). At $' + gb + '\\text{ GB}$: <strong>' + (cA < cB ? 'Plan A is cheaper' : (cB < cA ? 'Plan B is cheaper' : 'Both cost the same!')) + '</strong>';
                st.querySelector('#ch5PlanStats').innerHTML =
                  '<div class="stat-mini"><small>Plan A Cost</small><strong>$' + cA + '</strong></div>' +
                  '<div class="stat-mini"><small>Plan B Cost</small><strong>$' + cB + '</strong></div>' +
                  '<div class="stat-mini"><small>Break-Even</small><strong>' + xInt.toFixed(1) + ' GB</strong></div>';

                var W = 280, H = 200, padL = 38, padR = 16, padT = 18, padB = 30;
                function sx(x) { return padL + (x / 14) * (W - padL - padR); }
                function sy(y) { return H - padB - (y / 300) * (H - padT - padB); }
                st.querySelector('#ch5PlanSvg').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '">' +
                  '<line x1="' + padL + '" y1="' + sy(0) + '" x2="' + sx(14) + '" y2="' + sy(0) + '" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>' +
                  '<line x1="' + padL + '" y1="' + sy(0) + '" x2="' + padL + '" y2="' + padT + '" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>' +
                  '<line x1="' + sx(0) + '" y1="' + sy(fA) + '" x2="' + sx(14) + '" y2="' + sy(fA + 14 * rA) + '" stroke="#2997ff" stroke-width="2.5"/>' +
                  '<line x1="' + sx(0) + '" y1="' + sy(fB) + '" x2="' + sx(14) + '" y2="' + sy(fB + 14 * rB) + '" stroke="#ff7a2f" stroke-width="2.5"/>' +
                  '<line x1="' + sx(gb) + '" y1="' + sy(0) + '" x2="' + sx(gb) + '" y2="' + padT + '" stroke="#a1a1a6" stroke-dasharray="4 3"/>' +
                  '<circle cx="' + sx(xInt) + '" cy="' + sy(yInt) + '" r="4.5" fill="#30d158" stroke="#fff" stroke-width="1.5"/>' +
                  '<text x="' + sx(gb) + '" y="' + (H - 8) + '" font-size="10" text-anchor="middle" fill="#f5f5f7">' + gb + ' GB</text>' +
                  '</svg>';
                tex(st);
              }
              st.querySelector('#ch5Ra').addEventListener('input', drawPlan);
              st.querySelector('#ch5Gb').addEventListener('input', drawPlan);
              drawPlan();
            }
          },
          {
            id: 'm53',
            code: '5.4',
            label: 'Real-Life: Café Drink Milk Mixer',
            goal: 'From Ch. 5.4 Activity: mix Drink A ($70\\%$ milk) and Drink B ($20\\%$ milk) to hit $150\\text{ mL}$ at $40\\%$ milk!',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">SIMULTANEOUS EQUATIONS · DRINK MIXTURE</div>
                  <div class="lab-dark-math" id="ch5MixBanner"></div>
                  <div class="lab-dark-sub" id="ch5MixSub"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <div class="lab-controls">
                      <div class="lab-control-group"><label>Drink A (70% milk): <span id="ch5AxVal" class="font-mono">60</span> mL</label><input type="range" id="ch5Ax" min="0" max="150" step="10" value="60"></div>
                      <div class="lab-control-group"><label>Drink B (20% milk): <span id="ch5ByVal" class="font-mono">90</span> mL</label><input type="range" id="ch5By" min="0" max="150" step="10" value="90"></div>
                    </div>
                    <div id="ch5MixStats" class="stat-mini-row"></div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;justify-content:center" id="ch5MixSvg"></div>
                </div>
              `;
              function drawMix() {
                var x = +st.querySelector('#ch5Ax').value, y = +st.querySelector('#ch5By').value;
                st.querySelector('#ch5AxVal').textContent = x; st.querySelector('#ch5ByVal').textContent = y;
                var tot = x + y, milk = 0.7 * x + 0.2 * y;
                var pct = tot > 0 ? Math.round((milk / tot) * 1000) / 10 : 0;
                var solved = (x === 60 && y === 90);
                st.querySelector('#ch5MixBanner').innerHTML = '$\\begin{cases} x + y = ' + tot + '\\text{ mL} \\\\ 0.7x + 0.2y = ' + milk.toFixed(1) + '\\text{ mL milk} \\;(' + pct + '\\%) \\end{cases}$';
                st.querySelector('#ch5MixSub').innerHTML = solved
                  ? '✓ Target achieved! $x = 60\\text{ mL}, \\; y = 90\\text{ mL}$ gives $150\\text{ mL}$ at exactly $40\\%$ milk!'
                  : 'Goal: adjust sliders so Total $= 150\\text{ mL}$ and Milk $= 40\\%$ ($60\\text{ mL}$).';
                st.querySelector('#ch5MixStats').innerHTML =
                  '<div class="stat-mini"><small>Total Volume</small><strong>' + tot + ' mL</strong></div>' +
                  '<div class="stat-mini"><small>Pure Milk</small><strong>' + milk.toFixed(1) + ' mL</strong></div>' +
                  '<div class="stat-mini"><small>Milk %</small><strong>' + pct + '%</strong></div>';

                var hTot = Math.min(130, (tot / 220) * 130);
                var hA = tot > 0 ? (x / tot) * hTot : 0, hB = hTot - hA;
                var base = 155;
                st.querySelector('#ch5MixSvg').innerHTML = '<svg viewBox="0 0 150 175" width="145">' +
                  '<rect x="38" y="20" width="74" height="135" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
                  '<rect x="40" y="' + (base - hB) + '" width="70" height="' + hB + '" fill="#4FC3F7" fill-opacity="0.55"/>' +
                  '<rect x="40" y="' + (base - hB - hA) + '" width="70" height="' + hA + '" fill="#0288D1" fill-opacity="0.72"/>' +
                  '<text x="75" y="170" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">' + tot + ' mL (' + pct + '%)</text>' +
                  '</svg>';
                tex(st);
              }
              st.querySelector('#ch5Ax').addEventListener('input', drawMix);
              st.querySelector('#ch5By').addEventListener('input', drawMix);
              drawMix();
            }
          }
        ]
      });
    },

    /* -------------------- CHAPTER 7 EXPLORER -------------------- */
    'lab-ch7': function (container) {
      renderExplorer(container, {
        title: 'Statistical Diagrams, Study Figures & Misuse Lab',
        modules: [
          {
            id: 'm71',
            code: '7.1',
            label: 'Histogram & Boundaries',
            goal: 'Verify class boundaries vs class marks and review your HKUGA Chapter 7 Summary diagrams (click figures to zoom).',
            render: function (st) {
              var bounds = ['14.5', '19.5', '24.5', '29.5', '34.5'], freqs = [12, 24, 28, 16];
              var W = 360, H = 200, padL = 38, padB = 34, padT = 22, padR = 18;
              var pw = W - padL - padR, ph = H - padT - padB, bw = pw / 4;
              var bars = freqs.map(function (f, i) {
                var bh = (f / 32) * ph, x = padL + i * bw, y = padT + ph - bh;
                return '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="#a78bfa" fill-opacity="0.38" stroke="#a78bfa" stroke-width="1.8"/>' +
                  '<text x="' + (x + bw / 2) + '" y="' + (y - 5) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="#f5f5f7">' + f + '</text>';
              }).join('');
              var xLbls = bounds.map(function (b, i) {
                return '<text x="' + (padL + i * bw) + '" y="' + (padT + ph + 15) + '" font-size="10" text-anchor="middle" fill="#a1a1a6">' + b + '</text>';
              }).join('');
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">HISTOGRAM X-AXIS RULE</div>
                  <div class="lab-dark-math">Use <strong>class boundaries</strong> ($14.5, 19.5, \\dots$) or <strong>class marks</strong> ($17, 22, \\dots$) — NEVER mark class limits!</div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <svg viewBox="0 0 ${W} ${H}" width="100%">
                      <line x1="${padL}" y1="${padT + ph}" x2="${W - padR}" y2="${padT + ph}" stroke="currentColor" stroke-width="1.5"/>
                      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}" stroke="currentColor" stroke-width="1.5"/>
                      ${bars}${xLbls}
                    </svg>
                  </div>
                  <div class="study-figure-card" style="margin-top:0">
                    <div class="study-figure-head">
                      <span class="meta-pill amber">From S2 Ch. 7 Summary</span>
                      <span style="font-size:12px;color:#6e6e73">Click image to zoom</span>
                    </div>
                    <img src="assets/ch7-class-boundaries.png" alt="Class boundaries, limits, and class mark diagram" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Class Boundaries, Limits & Class Mark">
                    <img src="assets/ch7-histogram-dont.png" alt="Never mark class limits on histogram horizontal axis" class="study-figure-img" style="max-height:175px" data-zoom-title="Ch. 7 Summary: Histogram Do's and Don'ts">
                  </div>
                </div>
              `;
            }
          },
          {
            id: 'm72',
            code: '7.2',
            label: 'Frequency Polygon',
            goal: 'See how a frequency polygon closes onto the horizontal axis using two extra zero-frequency intervals.',
            render: function (st) {
              var W = 360, H = 200, padL = 38, padB = 34, padT = 22, padR = 18;
              var pw = W - padL - padR, ph = H - padT - padB;
              var allMarks = ['12', '17', '22', '27', '32', '37'], allF = [0, 12, 24, 28, 16, 0];
              var pts = allF.map(function (f, i) { return (padL + (i + 0.5) * (pw / 6)) + ',' + (padT + ph - (f / 32) * ph); }).join(' ');
              var dots = allF.map(function (f, i) {
                var cx = padL + (i + 0.5) * (pw / 6), cy = padT + ph - (f / 32) * ph, ex = (i === 0 || i === 5);
                return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (ex ? 5 : 3.5) + '" fill="' + (ex ? '#ff453a' : '#a78bfa') + '"/>' +
                  '<text x="' + cx + '" y="' + (padT + ph + 15) + '" font-size="10" font-weight="' + (ex ? '800' : '400') + '" text-anchor="middle" fill="' + (ex ? '#ff453a' : '#a1a1a6') + '">' + allMarks[i] + '</text>';
              }).join('');
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">FREQUENCY POLYGON · ZERO-FREQUENCY ENDPOINTS</div>
                  <div class="lab-dark-math">Add two extra zero-frequency class marks ($12$ and $37$) so the polygon closes onto the axis!</div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <svg viewBox="0 0 ${W} ${H}" width="100%">
                      <line x1="${padL}" y1="${padT + ph}" x2="${W - padR}" y2="${padT + ph}" stroke="currentColor" stroke-width="1.5"/>
                      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ph}" stroke="currentColor" stroke-width="1.5"/>
                      <polyline fill="none" stroke="#a78bfa" stroke-width="2.4" points="${pts}"/>
                      ${dots}
                    </svg>
                  </div>
                  <div class="study-figure-card" style="margin-top:0">
                    <div class="study-figure-head"><span class="meta-pill amber">From S2 Ch. 7 Summary</span></div>
                    <img src="assets/ch7-freq-polygon.png" alt="Histogram to frequency polygon diagram" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Constructing a Frequency Polygon">
                  </div>
                </div>
              `;
            }
          },
          {
            id: 'm73',
            code: '7.3',
            label: 'Cumulative Frequency',
            goal: 'Slide the cutoff boundary to read "less than" directly vs "at least" ($N - \\text{CF}$).',
            render: function (st) {
              var cfIdx = 2;
              var bounds = ['14.5', '19.5', '24.5', '29.5', '34.5'], cfs = [0, 12, 36, 64, 80];
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">CUMULATIVE FREQUENCY POLYGON · LESS THAN VS AT LEAST</div>
                  <div class="lab-dark-math" id="ch7CfBanner"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <div class="lab-controls">
                      <div class="lab-control-group" style="flex:1"><label>Inspect boundary: <span id="ch7CfLbl" class="font-mono">24.5</span> min</label><input type="range" id="ch7CfSlider" min="0" max="4" value="2"></div>
                    </div>
                    <div id="ch7CfSvg"></div>
                  </div>
                  <div class="study-figure-card" style="margin-top:0">
                    <div class="study-figure-head"><span class="meta-pill amber">From S2 Ch. 7 Summary</span></div>
                    <img src="assets/ch7-cf-polygon.png" alt="Cumulative frequency polygon of 50 patients" class="study-figure-img" data-zoom-title="Ch. 7 Summary: Reading a Cumulative Frequency Polygon">
                  </div>
                </div>
              `;
              function drawCf() {
                cfIdx = +st.querySelector('#ch7CfSlider').value;
                var valB = bounds[cfIdx], less = cfs[cfIdx], atleast = 80 - less;
                st.querySelector('#ch7CfLbl').textContent = valB;
                st.querySelector('#ch7CfBanner').innerHTML = 'At $' + valB + '\\text{ min}$: Less than $= ' + less + '$ ($' + Math.round(less / 80 * 100) + '\\%$) &nbsp;|&nbsp; At least $= 80 - ' + less + ' = ' + atleast + '$ ($' + Math.round(atleast / 80 * 100) + '\\%$)';
                var W = 340, H = 185, padL = 36, padB = 30, padT = 16, padR = 16;
                var pw = W - padL - padR, ph = H - padT - padB;
                var pts = cfs.map(function (c, i) { return (padL + 14 + (i / 4) * (pw - 24)) + ',' + (padT + ph - (c / 80) * ph); }).join(' ');
                var dots = cfs.map(function (c, i) {
                  var cx = padL + 14 + (i / 4) * (pw - 24), cy = padT + ph - (c / 80) * ph;
                  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (i === cfIdx ? 5.5 : 3.5) + '" fill="' + (i === cfIdx ? '#ff453a' : '#a78bfa') + '"/>' +
                    '<text x="' + cx + '" y="' + (padT + ph + 14) + '" font-size="9.5" text-anchor="middle" fill="#a1a1a6">' + bounds[i] + '</text>';
                }).join('');
                st.querySelector('#ch7CfSvg').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' +
                  '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (W - padR) + '" y2="' + (padT + ph) + '" stroke="currentColor" stroke-width="1.5"/>' +
                  '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="currentColor" stroke-width="1.5"/>' +
                  '<polyline fill="none" stroke="#a78bfa" stroke-width="2.4" points="' + pts + '"/>' + dots + '</svg>';
                tex(st);
              }
              st.querySelector('#ch7CfSlider').addEventListener('input', drawCf);
              drawCf();
            }
          },
          {
            id: 'm74',
            code: '7.4',
            label: 'Real-Life: Misleading Ad Lab',
            goal: 'Compare how companies distort sales charts using truncated y-axes OR 2D area scaling.',
            render: function (st) {
              var startZero = false, mode2d = false;
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">MISUSE DETECTOR · REAL DATA VS VISUAL ILLUSION</div>
                  <div class="lab-dark-math" id="ch7MisBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <button class="btn btn-sm btn-sky" id="ch7MisZeroBtn">Fix Vertical Axis (Start at 0)</button>
                    <button class="btn btn-sm btn-subtle" id="ch7Mis2dBtn">Switch to 2D Area Distortion</button>
                  </div>
                  <div id="ch7MisStage"></div>
                </div>
              `;
              function drawMis() {
                var W = 340, H = 185, padL = 42, padB = 30, padT = 20, padR = 20, ph = H - padT - padB;
                if (!mode2d) {
                  var minY = startZero ? 0 : 40;
                  function sy(v) { return padT + ph - ((v - minY) / (80 - minY)) * ph; }
                  var b1 = sy(50), b2 = sy(80);
                  st.querySelector('#ch7MisBanner').innerHTML = startZero
                    ? 'True zero-based axis: $80$ is $1.6\\times$ of $50$.'
                    : 'Truncated axis starting at $40$: $80$ visually looks <strong>$4\\times$ taller</strong> than $50$!';
                  st.querySelector('#ch7MisStage').innerHTML = '<div class="lab-grid-2"><svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' +
                    '<text x="' + (padL - 6) + '" y="' + (padT + ph + 3) + '" font-size="10" text-anchor="end" fill="#a1a1a6">' + minY + '</text>' +
                    '<text x="' + (padL - 6) + '" y="' + (padT + 6) + '" font-size="10" text-anchor="end" fill="#a1a1a6">80</text>' +
                    '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (W - padR) + '" y2="' + (padT + ph) + '" stroke="currentColor" stroke-width="1.5"/>' +
                    '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="currentColor" stroke-width="1.5"/>' +
                    '<rect x="88" y="' + b1 + '" width="48" height="' + (padT + ph - b1) + '" fill="#636366"/><text x="112" y="' + (b1 - 5) + '" font-size="10.5" text-anchor="middle" fill="currentColor">50</text>' +
                    '<rect x="190" y="' + b2 + '" width="48" height="' + (padT + ph - b2) + '" fill="#a78bfa"/><text x="214" y="' + (b2 - 5) + '" font-size="10.5" text-anchor="middle" fill="currentColor">80</text>' +
                    '</svg><div><p style="margin:0;font-size:14px">' + (startZero ? 'Starting at $0$ preserves true bar height ratios ($80/50 = 1.6$).' : 'Omitting $0–40$ exaggerates a $60\\%$ increase into looking like $400\\%$!') + '</p></div></div>';
                } else {
                  st.querySelector('#ch7MisBanner').innerHTML = '2D Area Illusion: Doubling both width &amp; height makes Area B $= 4 \\times$ Area A even though value only doubled ($4 \\to 8$)!';
                  st.querySelector('#ch7MisStage').innerHTML = '<div class="lab-grid-2"><svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' +
                    '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (W - padR) + '" y2="' + (padT + ph) + '" stroke="currentColor" stroke-width="1.5"/>' +
                    '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + ph) + '" stroke="currentColor" stroke-width="1.5"/>' +
                    '<rect x="80" y="' + (padT + ph - 55) + '" width="36" height="55" fill="#636366" fill-opacity="0.8"/><text x="98" y="' + (padT + ph - 60) + '" font-size="10" text-anchor="middle" fill="currentColor">4 branches</text>' +
                    '<rect x="175" y="' + (padT + ph - 110) + '" width="72" height="110" fill="#ff453a" fill-opacity="0.72"/><text x="211" y="' + (padT + ph - 115) + '" font-size="10" text-anchor="middle" fill="currentColor">8 branches (4× area!)</text>' +
                    '</svg><div><p style="margin:0;font-size:14px">Always keep bar widths equal so readers compare heights, not areas!</p></div></div>';
                }
                tex(st);
              }
              st.querySelector('#ch7MisZeroBtn').addEventListener('click', function () {
                mode2d = false; startZero = !startZero;
                st.querySelector('#ch7MisZeroBtn').textContent = startZero ? 'Switch to Misleading (y starts at 40)' : 'Fix Vertical Axis (Start at 0)';
                drawMis();
              });
              st.querySelector('#ch7Mis2dBtn').addEventListener('click', function () {
                mode2d = !mode2d;
                st.querySelector('#ch7Mis2dBtn').className = 'btn btn-sm ' + (mode2d ? 'btn-dark' : 'btn-subtle');
                drawMis();
              });
              drawMis();
            }
          }
        ]
      });
    },

    /* -------------------- CHAPTER 8 EXPLORER -------------------- */
    'lab-ch8': function (container) {
      renderExplorer(container, {
        title: 'Barista Ratios, Robot & Figure Scale, Rates & Proportions',
        modules: [
          {
            id: 'm81',
            code: '8.1',
            label: 'Real-Life: Coffee Ratio Studio',
            goal: 'Adjust Coffee & Water parts or scale cup size ($1:2 \\to 2:4 \\to 3:6$) to see why equivalent ratios keep the exact same brew strength!',
            render: function (st) {
              var c = 1, w = 2, k = 1;
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">BARISTA RATIO STUDIO · EQUIVALENT RATIOS &amp; CUP SCALING</div>
                  <div class="lab-dark-math" id="ch8CoffeeBanner"></div>
                  <div class="lab-dark-sub" id="ch8CoffeeSub"></div>
                </div>
                <div class="lab-grid-2">
                  <div class="lab-canvas-wrap">
                    <strong style="font-size:13.5px">1. Pick Coffee Recipe or Custom Parts:</strong>
                    <div class="lab-controls" style="margin:8px 0;gap:6px">
                      <button class="term-chip" data-brew="1,1">Ristretto 1:1</button>
                      <button class="term-chip selected" data-brew="1,2">Americano 1:2</button>
                      <button class="term-chip" data-brew="1,3">Long Black 1:3</button>
                      <button class="term-chip" data-brew="1,4">Latte 1:4</button>
                    </div>
                    <div class="lab-controls">
                      <div class="lab-control-group"><label>Base Espresso ($c$): <span id="ch8CVal" class="font-mono">1</span></label><input type="range" id="ch8C" min="1" max="4" value="1"></div>
                      <div class="lab-control-group"><label>Base Water/Milk ($w$): <span id="ch8WVal" class="font-mono">2</span></label><input type="range" id="ch8W" min="1" max="6" value="2"></div>
                    </div>
                    <strong style="font-size:13.5px">2. Scale Cup Size Multiplier ($k$):</strong>
                    <div class="lab-controls" style="margin:8px 0;gap:6px">
                      <button class="btn btn-sm btn-sky" data-k="1">Small (×1)</button>
                      <button class="btn btn-sm btn-subtle" data-k="2">Medium (×2)</button>
                      <button class="btn btn-sm btn-subtle" data-k="3">Large (×3)</button>
                      <button class="btn btn-sm btn-subtle" data-k="4">XL (×4)</button>
                    </div>
                    <div id="ch8CoffeeStats" class="stat-mini-row"></div>
                  </div>
                  <div class="lab-canvas-wrap" style="display:flex;flex-direction:column;align-items:center;justify-content:center" id="ch8CoffeeSvg"></div>
                </div>

                <div class="lab-canvas-wrap" style="margin-top:14px">
                  <strong>Continued Ratio &amp; $k$-Method Combiner ($x:y$ &amp; $y:z \\to x:y:z$)</strong>
                  <div class="lab-controls" style="margin-top:8px">
                    <div class="lab-control-group"><label>$x:y = a:b$</label>
                      <div style="display:flex;gap:6px"><input type="number" id="ch8A" value="4" min="1" max="12" style="width:64px" class="ans-input"><input type="number" id="ch8B" value="5" min="1" max="12" style="width:64px" class="ans-input"></div>
                    </div>
                    <div class="lab-control-group"><label>$y:z = c:d$</label>
                      <div style="display:flex;gap:6px"><input type="number" id="ch8C2" value="2" min="1" max="12" style="width:64px" class="ans-input"><input type="number" id="ch8D" value="3" min="1" max="12" style="width:64px" class="ans-input"></div>
                    </div>
                    <div id="ch8RatioOut" style="font-size:14px;flex:1;min-width:220px"></div>
                  </div>
                </div>
              `;

              function drawCoffee() {
                var g = gcd(c, w), sc = c / g, sw = w / g;
                var ac = c * k, aw = w * k;
                var vol = 30 * (ac + aw);
                var strength = Math.round((c / (c + w)) * 1000) / 10;
                st.querySelector('#ch8CVal').textContent = c;
                st.querySelector('#ch8WVal').textContent = w;
                st.querySelectorAll('[data-k]').forEach(function (b) {
                  b.className = 'btn btn-sm ' + (+b.dataset.k === k ? 'btn-sky' : 'btn-subtle');
                });
                st.querySelector('#ch8CoffeeBanner').innerHTML =
                  'Current Cup: $' + ac + ' : ' + aw + '$ &nbsp;=&nbsp; Simplified Ratio: $\\mathbf{' + sc + ' : ' + sw + '}$ &nbsp;|&nbsp; Brew Strength: $\\mathbf{' + strength + '\\%}$ Espresso';
                st.querySelector('#ch8CoffeeSub').innerHTML =
                  k > 1
                    ? 'Scaling by $\\times ' + k + '$ changes $' + c + ':' + w + ' \\to ' + ac + ':' + aw + '$: you get a <strong>larger ' + vol + ' mL cup</strong>, while the taste ($' + strength + '\\%$) stays identical!'
                    : 'Try clicking <strong>Medium (×2)</strong> or <strong>Large (×3)</strong> to scale the cup while preserving the exact $' + sc + ':' + sw + '$ ratio!';

                st.querySelector('#ch8CoffeeStats').innerHTML =
                  '<div class="stat-mini"><small>Espresso</small><strong>' + (ac * 30) + ' mL</strong></div>' +
                  '<div class="stat-mini"><small>Water/Milk</small><strong>' + (aw * 30) + ' mL</strong></div>' +
                  '<div class="stat-mini"><small>Cup Size</small><strong>' + vol + ' mL</strong></div>';

                // Visual Cup SVG grows with k & total parts, colour darkens with coffee %
                var cupScale = 0.62 + (k - 1) * 0.13;
                var wCup = Math.round(96 * cupScale), hCup = Math.round(108 * cupScale);
                var xCup = 110 - wCup / 2, yBottom = 175, yTop = yBottom - hCup;
                var darkAlpha = (0.28 + 0.65 * (c / (c + w))).toFixed(2);
                var fillH = Math.round(hCup * 0.82);
                var espH = Math.round(fillH * (c / (c + w)));
                var watH = fillH - espH;

                st.querySelector('#ch8CoffeeSvg').innerHTML = '<svg viewBox="0 0 220 205" width="210">' +
                  '<path d="M ' + (xCup + wCup) + ',' + (yTop + 22) + ' Q ' + (xCup + wCup + 26) + ',' + (yTop + 22) + ' ' + (xCup + wCup + 26) + ',' + (yTop + hCup * 0.45) + ' Q ' + (xCup + wCup + 26) + ',' + (yBottom - 16) + ' ' + (xCup + wCup - 4) + ',' + (yBottom - 16) + '" fill="none" stroke="currentColor" stroke-width="4"/>' +
                  '<rect x="' + (xCup + 3) + '" y="' + (yBottom - espH - watH) + '" width="' + (wCup - 6) + '" height="' + watH + '" fill="#93C5FD" fill-opacity="0.55"/>' +
                  '<rect x="' + (xCup + 3) + '" y="' + (yBottom - espH) + '" width="' + (wCup - 6) + '" height="' + espH + '" fill="#6B3E26" fill-opacity="' + darkAlpha + '"/>' +
                  '<rect x="' + xCup + '" y="' + yTop + '" width="' + wCup + '" height="' + hCup + '" rx="12" fill="none" stroke="currentColor" stroke-width="3"/>' +
                  '<text x="110" y="' + (yTop - 10) + '" font-size="11.5" font-weight="800" text-anchor="middle" fill="currentColor">' + vol + ' mL (' + ac + ':' + aw + ')</text>' +
                  '<text x="110" y="196" font-size="10.5" font-weight="700" text-anchor="middle" fill="#a1a1a6">Coffee ' + (ac * 30) + ' mL + Water ' + (aw * 30) + ' mL</text>' +
                  '</svg>';
                tex(st);
              }

              function updateRatio() {
                var a = Math.max(1, +st.querySelector('#ch8A').value || 1);
                var b = Math.max(1, +st.querySelector('#ch8B').value || 1);
                var c2 = Math.max(1, +st.querySelector('#ch8C2').value || 1);
                var d = Math.max(1, +st.querySelector('#ch8D').value || 1);
                var L = lcm(b, c2), m1 = L / b, m2 = L / c2;
                var X = a * m1, Y = L, Z = d * m2, g = gcd(gcd(X, Y), Z);
                var xr = X / g, yr = Y / g, zr = Z / g;
                st.querySelector('#ch8RatioOut').innerHTML =
                  'L.C.M.$(' + b + ',' + c2 + ') = ' + L + '$ → <strong>$x:y:z = ' + xr + ':' + yr + ':' + zr + '$</strong> &nbsp;|&nbsp; Let $x=' + xr + 'k, y=' + yr + 'k, z=' + zr + 'k \\; (k \\neq 0)$';
                tex(st.querySelector('#ch8RatioOut'));
              }

              st.querySelectorAll('[data-brew]').forEach(function (b) {
                b.addEventListener('click', function () {
                  st.querySelectorAll('[data-brew]').forEach(function (x) { x.classList.remove('selected'); });
                  b.classList.add('selected');
                  var p = b.dataset.brew.split(',');
                  c = +p[0]; w = +p[1];
                  st.querySelector('#ch8C').value = c;
                  st.querySelector('#ch8W').value = w;
                  drawCoffee();
                });
              });
              st.querySelector('#ch8C').addEventListener('input', function (e) { c = +e.target.value; drawCoffee(); });
              st.querySelector('#ch8W').addEventListener('input', function (e) { w = +e.target.value; drawCoffee(); });
              st.querySelectorAll('[data-k]').forEach(function (b) {
                b.addEventListener('click', function () { k = +b.dataset.k; drawCoffee(); });
              });
              ['#ch8A', '#ch8B', '#ch8C2', '#ch8D'].forEach(function (sel) {
                st.querySelector(sel).addEventListener('input', updateRatio);
              });
              drawCoffee();
              updateRatio();
            }
          },
          {
            id: 'm82',
            code: '8.3',
            label: 'Real-Life: Robot & Figure Scale + Map',
            goal: 'Enlarge or reduce a Robot & Collectible Figure ($1:n$ vs $n:1$), or calculate walking time on the HKUGA → Ocean Park MTR map!',
            render: function (st) {
              var subMode = 'robot';
              var scaleIdx = 1; // default 1:6
              var scales = [
                { label: '1 : 10 (Reduce)', num: 1, den: 10 },
                { label: '1 : 6 (Figure)', num: 1, den: 6 },
                { label: '1 : 4 (Reduce)', num: 1, den: 4 },
                { label: '1 : 2 (Half)', num: 1, den: 2 },
                { label: '1 : 1 (Actual)', num: 1, den: 1 },
                { label: '2 : 1 (Enlarge ×2)', num: 2, den: 1 },
                { label: '3 : 1 (Enlarge ×3)', num: 3, den: 1 }
              ];
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker" id="ch8ScaleKicker">SCALE DRAWING · REDUCTION VS ENLARGEMENT</div>
                  <div class="lab-dark-math" id="ch8ScaleBanner"></div>
                  <div class="lab-dark-sub" id="ch8ScaleSub"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <button class="btn btn-sm btn-sky" data-sm="robot">🤖 Robot Prototype</button>
                    <button class="btn btn-sm btn-subtle" data-sm="figure">🧍 1/6 Collectible Figure</button>
                    <button class="btn btn-sm btn-subtle" data-sm="map">🗺 HKUGA → Ocean Park Map</button>
                  </div>
                  <div id="ch8ScaleBody"></div>
                </div>
              `;

              function drawSub() {
                st.querySelectorAll('[data-sm]').forEach(function (b) {
                  b.className = 'btn btn-sm ' + (b.dataset.sm === subMode ? 'btn-sky' : 'btn-subtle');
                });
                var body = st.querySelector('#ch8ScaleBody');

                if (subMode === 'robot' || subMode === 'figure') {
                  var sc = scales[scaleIdx];
                  var factor = sc.num / sc.den;
                  var actualCm = subMode === 'robot' ? 120 : 159; // Robot 120 cm, Collectible character 159 cm (26.5cm * 6)
                  var modelCm = Math.round(actualCm * factor * 10) / 10;
                  var isEnlarge = factor > 1;
                  st.querySelector('#ch8ScaleKicker').textContent = isEnlarge ? 'ENLARGEMENT SCALE (n : 1, model > actual)' : (factor === 1 ? 'LIFE SIZE (1 : 1)' : 'REDUCTION SCALE (1 : n, model < actual)');
                  st.querySelector('#ch8ScaleBanner').innerHTML = '$\\text{Scale} = \\dfrac{\\text{Model Height}}{\\text{Actual Height}} = \\mathbf{' + sc.num + ' : ' + sc.den + '}$ &nbsp;→&nbsp; Model $= ' + modelCm + '\\text{ cm}$ (Actual $= ' + actualCm + '\\text{ cm}$)';
                  st.querySelector('#ch8ScaleSub').innerHTML = subMode === 'figure'
                    ? 'From Ch. 8 Class Activity: Titan001 collectible figure is $1:6$ scale ($26.5\\text{ cm}$ tall $\\implies$ actual character $= 159\\text{ cm}$).'
                    : 'Use the scale presets to shrink the $120\\text{ cm}$ robot or enlarge its blueprint ($2:1$, $3:1$)!';

                  var btnsHtml = scales.map(function (s, idx) {
                    return '<button class="term-chip ' + (idx === scaleIdx ? 'selected' : '') + '" data-si="' + idx + '">' + s.label + '</button>';
                  }).join('');

                  var visualHtml = '';
                  if (subMode === 'robot') {
                    // Base height in SVG = 95px for 1:1, scaled visually from 32px up to 175px
                    var refH = 85;
                    var modH = Math.max(26, Math.min(176, refH * (factor >= 1 ? 1 + (factor - 1) * 0.48 : Math.max(0.32, Math.sqrt(factor)))));
                    function robotSvg(hPx, color, lbl) {
                      var s = hPx / 100;
                      var w = Math.round(74 * s), hh = Math.round(104 * s);
                      return '<div style="display:flex;flex-direction:column;align-items:center">' +
                        '<svg viewBox="0 0 80 110" width="' + w + '" height="' + hh + '">' +
                        '<line x1="40" y1="4" x2="40" y2="14" stroke="' + color + '" stroke-width="3"/>' +
                        '<circle cx="40" cy="4" r="3.5" fill="' + color + '"/>' +
                        '<rect x="24" y="14" width="32" height="22" rx="5" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="2.5"/>' +
                        '<circle cx="33" cy="24" r="3" fill="' + color + '"/><circle cx="47" cy="24" r="3" fill="' + color + '"/>' +
                        '<rect x="18" y="40" width="44" height="36" rx="6" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="2.5"/>' +
                        '<rect x="7" y="42" width="9" height="28" rx="4" fill="' + color + '" fill-opacity="0.45"/>' +
                        '<rect x="64" y="42" width="9" height="28" rx="4" fill="' + color + '" fill-opacity="0.45"/>' +
                        '<rect x="24" y="78" width="12" height="24" rx="4" fill="' + color + '" fill-opacity="0.55"/>' +
                        '<rect x="44" y="78" width="12" height="24" rx="4" fill="' + color + '" fill-opacity="0.55"/>' +
                        '</svg><span style="font-size:12px;font-weight:700;margin-top:4px">' + lbl + '</span></div>';
                    }
                    visualHtml = '<div class="scale-stage-box">' +
                      robotSvg(refH, '#8e8e93', 'Reference (' + actualCm + ' cm)') +
                      robotSvg(modH, '#34d378', 'Scaled (' + modelCm + ' cm)') +
                      '</div>';
                  } else {
                    var imgH = Math.max(75, Math.min(240, Math.round(140 * (factor >= 1 ? 1 + (factor - 1) * 0.35 : Math.max(0.55, Math.sqrt(factor))))));
                    visualHtml = '<div class="scale-stage-box" style="align-items:center">' +
                      '<div style="text-align:center"><img src="assets/ch8-collectible-figure.png" alt="Collectible figure 1/6 scale" class="study-figure-img" style="height:' + imgH + 'px;width:auto;max-height:none" data-zoom-title="Ch. 8 Activity: 1/6 Scale Collectible Figure (26.5 cm)"><div style="font-size:12px;font-weight:700;margin-top:6px">Scaled Model: ' + modelCm + ' cm (' + sc.num + ':' + sc.den + ')</div></div>' +
                      '</div>';
                  }

                  body.innerHTML = '<div class="lab-controls" style="gap:6px">' + btnsHtml + '</div>' + visualHtml;
                  body.querySelectorAll('[data-si]').forEach(function (b) {
                    b.addEventListener('click', function () { scaleIdx = +b.dataset.si; drawSub(); });
                  });
                } else {
                  st.querySelector('#ch8ScaleKicker').textContent = 'CH. 8.3 CLASS ACTIVITY · HKUGA COLLEGE → OCEAN PARK MTR';
                  body.innerHTML = '<div class="lab-grid-2">' +
                    '<div><div class="lab-controls">' +
                    '<div class="lab-control-group"><label>Measured map route: <span id="ch8MapCmVal" class="font-mono">7.5</span> cm</label><input type="range" id="ch8MapCm" min="4" max="12" step="0.5" value="7.5"></div>' +
                    '<div class="lab-control-group"><label>Walking speed: <span id="ch8WalkVVal" class="font-mono">1.7</span> m/s</label><input type="range" id="ch8WalkV" min="1.0" max="2.5" step="0.1" value="1.7"></div>' +
                    '</div><div id="ch8MapStats" class="stat-mini-row"></div></div>' +
                    '<div class="study-figure-card" style="margin-top:0"><div class="study-figure-head"><span class="meta-pill amber">From Ch. 8.3 Class Activity</span><span style="font-size:12px;color:#6e6e73">Click to zoom</span></div>' +
                    '<img src="assets/ch8-hkuga-map.png" alt="HKUGA College to Ocean Park MTR route map" class="study-figure-img" data-zoom-title="Ch. 8.3 Activity: School to Ocean Park Station Exit C (Scale 1 cm : 50 m)"></div></div>';

                  function updMap() {
                    var cm = +body.querySelector('#ch8MapCm').value;
                    var v = +body.querySelector('#ch8WalkV').value;
                    body.querySelector('#ch8MapCmVal').textContent = cm.toFixed(1);
                    body.querySelector('#ch8WalkVVal').textContent = v.toFixed(1);
                    var distM = cm * 50;
                    var mins = (distM / v) / 60;
                    st.querySelector('#ch8ScaleBanner').innerHTML = '$\\text{Map Scale } 1\\text{ cm} : 50\\text{ m} \\; (1 : 5000)$ &nbsp;→&nbsp; $' + cm.toFixed(1) + '\\text{ cm} \\times 50 = \\mathbf{' + distM + '\\text{ m}}$';
                    st.querySelector('#ch8ScaleSub').innerHTML = 'At $' + v.toFixed(1) + '\\text{ m/s}$: Time $= \\dfrac{' + distM + '}{' + v.toFixed(1) + ' \\times 60} = \\mathbf{' + mins.toPrecision(3) + '\\text{ min}}$ (cor. to 3 sig. fig.)';
                    body.querySelector('#ch8MapStats').innerHTML =
                      '<div class="stat-mini"><small>Actual Distance</small><strong>' + distM + ' m</strong></div>' +
                      '<div class="stat-mini"><small>Walking Time</small><strong>' + mins.toPrecision(3) + ' min</strong></div>';
                    tex(st);
                  }
                  body.querySelector('#ch8MapCm').addEventListener('input', updMap);
                  body.querySelector('#ch8WalkV').addEventListener('input', updMap);
                  updMap();
                }
                tex(st);
              }

              st.querySelectorAll('[data-sm]').forEach(function (b) {
                b.addEventListener('click', function () { subMode = b.dataset.sm; drawSub(); });
              });
              drawSub();
            }
          },
          {
            id: 'm83',
            code: '8.1b',
            label: 'Rates: Roundtrip Speed Trap',
            goal: 'Discover why Average Speed $= \\dfrac{\\text{Total Distance}}{\\text{Total Time}}$ is NOT the simple average of two speeds.',
            render: function (st) {
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker">ROUNDTRIP AVERAGE SPEED (DISTANCE = d km EACH WAY)</div>
                  <div class="lab-dark-math" id="ch8SpdBanner"></div>
                  <div class="lab-dark-sub" id="ch8SpdSub"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <div class="lab-control-group"><label>Going A → B: <span id="ch8V1Val" class="font-mono">60</span> km/h</label><input type="range" id="ch8V1" min="20" max="100" step="10" value="60"></div>
                    <div class="lab-control-group"><label>Return B → A: <span id="ch8V2Val" class="font-mono">40</span> km/h</label><input type="range" id="ch8V2" min="20" max="100" step="10" value="40"></div>
                  </div>
                  <div id="ch8SpdStats" class="stat-mini-row"></div>
                </div>
              `;
              function updSpd() {
                var v1 = +st.querySelector('#ch8V1').value, v2 = +st.querySelector('#ch8V2').value;
                st.querySelector('#ch8V1Val').textContent = v1; st.querySelector('#ch8V2Val').textContent = v2;
                var avg = (2 * v1 * v2) / (v1 + v2);
                var naive = (v1 + v2) / 2;
                st.querySelector('#ch8SpdBanner').innerHTML = '$\\text{Average Speed} = \\dfrac{2d}{\\frac{d}{' + v1 + '} + \\frac{d}{' + v2 + '}} = \\mathbf{' + avg.toFixed(1) + '\\text{ km/h}}$';
                st.querySelector('#ch8SpdSub').innerHTML = 'Trap alert: simple mean $\\dfrac{' + v1 + '+' + v2 + '}{2} = ' + naive + '\\text{ km/h}$ is WRONG whenever $v_1 \\neq v_2$ because the slower leg takes MORE time!';
                st.querySelector('#ch8SpdStats').innerHTML =
                  '<div class="stat-mini"><small>True Average</small><strong>' + avg.toFixed(1) + ' km/h</strong></div>' +
                  '<div class="stat-mini"><small>Naive Mean (Trap)</small><strong>' + naive.toFixed(1) + ' km/h</strong></div>';
                tex(st);
              }
              st.querySelector('#ch8V1').addEventListener('input', updSpd);
              st.querySelector('#ch8V2').addEventListener('input', updSpd);
              updSpd();
            }
          },
          {
            id: 'm84',
            code: '8.4',
            label: 'Direct vs Inverse Proportion',
            goal: 'Compare buying snack packs ($y = 12x$) with workers painting a 24 worker-day school mural ($xy = 24$).',
            render: function (st) {
              var propMode = 'inverse';
              st.innerHTML = `
                <div class="lab-dark-banner">
                  <div class="lab-dark-kicker" id="ch8PropKicker">INVERSE PROPORTION · SCHOOL MURAL</div>
                  <div class="lab-dark-math" id="ch8PropBanner"></div>
                </div>
                <div class="lab-canvas-wrap">
                  <div class="lab-controls">
                    <button class="btn btn-sm btn-subtle" id="ch8DirBtn">Direct: Snacks ($y = 12x$)</button>
                    <button class="btn btn-sm btn-sky" id="ch8InvBtn">Inverse: Workers ($xy = 24$)</button>
                  </div>
                  <div id="ch8PropOut"></div>
                </div>
              `;
              function updateProp() {
                st.querySelector('#ch8DirBtn').className = 'btn btn-sm ' + (propMode === 'direct' ? 'btn-sky' : 'btn-subtle');
                st.querySelector('#ch8InvBtn').className = 'btn btn-sm ' + (propMode === 'inverse' ? 'btn-sky' : 'btn-subtle');
                var box = st.querySelector('#ch8PropOut');
                if (propMode === 'direct') {
                  st.querySelector('#ch8PropKicker').textContent = 'DIRECT PROPORTION · y/x = k';
                  st.querySelector('#ch8PropBanner').innerHTML = '$\\dfrac{y}{x} = 12 \\iff y = 12x$ (doubling packs doubles total cost)';
                  var xs = [1, 2, 3, 4, 6, 8];
                  box.innerHTML = '<table class="math-table"><tr><th>Packs ($x$)</th>' + xs.map(function (x) { return '<td>' + x + '</td>'; }).join('') +
                    '</tr><tr><th>Cost ($\\$y$)</th>' + xs.map(function (x) { return '<td>$' + (12 * x) + '</td>'; }).join('') + '</tr></table>';
                } else {
                  st.querySelector('#ch8PropKicker').textContent = 'INVERSE PROPORTION · xy = k (MURAL = 24 WORKER-DAYS)';
                  var workers = [1, 2, 3, 4, 6, 8, 12];
                  st.querySelector('#ch8PropBanner').innerHTML = '$\\text{Workers} \\times \\text{Days} = 24$ &nbsp;(Baseline: $3$ workers take $8$ days)';
                  box.innerHTML = '<table class="math-table"><tr><th>Workers ($x$)</th>' + workers.map(function (w) { return '<td>' + w + '</td>'; }).join('') +
                    '</tr><tr><th>Days ($y$)</th>' + workers.map(function (w) { return '<td>' + (24 / w) + '</td>'; }).join('') + '</tr></table>' +
                    '<div style="font-size:13.5px;margin-top:8px">To finish in $4$ days instead of $8$ days, you need $6$ total workers — which is $6 - 3 = \\mathbf{3}$ <strong>extra</strong> workers!</div>';
                }
                tex(st);
              }
              st.querySelector('#ch8DirBtn').addEventListener('click', function () { propMode = 'direct'; updateProp(); });
              st.querySelector('#ch8InvBtn').addEventListener('click', function () { propMode = 'inverse'; updateProp(); });
              updateProp();
            }
          }
        ]
      });
    }
  };
})();
