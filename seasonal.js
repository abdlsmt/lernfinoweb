/* ==========================================================================
   Lernfino Seasonal Theme Engine — Realistic Winter & New Year 2027
   Multi-Depth Snowfall + Realistic Layered Fir Trees + 3D Fallen Snow Drifts
   & Icicles on Cards/Buttons + Garland + Fino Frosted Cap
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

  /* ---------- Realistic Multi-Layered Snowy Nordmann Fir Tree ---------- */
  function buildBoughPaths(cx, yTop, halfW, height, tufts, seedNum) {
    /* Generates an organic drooping spruce bough with serrated needle tips */
    var leftX = cx - halfW;
    var rightX = cx + halfW;
    var yBase = yTop + height;
    var d = 'M ' + cx.toFixed(1) + ' ' + yTop.toFixed(1);
    /* Right slope down with subtle branch flares */
    d += ' C ' + (cx + halfW * 0.32).toFixed(1) + ' ' + (yTop + height * 0.28).toFixed(1) + ', ' +
         (cx + halfW * 0.72).toFixed(1) + ' ' + (yTop + height * 0.64).toFixed(1) + ', ' +
         rightX.toFixed(1) + ' ' + (yBase - 2).toFixed(1);
    /* Serrated drooping needle clumps right -> left */
    var step = (halfW * 2) / tufts;
    for (var i = 0; i < tufts; i++) {
      var x0 = rightX - i * step;
      var xMid = x0 - step * 0.48;
      var x1 = x0 - step;
      var centerBoost = Math.sin(((i + 0.5) / tufts) * Math.PI) * 9.5;
      var wobble = ((i * 7 + seedNum * 3) % 5 - 2) * 1.1;
      var dipY = yBase + centerBoost + 5.5 + wobble;
      var notchY = yBase + centerBoost * 0.55 - 2.8;
      d += ' Q ' + (x0 - step * 0.22).toFixed(1) + ' ' + (dipY + 1.2).toFixed(1) + ', ' + xMid.toFixed(1) + ' ' + dipY.toFixed(1);
      d += ' Q ' + (x0 - step * 0.78).toFixed(1) + ' ' + (notchY + 2).toFixed(1) + ', ' + x1.toFixed(1) + ' ' + notchY.toFixed(1);
    }
    /* Left slope back to apex */
    d += ' C ' + (cx - halfW * 0.72).toFixed(1) + ' ' + (yTop + height * 0.64).toFixed(1) + ', ' +
         (cx - halfW * 0.32).toFixed(1) + ' ' + (yTop + height * 0.28).toFixed(1) + ', ' +
         cx.toFixed(1) + ' ' + yTop.toFixed(1) + ' Z';
    return d;
  }

  function buildBoughSnow(cx, yTop, halfW, height, tufts, seedNum) {
    /* Soft accumulated snow resting naturally across upper branch surfaces */
    var yMid = yTop + height * 0.66;
    var leftX = cx - halfW * 0.94;
    var rightX = cx + halfW * 0.94;
    var d = 'M ' + (cx - halfW * 0.14).toFixed(1) + ' ' + (yTop + height * 0.16).toFixed(1);
    d += ' Q ' + cx.toFixed(1) + ' ' + (yTop + height * 0.04).toFixed(1) + ', ' + (cx + halfW * 0.16).toFixed(1) + ' ' + (yTop + height * 0.16).toFixed(1);
    d += ' C ' + (cx + halfW * 0.52).toFixed(1) + ' ' + (yTop + height * 0.44).toFixed(1) + ', ' +
         (cx + halfW * 0.82).toFixed(1) + ' ' + (yMid + 4).toFixed(1) + ', ' +
         rightX.toFixed(1) + ' ' + (yTop + height * 0.91).toFixed(1);
    var lumps = Math.max(4, Math.floor(tufts * 0.7));
    var span = rightX - leftX;
    var step = span / lumps;
    for (var i = 0; i < lumps; i++) {
      var x0 = rightX - i * step;
      var xMid = x0 - step * 0.5;
      var x1 = x0 - step;
      var arch = Math.sin(((i + 0.5) / lumps) * Math.PI) * 7.5;
      var jiggle = ((i * 5 + seedNum) % 3 - 1) * 1.6;
      var lowY = yTop + height * 0.94 + arch + 3.5 + jiggle;
      var highY = yTop + height * 0.78 + arch * 0.5;
      d += ' Q ' + xMid.toFixed(1) + ' ' + lowY.toFixed(1) + ', ' + x1.toFixed(1) + ' ' + highY.toFixed(1);
    }
    d += ' C ' + (cx - halfW * 0.82).toFixed(1) + ' ' + (yMid + 4).toFixed(1) + ', ' +
         (cx - halfW * 0.52).toFixed(1) + ' ' + (yTop + height * 0.44).toFixed(1) + ', ' +
         (cx - halfW * 0.14).toFixed(1) + ' ' + (yTop + height * 0.16).toFixed(1) + ' Z';
    return d;
  }

  function buildPineTreeSvg(seed, mirror) {
    var s = seed;
    var sNum = s.charCodeAt(0) + (s.charCodeAt(1) || 0);
    var cx = 110;
    var tiers = [
      { y: 158, w: 94, h: 66, tufts: 9, shade: 'deep' },
      { y: 128, w: 82, h: 58, tufts: 8, shade: 'dark' },
      { y: 98,  w: 69, h: 52, tufts: 7, shade: 'mid'  },
      { y: 72,  w: 56, h: 46, tufts: 6, shade: 'mid'  },
      { y: 49,  w: 42, h: 39, tufts: 5, shade: 'light'},
      { y: 31,  w: 27, h: 32, tufts: 4, shade: 'light'}
    ];

    var boughsMarkup = '';
    for (var i = 0; i < tiers.length; i++) {
      var t = tiers[i];
      /* Back shadow foliage for authentic 3D conifer depth */
      boughsMarkup += '<path d="' + buildBoughPaths(cx, t.y + 4, t.w * 1.03, t.h + 2, t.tufts, sNum + i + 2) + '" fill="url(#lfFirDeep' + s + ')" opacity="0.92"/>';
      /* Main rich pine needle bough */
      var fillId = t.shade === 'deep' ? 'lfFirDeep' + s : (t.shade === 'dark' ? 'lfFirDark' + s : (t.shade === 'mid' ? 'lfFirMid' + s : 'lfFirLight' + s));
      boughsMarkup += '<path d="' + buildBoughPaths(cx, t.y, t.w, t.h, t.tufts, sNum + i) + '" fill="url(#' + fillId + ')"/>';
      /* Subtle needle highlight strokes along front tips */
      boughsMarkup += '<path d="' + buildBoughPaths(cx, t.y + 2, t.w * 0.86, t.h * 0.86, t.tufts, sNum + i + 1) + '" fill="url(#lfFirHighlight' + s + ')" opacity="0.26"/>';
      /* Fresh snow cushion resting on top of the branches */
      boughsMarkup += '<path d="' + buildBoughSnow(cx, t.y - 1, t.w * 0.94, t.h * 0.72, t.tufts, sNum + i) + '" fill="url(#lfTreeSnow' + s + ')" opacity="' + (0.72 + i * 0.045).toFixed(2) + '"/>';
    }

    /* Fine pine needle feather strokes at outer silhouette */
    var needles = [
      'M34 214 l-9 5 M39 208 l-10 3 M186 214 l9 5 M181 208 l10 3',
      'M44 176 l-9 4 M176 176 l9 4 M54 142 l-8 4 M166 142 l8 4',
      'M66 112 l-7 3 M154 112 l7 3 M78 82 l-6 3 M142 82 l6 3'
    ].join(' ');

    /* Draped warm gold garland strands */
    var garlands =
      '<path d="M84 74 Q112 90 137 78" stroke="url(#lfGoldGarland' + s + ')" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.88"/>' +
      '<path d="M68 112 Q110 134 154 118" stroke="url(#lfGoldGarland' + s + ')" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.86"/>' +
      '<path d="M51 154 Q110 180 171 160" stroke="url(#lfGoldGarland' + s + ')" stroke-width="2.7" stroke-linecap="round" fill="none" opacity="0.84"/>' +
      '<path d="M36 196 Q110 222 184 202" stroke="url(#lfGoldGarland' + s + ')" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.8"/>';

    /* Glossy 3D glass baubles (red, gold, champagne, ice-blue) */
    var baubles = [
      { x: 96,  y: 86,  r: 5.2, g: 'Red' },
      { x: 126, y: 92,  r: 4.8, g: 'Gold' },
      { x: 78,  y: 126, r: 5.8, g: 'Gold' },
      { x: 112, y: 132, r: 6.2, g: 'Red' },
      { x: 142, y: 128, r: 5.4, g: 'Ice' },
      { x: 64,  y: 168, r: 6.4, g: 'Red' },
      { x: 98,  y: 174, r: 6.0, g: 'Ice' },
      { x: 134, y: 170, r: 6.5, g: 'Gold' },
      { x: 158, y: 174, r: 5.6, g: 'Red' },
      { x: 52,  y: 210, r: 6.4, g: 'Gold' },
      { x: 86,  y: 214, r: 6.8, g: 'Red' },
      { x: 124, y: 216, r: 6.4, g: 'Gold' },
      { x: 164, y: 212, r: 6.2, g: 'Ice' }
    ];
    var baubleMarkup = baubles.map(function (b) {
      return (
        '<g>' +
          '<rect x="' + (b.x - 1.6).toFixed(1) + '" y="' + (b.y - b.r - 1.8).toFixed(1) + '" width="3.2" height="2.4" rx="0.6" fill="#d4a63a"/>' +
          '<circle cx="' + b.x + '" cy="' + b.y + '" r="' + b.r + '" fill="url(#lfBauble' + b.g + s + ')"/>' +
          '<ellipse cx="' + (b.x - b.r * 0.32).toFixed(1) + '" cy="' + (b.y - b.r * 0.34).toFixed(1) + '" rx="' + (b.r * 0.3).toFixed(1) + '" ry="' + (b.r * 0.2).toFixed(1) + '" transform="rotate(-28 ' + (b.x - b.r * 0.32).toFixed(1) + ' ' + (b.y - b.r * 0.34).toFixed(1) + ')" fill="#ffffff" opacity="0.72"/>' +
        '</g>'
      );
    }).join('');

    /* Warm twinkling fairy lights with soft bokeh halos */
    var lights = [
      { x: 108, y: 58,  cls: '',                  col: '#fff4c2', halo: 'Warm' },
      { x: 92,  y: 74,  cls: 'lf-tree-light--2',  col: '#ffd86b', halo: 'Warm' },
      { x: 126, y: 78,  cls: 'lf-tree-light--3',  col: '#d9f2ff', halo: 'Ice'  },
      { x: 84,  y: 108, cls: 'lf-tree-light--4',  col: '#fff2b8', halo: 'Warm' },
      { x: 114, y: 114, cls: '',                  col: '#ffd86b', halo: 'Warm' },
      { x: 142, y: 112, cls: 'lf-tree-light--2',  col: '#fff4c2', halo: 'Warm' },
      { x: 60,  y: 148, cls: 'lf-tree-light--3',  col: '#ffd86b', halo: 'Warm' },
      { x: 92,  y: 152, cls: 'lf-tree-light--4',  col: '#d9f2ff', halo: 'Ice'  },
      { x: 124, y: 156, cls: '',                  col: '#fff2b8', halo: 'Warm' },
      { x: 156, y: 152, cls: 'lf-tree-light--2',  col: '#ffd86b', halo: 'Warm' },
      { x: 46,  y: 192, cls: 'lf-tree-light--4',  col: '#fff2b8', halo: 'Warm' },
      { x: 76,  y: 196, cls: '',                  col: '#ffd86b', halo: 'Warm' },
      { x: 108, y: 198, cls: 'lf-tree-light--3',  col: '#fff4c2', halo: 'Warm' },
      { x: 144, y: 196, cls: 'lf-tree-light--2',  col: '#d9f2ff', halo: 'Ice'  },
      { x: 174, y: 194, cls: 'lf-tree-light--4',  col: '#ffd86b', halo: 'Warm' }
    ];
    var lightMarkup = lights.map(function (l) {
      return (
        '<g class="lf-tree-light ' + l.cls + '">' +
          '<circle cx="' + l.x + '" cy="' + l.y + '" r="10.5" fill="url(#lfHalo' + l.halo + s + ')"/>' +
          '<circle cx="' + l.x + '" cy="' + l.y + '" r="2.6" fill="' + l.col + '"/>' +
          '<circle cx="' + l.x + '" cy="' + l.y + '" r="1.2" fill="#ffffff"/>' +
        '</g>'
      );
    }).join('');

    var wrapStart = mirror ? '<g transform="translate(220 0) scale(-1 1)">' : '<g>';

    return (
      '<svg viewBox="0 0 220 278" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="lfFirDeep' + s + '" x1="110" y1="30" x2="110" y2="236" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#0e3b29"/><stop offset="100%" stop-color="#061d14"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfFirDark' + s + '" x1="70" y1="50" x2="150" y2="230" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#19593e"/><stop offset="55%" stop-color="#11422e"/><stop offset="100%" stop-color="#09281c"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfFirMid' + s + '" x1="80" y1="36" x2="145" y2="195" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#277553"/><stop offset="55%" stop-color="#1a583d"/><stop offset="100%" stop-color="#0e3726"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfFirLight' + s + '" x1="90" y1="24" x2="135" y2="120" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#378e66"/><stop offset="60%" stop-color="#236a4a"/><stop offset="100%" stop-color="#144530"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfFirHighlight' + s + '" x1="80" y1="26" x2="110" y2="220" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#7cd1a4"/><stop offset="100%" stop-color="#1d5b40"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfTreeSnow' + s + '" x1="110" y1="20" x2="110" y2="236" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#ffffff"/><stop offset="62%" stop-color="#eef6ff"/><stop offset="100%" stop-color="#b9d6f4"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfTrunk' + s + '" x1="94" y1="220" x2="126" y2="262" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#694127"/><stop offset="50%" stop-color="#4c2c18"/><stop offset="100%" stop-color="#2c170b"/>' +
          '</linearGradient>' +
          '<linearGradient id="lfGoldGarland' + s + '" x1="36" y1="74" x2="184" y2="206" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#d49b27"/><stop offset="50%" stop-color="#ffe799"/><stop offset="100%" stop-color="#c48719"/>' +
          '</linearGradient>' +
          '<radialGradient id="lfBaubleRed' + s + '" cx="35%" cy="30%" r="70%">' +
            '<stop offset="0%" stop-color="#ff8599"/><stop offset="45%" stop-color="#d61f3c"/><stop offset="100%" stop-color="#780b1d"/>' +
          '</radialGradient>' +
          '<radialGradient id="lfBaubleGold' + s + '" cx="35%" cy="30%" r="70%">' +
            '<stop offset="0%" stop-color="#fff4c4"/><stop offset="48%" stop-color="#e8ad2e"/><stop offset="100%" stop-color="#8a5607"/>' +
          '</radialGradient>' +
          '<radialGradient id="lfBaubleIce' + s + '" cx="35%" cy="30%" r="70%">' +
            '<stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#8acbff"/><stop offset="100%" stop-color="#2c69a8"/>' +
          '</radialGradient>' +
          '<radialGradient id="lfHaloWarm' + s + '" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#ffe38a" stop-opacity="0.88"/><stop offset="45%" stop-color="#ffbf47" stop-opacity="0.34"/><stop offset="100%" stop-color="#ffbf47" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<radialGradient id="lfHaloIce' + s + '" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#c4ecff" stop-opacity="0.88"/><stop offset="45%" stop-color="#73c2ff" stop-opacity="0.32"/><stop offset="100%" stop-color="#73c2ff" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="lfStarGold' + s + '" x1="94" y1="6" x2="126" y2="38" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#fff8d1"/><stop offset="50%" stop-color="#ffd24c"/><stop offset="100%" stop-color="#cf8711"/>' +
          '</linearGradient>' +
        '</defs>' +
        wrapStart +
          /* Soft Ground Shadow + Fluffy Snow Drift Bank */
          '<ellipse cx="110" cy="264" rx="88" ry="11" fill="#0f2942" opacity="0.16"/>' +
          '<path d="M22 263 C44 249, 78 246, 110 250 C142 254, 178 248, 198 263 C176 271, 144 273, 110 273 C76 273, 44 271, 22 263 Z" fill="url(#lfTreeSnow' + s + ')" stroke="#cbe1f7" stroke-width="1"/>' +
          /* Textured Tree Trunk */
          '<path d="M97 220 L123 220 L127 258 Q110 263 93 258 Z" fill="url(#lfTrunk' + s + ')"/>' +
          '<path d="M104 224 L103 256 M113 226 L115 257 M119 224 L121 255" stroke="#261308" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>' +
          /* Multi-layered Realistic Pine Boughs + Snow */
          boughsMarkup +
          /* Delicate Outer Needle Wisps */
          '<path d="' + needles + '" stroke="#19593e" stroke-width="2" stroke-linecap="round" opacity="0.72"/>' +
          /* Draped Gold Garland */
          garlands +
          /* Glossy 3D Baubles */
          baubleMarkup +
          /* Twinkling Fairy Lights */
          lightMarkup +
          /* Radiant Star Topper */
          '<g class="lf-tree-light">' +
            '<circle cx="110" cy="21" r="21" fill="url(#lfHaloWarm' + s + ')"/>' +
            '<path d="M110 3 L114.6 14.5 L127 15.6 L117.5 23.6 L120.4 35.8 L110 29.2 L99.6 35.8 L102.5 23.6 L93 15.6 L105.4 14.5 Z" fill="url(#lfStarGold' + s + ')" stroke="#fffbe6" stroke-width="1.1" stroke-linejoin="round"/>' +
            '<path d="M110 6 L110 29.2 M96 16.5 L124 16.5" stroke="#ffffff" stroke-width="0.9" opacity="0.55"/>' +
          '</g>' +
        '</g>' +
      '</svg>'
    );
  }

  function mountPineTrees() {
    var hero = document.querySelector('.lf-hero');
    if (hero && !hero.querySelector('.lf-pine-tree')) {
      var left = document.createElement('div');
      left.className = 'lf-pine-tree lf-pine-tree--hero-left';
      left.setAttribute('aria-hidden', 'true');
      left.innerHTML = buildPineTreeSvg('HL', false);
      var right = document.createElement('div');
      right.className = 'lf-pine-tree lf-pine-tree--hero-right';
      right.setAttribute('aria-hidden', 'true');
      right.innerHTML = buildPineTreeSvg('HR', true);
      hero.appendChild(left);
      hero.appendChild(right);
    }
    var cta = document.querySelector('.lf-final-box');
    if (cta && !cta.querySelector('.lf-pine-tree')) {
      var cl = document.createElement('div');
      cl.className = 'lf-pine-tree lf-pine-tree--cta-left';
      cl.setAttribute('aria-hidden', 'true');
      cl.innerHTML = buildPineTreeSvg('CL', false);
      var cr = document.createElement('div');
      cr.className = 'lf-pine-tree lf-pine-tree--cta-right';
      cr.setAttribute('aria-hidden', 'true');
      cr.innerHTML = buildPineTreeSvg('CR', true);
      cta.appendChild(cl);
      cta.appendChild(cr);
    }
  }

  /* ---------- 3D Fallen Snow Drifts & Subtle Icicles on Surfaces ---------- */
  function buildSnowDriftSvg(id, variant) {
    if (variant === 'corner') {
      return (
        '<svg viewBox="0 0 220 34" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<linearGradient id="lfDrift' + id + '" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#ffffff"/>' +
              '<stop offset="68%" stop-color="#f2f8ff"/>' +
              '<stop offset="100%" stop-color="#c3ddf7"/>' +
            '</linearGradient>' +
            '<linearGradient id="lfIce' + id + '" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#eaf5ff" stop-opacity="0.95"/>' +
              '<stop offset="100%" stop-color="#8cc4f2" stop-opacity="0.52"/>' +
            '</linearGradient>' +
          '</defs>' +
          /* Delicate translucent icicles hanging below the drift */
          '<path d="M44 18 L48 32 L52 18 Z M118 16 L121 27 L124 16 Z M162 15 L164.5 24 L167 15 Z" fill="url(#lfIce' + id + ')"/>' +
          /* Fluffy piled snow mound */
          '<path d="M2 14 C16 3, 44 1, 72 6 C96 10, 122 3, 152 7 C178 10, 202 8, 218 13 C206 18, 190 15, 174 19 C156 23, 138 15, 118 19 C96 24, 74 16, 52 21 C32 25, 14 19, 2 14 Z" fill="url(#lfDrift' + id + ')" stroke="#cde2f7" stroke-width="1"/>' +
          /* Bright top specular ridge */
          '<path d="M16 10 C38 4, 62 5, 86 9 M126 7 C148 5, 170 8, 196 11" stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.9"/>' +
        '</svg>'
      );
    }

    if (variant === 'button') {
      return (
        '<svg viewBox="0 0 260 22" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<linearGradient id="lfDrift' + id + '" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#ffffff"/>' +
              '<stop offset="72%" stop-color="#edf6ff"/>' +
              '<stop offset="100%" stop-color="#bedaf5"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<path d="M6 11 C24 2, 54 1, 86 6 C114 10, 148 2, 182 6 C212 9, 238 4, 254 10 C244 15, 224 13, 204 16 C180 19, 154 13, 128 16 C98 19, 68 13, 40 16 C22 18, 12 14, 6 11 Z" fill="url(#lfDrift' + id + ')" stroke="#cbe0f5" stroke-width="0.9"/>' +
          '<path d="M24 7 C48 4, 72 5, 96 8 M152 6 C178 4, 206 7, 232 8" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.95"/>' +
        '</svg>'
      );
    }

    /* Full-width thick fallen snow blanket with fluffy mounds & rounded drips (clean at any width) */
    return (
      '<svg viewBox="0 0 640 42" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<linearGradient id="lfDrift' + id + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#ffffff"/>' +
            '<stop offset="58%" stop-color="#f3f9ff"/>' +
            '<stop offset="100%" stop-color="#bad6f4"/>' +
          '</linearGradient>' +
        '</defs>' +
        /* Main lush fallen snow drift with soft pillowy drips */
        '<path d="M0 17 C28 3, 74 1, 124 9 C168 16, 214 2, 272 8 C326 14, 376 1, 434 8 C488 14, 542 2, 598 9 C618 11, 632 13, 640 17 C626 24, 608 19, 588 26 C572 32, 558 21, 538 25 C514 30, 494 20, 466 28 C446 34, 428 21, 404 25 C376 30, 352 19, 322 27 C298 33, 278 21, 252 25 C224 30, 198 19, 168 27 C144 34, 122 21, 96 25 C66 30, 42 20, 18 25 C8 27, 3 22, 0 17 Z" fill="url(#lfDrift' + id + ')" stroke="#c5def6" stroke-width="1"/>' +
        /* Crisp bright snow crest highlights */
        '<path d="M26 11 C64 5, 102 6, 144 11 M228 8 C272 5, 312 9, 352 11 M414 8 C462 5, 512 9, 566 8" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.96"/>' +
        /* Tiny snow sparkles */
        '<circle cx="104" cy="15" r="1.5" fill="#ffffff"/>' +
        '<circle cx="310" cy="15" r="1.7" fill="#ffffff"/>' +
        '<circle cx="508" cy="15" r="1.5" fill="#ffffff"/>' +
      '</svg>'
    );
  }

  function attachSnowCap(el, className, id, variant) {
    if (!el || el.querySelector('.lf-snow-cap')) return;
    var cap = document.createElement('div');
    cap.className = 'lf-snow-cap ' + className;
    cap.setAttribute('aria-hidden', 'true');
    cap.innerHTML = buildSnowDriftSvg(id, variant);
    el.appendChild(cap);
  }

  function mountSnowCaps() {
    var idx = 0;
    /* Wide snow blankets on hero stage, showcase panel, YouTube card & closing CTA */
    document.querySelectorAll('.lf-hero-stage, .lf-showcase-panel, .yt-simple-card, .lf-final-box').forEach(function (el) {
      attachSnowCap(el, 'lf-snow-cap--wide', 'W' + (++idx), 'wide');
    });
    /* Snow caps on pricing anchor banner & launch offer card */
    document.querySelectorAll('.lf-anchor-banner, .pricing-launch-offer').forEach(function (el) {
      attachSnowCap(el, '', 'M' + (++idx), 'wide');
    });
    /* Snow resting on hero CTA & dark App Store / Google Play buttons + header CTA */
    var heroCta = document.querySelector('.lf-hero .lf-cta-web');
    if (heroCta) attachSnowCap(heroCta, 'lf-snow-cap--btn', 'B1', 'button');
    document.querySelectorAll('.lf-hero .lf-store-btn').forEach(function (btn, i) {
      attachSnowCap(btn, 'lf-snow-cap--btn', 'SB' + (i + 1), 'button');
    });
    var headerCta = document.querySelector('.header-cta-pill');
    if (headerCta) attachSnowCap(headerCta, 'lf-snow-cap--pill', 'HC1', 'button');

    /* Natural corner snow piles on alternating Bento feature cards */
    var bentoCards = document.querySelectorAll('.lf-bento-card');
    bentoCards.forEach(function (card, i) {
      if (i === 0 || i === 2 || i === 4) {
        attachSnowCap(card, i === 2 ? 'lf-snow-cap--corner-right' : 'lf-snow-cap--corner-left', 'C' + (++idx), 'corner');
      }
    });

    /* Subtle snow corner on Pro pricing card (leaves center Popular badge completely clear) */
    var proCard = document.querySelector('.lf-plan-card--pro');
    if (proCard) attachSnowCap(proCard, 'lf-snow-cap--corner-right', 'P1', 'corner');

    /* Soft winter snow ridge along the top edge of the footer */
    var footer = document.querySelector('.site-footer');
    if (footer) attachSnowCap(footer, 'lf-snow-cap--footer', 'F1', 'wide');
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
          '<stop offset="100%" stop-color="#cfe5fc" stop-opacity="0.94"/>' +
        '</linearGradient>' +
      '</defs>' +
      /* Crisp snow drift hugging Fino's mortarboard cap naturally */
      '<path d="M106 83 C135 58, 170 44, 198 44 C229 44, 259 58, 276 74 C258 77, 236 68, 212 66 C186 64, 152 73, 124 85 Z" fill="url(#lfFrostCap)" stroke="#bdd8f4" stroke-width="1.5" stroke-linejoin="round"/>' +
      /* Festive holly leaves + crimson berries pinned neatly on the cap */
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
      '.site-header, .header-cta-pill, .launch-promo, .lf-hero-mascot, .preview-mascot, .lf-hero-stage, .lf-cta-web, .lf-store-btn, .conversion-web, .lf-bento-card, .lf-showcase-panel, .lf-anchor-banner, .lf-plan-card--pro, .yt-simple-card, .lf-final-box, .site-footer, .pricing-launch-offer'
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
    var layer = rRoll < 0.42 ? 0 : rRoll < 0.82 ? 1 : 2;
    var isCrystal = layer === 2 && Math.random() < 0.58;
    var radius = layer === 0 ? 1.6 + Math.random() * 1.4
               : layer === 1 ? 2.6 + Math.random() * 1.9
               : 4.3 + Math.random() * 2.3;
    return {
      x: Math.random() * state.width,
      y: randomY ? Math.random() * state.height : -16 - Math.random() * 40,
      r: radius,
      layer: layer,
      crystal: isCrystal,
      vy: (layer === 0 ? 15 : layer === 1 ? 26 : 36) + Math.random() * 14,
      driftAmp: (layer === 0 ? 10 : layer === 1 ? 18 : 26) + Math.random() * 10,
      driftFreq: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.65,
      alpha: layer === 0 ? 0.38 + Math.random() * 0.2
           : layer === 1 ? 0.58 + Math.random() * 0.24
           : 0.74 + Math.random() * 0.22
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
    var flakeCount = isMobile ? 28 : 48;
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
