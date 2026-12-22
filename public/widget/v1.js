/* Widget promocional de Lienzo Web.
   Uso: <script src="https://gerardohmx.github.io/lienzo-web/widget/v1.js" data-theme="glass" defer></script>
   Opciones (todas opcionales):
     data-theme     white | black | glass          (glass)
     data-tone      auto | light | dark            (auto; solo afecta a glass)
     data-lang      auto | es | en                 (auto: idioma de la página)
     data-position  bottom-right | bottom-left     (bottom-right)
     data-delay     ms antes de aparecer           (5000)
     data-duration  ms visible                     (15000)
     data-site      nombre del sitio en ?ref=      (se deduce de la URL)
   Emite en document el evento «lienzo-widget» con detail {type, site, theme, lang};
   type: shown | click | close | timeout. También lo envía a la API de estadísticas,
   que solo guarda totales diarios. */
(() => {
  'use strict';

  const script = document.currentScript;
  if (!script || window.__lienzoWidget) return;
  window.__lienzoWidget = true;

  // En una app instalada no se muestra publicidad.
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;

  // Únicas direcciones que hay que cambiar al estrenar dominio.
  const DESTINATION = 'https://gerardohmx.github.io/lienzo-web/';
  const API = /^(localhost|127\.0\.0\.1)$/.test(new URL(script.src).hostname)
    ? 'http://localhost:8788'
    : 'https://feedback-hub.lienzoweb.workers.dev';

  const data = script.dataset;
  const oneOf = (value, options) => (options.includes(value) ? value : options[0]);
  const ms = (value, fallback) => (/^\d{1,7}$/.test(value || '') ? Number(value) : fallback);

  const config = {
    theme: oneOf(data.theme, ['glass', 'white', 'black']),
    tone: oneOf(data.tone, ['auto', 'light', 'dark']),
    lang: oneOf(data.lang, ['auto', 'es', 'en']),
    position: oneOf(data.position, ['bottom-right', 'bottom-left']),
    delay: ms(data.delay, 5000),
    duration: ms(data.duration, 15000),
    site: data.site || defaultSite(),
  };

  // Tildes escapadas: así se leen bien aunque el sitio no declare UTF-8.
  const TEXT = {
    es: {
      label: 'Promoci\u00f3n',
      title: 'Tu web, a precio de estudiante',
      body: 'Webs modernas para negocios y proyectos que est\u00e1n empezando.',
      cta: 'Visitar sitio web',
      newTab: '(se abre en otra pesta\u00f1a)',
      close: 'Cerrar promoci\u00f3n',
    },
    en: {
      label: 'Promotion',
      title: 'Your website, at a student price',
      body: 'Modern websites for businesses and projects that are just getting started.',
      cta: 'Visit website',
      newTab: '(opens in a new tab)',
      close: 'Close promotion',
    },
  };

  const CSS = `
:host{all:initial!important;position:fixed!important;z-index:2147483000!important;bottom:calc(16px + env(safe-area-inset-bottom,0px))!important;width:min(350px,calc(100vw - 32px))!important}
:host([data-position=bottom-right]){right:calc(16px + env(safe-area-inset-right,0px))!important}
:host([data-position=bottom-left]){left:calc(16px + env(safe-area-inset-left,0px))!important}
*{box-sizing:border-box}
.card{position:relative;padding:18px;border-radius:20px;border:1px solid var(--edge);overflow:hidden;background:var(--bg);color:var(--ink);box-shadow:0 18px 44px -12px rgba(10,14,60,.5);font:400 15px/1.45 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left;animation:in .45s cubic-bezier(.2,.8,.2,1)}
.card.out{opacity:0;transform:translateY(16px);transition:opacity .3s,transform .3s}
@keyframes in{from{opacity:0;transform:translateY(24px)}}
.white{--bg:#fff;--ink:#121429;--mute:#50536e;--edge:#dfe2f5;--tile:#e9ecff;--btn:#2b44ff;--btn-ink:#fff;--bar:#ff5a4e}
.black{--bg:#0a0a0c;--ink:#fff;--mute:#c3c4cf;--edge:#34343c;--tile:#fff;--btn:#ffd23f;--btn-ink:#121429;--bar:#ffd23f}
.glass{--bg:rgba(255,255,255,.5);--ink:#0d0f1f;--mute:#0d0f1f;--edge:rgba(255,255,255,.75);--tile:rgba(255,255,255,.6);--btn:#121429;--btn-ink:#fff;--bar:#121429;-webkit-backdrop-filter:blur(18px) saturate(1.7);backdrop-filter:blur(18px) saturate(1.7)}
.glass.dark{--bg:rgba(22,25,48,.66);--ink:#fff;--mute:#e6e7f5;--edge:rgba(255,255,255,.28);--tile:rgba(255,255,255,.9);--btn:#fff;--btn-ink:#121429;--bar:#fff}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.glass{--bg:rgba(255,255,255,.95)}.glass.dark{--bg:rgba(22,25,48,.95)}}
.top{display:flex;gap:14px;align-items:center;padding-right:34px}
.logo{flex:none;width:68px;height:68px}
.logo img{display:block;width:68px;height:68px}
p{margin:0}
.title{font:600 15px/1.3 "Lienzo Unbounded",Inter,system-ui,sans-serif}
.body{margin:12px 0 14px;color:var(--mute)}
.cta{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 16px;border-radius:99px;background:var(--btn);color:var(--btn-ink);font-weight:700;text-decoration:none}
.cta:hover{filter:brightness(.92)}
.close{position:absolute;top:6px;right:6px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}
.close:hover{background:rgba(128,128,150,.22)}
:focus-visible{outline:3px solid #ff5a4e;outline-offset:2px}
.close:focus-visible{outline-offset:-5px}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--bar);transform-origin:0 50%;animation:run linear forwards}
.paused .bar{animation-play-state:paused}
@keyframes run{to{transform:scaleX(0)}}
@media(prefers-reduced-motion:reduce){.card{animation:none}.card.out{transition:none}.bar{display:none}}
@media print{:host{display:none!important}}`;

  function defaultSite() {
    const folder = location.pathname.split('/')[1];
    return location.hostname.endsWith('.github.io') && folder ? folder : location.hostname;
  }

  function pickLang() {
    if (config.lang !== 'auto') return config.lang;
    const lang = document.documentElement.lang || navigator.language || 'es';
    return /^en\b/i.test(lang) ? 'en' : 'es';
  }

  // Busca el primer fondo opaco de la página para saber si es oscura.
  function pageIsDark() {
    for (const el of [document.body, document.documentElement]) {
      const [r, g, b, a = 1] = (getComputedStyle(el).backgroundColor.match(/^rgba?\((.+)\)$/)?.[1] || '0,0,0,0')
        .split(/[\s,/]+/).map(Number);
      if (a > 0.5) return 0.299 * r + 0.587 * g + 0.114 * b < 128;
    }
    const scheme = getComputedStyle(document.documentElement).colorScheme;
    return scheme.includes('dark') &&
      (!scheme.includes('light') || matchMedia('(prefers-color-scheme: dark)').matches);
  }

  // Temporizador que conserva el tiempo restante al pausarse.
  function createTimer(duration, done) {
    let left = duration, started = 0, id = 0;
    return {
      run() {
        if (id) return;
        started = performance.now();
        id = setTimeout(done, left);
      },
      pause() {
        if (!id) return;
        clearTimeout(id);
        id = 0;
        left = Math.max(0, left - (performance.now() - started));
      },
    };
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function icon(path) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const line = document.createElementNS(ns, 'path');
    line.setAttribute('d', path);
    svg.append(line);
    return svg;
  }

  function addStyles(root) {
    // Las hojas construidas funcionan aunque la CSP prohíba estilos en línea.
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
      root.adoptedStyleSheets = [sheet];
    } catch {
      root.append(el('style', '', CSS));
    }
  }

  function loadFont() {
    // Si la CSP del sitio la bloquea, queda la tipografía del sistema.
    const url = new URL('../fonts/unbounded-latin-600-normal.woff2', script.src);
    new FontFace('Lienzo Unbounded', `url("${url}")`, { weight: '600' })
      .load().then(font => document.fonts.add(font)).catch(() => {});
  }

  // Si la API falla o la CSP la bloquea, el widget sigue igual.
  function send(event) {
    fetch(`${API}/v1/event`, {
      method: 'POST',
      mode: 'no-cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      keepalive: true,
      body: JSON.stringify(event),
    }).catch(() => {});
  }

  function show() {
    const lang = pickLang();
    const text = TEXT[lang];
    const dark = config.theme === 'glass' &&
      (config.tone === 'dark' || (config.tone === 'auto' && pageIsDark()));

    const host = el('lienzo-widget');
    host.dataset.position = config.position;
    const root = host.attachShadow({ mode: 'open' });
    addStyles(root);

    const card = el('aside', `card ${config.theme}${dark ? ' dark' : ''}`);
    card.lang = lang;
    card.setAttribute('aria-label', text.label);

    const logo = el('div', 'logo');
    const img = el('img');
    img.alt = '';
    img.addEventListener('error', () => logo.remove());
    img.src = new URL('../img/favicon.svg?v=2', script.src);
    logo.append(img);
    const top = el('div', 'top');
    top.append(logo, el('p', 'title', text.title));

    const cta = el('a', 'cta', text.cta);
    const url = new URL(DESTINATION);
    url.searchParams.set('ref', config.site);
    cta.href = url;
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.append(icon('M7 17L17 7M8 7h9v9'), el('span', 'sr', text.newTab));

    const close = el('button', 'close');
    close.type = 'button';
    close.setAttribute('aria-label', text.close);
    close.append(icon('M6 6l12 12M18 6L6 18'));

    const bar = el('div', 'bar');
    bar.style.animationDuration = `${config.duration}ms`;

    card.append(top, el('p', 'body', text.body), cta, close, bar);
    root.append(card);

    const emit = type => {
      const detail = { type, site: config.site, theme: config.theme, lang };
      document.dispatchEvent(new CustomEvent('lienzo-widget', { detail }));
      send({ widget: 'promo', ...detail });
    };

    let hover = false, focus = false, finished = false, previousFocus = null;
    const timer = createTimer(config.duration, () => finish('timeout'));

    function update() {
      if (finished) return;
      const paused = hover || focus || document.hidden;
      card.classList.toggle('paused', paused);
      paused ? timer.pause() : timer.run();
    }

    function finish(type) {
      if (finished) return;
      finished = true;
      timer.pause();
      document.removeEventListener('visibilitychange', update);
      emit(type);
      if (type === 'close' && previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
      card.classList.add('out');
      setTimeout(() => host.remove(), 320);
    }

    // En pantallas táctiles no hay cursor que salga, así que no se pausa.
    card.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hover = true; update(); } });
    card.addEventListener('pointerleave', () => { hover = false; update(); });
    host.addEventListener('focusin', e => { previousFocus = e.relatedTarget || previousFocus; focus = true; update(); });
    host.addEventListener('focusout', () => { focus = false; update(); });
    document.addEventListener('visibilitychange', update);
    close.addEventListener('click', () => finish('close'));
    cta.addEventListener('click', () => finish('click'));

    document.body.append(host);
    emit('shown');
    update();
  }

  loadFont();
  const wait = createTimer(config.delay, () => {
    document.removeEventListener('visibilitychange', tick);
    show();
  });
  function tick() { document.hidden ? wait.pause() : wait.run(); }
  document.addEventListener('visibilitychange', tick);
  tick();
})();
