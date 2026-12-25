/* ==========================================================================
   Lernfino Seasonal Theme Engine — Rich New Year / Winter 2027
   Snowfall + Snowy Twinkling Pine Trees + Card Snow Caps + Garland + Fino Hat
   1-line instant removal: set enabled: false below.
   ========================================================================== */
window.LERNFINO_SEASONAL = { id: 'new_year', enabled: true, until: '2027-01-06T00:00:00Z' };

(function () {
  'use strict';

  var cfg = window.LERNFINO_SEASONAL;
  if (!cfg || !cfg.enabled || Date.now() >= Date.parse(cfg.until)) return;
  if (window.__lfSeasonalInit) return;
  window.__lfSeasonalInit = true;

  var STORAGE_KEY = 'lernfino_seasonal_off';
  var THEME_ID = cfg.id || 'new_year';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var LABELS = {
    en: { on: 'New Year theme: On (click to turn off)', off: 'New Year theme: Off (click to turn on)' },
    tr: { on: 'Yılbaşı teması: Açık (kapatmak için tıkla)', off: 'Yılbaşı teması: Kapalı (açmak için tıkla)' },
    de: { on: 'Neujahrs-Design: Ein (zum Ausschalten klicken)', off: 'Neujahrs-Design: Aus (zum Einschalten klicken)' }
  };

  var reducedMotionMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var state = {
    active: !isUserTurnedOff(),
    rafId: 0,
    canvas: null,
    ctx: null,
    particles: [],
    glints: [],
    width: 0,
    height: 0,
    dpr: 1,
    lastTime: 0,
    resizeTimer: 0,
    toggleBtn: null
  };

  function isUserTurnedOff() {
    try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch (e) { return false; }
  }
  function setUserTurnedOff(off) {
    try {
      if (off) localStorage.setItem(STORAGE_KEY, '1');
      else localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }
  function isReducedMotion() { return Boolean(reducedMotionMQ && reducedMotionMQ.matches); }
  function isDarkTheme() { return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark'; }
  function getLangKey() {
    var lang = (document.documentElement.getAttribute('lang') || document.documentElement.getAttribute('data-page-lang') || 'en').toLowerCase().split('-')[0];
    return LABELS[lang] ? lang : 'en';
  }
  function getToggleLabel() {
    var pack = LABELS[getLangKey()];
    return state.active ? pack.on : pack.off;
  }

  /* ---------- Header ❄️ Toggle Button ---------- */
  function createSnowflakeIcon() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.85');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', 'M12 2.5v19 M4.5 7.2l15 9.6 M19.5 7.2l-15 9.6 M12 5.6l-2-1.8M12 5.6l2-1.8 M12 18.4l-2 1.8M12 18.4l2 1.8 M6.9 8.7l-.5-2.6M6.9 8.7l-2.6.8 M17.1 15.3l.5 2.6M17.1 15.3l2.6-.8 M17.1 8.7l2.6.8M17.1 8.7l.5-2.6 M6.9 15.3l-2.6-.8M6.9 15.3l-.5 2.6');
    svg.appendChild(p);

    var slash = document.createElementNS(SVG_NS, 'line');
    slash.setAttribute('class', 'lf-snow-slash');
    slash.setAttribute('x1', '4'); slash.setAttribute('y1', '20');
    slash.setAttribute('x2', '20'); slash.setAttribute('y2', '4');
    slash.setAttribute('stroke-width', '2.1');
    svg.appendChild(slash);
    return svg;
  }

  function updateToggleButton() {
    var btn = state.toggleBtn;
    if (!btn) return;
    var label = getToggleLabel();
    btn.setAttribute('aria-pressed', state.active ? 'true' : 'false');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  function injectToggleButton() {
    var actions = document.querySelector('.header-actions');
    if (!actions || actions.querySelector('.lf-seasonal-toggle')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lf-seasonal-toggle';
    btn.appendChild(createSnowflakeIcon());
    btn.addEventListener('click', function () {
      state.active = !state.active;
      setUserTurnedOff(!state.active);
      applyThemeState();
    });
    var themeToggle = document.getElementById('themeToggle');
    if (themeToggle && themeToggle.parentNode === actions) actions.insertBefore(btn, themeToggle);
    else actions.appendChild(btn);
    state.toggleBtn = btn;
    updateToggleButton();
  }

  /* ---------- Top Banner Flakes & Warm Light Garland ---------- */
  function createMiniFlake(className) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '14'); svg.setAttribute('height', '14');
    svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.7'); svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', 'M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17');
    svg.appendChild(p);
    return svg;
  }

  function mountBannerDecor() {
    var promo = document.querySelector('.launch-promo');
    var inner = document.querySelector('.launch-promo-inner');
    if (inner && !inner.querySelector('.lf-banner-flake')) {
      inner.insertBefore(createMiniFlake('lf-banner-flake lf-banner-flake--start'), inner.firstChild);
      inner.appendChild(createMiniFlake('lf-banner-flake lf-banner-flake--end'));
    }
    if (promo && !promo.querySelector('.lf-banner-garland')) {
      var garland = document.createElement('div');
      garland.className = 'lf-banner-garland';
      garland.setAttribute('aria-hidden', 'true');
      var tones = ['is-gold', 'is-red', 'is-ice', 'is-emerald'];
      var count = window.innerWidth < 640 ? 10 : 20;
      for (var i = 0; i < count; i++) {
        var b = document.createElement('span');
        b.className = 'lf-garland-bulb ' + tones[i % tones.length];
        garland.appendChild(b);
      }
      promo.appendChild(garland);
    }
  }

  /* ---------- Snowy Twinkling Pine Trees (SVG) ---------- */
  function buildPineTreeSvg(seed) {
    var g1 = 'lfPineDark' + seed;
    var g2 = 'lfPineMid' + seed;
    var snow = 'lfPineSnow' + seed;
    return (
      '<svg viewBox="0 0 180 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + g1 + '" x1="90" y1="20" x2="90" y2="210" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#22684c"/>' +
            '<stop offset="100%" stop-color="#0f382a"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + g2 + '" x1="90" y1="25" x2="90" y2="180" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#2f8562"/>' +
            '<stop offset="100%" stop-color="#174d38"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + snow + '" x1="90" y1="20" x2="90" y2="180" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#ffffff"/>' +
            '<stop offset="100%" stop-color="#d9ebff"/>' +
          '</linearGradient>' +
        '</defs>' +
        /* Trunk + Snow Mound */
        '<ellipse cx="90" cy="218" rx="68" ry="11" fill="url(#' + snow + ')" opacity="0.82"/>' +
        '<rect x="78" y="186" width="24" height="32" rx="4" fill="#5c3a21"/>' +
        /* Bottom Tier */
        '<path d="M90 108 L162 192 Q90 202 18 192 Z" fill="url(#' + g1 + ')"/>' +
        '<path d="M90 108 L156 184 C142 188 128 179 114 185 C102 190 92 182 78 186 C64 190 48 181 26 184 Z" fill="url(#' + snow + ')" opacity="0.24"/>' +
        /* Middle Tier */
        '<path d="M90 66 L146 142 Q90 151 34 142 Z" fill="url(#' + g2 + ')"/>' +
        '<path d="M90 66 L142 135 C128 140 116 130 104 136 C91 142 78 132 66 137 C54 141 44 134 38 135 Z" fill="url(#' + snow + ')" opacity="0.32"/>' +
        /* Top Tier */
        '<path d="M90 26 L130 92 Q90 100 50 92 Z" fill="url(#' + g2 + ')"/>' +
        /* Crisp Snow Drifts resting on tiers */
        '<path d="M90 26 L109 56 C103 60 96 54 90 58 C84 62 77 54 71 57 Z" fill="url(#' + snow + ')" opacity="0.92"/>' +
        '<path d="M51 90 C62 96 76 89 90 94 C104 99 118 89 129 90 C123 99 109 101 90 101 C71 101 57 98 51 90 Z" fill="url(#' + snow + ')" opacity="0.88"/>' +
        '<path d="M35 140 C49 147 68 139 90 145 C112 150 131 139 145 140 C138 149 116 152 90 152 C64 152 42 149 35 140 Z" fill="url(#' + snow + ')" opacity="0.85"/>' +
        /* Star Topper */
        '<path class="lf-tree-light" d="M90 6 L94 17 L106 18 L97 25 L100 36 L90 29 L80 36 L83 25 L74 18 L86 17 Z" fill="#ffd859" stroke="#fff9d6" stroke-width="1.2" stroke-linejoin="round"/>' +
        /* Twinkling Garland Bulbs */
        '<circle class="lf-tree-light" cx="76" cy="74" r="4.2" fill="#ffd86b"/>' +
        '<circle class="lf-tree-light lf-tree-light--2" cx="106" cy="80" r="4" fill="#ff6b6b"/>' +
        '<circle class="lf-tree-light lf-tree-light--3" cx="63" cy="118" r="4.5" fill="#9be0ff"/>' +
        '<circle class="lf-tree-light lf-tree-light--4" cx="92" cy="112" r="4.3" fill="#ffd86b"/>' +
        '<circle class="lf-tree-light lf-tree-light--2" cx="118" cy="124" r="4.4" fill="#ff7878"/>' +
        '<circle class="lf-tree-light lf-tree-light--3" cx="50" cy="168" r="4.8" fill="#ffd86b"/>' +
        '<circle class="lf-tree-light" cx="82" cy="164" r="4.6" fill="#ff6b6b"/>' +
        '<circle class="lf-tree-light lf-tree-light--4" cx="112" cy="168" r="4.6" fill="#9be0ff"/>' +
        '<circle class="lf-tree-light lf-tree-light--2" cx="134" cy="176" r="4.5" fill="#ffd86b"/>' +
      '</svg>'
    );
  }

  function mountPineTrees() {
    var hero = document.querySelector('.lf-hero');
    if (hero && !hero.querySelector('.lf-pine-tree')) {
      var left = document.createElement('div');
      left.className = 'lf-pine-tree lf-pine-tree--hero-left';
      left.setAttribute('aria-hidden', 'true');
      left.innerHTML = buildPineTreeSvg('HL');
      var right = document.createElement('div');
      right.className = 'lf-pine-tree lf-pine-tree--hero-right';
      right.setAttribute('aria-hidden', 'true');
      right.innerHTML = buildPineTreeSvg('HR');
      hero.appendChild(left);
      hero.appendChild(right);
    }
    var cta = document.querySelector('.lf-final-box');
    if (cta && !cta.querySelector('.lf-pine-tree')) {
      var cl = document.createElement('div');
      cl.className = 'lf-pine-tree lf-pine-tree--cta-left';
      cl.setAttribute('aria-hidden', 'true');
      cl.innerHTML = buildPineTreeSvg('CL');
      var cr = document.createElement('div');
      cr.className = 'lf-pine-tree lf-pine-tree--cta-right';
      cr.setAttribute('aria-hidden', 'true');
      cr.innerHTML = buildPineTreeSvg('CR');
      cta.appendChild(cl);
      cta.appendChild(cr);
    }
  }

  /* ---------- Soft Snow Caps on Featured Cards ---------- */
  function buildSnowCapSvg() {
    return (
      '<svg viewBox="0 0 400 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M0 8 C32 1 68 1 104 6 C140 11 174 2 212 6 C250 10 286 1 326 6 C358 10 382 4 400 7 L400 12 C376 16 352 10 326 14 C292 18 260 11 224 14 C186 17 152 10 114 14 C76 17 38 11 0 13 Z" fill="#ffffff" fill-opacity="0.93"/>' +
      '</svg>'
    );
  }

  function mountSnowCaps() {
    var targets = document.querySelectorAll('.lf-hero-stage, .lf-showcase-panel, .lf-anchor-banner, .lf-final-box');
    targets.forEach(function (el) {
      if (el.querySelector('.lf-snow-cap')) return;
      var cap = document.createElement('div');
      cap.className = 'lf-snow-cap';
      cap.setAttribute('aria-hidden', 'true');
      cap.innerHTML = buildSnowCapSvg();
      el.appendChild(cap);
    });
  }

  /* ---------- Hero Fino Festive Frosted Mortarboard + Holly & Gold Glints ---------- */
  function buildFinoOverlayMarkup() {
    return (
      '<defs>' +
        '<linearGradient id="lfGoldStar" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#fff8d6"/>' +
          '<stop offset="50%" stop-color="#ffd15c"/>' +
          '<stop offset="100%" stop-color="#e59e1a"/>' +
        '</linearGradient>' +
        '<linearGradient id="lfFrostCap" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.98"/>' +
          '<stop offset="100%" stop-color="#dbeeff" stop-opacity="0.9"/>' +
        '</linearGradient>' +
      '</defs>' +
      /* Crisp snow drift hugging Fino\'s existing mortarboard cap naturally */
      '<path d="M108 82 C136 60, 170 46, 198 46 C228 46, 258 60, 274 74 C256 76, 236 68, 212 66 C186 64, 152 72, 126 84 Z" fill="url(#lfFrostCap)" stroke="#c7def5" stroke-width="1.5" stroke-linejoin="round"/>' +
      /* Festive holly leaves + crimson berries pinned neatly on the right side of the cap */
      '<g transform="translate(226 56) rotate(12)">' +
        '<path d="M0 0 C10 -12, 26 -10, 30 0 C20 6, 10 8, 0 0 Z" fill="#1b7f4e" stroke="#0f4d30" stroke-width="1.2"/>' +
        '<path d="M0 2 C-12 -10, -26 -6, -28 4 C-18 9, -8 10, 0 2 Z" fill="#22995f" stroke="#0f4d30" stroke-width="1.2"/>' +
        '<circle cx="0" cy="1" r="5" fill="#e11d48" stroke="#fff" stroke-width="1"/>' +
        '<circle cx="6.5" cy="5.5" r="4.2" fill="#dc2626" stroke="#fff" stroke-width="0.9"/>' +
        '<circle cx="-5.5" cy="6" r="4" fill="#ef4444" stroke="#fff" stroke-width="0.9"/>' +
      '</g>' +
      /* Twinkling Gold New Year Stars */
      '<g class="lf-fino-star"><path d="M56 54 L59 65 L70 68 L59 71 L56 82 L53 71 L42 68 L53 65 Z" fill="url(#lfGoldStar)" stroke="#ffffff" stroke-width="1.2"/></g>' +
      '<g class="lf-fino-star lf-fino-star--2"><path d="M302 44 L305 53 L314 56 L305 59 L302 68 L299 59 L290 56 L299 53 Z" fill="url(#lfGoldStar)" stroke="#ffffff" stroke-width="1"/></g>' +
      '<g class="lf-fino-star lf-fino-star--3"><path d="M316 138 L318 144 L324 146 L318 148 L316 154 L314 148 L308 146 L314 144 Z" fill="#fff6cc" stroke="#f7b500" stroke-width="0.9"/></g>' +
      /* Crisp Snowflakes framing Fino */
      '<g class="lf-fino-flake" transform="translate(44 152)" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" opacity="0.92">' +
        '<path d="M0 -9v18M-7.8 -4.5l15.6 9M7.8 -4.5l-15.6 9"/><circle cx="0" cy="0" r="1.8" fill="#dceeff" stroke="none"/>' +
      '</g>' +
      '<g class="lf-fino-flake lf-fino-flake--2" transform="translate(314 226)" fill="none" stroke="#fff7df" stroke-width="1.8" stroke-linecap="round" opacity="0.88">' +
        '<path d="M0 -7.5v15M-6.5 -3.75l13 7.5M6.5 -3.75l-13 7.5"/>' +
      '</g>'
    );
  }

  function mountFinoOverlay() {
    var mascot = document.querySelector('.lf-hero-mascot, .preview-mascot');
    if (!mascot || mascot.querySelector('.lf-fino-overlay')) return;
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'lf-fino-overlay');
    svg.setAttribute('viewBox', '0 0 360 360');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = buildFinoOverlayMarkup();
    mascot.appendChild(svg);
  }

  function unmountAllDecor() {
    document.querySelectorAll('.lf-banner-flake, .lf-banner-garland, .lf-pine-tree, .lf-snow-cap, .lf-fino-overlay').forEach(function (el) {
      el.remove();
    });
  }

  /* ---------- Apply / Remove Seasonal State ---------- */
  function getDecoratedTargets() {
    return document.querySelectorAll(
      '.site-header, .launch-promo, .lf-hero-mascot, .preview-mascot, .lf-hero-stage, .lf-cta-web, .conversion-web, .lf-showcase-panel, .lf-plan-card--pro, .lf-final-box, .pricing-launch-offer'
    );
  }

  function applyThemeState() {
    var root = document.documentElement;
    var targets = getDecoratedTargets();
    if (state.active) {
      root.setAttribute('data-seasonal', THEME_ID);
      targets.forEach(function (el) { el.setAttribute('data-seasonal', THEME_ID); });
      mountBannerDecor();
      mountPineTrees();
      mountSnowCaps();
      mountFinoOverlay();
      if (!isReducedMotion()) startSnowfall();
      else stopSnowfall();
    } else {
      root.removeAttribute('data-seasonal');
      targets.forEach(function (el) { el.removeAttribute('data-seasonal'); });
      unmountAllDecor();
      stopSnowfall();
    }
    updateToggleButton();
  }

  /* ---------- Natural Multi-Depth Snowfall Canvas ---------- */
  function createFlake(randomY) {
    var rRoll = Math.random();
    var layer = rRoll < 0.45 ? 0 : rRoll < 0.85 ? 1 : 2;
    var isCrystal = layer === 2 && Math.random() < 0.55;
    var radius = layer === 0 ? 1.6 + Math.random() * 1.4
               : layer === 1 ? 2.6 + Math.random() * 1.8
               : 4.2 + Math.random() * 2.2;
    return {
      x: Math.random() * state.width,
      y: randomY ? Math.random() * state.height : -16 - Math.random() * 40,
      r: radius,
      layer: layer,
      crystal: isCrystal,
      vy: (layer === 0 ? 16 : layer === 1 ? 27 : 38) + Math.random() * 14,
      driftAmp: (layer === 0 ? 10 : layer === 1 ? 18 : 26) + Math.random() * 10,
      driftFreq: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.65,
      alpha: layer === 0 ? 0.36 + Math.random() * 0.2
           : layer === 1 ? 0.56 + Math.random() * 0.24
           : 0.72 + Math.random() * 0.22
    };
  }

  function createGlint(randomY) {
    return {
      x: Math.random() * state.width,
      y: randomY ? Math.random() * state.height : -12 - Math.random() * 30,
      size: 4 + Math.random() * 4,
      vy: 10 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 1.4 + Math.random() * 1.6,
      drift: (Math.random() - 0.5) * 10
    };
  }

  function seedParticles() {
    var isMobile = window.innerWidth < 640;
    var flakeCount = isMobile ? 24 : 42;
    var glintCount = isMobile ? 6 : 10;
    state.particles = [];
    state.glints = [];
    for (var i = 0; i < flakeCount; i++) state.particles.push(createFlake(true));
    for (var j = 0; j < glintCount; j++) state.glints.push(createGlint(true));
  }

  function resizeCanvas() {
    if (!state.canvas || !state.ctx) return;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.canvas.width = Math.round(state.width * state.dpr);
    state.canvas.height = Math.round(state.height * state.dpr);
    state.ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  }

  function drawCrystal(ctx, x, y, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, r * 0.22);
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(0, r);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function drawFourPointStar(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    var inner = size * 0.28;
    for (var i = 0; i < 8; i++) {
      var angle = (i * Math.PI) / 4;
      var rad = i % 2 === 0 ? size : inner;
      var px = Math.cos(angle) * rad;
      var py = Math.sin(angle) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick(now) {
    if (!state.active || isReducedMotion() || document.hidden || !state.ctx) {
      state.rafId = 0;
      return;
    }
    var dt = state.lastTime ? Math.min((now - state.lastTime) / 1000, 0.05) : 0.016;
    state.lastTime = now;

    var ctx = state.ctx;
    var dark = isDarkTheme();
    var t = now / 1000;
    ctx.clearRect(0, 0, state.width, state.height);

    var coreColor = dark ? '#f4f8ff' : '#8fb3dd';
    var innerLight = '#ffffff';
    var crystalColor = dark ? '#e8f2ff' : '#739ed2';
    var glintColor = dark ? '#ffe08a' : '#d2a128';
    var glintAlt = dark ? '#cfe6ff' : '#7ba6db';

    for (var i = 0; i < state.particles.length; i++) {
      var f = state.particles[i];
      f.y += f.vy * dt;
      f.rot += f.rotSpeed * dt;
      var swayX = f.x + Math.sin(t * f.driftFreq + f.phase) * f.driftAmp;
      if (f.y > state.height + 20) {
        state.particles[i] = createFlake(false);
        continue;
      }
      if (f.crystal) {
        drawCrystal(ctx, swayX, f.y, f.r, f.rot, crystalColor, f.alpha * (dark ? 0.92 : 0.65));
      } else {
        ctx.save();
        ctx.globalAlpha = f.alpha * (dark ? 0.9 : 0.68);
        ctx.beginPath();
        ctx.arc(swayX, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = coreColor;
        ctx.fill();
        if (f.r > 2.2) {
          ctx.beginPath();
          ctx.arc(swayX - f.r * 0.15, f.y - f.r * 0.15, f.r * 0.62, 0, Math.PI * 2);
          ctx.fillStyle = innerLight;
          ctx.fill();
        }
        ctx.restore();
      }
    }

    for (var j = 0; j < state.glints.length; j++) {
      var g = state.glints[j];
      g.y += g.vy * dt;
      g.x += g.drift * dt;
      if (g.y > state.height + 20) {
        state.glints[j] = createGlint(false);
        continue;
      }
      if (g.x < -20) g.x = state.width + 15;
      if (g.x > state.width + 20) g.x = -15;
      var pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * g.twinkleSpeed + g.phase));
      drawFourPointStar(ctx, g.x, g.y, g.size * (0.72 + pulse * 0.32), j % 3 === 0 ? glintAlt : glintColor, pulse * (dark ? 0.72 : 0.54));
    }

    state.rafId = window.requestAnimationFrame(tick);
  }

  function startSnowfall() {
    if (isReducedMotion()) return;
    if (!state.canvas) {
      var canvas = document.createElement('canvas');
      canvas.className = 'lf-seasonal-snow';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      state.canvas = canvas;
      state.ctx = canvas.getContext('2d');
      resizeCanvas();
      seedParticles();
    }
    if (!state.rafId && !document.hidden) {
      state.lastTime = 0;
      state.rafId = window.requestAnimationFrame(tick);
    }
  }

  function stopSnowfall() {
    if (state.rafId) { window.cancelAnimationFrame(state.rafId); state.rafId = 0; }
    if (state.canvas) { state.canvas.remove(); state.canvas = null; state.ctx = null; }
  }

  function bindEvents() {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (state.rafId) { window.cancelAnimationFrame(state.rafId); state.rafId = 0; }
      } else if (state.active && !isReducedMotion()) {
        startSnowfall();
      }
    });
    window.addEventListener('resize', function () {
      if (!state.canvas) return;
      clearTimeout(state.resizeTimer);
      state.resizeTimer = setTimeout(resizeCanvas, 120);
    }, { passive: true });
    if (reducedMotionMQ) {
      var onChange = function () { applyThemeState(); };
      if (reducedMotionMQ.addEventListener) reducedMotionMQ.addEventListener('change', onChange);
      else if (reducedMotionMQ.addListener) reducedMotionMQ.addListener(onChange);
    }
    if (window.MutationObserver) {
      new MutationObserver(function () { updateToggleButton(); }).observe(document.documentElement, {
        attributes: true, attributeFilter: ['lang', 'data-theme']
      });
    }
  }

  function init() {
    injectToggleButton();
    applyThemeState();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
