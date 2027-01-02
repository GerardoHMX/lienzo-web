// Audita los sitios publicados de la sección Ejemplos: npm run auditar
// Solo lee. Imprime una tabla en Markdown y termina con error si algo no cumple.
// Reglas y resultados comentados en docs/auditoria-ejemplos.md.

const GH = 'https://gerardohmx.github.io/';
const CORREO = /familia\w+@gmail\.com/gi;
// El correo tiene su propia columna: aquí no cuenta.
const NOMBRE = /(?<!familia)huizar/gi;

// url: la página enlazada en ejemplos.html. otras: más páginas del mismo sitio.
// scripts: archivos donde el sitio escribe su pie, sus datos o carga el widget.
const SITIOS = [
  { nombre: 'Torneo Al-Ándalus', url: `${GH}TorneoEscolar/`, scripts: ['js/ui/footer.js'], conNombre: true },
  { nombre: 'Laboratorio virtual', url: `${GH}MaterialsTestingVirtualLab/` },
  { nombre: 'Rifa escolar', url: `${GH}rifaEscolar/`, otras: ['gift.html', 'gift2.html', 'gift3.html', 'sell.html', 'winners.html', 'trip.html', 'faq.html', 'team.html', 'ies.html', 'terms.html'], scripts: ['js/students.js', 'js/tickets.js'] },
  { nombre: 'Hojea', url: 'https://hojea.lienzoweb.workers.dev/es', otras: ['/en', '/privacidad', '/privacy'] },
  { nombre: 'Mesa de Juegos', url: `${GH}mesa-de-juegos/descargar/`, otras: ['../'] },
  { nombre: 'Ecualizador', url: `${GH}ecualizador-mac/` },
  { nombre: 'Calculadora gráfica', url: `${GH}caluladora-graph-math/`, otras: ['aprende.html'] },
  { nombre: 'Transcriptor', url: `${GH}transcriptor-mac/` },
  { nombre: 'Historia de nuestro planeta', url: `${GH}ErasTierra/`, otras: ['index-anterior.html', 'erasTierra.html', 'erasFosiles.html', 'escalaTiempoGeologico.html', 'evolucionDeLaVida.html', 'pangeaTiempoGeologico.html'] },
  { nombre: 'Tabla periódica', url: `${GH}TablaPeriodica/` },
  { nombre: 'Hora de cepillarse', url: 'https://cepillado-familia.web.app/conoce/', otras: ['../', 'legal/'] },
  { nombre: 'Búho Focus', url: `${GH}app-focus/conoce/`, otras: ['../'] },
  { nombre: 'Verbo Rush', url: `${GH}verbo-rush/conoce/`, otras: ['../'] },
  { nombre: '+Activo', url: `${GH}mas-activo/` },
  { nombre: 'Al Filo', url: `${GH}al-filo-juego/conoce/`, otras: ['../'] },
  // El widget va en un marco aislado para que no pueda leer las medicinas guardadas.
  { nombre: 'MedTime', url: `${GH}MedTime/conoce/`, otras: ['../'], scripts: ['../widget.html'] },
];

async function leer(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(20_000), cache: 'no-store' });
    return { url, ok: r.ok, estado: r.status, texto: r.ok ? await r.text() : '' };
  } catch (e) {
    return { url, ok: false, estado: e.name, texto: '' };
  }
}

const sinComentarios = t => t.replace(/<!--[\s\S]*?-->/g, '');
// Una ruta traducida, «${t('clave', 'legal/')}», cuenta como su valor en español.
const enlaces = t => [...sinComentarios(t).replace(/\$\{t\('[^']*', '([^']*)'\)\}/g, '$1').matchAll(/<a\b[^>]*?\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a\s*>/gi)]
  .map(([, href, dentro]) => ({ href, texto: dentro.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() }));

// Un apartado legal cuenta si hay un enlace con su nombre y el destino responde.
// Los pies escritos con JavaScript llevan rutas como «${base}legal/», relativas a la página y no al archivo.
async function legal(paginas, patron) {
  for (const p of paginas) {
    for (const a of enlaces(p.texto)) {
      // Los enlaces largos o a los ajustes de macOS («Privacidad y seguridad») no son apartados legales.
      if (a.texto.length > 60 || /privacidad y seguridad/i.test(a.texto) || !patron.test(a.texto)) continue;
      let destino;
      try { destino = new URL(a.href.replace(/\$\{[^}]*\}/g, ''), a.href.includes('${') ? paginas[0].url : p.url); } catch { continue; }
      if (!destino.protocol.startsWith('http')) continue;
      const r = await leer(destino.href.split('#')[0]);
      const ancla = decodeURIComponent(destino.hash.slice(1));
      if (r.ok && (!ancla || r.texto.includes(`id="${ancla}"`))) return r;
    }
  }
  return false;
}

