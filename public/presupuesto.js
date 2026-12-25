/* Asistente de presupuesto (presupuesto.html).
   Tres caminos con un primer paso y un final comunes. Cada texto va en español e inglés: [es, en].
   Las respuestas se guardan por su texto en español, así se puede cambiar de idioma a mitad. */
{
  const MAIL = 'contacto@tuwebapp.es';
  const KEY = 'lw-presupuesto';
  const API = !location.hostname.endsWith('github.io'); // GitHub Pages no ejecuta el worker
  const app = document.getElementById('app'), win = document.getElementById('win'), side = document.getElementById('side');
  const L = p => LW.lang() === 'en' ? p[1] : p[0];

  /* ---------- preguntas ---------- */
  const o = (es, en, hes = '', hen = '') => ({ v: es, t: [es, en], h: hes ? [hes, hen] : null });
  // «alone»: al marcarla se quitan las demás del grupo
  const alone = x => ({ ...x, alone: true });
  const advise = (es, en) => alone(o('No lo sé, aconséjame', 'Not sure, advise me', es, en));

  const Q = {
    dedicas: { kind: 'text', q: ['¿A qué te dedicas?', 'What do you do?'], ph: ['Ejemplo: hago velas a mano', 'Example: I make candles by hand'], max: 300, req: true },
    quien: { kind: 'opts', q: ['¿A quién va dirigida tu web?', 'Who is your website for?'], opts: [
      o('Gente de mi zona', 'People in my area'), o('Clientes de toda España', 'Customers all over Spain'), o('Clientes de otros países', 'Customers in other countries'),
      o('Empresas', 'Businesses'), o('Jóvenes', 'Young people'), o('Familias', 'Families'), advise()] },
    idea: { kind: 'text', q: ['¿Qué idea tienes?', 'What is your idea?'], ph: ['Cuéntamela con tus palabras, como si hablaras con un amigo', 'Tell me in your own words, as if you were talking to a friend'], max: 1200, req: true },
    accion: { kind: 'opts', q: ['¿Qué quieres que haga quien la visite?', 'What do you want visitors to do?'], opts: [
      o('Que me escriba o me llame', 'Write to me or call me'), o('Que compre', 'Buy'), o('Que reserve', 'Book'), o('Que conozca mi trabajo', 'See my work'),
      o('Que se apunte a un evento', 'Sign up for an event'), advise()] },
    urls: { kind: 'urls', q: ['¿Qué páginas te inspiran?', 'Which websites inspire you?'], hint: ['Opcional. Pega hasta tres enlaces y dime qué te gusta de cada uno.', 'Optional. Paste up to three links and tell me what you like about each one.'] },
    tipo: { kind: 'opts', one: true, q: ['¿Qué tipo de web necesitas?', 'What type of website do you need?'], opts: [
      o('Página de presentación', 'Landing page'), o('Web de empresa', 'Business website'), o('Tienda online', 'Online shop'), o('Reservas y citas', 'Bookings and appointments'),
      o('Catálogo o menú digital', 'Digital catalogue or menu'), o('Portfolio', 'Portfolio'), o('Web personal o CV', 'Personal website or CV'), o('Eventos e inscripciones', 'Events and registrations'),
      o('Sistema a medida', 'Custom system'), o('Renovar mi web actual', 'Renew my current website'), o('Otro', 'Other')],
      other: ['¿Cuál? Descríbela en una frase', 'Which one? Describe it in one sentence'] },
    secciones: { kind: 'opts', q: ['Secciones', 'Sections'], opts: [
      o('Quiénes somos', 'About us', 'Tu historia y tu equipo', 'Your story and your team'), o('Servicios o productos', 'Services or products', 'Lo que ofreces', 'What you offer'),
      o('Galería de fotos', 'Photo gallery', 'Tus trabajos o tu local', 'Your work or your premises'), o('Preguntas frecuentes', 'FAQ', 'Dudas ya resueltas', 'Common questions answered'),
      o('Blog o noticias', 'Blog or news', 'Artículos que publicas tú', 'Articles you publish'), o('Opiniones', 'Reviews', 'Lo que dicen tus clientes', 'What your customers say'),
      advise('Elijo yo las secciones', 'I choose the sections')] },
    contacto: { kind: 'opts', q: ['Contacto', 'Contact'], opts: [
      o('Formulario', 'Contact form', 'Te escriben desde la web', 'They write from the website'), o('Botón de WhatsApp', 'WhatsApp button', 'Un toque y te hablan', 'One tap to message you'),
      o('Mapa', 'Map', 'Cómo llegar a tu local', 'How to find you'), o('Redes sociales', 'Social media', 'Enlaces a tus perfiles', 'Links to your profiles'),
      o('Chat en vivo', 'Live chat', 'Contestas en el momento', 'You reply on the spot'), o('Boletín de correo', 'Newsletter', 'Envías novedades', 'You send updates'),
      advise('Elijo yo el contacto', 'I choose the contact options')] },
    funciones: { kind: 'opts', q: ['Funciones', 'Features'], opts: [
      o('Reservas en línea', 'Online booking', 'Eligen día y hora', 'They pick a day and time'), o('Catálogo con precios', 'Catalogue with prices', 'Sin pagar en la web', 'No payment on the website'),
      o('Carrito de compra', 'Shopping cart', 'Para pedir varias cosas', 'To order several items'), o('Pago en línea', 'Online payment', 'A consultar', 'Ask me first'),
      o('Registro de usuarios', 'User accounts', 'Cada uno con su cuenta', 'Everyone has an account'), o('Buscador', 'Search', 'Para webs con mucho contenido', 'For sites with lots of content'),
      o('Varios idiomas', 'Several languages', 'Español, inglés…', 'Spanish, English…'), o('Actualizarla yo', 'Update it myself', 'Cambias textos y precios', 'You change texts and prices'),
      advise('Elijo yo las funciones', 'I choose the features')] },
    estilo: { kind: 'opts', q: ['Imagen', 'Look'], opts: [
      o('Animaciones', 'Animations', 'Movimiento al bajar', 'Movement as you scroll'), o('Carrusel', 'Carousel', 'Fotos que se deslizan', 'Sliding photos'),
      o('Vídeos', 'Videos', 'Tuyos o de YouTube', 'Yours or from YouTube'), o('Modo noche', 'Dark mode', 'Colores oscuros', 'Dark colours'),
      advise('Elijo yo el estilo', 'I choose the style')] },
    evitar: { kind: 'opts', q: ['¿Qué prefieres evitar?', 'What would you rather avoid?'], opts: [
      o('Colores muy vivos', 'Very bright colours'), o('Fondos oscuros', 'Dark backgrounds'), o('Animaciones', 'Animations'), o('Mucho texto', 'Lots of text'),
      o('Un estilo muy serio', 'A very serious style'), o('Un estilo infantil', 'A childish style'), alone(o('Nada, sorpréndeme', 'Nothing, surprise me'))] },
    tengo: { kind: 'opts', q: ['¿Qué tienes ya?', 'What do you already have?'], opts: [
      o('Logo', 'Logo'), o('Textos', 'Texts'), o('Fotos', 'Photos'), o('Dominio', 'Domain'), o('Una web actual', 'A current website'), alone(o('Nada todavía', 'Nothing yet'))] },
    actual: { kind: 'line', type: 'url', q: ['Dirección de tu web actual', 'Address of your current website'], ph: ['https://', 'https://'], max: 200, when: a => (a.tengo || []).includes('Una web actual') || (a.tipo || []).includes('Renovar mi web actual') },
    fecha: { kind: 'opts', one: true, q: ['¿Para cuándo la necesitas?', 'When do you need it by?'], opts: [
      o('Lo antes posible', 'As soon as possible'), o('En un mes', 'Within a month'), o('En dos o tres meses', 'In two or three months'), o('Sin prisa', 'No rush')] },
    material: { kind: 'opts', one: true, q: ['¿Cuándo puedes enviarme los textos y las fotos?', 'When can you send me the texts and photos?'], hint: ['Elige una. El plazo empieza cuando tenga todo tu material.', 'Choose one. The clock starts once I have all your material.'], opts: [
      o('Ya los tengo listos', 'They are ready'), o('En una semana', 'Within a week'), o('En dos o tres semanas', 'In two or three weeks'), o('Necesito ayuda para prepararlos', 'I need help preparing them'), o('No lo sé', 'Not sure')] },
    dinero: { kind: 'opts', one: true, q: ['¿Cuánto quieres invertir, más o menos?', 'Roughly how much do you want to invest?'], opts: [
      o('Hasta 100 €', 'Up to €100'), o('100–300 €', '€100–300'), o('300–600 €', '€300–600'), o('Más de 600 €', 'More than €600'), o('No lo sé', 'Not sure')] },
    pago: { kind: 'opts', one: true, wide: true, q: ['¿Cómo prefieres pagar?', 'How would you like to pay?'], opts: [
      o('Pago único', 'One-time payment', '30 % de anticipo al empezar y el resto al recibir la web', '30% deposit to start and the rest when you get the website'),
      o('A tu ritmo', 'At your own pace', 'Un primer pago al empezar y el resto a plazos, máximo 6 meses', 'A first payment to start and the rest in instalments, 6 months at most'),
      o('Trabajo urgente', 'Rush job', '50 % de anticipo y un 30 % de recargo por urgencia', '50% deposit and a 30% rush surcharge'),
      o('Colaboración gratuita', 'Free collaboration', 'Para proyectos benéficos o si me invitas a formar parte del tuyo. Lleva «Web hecha por tuwebapp.es» en el pie, salvo que acordemos otra cosa', 'For good causes, or if you invite me to join your project. It carries “Website by tuwebapp.es” in the footer, unless we agree otherwise'),
      o('Aún no lo sé', 'Not sure yet', 'Lo vemos con el presupuesto', 'We decide with the quote')] },
    extras: { kind: 'opts', q: ['¿Te interesa algún extra?', 'Interested in any extras?'], opts: [
      o('Correo con tu dominio', 'Email with your domain', '30 €, un solo pago', '€30, one time'), o('Estadísticas de visitas', 'Visitor statistics', '30 €, un solo pago', '€30, one time'),
      o('Mantenimiento', 'Maintenance', 'Desde 50 € al mes', 'From €50 a month')] },
    descuento: { kind: 'opts', wide: true, q: ['¿Quieres un 10 % de descuento?', 'Would you like a 10% discount?'], hint: ['Opcional. Si no lo marcas, tu web no lleva nada mío.', "Optional. If you don't tick it, your website carries nothing of mine."], when: a => !(a.pago || []).includes('Colaboración gratuita'), opts: [
      o('Sí, con una línea en el pie', 'Yes, with a line in the footer', '«Web hecha por tuwebapp.es» durante 12 meses. Descuento máximo de 40 €, sobre el precio de crear la web', '“Website by tuwebapp.es” for 12 months. Discount of up to €40, on the price of building the website')] },
    nombre: { kind: 'line', type: 'text', auto: 'name', q: ['Tu nombre', 'Your name'], ph: ['Nombre', 'Name'], max: 80, req: true },
    correo: { kind: 'line', type: 'email', auto: 'email', q: ['Tu correo', 'Your email'], ph: ['nombre@correo.es', 'name@email.com'], max: 120, req: true },
    whatsapp: { kind: 'line', type: 'tel', auto: 'tel', q: ['Tu WhatsApp', 'Your WhatsApp'], ph: ['Opcional: 600 000 000', 'Optional: +34 600 000 000'], max: 30 },
    nota: { kind: 'text', q: ['¿Algo más que deba saber?', 'Anything else I should know?'], ph: ['Opcional', 'Optional'], max: 600 }
  };
  const first = { t: ['Empecemos por ti', "Let's start with you"], f: ['dedicas', 'quien'] };
  const last = [
    { t: ['Lo que ya tienes', 'What you already have'], f: ['tengo', 'actual', 'material', 'fecha'] },
    { t: ['Presupuesto y pago', 'Budget and payment'], f: ['dinero', 'pago', 'descuento', 'extras'] },
    { t: ['¿A quién le envío la propuesta?', 'Who should I send the proposal to?'], f: ['nombre', 'correo', 'whatsapp', 'nota'], consent: true }];
  const PATHS = {
    idea: { t: ['Tengo una idea', 'I have an idea'], h: ['Me la cuentas con tus palabras. No hace falta saber de informática.', 'Tell me in your own words. No technical knowledge needed.'],
      steps: [first, { t: ['Cuéntame tu idea', 'Tell me your idea'], f: ['idea', 'accion', 'urls'] }, ...last] },
    saber: { t: ['Sé lo que necesito', 'I know what I need'], h: ['Marcas las secciones y funciones que quieres en tu web.', 'Pick the sections and features you want on your website.'],
      steps: [first, { t: ['El tipo de web', 'The type of website'], f: ['tipo'] }, { t: ['¿Qué quieres que tenga?', 'What should it have?'], f: ['secciones', 'contacto', 'funciones', 'estilo'] }, ...last] },
    sorpresa: { t: ['Sorpréndeme', 'Surprise me'], h: ['Me das carta abierta y te propongo entre 3 y 5 diseños.', 'You give me a free hand and I propose 3 to 5 designs.'],
      steps: [first, { t: ['Tus límites', 'Your limits'], f: ['evitar'] }, ...last] }
  };

  /* ---------- estado ---------- */
  let st = { path: null, i: 0, a: {} }, consent = false, sent = null; // sent: último envío, para la pantalla de gracias
  // Al entrar desde un botón o un enlace se empieza de cero; solo se recupera al recargar o al volver atrás.
  const nav0 = performance.getEntriesByType('navigation')[0];
  if (!nav0 || !['reload', 'back_forward'].includes(nav0.type)) try { sessionStorage.removeItem(KEY) } catch (e) {}
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY));
    if (s && s.a && (s.path === null || PATHS[s.path])) st = s;
  } catch (e) {}
  // El nombre, el correo y el WhatsApp no se guardan en el navegador.
  const save = () => { try { const { nombre, correo, whatsapp, ...a } = st.a; sessionStorage.setItem(KEY, JSON.stringify({ ...st, a })) } catch (e) {} };
  // Enlaces desde los precios: presupuesto.html?pago=plazos o ?extra=mantenimiento
  const qs = new URLSearchParams(location.search);
  const fromPlan = { unico: 'Pago único', plazos: 'A tu ritmo', urgente: 'Trabajo urgente', gratis: 'Colaboración gratuita' }[qs.get('pago')];
  if (fromPlan) st.a.pago = [fromPlan];
  if (qs.get('extra') === 'mantenimiento') st.a.extras = [...new Set([...(st.a.extras || []), 'Mantenimiento'])];

  if (qs.get('descuento') === 'si') st.a.descuento = ['Sí, con una línea en el pie'];

  const steps = () => st.path ? PATHS[st.path].steps : [];
  if (st.path) st.i = Math.min(Math.max(0, st.i | 0), steps().length - 1); // el resumen se vuelve a pedir: faltan nombre y correo
  const shown = id => !Q[id].when || Q[id].when(st.a);
  const fields = () => steps().flatMap(s => s.f).filter(shown);
  const go = (path, i) => {
    if (path && !st.path) LW.count('start');
    if (path && i === PATHS[path].steps.length) LW.count('summary');
    sent = null; st.path = path; st.i = i; save(); history.pushState({ path, i }, ''); render(true);
  };
  history.replaceState({ path: st.path, i: st.i }, '');
  addEventListener('popstate', e => { if (!e.state || !('path' in e.state)) return; sent = null; st.path = e.state.path; st.i = e.state.i; save(); render(true) });

  /* ---------- utilidades ---------- */
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (k === 'class') n.className = v;
      else n.setAttribute(k, v === true ? '' : v);
    }
    n.append(...kids.flat().filter(x => x != null && x !== false));
    return n;
  };
  const answer = id => {
    const q = Q[id], v = st.a[id];
    if (q.kind === 'urls') return (v || []).filter(r => r && (r.u || r.w)).map(r => [r.u, r.w].filter(Boolean).join(' — ')).join('\n');
    if (q.kind === 'opts') return (v || []).map(x => {
      const op = q.opts.find(y => y.v === x), extra = x === 'Otro' && st.a[id + '_otro'];
      return op ? L(op.t) + (extra ? ': ' + extra.trim() : '') + (id === 'pago' && op.h ? ' (' + L(op.h) + ')' : '') : '';
    }).filter(Boolean).join(', ');
    return (v || '').trim();
  };

  /* ---------- campos ---------- */
  const field = id => {
    const q = Q[id], put = v => { st.a[id] = v; save(); preview() }, label = 'q-' + id, hintId = 'h-' + id;
    const hint = q.hint ? L(q.hint) : q.kind === 'opts' ? (q.one ? LW.T('Elige una', 'Choose one') : LW.T('Elige todas las que quieras', 'Choose as many as you like')) : q.req ? LW.T('Obligatorio', 'Required') : '';
    const err = el('p', { class: 'err', id: 'e-' + id, role: 'alert' });
    const box = (...c) => el('div', { class: 'fld', 'data-id': id }, ...c);
    const inputs = { id: 'i-' + id, 'aria-describedby': (hint ? hintId + ' ' : '') + 'e-' + id, maxlength: q.max, placeholder: q.ph && L(q.ph), required: q.req, oninput: e => { put(e.target.value); clear(id) } };
    if (q.kind === 'text' || q.kind === 'line') {
      const n = q.kind === 'text' ? el('textarea', { ...inputs, rows: id === 'idea' ? 6 : 3 }) : el('input', { ...inputs, type: q.type, autocomplete: q.auto });
      n.value = st.a[id] || '';
      return box(el('label', { for: 'i-' + id }, L(q.q)), hint && el('p', { class: 'hint', id: hintId }, hint), n, err);
    }
    const group = (...c) => el('div', { class: 'fld', role: 'group', 'aria-labelledby': label, 'data-id': id }, el('h2', { id: label }, L(q.q)), hint && el('p', { class: 'hint' }, hint), ...c);
    if (q.kind === 'urls') {
      const rows = [0, 1, 2].map(n => {
        const set = k => e => { const r = [0, 1, 2].map(i => ({ ...((st.a.urls || [])[i] || {}) })); r[n][k] = e.target.value; put(r) };
        const cur = (st.a.urls || [])[n] || {};
        const u = el('input', { type: 'url', inputmode: 'url', placeholder: 'https://', maxlength: 200, 'aria-label': LW.T('Enlace ', 'Link ') + (n + 1), oninput: set('u') });
        const w = el('input', { type: 'text', placeholder: LW.T('Qué te gusta de ella', 'What you like about it'), maxlength: 160, 'aria-label': LW.T('Qué te gusta del enlace ', 'What you like about link ') + (n + 1), oninput: set('w') });
        u.value = cur.u || ''; w.value = cur.w || '';
        return el('div', { class: 'url' }, u, w);
      });
      return group(...rows);
    }
    const other = q.other && el('div', { class: 'other', hidden: !(st.a[id] || []).includes('Otro') });
    if (other) {
      const n = el('input', { type: 'text', id: 'i-otro', maxlength: 160, oninput: e => { st.a[id + '_otro'] = e.target.value; save(); preview() } });
      n.value = st.a[id + '_otro'] || '';
      other.append(el('label', { for: 'i-otro' }, L(q.other)), n);
    }
    const btns = q.opts.map(op => el('button', { type: 'button', class: 'op', 'aria-pressed': String((st.a[id] || []).includes(op.v)), onclick: () => {
      const cur = st.a[id] || [], on = cur.includes(op.v), solo = q.opts.filter(x => x.alone).map(x => x.v);
      put(on ? cur.filter(x => x !== op.v) : q.one || op.alone ? [op.v] : [...cur.filter(x => !solo.includes(x)), op.v]);
      btns.forEach((b, k) => b.setAttribute('aria-pressed', String(st.a[id].includes(q.opts[k].v))));
      if (other) { other.hidden = !st.a[id].includes('Otro'); if (!other.hidden) other.querySelector('input').focus() }
      app.querySelectorAll('[data-id]').forEach(n => { n.hidden = !shown(n.dataset.id) });
    } }, el('span', {}, L(op.t)), op.h && el('small', {}, L(op.h))));
    return group(el('div', { class: 'ops' + (q.wide ? ' wide' : '') }, btns), other);
  };
  const fail = (id, msg) => {
    const e = document.getElementById('e-' + id), n = document.getElementById('i-' + id);
    e.textContent = msg; n.setAttribute('aria-invalid', 'true'); return n;
  };
  const clear = id => { const e = document.getElementById('e-' + id); if (e) e.textContent = ''; document.getElementById('i-' + id)?.removeAttribute('aria-invalid') };
  const check = step => {
    const bad = [];
    for (const id of step.f) {
      const v = (st.a[id] || '');
      if (id === 'dedicas' && !v.trim()) bad.push(fail(id, LW.T('Cuéntamelo en una frase para poder orientarte.', 'Tell me in one sentence so I can advise you.')));
      if (id === 'idea' && v.trim().length < 15) bad.push(fail(id, LW.T('Cuéntame un poco más: qué quieres enseñar o conseguir con la web.', 'Tell me a bit more: what you want to show or achieve with the website.')));
      if (id === 'nombre' && !v.trim()) bad.push(fail(id, LW.T('Escribe tu nombre.', 'Enter your name.')));
      if (id === 'correo' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) bad.push(fail(id, LW.T('Escribe un correo válido, como nombre@correo.es.', 'Enter a valid email, like name@email.com.')));
    }
    if (step.consent && !consent) bad.push(fail('priv', LW.T('Marca la casilla para continuar.', 'Tick the box to continue.')));
    bad[0]?.focus();
    return !bad.length;
  };

  /* ---------- correo ---------- */
  const rows = () => fields().map(id => [id, L(Q[id].q), answer(id)]).filter(r => r[2]);
  const summary = () => [LW.T('Hola:\n\nMe gustaría pedir un presupuesto para mi web.', "Hello,\n\nI'd like to request a quote for my website."),
    LW.T('CÓMO QUIERO EMPEZAR', 'HOW I WANT TO START') + '\n' + L(PATHS[st.path].t),
    ...rows().map(r => r[1].toUpperCase() + '\n' + r[2]), LW.T('Gracias.', 'Thanks.')].join('\n\n');
  const copy = async txt => {
    try { await navigator.clipboard.writeText(txt); return true } catch (e) {}
    const t = el('textarea', { readonly: true, class: 'off' }); t.value = txt; document.body.append(t); t.select();
    let ok = false; try { ok = document.execCommand('copy') } catch (e) {} t.remove(); return ok;
  };

  const send = async () => {
    const respuestas = Object.fromEntries(fields().map(id => [id, st.a[id]]));
    if ((st.a.tipo || []).includes('Otro')) respuestas.tipo_otro = st.a.tipo_otro;
    try {
      const r = await fetch('/api/presupuesto', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ camino: st.path, idioma: LW.lang(), ms: Math.round(performance.now()), consentimiento: consent, respuestas }) });
      return await r.json();
    } catch (e) { return { ok: false } }
  };

  /* ---------- pantallas ---------- */
  const nav = (...c) => el('div', { class: 'nav' }, ...c);
  const back = () => el('button', { type: 'button', class: 'btn alt', onclick: () => st.i ? go(st.path, st.i - 1) : go(null, 0) }, LW.T('Atrás', 'Back'));
  const bar = (n, total) => el('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': n, 'aria-label': LW.T('Progreso', 'Progress') }, el('i', { style: `width:${n / total * 100}%` }));
  const home = () => {
    const a = el('a', { class: 'path', href: 'index.html' }, el('span', {}, el('strong', {}, LW.T('Volver a la web', 'Back to the site')), el('span', {}, LW.T('Quiero seguir mirando antes de pedir presupuesto.', "I'd like to keep looking before requesting a quote."))));
    a.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>');
    return a;
  };
  const whats = () => {
    const a = el('a', { class: 'path', href: LW.waUrl(), target: '_blank', rel: 'noopener noreferrer' }, el('span', {}, el('strong', {}, LW.T('Prefiero WhatsApp', "I'd rather use WhatsApp")), el('span', {}, LW.T('Me escribes y lo hablamos, sin rellenar nada.', 'Message me and we can talk, with nothing to fill in.'))));
    a.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" aria-hidden="true">${IC['Botón de WhatsApp']}</svg>`);
    return a;
  };
  // Salir a mitad
  const exit = () => {
    const a = el('a', { class: 'volver', href: 'index.html' });
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
    a.append(LW.T('Volver a la web', 'Back to the site'));
    return a;
  };
  const h1 = t => el('h1', { tabindex: -1 }, t);

  const render = focus => {
    const S = steps(), n = S.length, step = S[st.i];
    side.dataset.start = String(!st.path);
    if (sent) {
      app.replaceChildren(h1(LW.T('Solicitud enviada', 'Request sent')),
        el('p', { class: 'lead' }, LW.T('Gracias por contármelo. Te contesto con un presupuesto cerrado y sin compromiso a ', "Thanks for telling me about it. I'll reply with a fixed quote, no strings attached, to "), el('strong', {}, sent.correo), '.'),
        ...(sent.copia ? [el('p', { class: 'alcance' }, LW.T('Te he enviado una copia. Si no la ves en unos minutos, mira en la carpeta de correo no deseado.', "I've sent you a copy. If you don't see it in a few minutes, check your spam folder."))] : []),
        nav(el('a', { class: 'btn', href: 'index.html' }, LW.T('Volver a la web', 'Back to the site')), el('button', { type: 'button', class: 'btn alt', onclick: () => go(null, 0) }, LW.T('Pedir otro presupuesto', 'Request another quote'))));
    } else if (!st.path) {
      app.replaceChildren(h1(LW.T('Monta tu web y mira cómo va quedando', 'Build your website and watch it take shape')),
        el('p', { class: 'lead' }, LW.T('Elige cómo quieres empezar. Son pasos cortos y puedes saltarte casi todo lo que no sepas.', "Choose how you want to start. The steps are short, and you can skip almost anything you're not sure about.")),
        el('div', { class: 'paths' }, Object.entries(PATHS).map(([k, p]) => {
          const b = el('button', { type: 'button', class: 'path', onclick: () => go(k, 0) }, el('span', {}, el('strong', {}, L(p.t)), el('span', {}, L(p.h))));
          b.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>');
          return b;
        }), whats(), home()));
    } else if (step) {
      const kids = step.f.map(id => { const f = field(id); f.hidden = !shown(id); return f });
      if (step.consent) {
        const c = el('input', { type: 'checkbox', id: 'i-priv', 'aria-describedby': 'e-priv', onchange: e => { consent = e.target.checked; clear('priv') } });
        c.checked = consent;
        kids.push(el('div', { class: 'fld' }, el('label', { class: 'chk', for: 'i-priv' }, c, el('span', {}, LW.T('He leído la ', 'I have read the '),
          el('a', { href: 'privacidad.html', target: '_blank' }, LW.T('política de privacidad', 'privacy policy')), LW.T(' y acepto que use mis datos solo para responder a mi consulta.', ' and agree that my data will only be used to reply to my enquiry.'))),
          el('p', { class: 'err', id: 'e-priv', role: 'alert' })));
      }
      app.replaceChildren(el('form', { novalidate: true, onsubmit: e => { e.preventDefault(); if (check(step)) go(st.path, st.i + 1) } },
        el('div', { class: 'head' }, el('p', { class: 'count' }, `${L(PATHS[st.path].t)} · ${LW.T('Paso', 'Step')} ${st.i + 1} ${LW.T('de', 'of')} ${n}`), exit()), bar(st.i + 1, n), h1(L(step.t)), ...kids,
        nav(el('button', { type: 'submit', class: 'btn' }, st.i === n - 1 ? LW.T('Ver resumen', 'See summary') : LW.T('Continuar', 'Continue')), back())));
    } else {
      const msg = el('p', { class: 'say', role: 'status' });
      const at = id => S.findIndex(s => s.f.includes(id));
      // Abre el correo del visitante con el resumen: única vía sin worker y recambio si el envío falla
      const mailBtn = el('button', { type: 'button', class: API ? 'btn alt' : 'btn', hidden: API, onclick: async () => {
        const txt = summary(), subj = LW.T('Presupuesto web: ', 'Website quote: ') + (st.a.nombre || '').trim();
        const ok = copy(txt); // antes de abrir el correo, por si la página pierde el foco
        // en una pestaña nueva, para que el asistente no se pierda si el navegador abre el correo en la web
        const m = el('a', { href: `mailto:${MAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt)}`, target: '_blank', rel: 'noopener', class: 'off' });
        document.body.append(m); m.click(); m.remove();
        msg.textContent = LW.T('Se abrirá tu correo con todo escrito: solo falta pulsar Enviar.', 'Your email app will open with everything written: just press Send.') + ' ' +
          (await ok ? LW.T(`Si no se abre o falta texto, pega el resumen, que ya está copiado, en un correo a ${MAIL}.`, `If it doesn't open or text is missing, paste the summary, already copied, into an email to ${MAIL}.`)
            : LW.T(`Si no se abre, escríbeme a ${MAIL}.`, `If it doesn't open, write to me at ${MAIL}.`));
      } }, API ? LW.T('Enviar desde mi correo', 'Send from my email') : LW.T('Enviar por correo', 'Send by email'));
      const sendBtn = el('button', { type: 'button', class: 'btn', onclick: async () => {
        if (sendBtn.disabled) return;
        sendBtn.disabled = true; msg.textContent = LW.T('Enviando…', 'Sending…');
        const correo = st.a.correo.trim(), r = await send();
        if (r.ok) { LW.count('sent'); sent = { correo, copia: r.copia }; st = { path: null, i: 0, a: {} }; consent = false; save(); history.replaceState({ path: null, i: 0 }, ''); return render(true) }
        sendBtn.disabled = false; mailBtn.hidden = false;
        msg.textContent = r.error === 'rate' ? LW.T('Has hecho varios envíos seguidos. Espera un minuto y vuelve a intentarlo.', 'You have sent several requests in a row. Wait a minute and try again.')
          : LW.T('No he podido enviar tu solicitud. Inténtalo otra vez o envíamela desde tu correo.', "I couldn't send your request. Try again or send it from your own email.");
      } }, LW.T('Enviar solicitud', 'Send request'));
      app.replaceChildren(el('p', { class: 'count' }, L(PATHS[st.path].t)), h1(LW.T('Así queda tu pedido', 'Your request')),
        el('p', { class: 'lead' }, LW.T('Revísalo y envíamelo. Te contesto por correo con un presupuesto cerrado y sin compromiso.', "Check it and send it to me. I'll reply by email with a fixed quote, no strings attached.")),
        el('dl', {}, rows().map(r => el('div', {}, el('dt', {}, r[1]), el('dd', {}, r[2]),
          el('button', { type: 'button', class: 'edit', 'aria-label': LW.T('Cambiar: ', 'Change: ') + r[1], onclick: () => go(st.path, at(r[0])) }, LW.T('Cambiar', 'Change'))))),
        el('p', { class: 'alcance' }, LW.T('El presupuesto cubrirá lo que aparece en esta lista. Si después quieres añadir algo, te digo antes cuánto cuesta. El plazo empieza cuando tenga el anticipo y todo tu material. ', "The quote will cover what is on this list. If you want to add something later, I'll tell you the cost first. The clock starts once I have the deposit and all your material. "),
          el('a', { href: 'ejemplo-presupuesto.html', target: '_blank' }, LW.T('Ver un ejemplo de presupuesto', 'See a sample quote'))),
        nav(...(API ? [sendBtn, mailBtn] : [mailBtn]),
        el('button', { type: 'button', class: 'btn alt', onclick: async () => {
          msg.textContent = await copy(summary()) ? LW.T(`Resumen copiado. Pégalo en un correo a ${MAIL}.`, `Summary copied. Paste it into an email to ${MAIL}.`) : LW.T('No he podido copiarlo. Selecciona el texto y cópialo a mano.', "I couldn't copy it. Select the text and copy it by hand.");
        } }, LW.T('Copiar resumen', 'Copy summary')), back(), el('a', { class: 'btn alt', href: 'index.html' }, LW.T('Volver a la web', 'Back to the site'))), msg,
        el('button', { type: 'button', class: 'edit', onclick: () => { st.a = {}; consent = false; go(null, 0) } }, LW.T('Borrar todo y empezar de nuevo', 'Clear everything and start again')));
    }
    preview();
    if (focus) { scrollTo(0, 0); app.querySelector('h1').focus({ preventScroll: true }) }
  };

  /* ---------- ventana: se llena con lo elegido ---------- */
  const IC = {
    'Quiénes somos': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2.5.7 3.5 2.7 3.5 5.5"/>',
    'Servicios o productos': '<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',
    'Galería de fotos': '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    'Preguntas frecuentes': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17v.1"/>',
    'Blog o noticias': '<path d="M4 4h13v16H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2M7.5 8h6M7.5 12h6M7.5 16h4"/>',
    'Opiniones': '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',
    'Formulario': '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    'Botón de WhatsApp': '<path d="M4 20l1.3-4A8 8 0 1 1 8.5 19zM9 9.5c0 3 2.5 5.5 5.5 5.5"/>',
    'Mapa': '<path d="M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    'Redes sociales': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    'Chat en vivo': '<path d="M4 5h16v11H11l-5 4v-4H4zM8.5 10.5h.1M12 10.5h.1M15.5 10.5h.1"/>',
    'Boletín de correo': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
    'Reservas en línea': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4"/>',
    'Catálogo con precios': '<path d="M3 12V4h8l10 10-7 7zM7.5 8.5h.1"/>',
    'Carrito de compra': '<path d="M3 4h2.5l2.5 11h10l2.5-8H6.5"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
    'Pago en línea': '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    'Registro de usuarios': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/>',
    'Buscador': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    'Varios idiomas': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
    'Actualizarla yo': '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
    'Animaciones': '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    'Carrusel': '<rect x="7" y="5" width="10" height="14" rx="2"/><path d="M4 8v8M20 8v8"/>',
    'Vídeos': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    'Modo noche': '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    'Correo con tu dominio': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>',
    'Estadísticas de visitas': '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>',
    'Mantenimiento': '<path d="M14.5 6.5a4 4 0 0 0-5 5L3.5 17.5l3 3 6-6a4 4 0 0 0 5-5L15 12l-3-3z"/>',
    'Que me escriba o me llame': '<path d="M4 5h16v11H11l-5 4v-4H4z"/>',
    'Que compre': '<path d="M3 4h2.5l2.5 11h10l2.5-8H6.5"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
    'Que reserve': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    'Que conozca mi trabajo': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    'Que se apunte a un evento': '<path d="M3 7h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v11"/>'
  };
  // Los textos de la persona entran como texto (textContent), nunca como HTML.
  const preview = () => {
    const ids = !st.path ? [] : ['accion', 'secciones', 'contacto', 'funciones', 'estilo', 'extras'].filter(id => steps().some(s => s.f.includes(id)));
    const items = ids.flatMap(id => (st.a[id] || []).map(v => Q[id].opts.find(x => x.v === v)).filter(x => x && !x.alone));
    const name = (st.path && (st.a.dedicas || '').trim()) || LW.T('Tu web', 'Your website');
    win.querySelector('.ttl').textContent = name.length > 60 ? name.slice(0, 58).trim() + '…' : name;
    win.querySelector('.sub').textContent = st.path && steps().some(s => s.f.includes('tipo')) ? answer('tipo').replace(/^(Otro|Other): /, '') : '';
    win.querySelector('.tiles').replaceChildren(...items.map(x => {
      const d = el('div', {}, el('span', {}, L(x.t)));
      d.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[x.v] || ''}</svg>`);
      return d;
    }));
    win.querySelector('.none').hidden = items.length > 0;
    win.querySelector('.none p').textContent = sent ? LW.T('¡Gracias! Ya tengo tu solicitud.', 'Thank you! I have your request.') : st.path === 'sorpresa' ? LW.T('Del diseño me encargo yo. ¡Será sorpresa!', "I'll take care of the design. It's a surprise!") : LW.T('Aquí iré colocando lo que elijas.', "I'll place what you choose here.");
    win.classList.toggle('night', items.some(x => x.v === 'Modo noche'));
    side.dataset.empty = String(!items.length);
    document.getElementById('note').textContent = LW.T('Es un esquema para orientarnos, no el diseño final.', 'This is a rough sketch, not the final design.');
  };

  LW.onLang(() => render(false));
  render(false);
}
