/* Widgets de Lienzo Web: promoción y, si el sitio lo pide, opiniones.
   Uso: <script src="https://gerardohmx.github.io/lienzo-web/widget/v1.js" data-theme="glass" defer></script>
   Opciones (todas opcionales):
     data-theme     white | black | glass          (glass)
     data-tone      auto | light | dark            (auto; solo afecta a glass)
     data-lang      auto | es | en                 (auto: idioma de la página)
     data-position  bottom-right | bottom-left | top-right | top-left   (bottom-right)
     data-when      selector CSS: solo se muestra mientras algo de la página lo cumpla
     data-delay     ms antes de aparecer           (5000)
     data-duration  ms visible                     (15000)
     data-site      nombre del sitio               (se deduce de la URL)
     data-feedback  off | on | auto | manual       (off)
                    on: botón «Opinar». auto: además se abre solo tras la promoción.
                    auto recuerda en localStorage hasta cuándo no volver a abrirse;
                    on no guarda nada en el navegador.
                    manual: sin botón flotante; el sitio pone el suyo y abre el formulario con
                    document.dispatchEvent(new Event('lienzo-opinar')). Cuando está listo,
                    <html> tiene el atributo data-lienzo-opinar.
   Para no tapar barras fijas, el sitio puede dar en su CSS --lienzo-abajo y --lienzo-arriba
   (px que se suman al margen).
   Emite en document el evento «lienzo-widget» con detail {type, site, theme, lang};
   type: shown | click | close | timeout. También lo envía a la API de estadísticas,
   que solo guarda totales diarios. */
