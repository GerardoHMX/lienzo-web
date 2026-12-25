/* Modo noche e idioma (es/en), compartido por todas las páginas.
   Se carga en <head> sin defer para fijar tema e idioma antes de pintar.
   El español está escrito en el HTML; el inglés vive en i18n-en.js (window.LW_EN),
   indexado por el texto original en español. */
(() => {
  const d = document.documentElement;
  const TK = 'lw-theme', LK = 'lw-lang';
  const get = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
  const put = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };

  /* ---------- tema ---------- */
  const qt = new URLSearchParams(location.search).get('theme');
  if (qt === 'light' || qt === 'dark') put(TK, qt);
  const saved = qt || get(TK);
  if (saved === 'light' || saved === 'dark') d.dataset.theme = saved;
  const sysDark = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => d.dataset.theme ? d.dataset.theme === 'dark' : sysDark.matches;

  /* ---------- idioma ---------- */
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'es' || q === 'en') put(LK, q);
  const pref = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
  let lang = q || get(LK) || (/^en\b/i.test(pref) ? 'en' : 'es');
  if (lang !== 'en') lang = 'es';
  d.lang = lang;
  if (lang === 'en') {
    d.classList.add('i18n-wait');
    const s = document.createElement('style');
    s.textContent = '.i18n-wait body{visibility:hidden}';
    document.head.append(s);
    setTimeout(() => d.classList.remove('i18n-wait'), 3000); // por si algo falla
  }

  const norm = s => s.replace(/\s+/g, ' ').trim();
  let EN = null, REV = null;
  const dict = () => {
    if (!EN) {
      if (!window.LW_EN) return {};
      EN = window.LW_EN;
      REV = {};
      for (const k in EN) REV[norm(EN[k])] = k;
    }
    return EN;
  };
  const SKIP = /^[\s\d.,:;–\-+%€×·*()/]*$/;
  const missing = new Set();
  const t = s => {
    if (lang === 'es') return s;
    const k = norm(s);
    if (!k || SKIP.test(k)) return s;
    const v = dict()[k];
    if (v == null) { missing.add(k); return s }
    const m = s.match(/^(\s*)[\s\S]*?(\s*)$/);
    return m[1] + v + m[2];
  };
  /* original en español de un texto que puede estar ya en inglés */
  const toEs = s => { dict(); if (!REV) return s; const k = norm(s); return REV[k] != null && EN[k] == null ? s.replace(k, REV[k]) : s };

  const origText = new WeakMap(), lastText = new WeakMap(), origAttr = new WeakMap();
  const ATTRS = ['aria-label', 'placeholder', 'alt', 'title', 'label'];
  let origTitle = null;

  const apply = () => {
    d.lang = lang;
    document.querySelectorAll('option:not([value])').forEach(o => { o.value = o.textContent });
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        const p = n.parentElement;
        if (!p || p.closest('script,style,[data-i18n-skip]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    for (let n; (n = w.nextNode());) {
      if (!origText.has(n) || lastText.get(n) !== n.data) origText.set(n, toEs(n.data));
      const v = t(origText.get(n));
      if (n.data !== v) n.data = v;
      lastText.set(n, n.data);
    }
    document.querySelectorAll(ATTRS.map(a => `[${a}]`).join(',')).forEach(el => {
      if (el.closest('[data-i18n-skip]')) return;
      let o = origAttr.get(el);
      if (!o) { o = {}; origAttr.set(el, o) }
      for (const a of ATTRS) {
        if (!el.hasAttribute(a)) continue;
        if (!(a in o)) o[a] = toEs(el.getAttribute(a));
        el.setAttribute(a, t(o[a]));
      }
    });
    if (origTitle == null) origTitle = toEs(document.title);
    document.title = t(origTitle);
    syncControls();
    syncWa();
    d.classList.remove('i18n-wait');
    if (/[?&]i18n-dump\b/.test(location.search)) {
      const pre = document.createElement('script');
      pre.type = 'application/json'; pre.id = 'i18n-missing';
      pre.textContent = JSON.stringify([...missing]);
      document.body.append(pre);
    }
  };

  /* ---------- botones ---------- */
  const syncControls = () => {
    const dark = isDark();
    document.querySelectorAll('[data-act=theme]').forEach(b => {
      b.dataset.mode = dark ? 'dark' : 'light';
      b.setAttribute('aria-label', t(dark ? 'Activar modo día' : 'Activar modo noche'));
      b.title = b.getAttribute('aria-label');
    });
    document.querySelectorAll('[data-act=lang]').forEach(b => {
      b.textContent = lang === 'es' ? 'EN' : 'ES';
      b.setAttribute('aria-label', lang === 'es' ? 'View this site in English' : 'Ver la web en español');
      b.title = b.getAttribute('aria-label');
      b.lang = lang === 'es' ? 'en' : 'es';
    });
  };
  const listeners = [];
  const setLang = l => {
    if (l === lang) return;
    lang = l; put(LK, l);
    missing.clear();
    apply();
    listeners.forEach(fn => fn(lang));
  };
  const setTheme = th => { d.dataset.theme = th; put(TK, th); syncControls() };

  /* ---------- compartir ----------
     Usa el menú nativo del teléfono (navigator.share) si existe; si no, un menú propio.
     Los enlaces a redes solo se abren al pulsarlos: al cargar la página no se contacta con nadie. */
  const T = (es, en) => lang === 'en' ? en : es;
  // WhatsApp y las redes guardan la vista previa de cada dirección: sube este número si cambia la imagen o el texto.
  const PREVIEW = '3';
  const siteUrl = () => {
    const u = new URL('./', location.href);
    if (lang === 'en') u.searchParams.set('lang', 'en');
    u.searchParams.set('v', PREVIEW);
    return u.href;
  };
  const shareData = btn => {
    const sel = btn.dataset.shareText, el = sel && document.querySelector(sel);
    return {
      title: t('Tu web a precio de estudiante'),
      text: el ? el.textContent.trim() : T('Webs modernas a precio de estudiante, hechas por un estudiante de informática.', 'Modern websites at student prices, built by a computer science student.'),
      url: siteUrl()
    };
  };
  let menu = null;
  const closeMenu = () => { if (menu) { menu.remove(); menu = null } };
  const copy = async (txt, btn) => {
    try { await navigator.clipboard.writeText(txt); btn.textContent = T('¡Enlace copiado!', 'Link copied!') }
    catch (e) { prompt(T('Copia el enlace:', 'Copy the link:'), txt) }
  };
  const openMenu = (btn, d) => {
    closeMenu();
    const e = encodeURIComponent, msg = d.text + ' ' + d.url;
    const items = [
      ['WhatsApp', 'https://wa.me/?text=' + e(msg)],
      [T('Correo', 'Email'), 'mailto:?subject=' + e(d.title) + '&body=' + e(msg)]
    ];
    menu = document.createElement('div');
    menu.className = 'shm'; menu.setAttribute('role', 'menu'); menu.dataset.i18nSkip = '';
    menu.innerHTML = items.map(([n, h]) => `<a role="menuitem" href="${h}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('') +
      `<button type="button" role="menuitem">${T('Copiar enlace', 'Copy link')}</button>`;
    menu.querySelector('button').addEventListener('click', ev => { ev.stopPropagation(); copy(d.url, ev.currentTarget) });
    menu.addEventListener('click', ev => { if (ev.target.closest('a')) setTimeout(closeMenu, 0) });
    document.body.append(menu);
    const r = btn.getBoundingClientRect(), mw = menu.offsetWidth, mh = menu.offsetHeight;
    const left = Math.min(Math.max(8, r.right - mw), innerWidth - mw - 8);
    const top = r.bottom + 8 + mh > innerHeight && r.top - 8 - mh > 0 ? r.top - 8 - mh : r.bottom + 8;
    menu.style.left = left + 'px'; menu.style.top = top + 'px';
    menu.querySelector('a').focus();
  };
  const share = async btn => {
    const d = shareData(btn);
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share(d) } catch (e) { if (e.name !== 'AbortError') openMenu(btn, d) }
    } else openMenu(btn, d);
  };
  /* ---------- contacto directo ----------
     Los enlaces con data-wa están ocultos en el HTML: aquí reciben el número y el mensaje en el idioma de la página. */
  const WHATSAPP = '34685855243';
  // Mensaje según el valor de data-wa; sin valor, el general.
  const MENSAJES = {
    '': ['Hola, he visto tu web y quiero preguntarte por una página para ', "Hi, I've seen your website and I'd like to ask about a site for "],
    negocio: ['Hola, quiero una web para mi negocio. Me dedico a ', "Hi, I'd like a website for my business. What I do is "],
    renovar: ['Hola, quiero renovar la web que tengo. La dirección es ', "Hi, I'd like to redesign my current website. The address is "],
    duda: ['Hola, tengo una duda: ', 'Hi, I have a question: ']
  };
  const waUrl = (tema = '') => `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(T(...MENSAJES[tema]));
  const syncWa = () => document.querySelectorAll('[data-wa]').forEach(a => { a.href = waUrl(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.hidden = false });

  // El botón flotante sobra mientras se ve otro bloque con WhatsApp, y en el pie taparía los enlaces.
  document.addEventListener('DOMContentLoaded', () => {
    const fijo = document.querySelector('.wa'), vistos = new Set();
    if (!fijo) return;
    const waIo = new IntersectionObserver(es => {
      es.forEach(e => vistos[e.isIntersecting ? 'add' : 'delete'](e.target));
      fijo.style.visibility = vistos.size ? 'hidden' : '';
      // «Opinar» (widget/v1.js) también se aparta del formulario y del pie
      d.toggleAttribute('data-al-final', [...vistos].some(x => x.matches('#contacto,footer')));
    });
    document.querySelectorAll('.chat,.habla,#contacto,footer').forEach(x => waIo.observe(x));
  });

  /* ---------- estadísticas ----------
     Solo suma uno a un total diario en FeedbackHub: ni cookies, ni identificadores, ni respuestas. Una vez por página. */
  const STATS = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://localhost:8788' : 'https://feedback-hub.lienzoweb.workers.dev';
  const counted = new Set();
  const count = type => {
    if (counted.has(type)) return;
    counted.add(type);
    fetch(STATS + '/v1/event', { method: 'POST', mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
      body: JSON.stringify({ site: 'tuwebapp.es', widget: 'web', type, theme: 'white', lang }) }).catch(() => {});
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.href.startsWith('https://wa.me/' + WHATSAPP)) count('whatsapp');
    else if (/^mailto:contacto@/i.test(a.href)) count('email');
  });
  const css = document.createElement('style');
  css.textContent = '.shm{position:fixed;z-index:100;min-width:200px;display:grid;padding:6px;border-radius:14px;background:var(--bg);color:var(--ink);border:1px solid var(--line);box-shadow:0 18px 40px -16px rgba(10,14,60,.45)}' +
    '.shm a,.shm button{display:block;width:100%;text-align:left;padding:10px 14px;border:0;border-radius:9px;background:none;color:inherit;font:600 15px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}' +
    '.wa{position:fixed;z-index:40;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#0b7a4b;color:#fff;box-shadow:0 8px 20px -6px rgba(0,0,0,.5)}.wa[hidden]{display:none}.wa:hover{background:#075c38}.wa:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}.wa svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}@media print{.wa{display:none}}' +
    '.shm a:hover,.shm button:hover,.shm a:focus-visible,.shm button:focus-visible{background:var(--soft);outline:none}';
  document.head.append(css);

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) { if (menu && !e.target.closest('.shm')) closeMenu(); return }
    if (b.dataset.act === 'theme') setTheme(isDark() ? 'light' : 'dark');
    else if (b.dataset.act === 'lang') setLang(lang === 'es' ? 'en' : 'es');
    else if (b.dataset.act === 'share') { if (menu) closeMenu(); else share(b) }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu) closeMenu() });
  // Correo y webs de fuera, siempre en una pestaña nueva: así no se pierde la página
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (a && !a.target && (/^mailto:/i.test(a.href) || (/^https?:/i.test(a.href) && new URL(a.href).origin !== location.origin))) { a.target = '_blank'; a.rel = 'noopener' }
  }, true);
  addEventListener('scroll', () => { if (menu) closeMenu() }, { passive: true });
  sysDark.addEventListener('change', syncControls);
  document.addEventListener('DOMContentLoaded', apply);

  window.LW = { lang: () => lang, t, T: (es, en) => lang === 'en' ? en : es, onLang: fn => listeners.push(fn), apply, waUrl, count };
})();
