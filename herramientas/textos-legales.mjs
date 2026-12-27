// Genera la página de aviso legal, privacidad y cookies de los sitios de Ejemplos: npm run legales
// Escribe en las carpetas hermanas de este repositorio; después hay que publicar cada sitio.
// Si un sitio guarda algo nuevo o usa otro servicio, se cambia aquí y se vuelve a generar.
// Hojea (bilingüe) y Hora de cepillarse tienen su propia página y no salen de aquí.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const FECHA = '27 de diciembre de 2026';
const RAIZ = resolve(import.meta.dirname, '../..');
const WEB = '<a href="https://tuwebapp.es/" target="_blank" rel="noopener">tuwebapp.es</a>';
const CORREO = '<a href="mailto:contacto@tuwebapp.es">contacto@tuwebapp.es</a>';
const ext = (url, texto) => `<a href="${url}" target="_blank" rel="noopener">${texto}</a>`;

// Servicios que solo usan algunos sitios. Todos reciben, como mínimo, la dirección IP.
const FUENTES = `<b>Google Fonts</b> entrega las tipografías y recibe tu dirección IP. ${ext('https://policies.google.com/privacy?hl=es', 'Privacidad de Google')}.`;
const CDNJS = '<b>cdnjs, de Cloudflare,</b> entrega parte del código o de los iconos.';
const TAILWIND = '<b>Tailwind CSS</b> entrega los estilos desde su servidor.';
const COMPARTIR = '<b>Las redes y apps de mensajería</b> solo intervienen si pulsas sus botones para compartir.';
const VERSIONES = '<b>GitHub</b> también indica cuál es la última versión y entrega la descarga.';
const COPIA = (nombre, que) => [nombre, `Archivos ${que}, para abrirla sin internet`, 'Hasta que haya otra versión o lo borres'];
const MAC = app => [`La página presenta ${app}, una app gratuita para Mac. Se ofrece tal cual: antes de instalarla, lee las instrucciones y los requisitos.`];