(() => {
  'use strict';

  const script = document.currentScript;
  if (!script || window.__lienzoWidget) return;
  window.__lienzoWidget = true;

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
    position: oneOf(data.position, ['bottom-right', 'bottom-left', 'top-right', 'top-left']),
    delay: ms(data.delay, 5000),
    duration: ms(data.duration, 15000),
    site: data.site || defaultSite(),
    feedback: oneOf(data.feedback, ['off', 'on', 'auto', 'manual']),
    when: data.when || '',
  };

  // Posibles datos de salud o de menores: solo nota, sin comentario. La API también lo exige.
  const RATING_ONLY = ['MedTime', 'TorneoEscolar', 'cepillado-familia.web.app'].includes(config.site);
  const AUTO_DELAY = 20000;
  const DAY = 86400000;

  // Tildes escapadas: así se leen bien aunque el sitio no declare UTF-8.
  const TEXT = {
    es: {
      label: 'Promoci\u00f3n',
      title: 'Tu web, a precio de estudiante',
      body: 'Webs modernas para negocios y proyectos que est\u00e1n empezando.',
      cta: 'Visitar sitio web',
      newTab: '(se abre en otra pesta\u00f1a)',
      close: 'Cerrar promoci\u00f3n',
      feedback: {
        open: 'Opinar',
        close: 'Cerrar opini\u00f3n',
        question: '\u00bfQu\u00e9 te parece esta p\u00e1gina?',
        ratings: ['Muy mal', 'Mal', 'Regular', 'Bien', 'Muy bien'],
        saving: 'Guardando\u2026',
        saved: 'Nota guardada. \u00bfQuieres contar algo m\u00e1s?',
        failed: 'No se pudo guardar.',
        failedText: 'No se pudo enviar. Tu texto sigue aqu\u00ed.',
        category: 'Tipo de opini\u00f3n',
        categories: { opinion: 'Opini\u00f3n', suggestion: 'Sugerencia', problem: 'Problema', feature: 'Nueva funci\u00f3n' },
        comment: 'Comentario (opcional)',
        note: 'No escribas nombres, datos de contacto ni datos de salud.',
        privacy: 'Privacidad',
        send: 'Enviar opini\u00f3n',
        retry: 'Volver a intentar',
        thanks: '\u00a1Gracias por opinar!',
        thanksBody: 'Tu opini\u00f3n ayuda a mejorar la p\u00e1gina.',
      },
    },
    en: {
      label: 'Promotion',
      title: 'Your website, at a student price',
      body: 'Modern websites for businesses and projects that are just getting started.',
      cta: 'Visit website',
      newTab: '(opens in a new tab)',
      close: 'Close promotion',
      feedback: {
        open: 'Feedback',
        close: 'Close feedback',
        question: 'What do you think of this page?',
        ratings: ['Very bad', 'Bad', 'Okay', 'Good', 'Very good'],
        saving: 'Saving\u2026',
        saved: 'Rating saved. Anything else to add?',
        failed: 'It could not be saved.',
        failedText: 'It could not be sent. Your text is still here.',
        category: 'Type of feedback',
        categories: { opinion: 'Opinion', suggestion: 'Suggestion', problem: 'Problem', feature: 'New feature' },
        comment: 'Comment (optional)',
        note: 'Please leave out names, contact details and health data.',
        privacy: 'Privacy',
        send: 'Send feedback',
        retry: 'Try again',
        thanks: 'Thanks for your feedback!',
        thanksBody: 'It helps make this page better.',
      },
    },
  };

  const CSS = `
:host{all:initial!important;position:fixed!important;z-index:2147483000!important;width:min(350px,calc(100vw - 32px))!important}
:host([data-position^=bottom]){bottom:calc(16px + var(--lienzo-abajo,0px) + env(safe-area-inset-bottom,0px))!important}
:host([data-position^=top]){top:calc(16px + var(--lienzo-arriba,0px) + env(safe-area-inset-top,0px))!important}
:host([data-away]){visibility:hidden!important}
:host([data-position$=right]){right:calc(16px + env(safe-area-inset-right,0px))!important}
:host([data-position$=left]){left:calc(16px + env(safe-area-inset-left,0px))!important}
*{box-sizing:border-box}
.card{position:relative;padding:18px;border-radius:20px;border:1px solid var(--edge);overflow:hidden;background:var(--bg);color:var(--ink);box-shadow:0 18px 44px -12px rgba(10,14,60,.5);font:400 15px/1.45 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left;animation:in .45s cubic-bezier(.2,.8,.2,1)}
.card.out{opacity:0;transform:translateY(16px);transition:opacity .3s,transform .3s}
@keyframes in{from{opacity:0;transform:translateY(24px)}}
.white{--bg:#fff;--ink:#121429;--mute:#50536e;--edge:#dfe2f5;--tile:#e9ecff;--btn:#2b44ff;--btn-ink:#fff;--bar:#ff5a4e;--field:#fff;--line:#8086b0}
.black{--bg:#0a0a0c;--ink:#fff;--mute:#c3c4cf;--edge:#34343c;--tile:#fff;--btn:#ffd23f;--btn-ink:#121429;--bar:#ffd23f;--field:#17171b;--line:#7c7d8c}
.glass{--bg:rgba(255,255,255,.5);--ink:#0d0f1f;--mute:#0d0f1f;--edge:rgba(255,255,255,.75);--tile:rgba(255,255,255,.6);--btn:#121429;--btn-ink:#fff;--bar:#121429;--field:rgba(255,255,255,.7);--line:#4a4d66;-webkit-backdrop-filter:blur(18px) saturate(1.7);backdrop-filter:blur(18px) saturate(1.7)}
.glass.dark{--bg:rgba(22,25,48,.66);--ink:#fff;--mute:#e6e7f5;--edge:rgba(255,255,255,.28);--tile:rgba(255,255,255,.9);--btn:#fff;--btn-ink:#121429;--bar:#fff;--field:rgba(10,12,30,.55);--line:#b9bbd0}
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

  const FEEDBACK_CSS = `
:host{z-index:2147482999!important;pointer-events:none!important}
:host([data-hidden]){display:none!important}
.open,.card{pointer-events:auto}
[hidden]{display:none!important}
:host([data-position$=right]) .open{margin-left:auto}
.open{display:flex;align-items:center;gap:8px;min-height:48px;padding:0 18px;border-radius:99px;border:1px solid var(--edge);background:var(--bg);color:var(--ink);box-shadow:0 10px 28px -10px rgba(10,14,60,.55);font:700 15px Inter,system-ui,sans-serif;cursor:pointer}
.form,.more{display:grid;gap:14px}
.card.glass{--bg:rgba(255,255,255,.66)}
.card.glass.dark{--bg:rgba(22,25,48,.78)}
.card{max-height:calc(100vh - 32px - var(--lienzo-abajo,0px));max-height:calc(100dvh - 32px - var(--lienzo-abajo,0px));overflow:auto}
.title{padding-right:36px}
.faces{display:flex;gap:6px}
.faces button{flex:1;display:grid;place-items:center;height:52px;padding:0;border-radius:14px}
.faces svg{width:30px;height:30px;stroke-width:1.8}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips button{min-height:44px;padding:0 14px;border-radius:99px;font:600 14px Inter,system-ui,sans-serif}
.faces button,.chips button{border:1px solid var(--line);background:var(--field);color:var(--ink);cursor:pointer}
.faces [aria-pressed=true],.chips [aria-pressed=true]{border-color:var(--btn);background:var(--btn);color:var(--btn-ink)}
label{display:grid;gap:6px;font-size:14px;font-weight:600}
textarea{width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--field);color:var(--ink);font:400 16px/1.4 Inter,system-ui,sans-serif;resize:none}
.note{font-size:13px;line-height:1.4;color:var(--mute)}
.note a{color:inherit}
.status{font-size:14px;font-weight:600}
.status:empty{display:none}
button.cta{width:100%;border:0;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}
.cta:disabled{opacity:.7;cursor:default}
.thanks{display:grid;grid-template-columns:44px 1fr;gap:4px 14px;padding-right:36px}
.check{grid-row:span 2;align-self:center;display:grid;place-items:center;height:44px;border-radius:50%;background:var(--btn);color:var(--btn-ink)}
.check svg{width:24px;height:24px}
.thanks p:last-child{font-size:14px;font-weight:400;color:var(--mute)}
.thanks .title{padding:0}`;

  function defaultSite() {
    const folder = location.pathname.split('/')[1];
    return location.hostname.endsWith('.github.io') && folder ? folder : location.hostname.replace(/^www\./, '');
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

  // Avisa cuando cambia si se puede mostrar: pestaña visible y, con data-when, la pantalla indicada.
  const inPlace = () => {
    if (!config.when) return true;
    try { return Boolean(document.querySelector(config.when)); } catch { return false; }
  };
  const watchers = new Set();
  let place = inPlace();
  document.addEventListener('visibilitychange', () => watchers.forEach(run => run()));
  if (config.when) {
    new MutationObserver(() => {
      if (place === (place = inPlace())) return;
      watchers.forEach(run => run());
    }).observe(document.documentElement, { attributes: true, childList: true, subtree: true });
  }
  const canShow = () => place && !document.hidden;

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

  function button(className, text) {
    const node = el('button', className, text);
    node.type = 'button';
    return node;
  }

  function icon(...paths) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    for (const d of paths) {
      const line = document.createElementNS(ns, 'path');
      line.setAttribute('d', d);
      svg.append(line);
    }
    return svg;
  }

  function addStyles(root, css) {
    // Las hojas construidas funcionan aunque la CSP prohíba estilos en línea.
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
      root.adoptedStyleSheets = [sheet];
    } catch {
      root.append(el('style', '', css));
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

  function themeClass() {
    const dark = config.theme === 'glass' &&
      (config.tone === 'dark' || (config.tone === 'auto' && pageIsDark()));
    return config.theme + (dark ? ' dark' : '');
  }

  function showPromo(done) {
    const lang = pickLang();
    const text = TEXT[lang];

    const host = el('lienzo-widget');
    host.dataset.position = config.position;
    const root = host.attachShadow({ mode: 'open' });
    addStyles(root, CSS);

    const card = el('aside', `card ${themeClass()}`);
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

    const close = button('close');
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
      const paused = hover || focus || !canShow();
      host.toggleAttribute('data-away', !place);
      card.classList.toggle('paused', paused);
      paused ? timer.pause() : timer.run();
    }

    function finish(type) {
      if (finished) return;
      finished = true;
      timer.pause();
      watchers.delete(update);
      if (type) emit(type);
      if (type === 'close' && previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
      card.classList.add('out');
      setTimeout(() => host.remove(), 320);
      done(type);
    }

    // En pantallas táctiles no hay cursor que salga, así que no se pausa.
    card.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hover = true; update(); } });
    card.addEventListener('pointerleave', () => { hover = false; update(); });
    host.addEventListener('focusin', e => { previousFocus = e.relatedTarget || previousFocus; focus = true; update(); });
    host.addEventListener('focusout', () => { focus = false; update(); });
    watchers.add(update);
    close.addEventListener('click', () => finish('close'));
    cta.addEventListener('click', () => finish('click'));

    document.body.append(host);
    emit('shown');
    update();
    return () => finish();
  }

  const FACES = [
    ['M7.6 8l2.4 1.6M16.4 8L14 9.6M9 11v.4M15 11v.4', 'M8 16.8c1.4-2.4 6.6-2.4 8 0'],
    ['M8.6 9.2v.6M15.4 9.2v.6', 'M8.5 16.2c1.5-1.2 5.5-1.2 7 0'],
    ['M8.6 9.2v.6M15.4 9.2v.6', 'M8.5 15.5h7'],
    ['M8.6 9.2v.6M15.4 9.2v.6', 'M8.5 14.8c1.5 1.4 5.5 1.4 7 0'],
    ['M8.6 9.2v.6M15.4 9.2v.6', 'M7.5 13.8c1 4.2 8 4.2 9 0z'],
  ];
  const CIRCLE = 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z';

  function newId() {
    if (crypto.randomUUID) return crypto.randomUUID();
    // Sin HTTPS no existe randomUUID.
    const hex = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    return hex.replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-');
  }

  // Solo se usa con data-feedback="auto". Si el navegador lo bloquea, no se abre solo.
  const memory = {
    key: `lienzo-opinar:${config.site}`,
    canOpen() {
      try { return Date.now() > Number(localStorage.getItem(this.key)); } catch { return false; }
    },
    wait(days) {
      if (config.feedback !== 'auto') return;
      try { localStorage.setItem(this.key, String(Date.now() + days * DAY)); } catch { /* sin almacenamiento */ }
    },
  };

  function createFeedback(onOpen) {
    const lang = pickLang();
    const text = TEXT[lang].feedback;
    const host = el('lienzo-opinar');
    host.dataset.position = config.position.endsWith('right') ? 'bottom-left' : 'bottom-right';
    const manual = config.feedback === 'manual';
    const root = host.attachShadow({ mode: 'open' });
    addStyles(root, CSS + FEEDBACK_CSS);

    const open = button(`open ${themeClass()}`, '');
    open.lang = lang;
    open.append(icon('M4 5h16v11H9l-5 4z'), text.open);
    if (!manual) root.append(open);

    let card = null, thanksTimer = 0, opener = null;

    function hide() {
      if (!card) return;
      clearTimeout(thanksTimer);
      const hadFocus = root.activeElement;
      card.hidden = true;
      open.hidden = false;
      if (hadFocus) (manual ? opener : open)?.focus({ preventScroll: true });
    }

    function build() {
      // La nota se guarda al elegir la cara; el comentario completa la misma opinión.
      const answer = { id: newId(), site: config.site, lang, path: location.pathname.slice(0, 200) };
      let category = 'opinion', queue = Promise.resolve(), turn = 0, sent = false;

      const box = el('aside', `card ${themeClass()}`);
      box.lang = lang;
      box.setAttribute('aria-label', text.open);
      const form = el('div', 'form');
      const status = el('div', 'status');
      status.setAttribute('role', 'status');
      const close = button('close');
      close.setAttribute('aria-label', text.close);
      close.append(icon('M6 6l12 12M18 6L6 18'));

      // De uno en uno y en orden, para que la última nota elegida sea la que queda.
      function save(extra) {
        const body = JSON.stringify({ ...answer, ...extra });
        const request = queue.then(() => fetch(`${API}/v1/feedback`, {
          method: 'POST',
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          keepalive: true,
          signal: AbortSignal.timeout(10000),
          body,
        })).then(response => response.ok, () => false);
        queue = request;
        return request;
      }

      function choices(className, label, items, pick) {
        const group = el('div', className);
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', label);
        for (const [value, node] of items) {
          node.setAttribute('aria-pressed', 'false');
          node.addEventListener('click', () => {
            for (const other of group.children) other.setAttribute('aria-pressed', String(other === node));
            pick(value);
          });
          group.append(node);
        }
        return group;
      }

      function thanks() {
        sent = true;
        memory.wait(30);
        const hadFocus = root.activeElement;
        const message = el('div', 'thanks');
        const check = el('span', 'check');
        check.append(icon('M5 12.5l4.5 4.5L19 7.5'));
        message.append(check, el('p', 'title', text.thanks), el('p', '', text.thanksBody));
        status.replaceChildren(message);
        form.replaceChildren(status);
        if (hadFocus) close.focus({ preventScroll: true });
        thanksTimer = setTimeout(hide, 6000);
      }

      const faces = choices('faces', text.question, FACES.map((paths, i) => {
        const face = button();
        face.setAttribute('aria-label', text.ratings[i]);
        face.title = text.ratings[i];
        face.append(icon(CIRCLE, ...paths));
        return [i + 1, face];
      }), rate);

      const more = el('div', 'more');
      const comment = el('textarea');
      const retry = button('cta', text.retry);
      retry.hidden = true;
      retry.addEventListener('click', () => rate(answer.rating));

      async function rate(value) {
        answer.rating = value;
        const mine = ++turn;
        if (!RATING_ONLY) more.hidden = false;
        retry.hidden = true;
        status.textContent = text.saving;
        const ok = await save();
        if (mine !== turn || sent) return;
        if (ok) memory.wait(30);
        if (ok && RATING_ONLY) return thanks();
        status.textContent = ok ? text.saved : text.failed;
        retry.hidden = ok || !RATING_ONLY;
      }

      form.append(el('p', 'title', text.question), faces, status);
      if (RATING_ONLY) {
        form.append(retry);
      } else {
        const chips = choices('chips', text.category,
          Object.entries(text.categories).map(([value, name]) => [value, button('', name)]),
          value => { category = value; });
        chips.firstChild.setAttribute('aria-pressed', 'true');
        comment.rows = 3;
        comment.maxLength = 1000;
        const label = el('label', '', text.comment);
        label.append(comment);
        const note = el('p', 'note', `${text.note} `);
        const privacy = el('a', '', text.privacy);
        privacy.href = new URL('privacidad.html', DESTINATION);
        privacy.target = '_blank';
        privacy.rel = 'noopener';
        privacy.append(el('span', 'sr', ` ${TEXT[lang].newTab}`));
        note.append(privacy);
        const submit = button('cta', text.send);
        submit.addEventListener('click', async () => {
          turn++;
          submit.disabled = true;
          const ok = await save({ category, comment: comment.value });
          submit.disabled = false;
          if (ok) return thanks();
          status.textContent = text.failedText;
          submit.textContent = text.retry;
          submit.focus({ preventScroll: true });
        });
        more.hidden = true;
        more.append(chips, label, note, submit);
        form.append(more);
      }

      close.addEventListener('click', () => {
        if (!sent && !answer.rating) memory.wait(7);
        hide();
      });
      box.append(form, close);
      box.isSent = () => sent;
      return box;
    }

    function show(byHand) {
      if (card?.isSent()) { card.remove(); card = null; }
      if (!card) { card = build(); root.append(card); }
      card.hidden = false;
      open.hidden = true;
      if (byHand) {
        opener = document.activeElement;
        onOpen();
        card.querySelector('.faces button').focus({ preventScroll: true });
      }
    }

    open.addEventListener('click', () => show(true));
    // Escape cierra; lo que se teclea aquí no llega a los atajos de la página.
    for (const type of ['keydown', 'keyup', 'keypress']) {
      host.addEventListener(type, e => {
        e.stopPropagation();
        if (type === 'keydown' && e.key === 'Escape') card?.querySelector('.close').click();
      });
    }
    const update = () => host.toggleAttribute('data-away', !place);
    watchers.add(update);
    update();
    document.body.append(host);
    if (manual) {
      document.addEventListener('lienzo-opinar', () => show(true));
      document.documentElement.setAttribute('data-lienzo-opinar', '');
    }
    return { show, hideButton: value => { if (!manual) host.toggleAttribute('data-hidden', value); } };
  }

  // Espera un tiempo mientras se pueda mostrar.
  function visibleDelay(duration, done) {
    const timer = createTimer(duration, () => { stop(); done(); });
    const update = () => (canShow() ? timer.run() : timer.pause());
    function stop() {
      timer.pause();
      watchers.delete(update);
    }
    watchers.add(update);
    update();
    return stop;
  }

  function start() {
    let cancelPromo = () => {}, cancelAuto = () => {}, usedByHand = false;
    const feedback = config.feedback === 'off' ? null : createFeedback(() => {
      usedByHand = true;
      cancelPromo();
      cancelAuto();
    });

    function autoOpen() {
      if (config.feedback !== 'auto' || usedByHand || !memory.canOpen()) return;
      cancelAuto = visibleDelay(AUTO_DELAY, () => feedback.show(false));
    }

    // En una app instalada no se muestra publicidad.
    if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return autoOpen();

    cancelPromo = visibleDelay(config.delay, () => {
      // En pantallas estrechas la tarjeta taparía el botón «Opinar».
      feedback?.hideButton(innerWidth < 760);
      const remove = showPromo(type => {
        feedback?.hideButton(false);
        if (type && type !== 'click') autoOpen();
      });
      // Con el botón propio del sitio se puede opinar con la promoción a la vista: se retira.
      if (config.feedback === 'manual') cancelPromo = remove;
    });
  }

  loadFont();
  start();
})();
