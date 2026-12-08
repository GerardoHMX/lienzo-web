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

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'theme') setTheme(isDark() ? 'light' : 'dark');
    else if (b.dataset.act === 'lang') setLang(lang === 'es' ? 'en' : 'es');
  });
  sysDark.addEventListener('change', syncControls);
  document.addEventListener('DOMContentLoaded', apply);

  window.LW = { lang: () => lang, t, T: (es, en) => lang === 'en' ? en : es, onLang: fn => listeners.push(fn), apply };
})();
