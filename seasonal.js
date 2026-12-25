/* ==========================================================================
   Lernfino Seasonal Theme Engine — New Year / Winter 2027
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
    en: {
      on: 'Winter theme: On (click to turn off)',
      off: 'Winter theme: Off (click to turn on)'
    },
    tr: {
      on: 'Yılbaşı teması: Açık (kapatmak için tıkla)',
      off: 'Yılbaşı teması: Kapalı (açmak için tıkla)'
    },
    de: {
      on: 'Neujahrs-Design: Ein (zum Ausschalten klicken)',
      off: 'Neujahrs-Design: Aus (zum Einschalten klicken)'
    }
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
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function setUserTurnedOff(off) {
    try {
      if (off) {
        localStorage.setItem(STORAGE_KEY, '1');
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function isReducedMotion() {
    return Boolean(reducedMotionMQ && reducedMotionMQ.matches);
  }

  function isDarkTheme() {
    return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  }

  function getLangKey() {
    var lang = (
      document.documentElement.getAttribute('lang') ||
      document.documentElement.getAttribute('data-page-lang') ||
      'en'
    ).toLowerCase().split('-')[0];
    return LABELS[lang] ? lang : 'en';
  }

  function getToggleLabel() {
    var pack = LABELS[getLangKey()];
    return state.active ? pack.on : pack.off;
  }

  /* ---------- Toggle Button ---------- */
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

    var d = [
      'M12 2.5v19',
      'M4.5 7.2l15 9.6',
      'M19.5 7.2l-15 9.6',
      'M12 5.6l-2-1.8M12 5.6l2-1.8',
      'M12 18.4l-2 1.8M12 18.4l2 1.8',
      'M6.9 8.7l-.5-2.6M6.9 8.7l-2.6.8',
      'M17.1 15.3l.5 2.6M17.1 15.3l2.6-.8',
      'M17.1 8.7l2.6.8M17.1 8.7l.5-2.6',
      'M6.9 15.3l-2.6-.8M6.9 15.3l-.5 2.6'
    ].join(' ');

    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);

    var slash = document.createElementNS(SVG_NS, 'line');
    slash.setAttribute('class', 'lf-snow-slash');
    slash.setAttribute('x1', '4');
    slash.setAttribute('y1', '20');
    slash.setAttribute('x2', '20');
    slash.setAttribute('y2', '4');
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
    if (themeToggle && themeToggle.parentNode === actions) {
      actions.insertBefore(btn, themeToggle);
    } else {
      actions.appendChild(btn);
    }

    state.toggleBtn = btn;
    updateToggleButton();
  }

  /* ---------- Decorative Banner Flakes ---------- */
  function createMiniFlake(className) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.7');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('aria-hidden', 'true');

    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', 'M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17');
    svg.appendChild(p);
    return svg;
  }

  function mountBannerFlakes() {
    var inner = document.querySelector('.launch-promo-inner');
    if (!inner || inner.querySelector('.lf-banner-flake')) return;
    inner.insertBefore(createMiniFlake('lf-banner-flake lf-banner-flake--start'), inner.firstChild);
    inner.appendChild(createMiniFlake('lf-banner-flake lf-banner-flake--end'));
  }

  function unmountBannerFlakes() {
    document.querySelectorAll('.lf-banner-flake').forEach(function (el) {
      el.remove();
    });
  }

  /* ---------- Hero Fino Festive SVG Overlay (360x360 aligned via preserveAspectRatio) ---------- */
  function buildFinoOverlayMarkup() {
    return (
      '<defs>' +
        '<linearGradient id="lfGoldStar" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#fff8d6"/>' +
          '<stop offset="50%" stop-color="#ffd15c"/>' +
          '<stop offset="100%" stop-color="#e59e1a"/>' +
        '</linearGradient>' +
        '<linearGradient id="lfFrostCap" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/>' +
          '<stop offset="100%" stop-color="#dfeeff" stop-opacity="0.88"/>' +
        '</linearGradient>' +
      '</defs>' +

      /* Soft frosted snow dusting resting naturally on top of Fino\'s existing mortarboard cap */
      '<path d="M128 38 C144 30, 162 24, 178 24 C198 25, 222 33, 238 42 C228 45, 214 42, 202 38 C189 33, 178 31, 166 33 C152 36, 139 42, 128 38 Z" ' +
        'fill="url(#lfFrostCap)" stroke="#c7def5" stroke-width="1.2" stroke-linejoin="round"/>' +

      /* Subtle golden New Year star glint near Fino\'s cap & tassel */
      '<g class="lf-fino-star">' +
        '<path d="M62 46 L65 56 L75 59 L65 62 L62 72 L59 62 L49 59 L59 56 Z" ' +
          'fill="url(#lfGoldStar)" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>' +
      '</g>' +
      '<g class="lf-fino-star lf-fino-star--2">' +
        '<path d="M294 52 L296.5 60 L304.5 62.5 L296.5 65 L294 73 L291.5 65 L283.5 62.5 L291.5 60 Z" ' +
          'fill="url(#lfGoldStar)" stroke="#ffffff" stroke-width="1" stroke-linejoin="round"/>' +
      '</g>' +
      '<g class="lf-fino-star lf-fino-star--3">' +
        '<path d="M312 128 L313.8 134 L319.8 135.8 L313.8 137.6 L312 143.6 L310.2 137.6 L304.2 135.8 L310.2 134 Z" ' +
          'fill="#fff6cc" stroke="#f7b500" stroke-width="0.9" stroke-linejoin="round"/>' +
      '</g>' +

      /* Crisp delicate floating snowflakes framing Fino */
      '<g class="lf-fino-flake" transform="translate(46 146)" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.92">' +
        '<path d="M0 -9v18M-7.8 -4.5l15.6 9M7.8 -4.5l-15.6 9"/>' +
        '<circle cx="0" cy="0" r="1.8" fill="#dceeff" stroke="none"/>' +
      '</g>' +
      '<g class="lf-fino-flake lf-fino-flake--2" transform="translate(310 218)" fill="none" stroke="#fff7df" stroke-width="1.8" stroke-linecap="round" opacity="0.88">' +
        '<path d="M0 -7.5v15M-6.5 -3.75l13 7.5M6.5 -3.75l-13 7.5"/>' +
      '</g>'
    );
  }

  function mountFinoOverlay() {
    var mascot = document.querySelector('.preview-mascot');
    if (!mascot || mascot.querySelector('.lf-fino-overlay')) return;

    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'lf-fino-overlay');
    svg.setAttribute('viewBox', '0 0 360 360');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = buildFinoOverlayMarkup();
    mascot.appendChild(svg);
  }

  function unmountFinoOverlay() {
    document.querySelectorAll('.lf-fino-overlay').forEach(function (el) {
      el.remove();
    });
  }

  /* ---------- Attribute Toggling ---------- */
  function getDecoratedTargets() {
    return document.querySelectorAll(
      '.launch-promo, .preview-mascot, .conversion-preview, .conversion-web, .conversion-offer-card, .pricing-launch-offer'
    );
  }

  function applyThemeState() {
    var root = document.documentElement;
    var targets = getDecoratedTargets();

    if (state.active) {
      root.setAttribute('data-seasonal', THEME_ID);
      targets.forEach(function (el) {
        el.setAttribute('data-seasonal', THEME_ID);
      });
      mountBannerFlakes();
      mountFinoOverlay();
      if (!isReducedMotion()) {
        startSnowfall();
      } else {
        stopSnowfall();
      }
    } else {
      root.removeAttribute('data-seasonal');
      targets.forEach(function (el) {
        el.removeAttribute('data-seasonal');
      });
      unmountBannerFlakes();
      unmountFinoOverlay();
      stopSnowfall();
    }

    updateToggleButton();
  }

  /* ---------- GPU-Friendly Multi-Depth Snowfall Canvas ---------- */
  function createFlake(randomY) {
    var layerRoll = Math.random();
    var layer = layerRoll < 0.45 ? 0 : layerRoll < 0.85 ? 1 : 2;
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
      alpha: layer === 0 ? 0.34 + Math.random() * 0.2
           : layer === 1 ? 0.55 + Math.random() * 0.24
           : 0.68 + Math.random() * 0.22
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
    var flakeCount = 32;
    var glintCount = 8;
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

    // Light mode uses soft ice-blue halo + white core so flakes read crisply on cream/white
    var coreColor = dark ? '#f4f8ff' : '#9ab9e0';
    var innerLight = dark ? '#ffffff' : '#ffffff';
    var crystalColor = dark ? '#e8f2ff' : '#80a6d4';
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
        drawCrystal(ctx, swayX, f.y, f.r, f.rot, crystalColor, f.alpha * (dark ? 0.92 : 0.62));
      } else {
        ctx.save();
        ctx.globalAlpha = f.alpha * (dark ? 0.9 : 0.65);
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
      var gColor = j % 3 === 0 ? glintAlt : glintColor;
      drawFourPointStar(ctx, g.x, g.y, g.size * (0.72 + pulse * 0.32), gColor, pulse * (dark ? 0.72 : 0.52));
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
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    if (state.canvas) {
      state.canvas.remove();
      state.canvas = null;
      state.ctx = null;
    }
  }

  /* ---------- Event Listeners & Initialization ---------- */
  function bindEvents() {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (state.rafId) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = 0;
        }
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
      var onMotionChange = function () {
        applyThemeState();
      };
      if (reducedMotionMQ.addEventListener) {
        reducedMotionMQ.addEventListener('change', onMotionChange);
      } else if (reducedMotionMQ.addListener) {
        reducedMotionMQ.addListener(onMotionChange);
      }
    }

    if (window.MutationObserver) {
      var observer = new MutationObserver(function () {
        updateToggleButton();
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang', 'data-theme']
      });
    }
  }

  function init() {
    injectToggleButton();
    applyThemeState();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