async function auditar(s) {
  const [principal, ...resto] = await Promise.all(
    [s.url, ...[...(s.otras ?? []), ...(s.scripts ?? [])].map(x => new URL(x, s.url).href)].map(leer));
  const todo = [principal, ...resto];
  const propios = [principal, ...todo.filter(p => (s.scripts ?? []).some(x => new URL(x, s.url).href === p.url))];
  const [aviso, privacidad, cookies] = await Promise.all(
    [/aviso legal|legal notice/i, /privacidad|privacy/i, /cookies/i].map(p => legal(propios, p)));
  // La página legal ofrece el tema y enlaza a su versión en inglés, que debe responder en ese idioma.
  // Se busca por el enlace de cookies: el Transcriptor tiene otro «Aviso legal» en la propia portada.
  const ingles = cookies && /<a\b[^>]*href="([^"]+)"[^>]*hreflang="en"/.exec(cookies.texto)?.[1];
  const enIngles = ingles ? await leer(new URL(ingles, cookies.url).href) : null;
  const conCorreo = todo.filter(p => (p.texto.match(CORREO) ?? []).length);
  const conNombre = todo.filter(p => (p.texto.match(NOMBRE) ?? []).length);
  return {
    s, aviso, privacidad, cookies,
    fallos: todo.filter(p => !p.ok),
    widget: propios.some(p => /tuwebapp\.es\/widget\/v1\.js/.test(sinComentarios(p.texto))),
    enlace: propios.some(p => enlaces(p.texto).some(a => /^https:\/\/tuwebapp\.es(\/|$)/.test(a.href))),
    nombre: s.conNombre ? conNombre.length > 0 : conNombre.length === 0,
    ingles: /<html lang="en"/.test(enIngles?.texto ?? ''),
    tema: Boolean(cookies) && [cookies, enIngles].every(p => /<button id="tema"/.test(p?.texto ?? '')),
    correo: conCorreo.length === 0,
    conNombre, conCorreo,
  };
}

const filas = await Promise.all(SITIOS.map(auditar));
const v = x => (x ? '✅' : '❌');
console.log('| Sitio | Widgets | Aviso legal | Privacidad | Cookies | Enlace a tuwebapp.es | Nombre | Correo | Inglés | Tema |\n|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|');
for (const f of filas) console.log(`| [${f.s.nombre}](${f.s.url}) | ${[f.widget, f.aviso, f.privacidad, f.cookies, f.enlace, f.nombre, f.correo, f.ingles, f.tema].map(v).join(' | ')} |`);

const sobra = filas.filter(f => !f.nombre && !f.s.conNombre);
if (sobra.length) console.log('\nPáginas donde sobra el nombre:');
for (const f of sobra) for (const p of f.conNombre) console.log(`- ${p.url} (${p.texto.match(NOMBRE).length})`);
const personal = filas.filter(f => !f.correo);
if (personal.length) console.log('\nPáginas con el correo personal:');
for (const f of personal) for (const p of f.conCorreo) console.log(`- ${p.url} (${p.texto.match(CORREO).length})`);
const caidas = filas.flatMap(f => f.fallos);
if (caidas.length) console.log('\nNo se pudieron leer:');
for (const p of caidas) console.log(`- ${p.url} (${p.estado})`);

const bien = filas.filter(f => !f.fallos.length && f.widget && f.aviso && f.privacidad && f.cookies && f.enlace && f.nombre && f.correo && f.ingles && f.tema).length;
console.log(`\nCumplen todo: ${bien} de ${filas.length}`);
process.exitCode = bien === filas.length ? 0 : 1;