const SITIOS = [
  {
    nombre: 'Torneo Al-Ándalus', archivo: 'TorneoEscolar-main/legal/index.html', color: '#8a6210',
    que: 'la web del torneo escolar de fútbol sala Al-Ándalus',
    resumen: ['Google Analytics solo se activa si lo aceptas, y puedes cambiar de idea cuando quieras.', 'Publicamos datos deportivos del torneo. Si apareces y no quieres, escríbenos y lo retiramos.', 'No hace falta cuenta para ver la web.'],
    uso: ['Los horarios, los resultados y las clasificaciones son informativos y pueden cambiar. En caso de duda vale lo que diga la organización del torneo.'],
    propiedad: 'El escudo y el nombre del colegio y las fotografías pertenecen a sus titulares.',
    datos: [
      ['Datos del torneo: nombres de jugadores, equipos, goles, sanciones y fotos', 'Informar sobre el torneo', 'Interés legítimo en informar del torneo (art. 6.1.f RGPD); para las fotos, el permiso de la persona o de su familia (art. 6.1.a RGPD)', 'Mientras la web del torneo esté publicada o hasta que pidas retirarlos'],
      ['Estadísticas de visitas con Google Analytics: páginas vistas, tipo de dispositivo, zona aproximada e identificadores de cookies', 'Saber qué partes de la web se usan', 'Tu consentimiento en el aviso de cookies (art. 6.1.a RGPD)', 'El plazo configurado en Google Analytics; las cookies, hasta 2 años'],
      ['Correo de la cuenta de Google de quienes anotan el marcador', 'Comprobar que tienen permiso para anotar', 'Interés legítimo en proteger los resultados (art. 6.1.f RGPD)', 'Mientras sean anotadores'],
    ],
    terceros: [`<b>Google</b> guarda los datos y las fotos del torneo (Hojas de cálculo y Drive), por lo que recibe tu dirección IP al cargar la web. También presta el marcador en vivo y el acceso de quienes anotan (Firebase) y, solo si aceptas, las estadísticas (Analytics). ${ext('https://policies.google.com/privacy?hl=es', 'Privacidad de Google')}.`, COMPARTIR],
    ninos: 'En el torneo participan menores. Si eres alumno, o madre, padre o tutor, y quieres corregir o retirar un nombre, un dato o una foto, escríbenos y dinos cuál. No hace falta que expliques el motivo.',
    cookies: 'Esta web solo usa las cookies de Google Analytics, y solo si las aceptas. Si las rechazas, todo funciona igual. Para cambiar tu decisión, pulsa «Configurar cookies» en el pie de la portada: si las rechazas, dejamos de usarlas y las borramos.',
    guardado: [
      ['_ga y _ga_*', 'Cookies de Google Analytics: distinguen visitas. Solo si aceptas', 'Hasta 2 años, o hasta que las rechaces'],
      ['cookies-analitica', 'Tu decisión sobre las cookies', '12 meses; después volvemos a preguntar'],
      ['lang', 'El idioma que elegiste', 'Hasta que lo borres'],
      ['sheet:…', 'Copia de los datos del torneo, para que la web cargue antes', 'Se renueva en cada visita; hasta que la borres'],
      ['Datos de Firebase', 'La sesión de quienes anotan el marcador', 'Hasta que cierren la sesión'],
      COPIA('torneo-v1', 'de la web'),
    ],
    base: 'Salvo las cookies de Google Analytics, este almacenamiento',
  },
  {
    nombre: 'Laboratorio virtual', archivo: 'material-testing-lab/legal/index.html', color: '#1d4ed8',
    que: 'un laboratorio virtual de ensayos mecánicos',
    uso: ['Las simulaciones son educativas. Usan modelos simplificados y no sirven para diseñar piezas ni sustituyen un ensayo real o el criterio de un profesional.'],
    propiedad: `El contenido se distribuye con la licencia ${ext('https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es', 'CC BY-NC-SA 4.0')}.`,
    terceros: [TAILWIND],
    guardado: [COPIA('lab-ensayos-v2', 'del laboratorio')],
  },
  {
    nombre: 'Rifa escolar', archivo: 'rifa-escolar/legal/index.html', volver: '../index.html', color: '#b4232a',
    que: 'la web de la rifa escolar del viaje de fin de curso 2024/25 de 4.º de ESO',
    uso: ['La web es informativa: no vende boletos ni cobra nada. Los nombres y los boletos que aparecen en las listas son datos de muestra.', 'Las reglas de la rifa están en los <a href="../terms.html">términos y condiciones</a>.'],
    propiedad: 'El nombre y el logotipo del instituto y las fotografías pertenecen a sus titulares.',
    terceros: [FUENTES, '<b>OpenStreetMap, unpkg y cdnjs</b> entregan el mapa y los iconos de la página de contacto.', '<b>Amazon</b> entrega la foto de uno de los premios.'],
    guardado: [['currentLanguage', 'El idioma que elegiste', 'Hasta que lo borres']],
    soloNota: true,
  },
  {
    nombre: 'Mesa de Juegos', archivo: 'juegos-de-mesa/public/descargar/legal/index.html', color: '#0757c4',
    que: 'una app para llevar el marcador, los turnos y el azar de tus juegos de mesa', app: true,
    resumen: ['Los jugadores, las fotos y las partidas no salen de tu dispositivo, salvo que tú los compartas.'],
    uso: ['Guarda copias de seguridad si no quieres perder tus partidas: si borras los datos del navegador, no podemos recuperarlas.'],
    local: 'Los jugadores, las fotos, las partidas y los ajustes se guardan solo en tu dispositivo. No los recibimos ni podemos verlos. Una copia de seguridad o una imagen compartida va solo a donde tú la envíes. La app no carga las tarjetas ni el botón «Opinar»: solo están en la página de descarga.',
    terceros: [COMPARTIR],
    guardado: [['mesa-de-juegos (base de datos)', 'Jugadores, fotos, partidas y ajustes', 'Hasta que lo borres'], COPIA('mesa-de-juegos (caché)', 'de la app')],
  },
  { nombre: 'Ecualizador para Mac', archivo: 'Equalizador/docs/legal/index.html', color: '#0a62c4', que: 'la página de una app de ecualización para Mac', uso: MAC('Ecualizador'), terceros: [VERSIONES, COMPARTIR], guardado: [] },
  { nombre: 'Calculadora Gráfica', archivo: 'caluladora-graph-math/site/legal/index.html', color: '#0a62c4', que: 'la página de una calculadora gráfica para Mac', uso: [...MAC('Calculadora Gráfica'), 'Comprueba los resultados importantes por otro medio.'], propiedad: 'El código se distribuye con la licencia MIT.', terceros: [VERSIONES, COMPARTIR], guardado: [] },
  {
    nombre: 'Transcriptor para Mac', archivo: 'appTranscripcion/docs/legal/index.html', color: '#0a62c4', que: 'la página de una app que transcribe llamadas en tu Mac',
    uso: [...MAC('Transcriptor'), 'Antes de grabar a alguien, lee las <a href="../#aviso-legal">condiciones sobre grabaciones</a>: cumplir la ley es responsabilidad de quien graba.'],
    terceros: [VERSIONES, COMPARTIR], guardado: [],
  },
  {
    nombre: 'Historia de nuestro planeta', archivo: 'ErasDeLaTierra2/ErasTierra/legal/index.html', color: '#8a4b12', que: 'una web educativa sobre la historia de la Tierra',
    uso: ['El contenido es divulgativo: las fechas y las reconstrucciones son aproximadas.'],
    propiedad: 'El código se distribuye con la licencia MIT. Las imágenes de terceros pertenecen a sus titulares.',
    terceros: [FUENTES, TAILWIND, CDNJS], guardado: [COPIA('eras-tierra-v1', 'de la web')],
  },
  {
    nombre: 'Tabla periódica', archivo: 'tabla-periodica/legal/index.html', color: '#5b3fd6', que: 'una tabla periódica interactiva para aprender',
    uso: ['El contenido es educativo. Los datos sobre alimentos no son consejo médico ni de nutrición.'],
    terceros: [FUENTES],
    guardado: [['tema', 'Si prefieres el modo claro u oscuro', 'Hasta que lo borres'], ['modo', 'La vista que elegiste', 'Hasta que lo borres'], COPIA('tabla-v…', 'de la web')],
  },
  {
    nombre: 'Búho Focus', archivo: 'app-focus/conoce/legal/index.html', color: '#6a4bc4', que: 'un temporizador para estudiar por bloques', app: true,
    resumen: ['No hay cuentas: tu nombre, tus tareas y tus estadísticas no salen de tu dispositivo.'],
    uso: ['Las pausas activas son sugerencias generales, no consejo médico. Adáptalas a lo que puedas hacer.'],
    propiedad: 'El código se distribuye con la licencia MIT.',
    local: 'Tu nombre, la mascota, los proyectos, las tareas y las estadísticas se guardan solo en tu navegador. No los recibimos ni podemos verlos. Puedes borrarlos desde los ajustes de la app. Las notificaciones son opcionales y las crea tu propio dispositivo.',
    terceros: [FUENTES, COMPARTIR],
    guardado: [['buhofocus:v1', 'Ajustes, nombre, proyectos, tareas y estadísticas', 'Hasta que lo borres'], ['buhofocus:run', 'La sesión en marcha, para no perderla si cierras', 'Hasta que termina'], COPIA('buho-focus-v…', 'de la app')],
  },
  {
    nombre: 'MedTime', archivo: 'mis-medicinas-arcade/public/conoce/legal/index.html', color: '#5a35c8', que: 'una app para recordar medicinas y citas médicas', app: true, soloNota: true,
    resumen: ['Tus medicinas, citas y tomas no salen de tu dispositivo, salvo que tú compartas un informe, un resumen o un respaldo.', 'MedTime es una ayuda para recordar. No sustituye a tu médico.'],
    uso: ['MedTime no es un producto sanitario, no hace diagnósticos y no comprueba dosis ni interacciones. Sigue siempre las indicaciones de tu médico o farmacéutico. En una emergencia, llama al 112.', 'Una alarma puede fallar: por el ahorro de batería, los permisos o el volumen. En la versión web, ningún navegador garantiza alarmas con la página cerrada. No dependas solo de la app para una medicina importante.'],
    local: 'Las medicinas, las citas, las tomas y las fotos que añadas pueden revelar datos de salud. Se guardan solo en tu dispositivo: no los recibimos ni podemos verlos. Un informe, un resumen o un respaldo sale de tu dispositivo solo cuando tú lo compartes, y entonces depende de la app que elijas para enviarlo. Quien use tu dispositivo puede verlos.',
    extra: 'Las tarjetas y el botón «Opinar» se cargan en un espacio aislado que no puede leer tus medicinas.',
    terceros: [VERSIONES, COMPARTIR, '<b>La voz</b> la pone tu dispositivo o tu navegador, y algunos usan un servicio en internet para crearla. En ese caso, ese servicio recibe el texto que se lee en voz alta, que puede incluir el nombre de la medicina. Puedes desactivar la voz automática en los ajustes.'],
    guardado: [['mis-medicinas/v1', 'Medicinas, citas, tomas, fotos y ajustes', 'Hasta que lo borres'], COPIA('medtime-v1', 'de la app')],
  },
];

const tabla = (titulo, cabezas, filas) => `<div class="tabla" tabindex="0" role="region" aria-label="${titulo}"><table>
<thead><tr>${cabezas.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
<tbody>
${filas.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
const parrafos = lista => lista.map(p => `<p>${p}</p>`).join('\n');

function pagina(s) {
  const analitica = s.nombre === 'Torneo Al-Ándalus';
  const volver = s.volver ?? '../';
  const datos = [
    ['Dirección IP al abrir la página', 'Entregar el contenido y detectar abusos', 'Interés legítimo en que funcione y sea segura (art. 6.1.f RGPD)', 'El servicio de alojamiento la conserva según su política'],
    ...(s.datos ?? []),
    ['Totales de nuestras tarjetas: día, sitio, diseño e idioma', 'Saber cuántas veces se ven, se pulsan o se cierran', 'Interés legítimo en saber si son útiles (art. 6.1.f RGPD)', 'Sin plazo: son sumas que no identifican a nadie'],
    [s.soloNota || analitica ? 'Tu opinión: la nota, la página, el idioma y la fecha' : 'Tu opinión: la nota, la página, el idioma, la fecha y, si los añades, el tipo y el comentario', 'Mejorar el sitio', 'Tu consentimiento al enviarla (art. 6.1.a RGPD)', '12 meses'],
    ['Tu correo y tu mensaje, si nos escribes', 'Responderte', 'Interés legítimo en atender tu mensaje (art. 6.1.f RGPD)', 'Lo necesario para atenderte y, como máximo, 12 meses'],
  ];
  const resumen = [...(s.resumen ?? []), ...(analitica ? [] : ['No usamos cookies. Por eso no te pedimos que aceptes ninguna.']), 'Contamos cuántas veces se ven y se pulsan nuestras tarjetas, sin saber quién eres.'];
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Aviso legal, privacidad y cookies · ${s.nombre}</title>
<meta name="description" content="Quién está detrás de ${s.nombre}, qué datos se tratan y qué se guarda en tu dispositivo.">
<meta name="color-scheme" content="light dark">
<style>
:root{color-scheme:light dark;--fondo:#fff;--panel:#f4f5f8;--texto:#1b1d24;--suave:#4d5261;--linea:#d9dce4;--marca:${s.color};--enlace:var(--marca)}
@media (prefers-color-scheme:dark){:root{--fondo:#14161c;--panel:#1e212a;--texto:#f1f2f6;--suave:#b9becb;--linea:#383d4a;--enlace:#a9c7ff}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:16px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--fondo);color:var(--texto);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{background:var(--marca)}
header a{display:inline-flex;align-items:center;min-height:56px;color:#fff;font-weight:700;text-decoration:none}
header a:hover{text-decoration:underline}
header>*,main,footer>*{width:min(780px,100% - 36px);margin-inline:auto;display:block}
main{padding-block:36px 24px}
h1,h2,h3{line-height:1.2;text-wrap:balance}
h1{margin:0;font-size:clamp(1.8rem,1.4rem + 2vw,2.6rem)}
h2{margin:0 0 12px;font-size:1.55rem}
h3{margin:26px 0 6px;font-size:1.12rem}
p{margin:0 0 12px}
a{color:var(--enlace);text-underline-offset:3px;overflow-wrap:anywhere}
a:focus-visible,.tabla:focus-visible{outline:3px solid var(--enlace);outline-offset:3px}
header a:focus-visible{outline-color:#fff}
.sub{margin-top:8px;color:var(--suave)}
.resumen{margin:26px 0;padding:20px 22px;border-radius:14px;background:var(--panel)}
.resumen h2{font-size:1.15rem}
ul{margin:0 0 12px;padding-left:1.2em}
li{margin-bottom:6px}
nav{display:flex;flex-wrap:wrap;gap:4px 24px}
nav a{display:inline-flex;align-items:center;min-height:44px;font-weight:600}
section{margin-top:28px;padding-top:28px;border-top:1px solid var(--linea)}
.tabla{overflow-x:auto;margin:14px 0 18px;border:1px solid var(--linea);border-radius:12px}
table{width:100%;min-width:620px;border-collapse:collapse;font-size:.94rem;line-height:1.45}
th,td{padding:11px 13px;text-align:left;vertical-align:top;border-bottom:1px solid var(--linea)}
tbody tr:last-child>*{border-bottom:0}
thead th{background:var(--panel)}
footer{margin-top:24px;padding-block:24px 40px;border-top:1px solid var(--linea);color:var(--suave)}
</style>
</head>
<body>
<header><div><a href="${volver}">← ${s.nombre}</a></div></header>
<main>
<h1>Aviso legal, privacidad y cookies</h1>
<p class="sub">Última actualización: ${FECHA}.${s.app ? ' Vale para la app y para su página de presentación.' : ''}</p>
<div class="resumen"><h2>En pocas palabras</h2><ul>
${resumen.map(x => `<li>${x}</li>`).join('\n')}
</ul></div>
<nav aria-label="Apartados"><a href="#aviso">Aviso legal</a><a href="#privacidad">Privacidad</a><a href="#cookies">Cookies</a></nav>

<section id="aviso"><h2>Aviso legal</h2>
<h3>Quién está detrás</h3>
<p>${s.nombre} es ${s.que}. El responsable es Tu web a precio de estudiante (${WEB}), en Málaga. Puedes escribir a ${CORREO}. Los datos de identificación del responsable no se publican aquí por seguridad; si necesitas ejercer un derecho, pídelos por correo.</p>
<h3>Uso</h3>
${parrafos(s.uso)}
<h3>Propiedad intelectual</h3>
<p>${s.propiedad ? `${s.propiedad} ` : ''}Las marcas que se mencionan son de sus titulares.</p>
<h3>Responsabilidad</h3>
<p>Procuramos que todo funcione y que la información sea correcta, pero no podemos garantizar que no haya errores o interrupciones, ni controlamos las webs enlazadas. Nada de esto limita los derechos que te reconoce la ley.</p>
<h3>Ley aplicable</h3>
<p>Se aplica la legislación española, sin quitarte la protección que te dé la ley del país donde vives.</p></section>

<section id="privacidad"><h2>Privacidad</h2>
<h3>Responsable</h3>
<p>Tu web a precio de estudiante, ${CORREO}.</p>
${s.local ? `<h3>Lo que se queda en tu dispositivo</h3>\n<p>${s.local}</p>\n` : ''}<h3>Lo que sí tratamos</h3>
${tabla('Datos que se tratan', ['Qué', 'Para qué', 'Base legal', 'Cuánto tiempo'], datos)}
<p>Con las tarjetas y las opiniones, Cloudflare usa un momento tu dirección IP para limitar envíos abusivos. No la guardamos con los totales ni con las opiniones.${s.extra ? ` ${s.extra}` : ''}</p>
<h3>Quién interviene</h3>
<ul>
<li><b>GitHub</b> aloja la página y recibe tu dirección IP. ${ext('https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement', 'Privacidad de GitHub')}.</li>
${s.terceros.map(x => `<li>${x}</li>`).join('\n')}
<li><b>Cloudflare</b> entrega las tarjetas y el botón «Opinar», guarda los totales y las opiniones, y reenvía los correos que nos escribes. ${ext('https://www.cloudflare.com/es-es/privacypolicy/', 'Privacidad de Cloudflare')}.</li>
<li><b>Gmail, de Google,</b> es el buzón donde leemos tus correos.</li>
<li><b>Stripe</b>, solo si nos invitas a un café: el pago se hace en su página. No recibimos el número de tu tarjeta, pero vemos datos del pago, como el importe o el correo. ${ext('https://stripe.com/es/privacy', 'Privacidad de Stripe')}.</li>
</ul>
<p>Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En sus políticas explican las garantías que aplican.</p>
<h3>Menores</h3>
<p>${s.ninos ? `${s.ninos} ` : ''}En España, los menores de 14 años necesitan el permiso de sus padres o tutores para enviarnos datos, por ejemplo una opinión.</p>
<h3>Tus derechos</h3>
<p>Puedes pedir acceso a tus datos, corregirlos, borrarlos, oponerte a su uso, limitarlo o llevártelos a otro servicio, y retirar tu consentimiento, escribiendo a ${CORREO}.</p>
<p>Las opiniones no llevan nombre. Si quieres retirar la tuya, dinos en qué página y qué día la enviaste, e intentaremos encontrarla. También puedes reclamar ante la ${ext('https://www.aepd.es', 'Agencia Española de Protección de Datos')}.</p></section>

<section id="cookies"><h2>Cookies y almacenamiento</h2>
<p>${s.cookies ?? 'No usamos cookies propias, de publicidad ni de seguimiento.'}${s.guardado.length ? (analitica ? '' : ' Sí se guarda en tu navegador lo necesario para funcionar:') : ' Esta página tampoco guarda nada en tu navegador.'}</p>
${s.guardado.length ? `${tabla('Lo que se guarda en tu dispositivo', ['Nombre', 'Qué guarda', 'Hasta cuándo'], s.guardado)}
<p>${s.base ?? 'Este almacenamiento'} es necesario para el servicio que pides, así que la ley no exige tu consentimiento (art. 22.2 de la ${ext('https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758', 'LSSI')}). Puedes borrarlo desde los ajustes de tu navegador.</p>
` : ''}<p>Las webs que abras desde aquí, como Stripe o las redes sociales, tienen sus propias cookies. Si algún día usamos otras cookies que necesiten tu permiso, te lo pediremos antes y actualizaremos este texto.</p></section>
</main>
<footer><p>Un proyecto de <a href="https://tuwebapp.es/" target="_blank" rel="noopener">Tu web a precio de estudiante</a> · <a href="${volver}">Volver a ${s.nombre}</a></p></footer>
</body>
</html>
`;
}

for (const s of SITIOS) {
  const destino = resolve(RAIZ, s.archivo);
  if (!existsSync(resolve(RAIZ, s.archivo.split('/')[0]))) { console.error(`Falta la carpeta de ${s.nombre}`); process.exitCode = 1; continue; }
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, pagina(s));
  console.log(s.archivo);
}
