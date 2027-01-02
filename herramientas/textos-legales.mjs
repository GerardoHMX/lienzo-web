// Genera la página de aviso legal, privacidad y cookies de los sitios de Ejemplos, en español e inglés: npm run legales
// El inglés va en legal/en/ y sale del bloque «en» de cada sitio. Las dos versiones deben decir lo mismo.
// Escribe en las carpetas hermanas de este repositorio; después hay que publicar cada sitio.
// Si un sitio guarda algo nuevo o usa otro servicio, se cambia aquí y se vuelve a generar.
// Hojea (bilingüe) y Hora de cepillarse tienen su propia página y no salen de aquí.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const FECHA = { es: '27 de diciembre de 2026', en: 'December 27, 2026' };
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

const EN = {
  FUENTES: `<b>Google Fonts</b> delivers the typefaces and receives your IP address. ${ext('https://policies.google.com/privacy?hl=en', 'Google privacy')}.`,
  CDNJS: '<b>cdnjs, by Cloudflare,</b> delivers part of the code or the icons.',
  TAILWIND: '<b>Tailwind CSS</b> delivers the styles from its server.',
  COMPARTIR: '<b>Social networks and messaging apps</b> are only involved if you press their share buttons.',
  VERSIONES: '<b>GitHub</b> also tells the page which version is the latest and delivers the download.',
  COPIA: (nombre, que) => [nombre, `${que} files, so it opens without internet`, 'Until there is a new version or you delete it'],
  MAC: app => [`This page presents ${app}, a free app for Mac. It is offered as is: read the instructions and requirements before installing it.`],
  BORRES: 'Until you delete it',
};

const SITIOS = [
  {
    nombre: 'Torneo Al-Ándalus', archivo: 'TorneoEscolar-main/legal/index.html', color: '#8a6210',
    en: {
      que: 'the website of the Al-Ándalus school futsal tournament',
      resumen: ['Google Analytics is only turned on if you accept it, and you can change your mind at any time.', 'We publish sports data about the tournament. If you appear and do not want to, write to us and we will remove it.', 'You do not need an account to see the site.'],
      uso: ['Schedules, results and standings are for information and may change. If in doubt, what the tournament organizers say is what counts.'],
      propiedad: 'The school’s crest and name and the photographs belong to their owners.',
      datos: [
        ['Tournament data: names of players, teams, goals, sanctions and photos', 'To inform about the tournament', 'Legitimate interest in reporting on the tournament (GDPR art. 6.1.f); for photos, permission from the person or their family (GDPR art. 6.1.a)', 'While the tournament site is published or until you ask for removal'],
        ['Visit statistics with Google Analytics: pages viewed, device type, approximate area and cookie identifiers', 'To know which parts of the site are used', 'Your consent in the cookie notice (GDPR art. 6.1.a)', 'The period set in Google Analytics; the cookies, up to 2 years'],
        ['Email of the Google account of score keepers', 'To check they are allowed to keep the score', 'Legitimate interest in protecting the results (GDPR art. 6.1.f)', 'While they are score keepers'],
      ],
      terceros: [`<b>Google</b> stores the tournament’s data and photos (Sheets and Drive), so it receives your IP address when the site loads. It also provides the live scoreboard and score keepers’ sign-in (Firebase) and, only if you accept, the statistics (Analytics). ${ext('https://policies.google.com/privacy?hl=en', 'Google privacy')}.`, EN.COMPARTIR],
      ninos: 'Minors take part in the tournament. If you are a student, or a parent or guardian, and want to correct or remove a name, a piece of data or a photo, write to us and tell us which one. You do not need to explain why.',
      cookies: 'This site only uses Google Analytics cookies, and only if you accept them. If you reject them, everything works the same. To change your decision, press “Cookie settings” in the footer of the home page: if you reject them, we stop using them and delete them.',
      guardado: [
        ['_ga and _ga_*', 'Google Analytics cookies: they tell visits apart. Only if you accept', 'Up to 2 years, or until you reject them'],
        ['cookies-analitica', 'Your decision about cookies', '12 months; then we ask again'],
        ['lang', 'The language you chose', EN.BORRES],
        ['sheet:…', 'A copy of the tournament data, so the site loads sooner', 'Renewed on each visit; until you delete it'],
        ['Firebase data', 'The session of score keepers', 'Until they sign out'],
        EN.COPIA('torneo-v1', 'Site'),
      ],
      base: 'Except for Google Analytics cookies, this storage',
    },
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
    en: {
      nombre: 'Virtual laboratory',
      que: 'a virtual laboratory for mechanical tests',
      uso: ['The simulations are educational. They use simplified models and are not suitable for designing parts, nor do they replace a real test or professional judgment.'],
      propiedad: `The content is distributed under the ${ext('https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en', 'CC BY-NC-SA 4.0')} license.`,
      terceros: [EN.TAILWIND],
      guardado: [EN.COPIA('lab-ensayos-v2', 'Laboratory')],
    },
    que: 'un laboratorio virtual de ensayos mecánicos',
    uso: ['Las simulaciones son educativas. Usan modelos simplificados y no sirven para diseñar piezas ni sustituyen un ensayo real o el criterio de un profesional.'],
    propiedad: `El contenido se distribuye con la licencia ${ext('https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es', 'CC BY-NC-SA 4.0')}.`,
    terceros: [TAILWIND],
    guardado: [COPIA('lab-ensayos-v2', 'del laboratorio')],
  },
  {
    nombre: 'Rifa escolar', archivo: 'rifa-escolar/legal/index.html', volver: '../index.html', color: '#b4232a',
    en: {
      nombre: 'School raffle',
      que: 'the website of the 2024/25 end-of-year trip raffle for 4th-year ESO students',
      uso: ['The site is for information: it does not sell tickets or charge anything. The names and tickets shown in the lists are sample data.', 'The raffle rules are in the <a href="../terms.html">terms and conditions</a>.'],
      propiedad: 'The school’s name and logo and the photographs belong to their owners.',
      terceros: [EN.FUENTES, '<b>OpenStreetMap, unpkg and cdnjs</b> deliver the map and icons on the contact page.', '<b>Amazon</b> delivers the photo of one of the prizes.'],
      guardado: [['currentLanguage', 'The language you chose', EN.BORRES]],
    },
    que: 'la web de la rifa escolar del viaje de fin de curso 2024/25 de 4.º de ESO',
    uso: ['La web es informativa: no vende boletos ni cobra nada. Los nombres y los boletos que aparecen en las listas son datos de muestra.', 'Las reglas de la rifa están en los <a href="../terms.html">términos y condiciones</a>.'],
    propiedad: 'El nombre y el logotipo del instituto y las fotografías pertenecen a sus titulares.',
    terceros: [FUENTES, '<b>OpenStreetMap, unpkg y cdnjs</b> entregan el mapa y los iconos de la página de contacto.', '<b>Amazon</b> entrega la foto de uno de los premios.'],
    guardado: [['currentLanguage', 'El idioma que elegiste', 'Hasta que lo borres']],
    soloNota: true,
  },
  {
    nombre: 'Mesa de Juegos', archivo: 'juegos-de-mesa/public/descargar/legal/index.html', color: '#0757c4',
    en: {
      que: 'an app to keep the score, turns and chance elements of your board games',
      resumen: ['Players, photos and games never leave your device unless you share them.'],
      uso: ['Make backups if you do not want to lose your games: if you clear your browser data, we cannot recover them.'],
      local: 'Players, photos, games and settings are stored only on your device. We do not receive them and cannot see them. A backup or a shared image goes only where you send it. The app does not load the cards or the “Feedback” button: they are only on the download page.',
      terceros: [EN.COMPARTIR],
      guardado: [['mesa-de-juegos (database)', 'Players, photos, games and settings', EN.BORRES], EN.COPIA('mesa-de-juegos (cache)', 'App')],
    },
    que: 'una app para llevar el marcador, los turnos y el azar de tus juegos de mesa', app: true,
    resumen: ['Los jugadores, las fotos y las partidas no salen de tu dispositivo, salvo que tú los compartas.'],
    uso: ['Guarda copias de seguridad si no quieres perder tus partidas: si borras los datos del navegador, no podemos recuperarlas.'],
    local: 'Los jugadores, las fotos, las partidas y los ajustes se guardan solo en tu dispositivo. No los recibimos ni podemos verlos. Una copia de seguridad o una imagen compartida va solo a donde tú la envíes. La app no carga las tarjetas ni el botón «Opinar»: solo están en la página de descarga.',
    terceros: [COMPARTIR],
    guardado: [['mesa-de-juegos (base de datos)', 'Jugadores, fotos, partidas y ajustes', 'Hasta que lo borres'], COPIA('mesa-de-juegos (caché)', 'de la app')],
  },
  { nombre: 'Ecualizador para Mac', archivo: 'Equalizador/docs/legal/index.html', color: '#0a62c4',
    en: {
      nombre: 'Equalizer for Mac', que: 'the page of an equalizer app for Mac', uso: EN.MAC('Ecualizador'), terceros: [EN.VERSIONES, EN.COMPARTIR], guardado: [],
    }, que: 'la página de una app de ecualización para Mac', uso: MAC('Ecualizador'), terceros: [VERSIONES, COMPARTIR], guardado: [] },
  { nombre: 'Calculadora Gráfica', archivo: 'caluladora-graph-math/site/legal/index.html', color: '#0a62c4',
    en: {
      nombre: 'Graphing Calculator', que: 'the page of a graphing calculator for Mac', uso: [...EN.MAC('Calculadora Gráfica'), 'Check important results by other means.'], propiedad: 'The code is distributed under the MIT license.', terceros: [EN.VERSIONES, EN.COMPARTIR], guardado: [],
    }, que: 'la página de una calculadora gráfica para Mac', uso: [...MAC('Calculadora Gráfica'), 'Comprueba los resultados importantes por otro medio.'], propiedad: 'El código se distribuye con la licencia MIT.', terceros: [VERSIONES, COMPARTIR], guardado: [] },
  {
    nombre: 'Transcriptor para Mac', archivo: 'appTranscripcion/docs/legal/index.html', color: '#0a62c4',
    en: {
      nombre: 'Transcriber for Mac', que: 'the page of an app that transcribes calls on your Mac',
      uso: [...EN.MAC('Transcriptor'), 'Before recording anyone, read the <a href="../#aviso-legal">conditions on recordings</a> (in Spanish): complying with the law is the responsibility of whoever records.'],
      terceros: [EN.VERSIONES, EN.COMPARTIR], guardado: [],
    }, que: 'la página de una app que transcribe llamadas en tu Mac',
    uso: [...MAC('Transcriptor'), 'Antes de grabar a alguien, lee las <a href="../#aviso-legal">condiciones sobre grabaciones</a>: cumplir la ley es responsabilidad de quien graba.'],
    terceros: [VERSIONES, COMPARTIR], guardado: [],
  },
  {
    nombre: 'Historia de nuestro planeta', archivo: 'ErasDeLaTierra2/ErasTierra/legal/index.html', color: '#8a4b12',
    en: {
      nombre: 'History of our planet', que: 'an educational site about the history of the Earth',
      uso: ['The content is for general education: dates and reconstructions are approximate.'],
      propiedad: 'The code is distributed under the MIT license. Third-party images belong to their owners.',
      terceros: [EN.FUENTES, EN.TAILWIND, EN.CDNJS], guardado: [EN.COPIA('eras-tierra-v1', 'Site')],
    }, que: 'una web educativa sobre la historia de la Tierra',
    uso: ['El contenido es divulgativo: las fechas y las reconstrucciones son aproximadas.'],
    propiedad: 'El código se distribuye con la licencia MIT. Las imágenes de terceros pertenecen a sus titulares.',
    terceros: [FUENTES, TAILWIND, CDNJS], guardado: [COPIA('eras-tierra-v1', 'de la web')],
  },
  {
    nombre: 'Tabla periódica', archivo: 'tabla-periodica/legal/index.html', color: '#5b3fd6',
    en: {
      nombre: 'Periodic table', que: 'an interactive periodic table for learning',
      uso: ['The content is educational. The data about foods is not medical or nutritional advice.'],
      terceros: [EN.FUENTES],
      guardado: [['tema', 'Whether you prefer the table in light or dark mode', EN.BORRES], ['modo', 'The view you chose', EN.BORRES], EN.COPIA('tabla-v…', 'Site')],
    }, que: 'una tabla periódica interactiva para aprender',
    uso: ['El contenido es educativo. Los datos sobre alimentos no son consejo médico ni de nutrición.'],
    terceros: [FUENTES],
    guardado: [['tema', 'Si prefieres la tabla en modo claro u oscuro', 'Hasta que lo borres'], ['modo', 'La vista que elegiste', 'Hasta que lo borres'], COPIA('tabla-v…', 'de la web')],
  },
  {
    nombre: 'Búho Focus', archivo: 'app-focus/conoce/legal/index.html', color: '#6a4bc4',
    en: {
      que: 'a timer for studying in blocks',
      resumen: ['There are no accounts: your name, tasks and statistics never leave your device.'],
      uso: ['The active breaks are general suggestions, not medical advice. Adapt them to what you are able to do.'],
      propiedad: 'The code is distributed under the MIT license.',
      local: 'Your name, mascot, projects, tasks and statistics are stored only in your browser. We do not receive them and cannot see them. You can delete them in the app’s settings. Notifications are optional and are created by your own device.',
      terceros: [EN.FUENTES, EN.COMPARTIR],
      guardado: [['buhofocus:v1', 'Settings, name, projects, tasks and statistics', EN.BORRES], ['buhofocus:run', 'The session in progress, so you do not lose it if you close the app', 'Until it ends'], EN.COPIA('buho-focus-v…', 'App')],
    }, que: 'un temporizador para estudiar por bloques', app: true,
    resumen: ['No hay cuentas: tu nombre, tus tareas y tus estadísticas no salen de tu dispositivo.'],
    uso: ['Las pausas activas son sugerencias generales, no consejo médico. Adáptalas a lo que puedas hacer.'],
    propiedad: 'El código se distribuye con la licencia MIT.',
    local: 'Tu nombre, la mascota, los proyectos, las tareas y las estadísticas se guardan solo en tu navegador. No los recibimos ni podemos verlos. Puedes borrarlos desde los ajustes de la app. Las notificaciones son opcionales y las crea tu propio dispositivo.',
    terceros: [FUENTES, COMPARTIR],
    guardado: [['buhofocus:v1', 'Ajustes, nombre, proyectos, tareas y estadísticas', 'Hasta que lo borres'], ['buhofocus:run', 'La sesión en marcha, para no perderla si cierras', 'Hasta que termina'], COPIA('buho-focus-v…', 'de la app')],
  },
  {
    nombre: 'MedTime', archivo: 'mis-medicinas-arcade/public/conoce/legal/index.html', color: '#5a35c8',
    en: {
      que: 'an app to remember medicines and medical appointments',
      resumen: ['Your medicines, appointments and doses never leave your device unless you share a report, a summary or a backup.', 'MedTime is a reminder aid. It does not replace your doctor.'],
      uso: ['MedTime is not a medical device, does not make diagnoses and does not check doses or interactions. Always follow the instructions of your doctor or pharmacist. In an emergency, call 112.', 'An alarm can fail because of battery saving, permissions or volume. In the web version, no browser guarantees alarms with the page closed. Do not rely only on the app for an important medicine.'],
      local: 'The medicines, appointments, doses and photos you add may reveal health data. They are stored only on your device: we do not receive them and cannot see them. A report, a summary or a backup leaves your device only when you share it, and from then on it depends on the app you choose to send it. Anyone who uses your device can see them.',
      extra: 'The cards and the “Feedback” button load in an isolated space that cannot read your medicines.',
      terceros: [EN.VERSIONES, EN.COMPARTIR, '<b>The voice</b> comes from your device or browser, and some use an internet service to create it. In that case, that service receives the text read aloud, which may include the name of the medicine. You can turn off automatic reading in the settings.'],
      guardado: [['mis-medicinas/v1', 'Medicines, appointments, doses, photos and settings', EN.BORRES], EN.COPIA('medtime-v1', 'App')],
    }, que: 'una app para recordar medicinas y citas médicas', app: true, soloNota: true,
    resumen: ['Tus medicinas, citas y tomas no salen de tu dispositivo, salvo que tú compartas un informe, un resumen o un respaldo.', 'MedTime es una ayuda para recordar. No sustituye a tu médico.'],
    uso: ['MedTime no es un producto sanitario, no hace diagnósticos y no comprueba dosis ni interacciones. Sigue siempre las indicaciones de tu médico o farmacéutico. En una emergencia, llama al 112.', 'Una alarma puede fallar: por el ahorro de batería, los permisos o el volumen. En la versión web, ningún navegador garantiza alarmas con la página cerrada. No dependas solo de la app para una medicina importante.'],
    local: 'Las medicinas, las citas, las tomas y las fotos que añadas pueden revelar datos de salud. Se guardan solo en tu dispositivo: no los recibimos ni podemos verlos. Un informe, un resumen o un respaldo sale de tu dispositivo solo cuando tú lo compartes, y entonces depende de la app que elijas para enviarlo. Quien use tu dispositivo puede verlos.',
    extra: 'Las tarjetas y el botón «Opinar» se cargan en un espacio aislado que no puede leer tus medicinas.',
    terceros: [VERSIONES, COMPARTIR, '<b>La voz</b> la pone tu dispositivo o tu navegador, y algunos usan un servicio en internet para crearla. En ese caso, ese servicio recibe el texto que se lee en voz alta, que puede incluir el nombre de la medicina. Puedes desactivar la voz automática en los ajustes.'],
    guardado: [['mis-medicinas/v1', 'Medicinas, citas, tomas, fotos y ajustes', 'Hasta que lo borres'], COPIA('medtime-v1', 'de la app')],
  },
  {
    nombre: 'Verbo Rush', archivo: 'verbo-rush/public/conoce/legal/index.html', color: '#2f5a00', fecha: { es: '29 de diciembre de 2026', en: 'December 29, 2026' },
    en: {
      que: 'a game for learning English verbs',
      resumen: ['There are no accounts: the nickname and progress never leave your device, unless you share your achievements or duel image.', 'The microphone is optional, and we never record or receive your voice.'],
      uso: ['The content is educational. It may contain mistakes and does not replace a course or a teacher. The levels, from A1 to C1, are approximate.'],
      propiedad: 'The drawings are Microsoft Fluent Emoji (MIT license) and the typefaces, Saira and Saira Condensed (OFL license).',
      local: 'The nickname, avatar, settings, streak, medals, progress and any duel invitation you have not accepted yet are stored only on your device. We do not receive them and cannot see them. The achievements and duel images are created on your device and only go where you send them; they show your nickname only if you ask for it. The app does not load the cards or the “Feedback” button: they are only on the presentation page.',
      terceros: [EN.COMPARTIR, '<b>Your browser’s speech recognition</b> only works if you turn on the microphone. Some browsers send your voice to their maker’s servers, such as Google or Apple, to recognize it. Verbo Rush does not store recordings. You can turn it off in Profile.', '<b>The voice that reads the verbs</b> comes from your device or browser, and some use an internet service to create it. In that case, that service receives the word or sentence being read.'],
      ninos: 'The game is also meant for children from the age of 8. We ask them for no personal data: a nickname is enough, and it is better if it is not their real name. To turn on the microphone, you must be 14 or over or have an adult’s permission. On the presentation page, feedback is only a rating, with no text.',
      guardado: [['verbo-rush:progress', 'Nickname, avatar, settings, streak, medals and progress', EN.BORRES], ['verbo-rush:backup', 'A copy of the progress, only if it could not be read', EN.BORRES], EN.COPIA('workbox-precache-…', 'App')],
    }, que: 'un juego para aprender los verbos en inglés', app: true, soloNota: true,
    resumen: ['No hay cuentas: el apodo y el progreso no salen de tu dispositivo, salvo que compartas tu imagen de logros o del duelo.', 'El micrófono es opcional, y nunca grabamos ni recibimos tu voz.'],
    uso: ['El contenido es educativo. Puede tener errores y no sustituye un curso ni a un profesor. Los niveles, de A1 a C1, son aproximados.'],
    propiedad: 'Los dibujos son Fluent Emoji de Microsoft (licencia MIT) y las tipografías, Saira y Saira Condensed (licencia OFL).',
    local: 'El apodo, el avatar, los ajustes, la racha, las medallas, el progreso y el código de un duelo sin aceptar se guardan solo en tu dispositivo. No los recibimos ni podemos verlos. Las imágenes de logros y del duelo se crean en tu dispositivo y solo van a donde tú las envíes; llevan tu apodo solo si lo pides. La app no carga las tarjetas ni el botón «Opinar»: solo están en la página de presentación.',
    terceros: [COMPARTIR, '<b>El reconocimiento de voz de tu navegador</b> solo funciona si activas el micrófono. Algunos navegadores envían tu voz a los servidores de su fabricante, como Google o Apple, para reconocerla. Verbo Rush no guarda grabaciones. Puedes desactivarlo en Perfil.', '<b>La voz que lee los verbos</b> la pone tu dispositivo o tu navegador, y algunos usan un servicio en internet para crearla. En ese caso, ese servicio recibe la palabra o la frase que se lee.'],
    ninos: 'El juego también está pensado para niños desde 8 años. No les pedimos datos personales: basta con un apodo, y es mejor que no sea su nombre real. Para activar el micrófono hay que tener 14 años o más, o el permiso de un adulto. En la página de presentación, la opinión es solo una nota, sin texto.',
    guardado: [['verbo-rush:progress', 'Apodo, avatar, ajustes, racha, medallas y progreso', 'Hasta que lo borres'], ['verbo-rush:backup', 'Una copia del progreso, solo si no se pudo leer', 'Hasta que lo borres'], COPIA('workbox-precache-…', 'de la app')],
  },
  {
    nombre: '+Activo', archivo: 'fitness-app/landing/legal/index.html', color: '#0b4456', fecha: { es: '31 de diciembre de 2026', en: 'December 31, 2026' },
    en: {
      que: 'a free app with guided routines to help you move at home',
      resumen: ['There are no accounts: your nickname, settings and progress never leave your device, unless you share an image.'],
      uso: ['+Activo does not give medical advice or diagnoses, and does not replace health or exercise professionals, or therapy. If you have an injury or a medical condition, or you are pregnant, ask a health professional first. Stop if you feel chest pain, dizziness or unusual shortness of breath.', 'If you clear your browser data, your progress is deleted and we cannot recover it.'],
      local: 'Your nickname, goal, settings, challenge, the routines you do, how you felt and your medals are stored only on your device. We do not receive them and cannot see them. The images to share are created on your device and only go where you send them; they show the date and your nickname, which you can remove before sharing. The app does not load the cards or the “Feedback” button: they are only on the presentation page.',
      terceros: [EN.COMPARTIR, '<b>Your device or browser</b> only provides the voice if one of the app’s own recordings cannot be played. Some use an internet service to create it, and that service then receives the sentence being read.'],
      ninos: 'Anyone under 18 should use the app with an adult. We ask them for no personal data: a nickname is enough, and it is better if it is not their real name. On the presentation page, feedback is only a rating, with no text.',
      guardado: [['fitness-app (database)', 'Nickname, settings, challenge, completed routines and medals', EN.BORRES], ['mas-activo:sesion', 'The routine you left halfway, so you can resume it', 'Until you finish or discard it'], ['mas-activo:idioma', 'The language of the presentation page, only if you choose it', EN.BORRES], EN.COPIA('workbox-precache-…', 'App')],
    },
    que: 'una app gratuita con rutinas guiadas para moverte en casa', app: true, soloNota: true,
    resumen: ['No hay cuentas: tu apodo, tus ajustes y tu avance no salen de tu dispositivo, salvo que compartas una imagen.'],
    uso: ['+Activo no da consejo médico, no diagnostica y no sustituye a profesionales de la salud, del ejercicio ni a la terapia. Si tienes una lesión, una enfermedad o estás en el embarazo, consulta antes a un profesional de la salud. Detente si sientes dolor en el pecho, mareo o falta de aire inusual.', 'Si borras los datos del navegador, se borra tu avance y no podemos recuperarlo.'],
    local: 'Tu apodo, tu objetivo, tus ajustes, tu reto, las rutinas que haces, cómo te sentiste y tus medallas se guardan solo en tu dispositivo. No los recibimos ni podemos verlos. Las imágenes para compartir se crean en tu dispositivo y solo van a donde tú las envíes; llevan la fecha y tu apodo, que puedes quitar antes de compartir. La app no carga las tarjetas ni el botón «Opinar»: solo están en la página de presentación.',
    terceros: [COMPARTIR, '<b>Tu dispositivo o tu navegador</b> pone la voz solo si una grabación de la app no se puede reproducir. Algunos usan un servicio en internet para crearla, y entonces ese servicio recibe la frase que se lee.'],
    ninos: 'Quien sea menor de edad debe usar la app con una persona adulta. No les pedimos datos personales: basta con un apodo, y es mejor que no sea su nombre real. En la página de presentación, la opinión es solo una nota, sin texto.',
    guardado: [['fitness-app (base de datos)', 'Apodo, ajustes, reto, rutinas hechas y medallas', 'Hasta que lo borres'], ['mas-activo:sesion', 'La rutina que dejaste a medias, para retomarla', 'Hasta que la termines o la descartes'], ['mas-activo:idioma', 'El idioma de la página de presentación, solo si lo eliges', 'Hasta que lo borres'], COPIA('workbox-precache-…', 'de la app')],
  },
  {
    nombre: 'Al Filo', archivo: 'ai-Filo/web/public/conoce/legal/index.html', color: '#8f3803', fecha: { es: '2 de enero de 2027', en: 'January 2, 2027' },
    en: {
      que: 'a game of dilemmas told as a manga. It is in Spanish',
      resumen: ['There are no accounts: your game and what you write stay on your device.', 'If you challenge someone, your decisions travel inside the link and never reach our server.'],
      uso: ['The stories and characters are fiction. The game invites you to think: it does not say what is right, and it does not replace professional help. If something is weighing on you, the game menu has “¿Necesitas hablar?”, with helplines.'],
      propiedad: 'The stories, characters and illustrations are part of the project. The sounds are our own, except for the hallway murmur, which is based on a public domain recording (CC0). The typefaces are Barlow Condensed and Comic Neue (OFL license).',
      local: 'Your decisions, what you write, your settings, the age confirmation and the challenges you receive are stored only on your device. When you challenge someone, the link carries only your two decisions: not your name, nor what you wrote. That part of the link never reaches our server, but anyone who has the link can see it. The game does not load the cards or the “Feedback” button: they are only on the presentation page.',
      terceros: [EN.COMPARTIR],
      ninos: 'Al Filo is meant for people aged 14 or over, and the game asks when you enter. We ask for no name or other personal data. On the presentation page, feedback is only a rating, with no text.',
      guardado: [['al-filo:1', 'Settings, age confirmation, unfinished games, what you write and the challenges received', EN.BORRES]],
    },
    que: 'un juego de dilemas contados como un manga', app: true, soloNota: true,
    resumen: ['No hay cuentas: tu partida y lo que escribes se quedan en tu dispositivo.', 'Si retas a alguien, tus decisiones viajan dentro del enlace y no llegan a nuestro servidor.'],
    uso: ['Las historias y los personajes son ficción. El juego invita a pensar: no dice qué está bien ni sustituye la ayuda de un profesional. Si algo te pesa, en el menú del juego tienes «¿Necesitas hablar?», con teléfonos de ayuda.'],
    propiedad: 'Las historias, los personajes y las ilustraciones forman parte del proyecto. Los sonidos son propios, salvo el murmullo del pasillo, que parte de una grabación de dominio público (CC0). Las tipografías son Barlow Condensed y Comic Neue (licencia OFL).',
    local: 'Tus decisiones, lo que escribes, los ajustes, la confirmación de edad y los retos que recibes se guardan solo en tu dispositivo. Al retar a alguien, el enlace lleva solo tus dos decisiones: ni tu nombre ni lo que escribiste. Esa parte del enlace no llega a nuestro servidor, pero cualquiera que tenga el enlace puede verla. El juego no carga las tarjetas ni el botón «Opinar»: solo están en la página de presentación.',
    terceros: [COMPARTIR],
    ninos: 'Al Filo está pensado para personas de 14 años o más, y el juego lo pregunta al entrar. No pedimos tu nombre ni otros datos personales. En la página de presentación, la opinión es solo una nota, sin texto.',
    guardado: [['al-filo:1', 'Ajustes, confirmación de edad, partidas a medias, lo que escribes y los retos recibidos', 'Hasta que lo borres']],
  },
];

// Textos comunes a todos los sitios.
const TXT = {
  es: {
    titulo: 'Aviso legal, privacidad y cookies', desc: n => `Quién está detrás de ${n}, qué datos se tratan y qué se guarda en tu dispositivo.`,
    idioma: 'Idioma', oscuro: 'Tema oscuro', claro: 'Tema claro', fecha: 'Última actualización', app: ' Vale para la app y para su página de presentación.',
    resumen: 'En pocas palabras', sinCookies: 'No usamos cookies. Por eso no te pedimos que aceptes ninguna.', tarjetas: 'Contamos cuántas veces se ven y se pulsan nuestras tarjetas, sin saber quién eres.',
    apartados: 'Apartados', aviso: 'Aviso legal', privacidad: 'Privacidad',
    quien: 'Quién está detrás', es: 'es', quienP: `El responsable es Tu web a precio de estudiante (${WEB}), en Málaga. Puedes escribir a ${CORREO}. Los datos de identificación del responsable no se publican aquí por seguridad; si necesitas ejercer un derecho, pídelos por correo.`,
    uso: 'Uso', propiedad: 'Propiedad intelectual', marcas: 'Las marcas que se mencionan son de sus titulares.',
    resp: 'Responsabilidad', respP: 'Procuramos que todo funcione y que la información sea correcta, pero no podemos garantizar que no haya errores o interrupciones, ni controlamos las webs enlazadas. Nada de esto limita los derechos que te reconoce la ley.',
    ley: 'Ley aplicable', leyP: 'Se aplica la legislación española, sin quitarte la protección que te dé la ley del país donde vives.',
    responsable: 'Responsable', local: 'Lo que se queda en tu dispositivo', tratamos: 'Lo que sí tratamos', tablaDatos: 'Datos que se tratan', cabDatos: ['Qué', 'Para qué', 'Base legal', 'Cuánto tiempo'],
    ip: ['Dirección IP al abrir la página', 'Entregar el contenido y detectar abusos', 'Interés legítimo en que funcione y sea segura (art. 6.1.f RGPD)', 'El servicio de alojamiento la conserva según su política'],
    totales: ['Totales de nuestras tarjetas: día, sitio, diseño e idioma', 'Saber cuántas veces se ven, se pulsan o se cierran', 'Interés legítimo en saber si son útiles (art. 6.1.f RGPD)', 'Sin plazo: son sumas que no identifican a nadie'],
    opinion: nota => [nota ? 'Tu opinión: la nota, la página, el idioma y la fecha' : 'Tu opinión: la nota, la página, el idioma, la fecha y, si los añades, el tipo y el comentario', 'Mejorar el sitio', 'Tu consentimiento al enviarla (art. 6.1.a RGPD)', '12 meses'],
    correo: ['Tu correo y tu mensaje, si nos escribes', 'Responderte', 'Interés legítimo en atender tu mensaje (art. 6.1.f RGPD)', 'Lo necesario para atenderte y, como máximo, 12 meses'],
    abuso: 'Con las tarjetas y las opiniones, Cloudflare usa un momento tu dirección IP para limitar envíos abusivos. No la guardamos con los totales ni con las opiniones.',
    interviene: 'Quién interviene',
    github: `<b>GitHub</b> aloja la página y recibe tu dirección IP. ${ext('https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement', 'Privacidad de GitHub')}.`,
    comunes: [
      `<b>Cloudflare</b> entrega las tarjetas y el botón «Opinar», guarda los totales y las opiniones, y reenvía los correos que nos escribes. ${ext('https://www.cloudflare.com/es-es/privacypolicy/', 'Privacidad de Cloudflare')}.`,
      '<b>Gmail, de Google,</b> es el buzón donde leemos tus correos.',
      `<b>Stripe</b>, solo si nos invitas a un café: el pago se hace en su página. No recibimos el número de tu tarjeta, pero vemos datos del pago, como el importe o el correo. ${ext('https://stripe.com/es/privacy', 'Privacidad de Stripe')}.`,
    ],
    fuera: 'Estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En sus políticas explican las garantías que aplican.',
    menores: 'Menores', sinNombre: 'No escribas tu nombre ni otros datos personales en el comentario de una opinión.',
    derechos: 'Tus derechos', derechosP: `Puedes pedir acceso a tus datos, corregirlos, borrarlos, oponerte a su uso, limitarlo o llevártelos a otro servicio, y retirar tu consentimiento, escribiendo a ${CORREO}.`,
    opinionesP: `Las opiniones no llevan nombre. Si quieres retirar la tuya, dinos en qué página y qué día la enviaste, e intentaremos encontrarla. También puedes reclamar ante la ${ext('https://www.aepd.es', 'Agencia Española de Protección de Datos')}.`,
    cookies: 'Cookies y almacenamiento', cookiesP: 'No usamos cookies propias, de publicidad ni de seguimiento.', guarda: 'En tu navegador se guarda lo necesario para funcionar:',
    tablaGuardado: 'Lo que se guarda en tu dispositivo', cabGuardado: ['Nombre', 'Qué guarda', 'Hasta cuándo'], tema: ['legal-tema', 'El tema claro u oscuro de esta página de textos legales, solo si lo cambias', 'Hasta que lo borres'],
    base: 'Este almacenamiento', necesario: `es necesario para el servicio que pides, así que la ley no exige tu consentimiento (art. 22.2 de la ${ext('https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758', 'LSSI')}). Puedes borrarlo desde los ajustes de tu navegador.`,
    otras: 'Las webs que abras desde aquí, como Stripe o las redes sociales, tienen sus propias cookies. Si algún día usamos otras cookies que necesiten tu permiso, te lo pediremos antes y actualizaremos este texto.',
    proyecto: 'Un proyecto de', volver: 'Volver a',
  },
  en: {
    titulo: 'Legal notice, privacy and cookies', desc: n => `Who is behind ${n}, what data is processed and what is stored on your device.`,
    idioma: 'Language', oscuro: 'Dark theme', claro: 'Light theme', fecha: 'Last updated', app: ' It covers the app and its presentation page.',
    resumen: 'In short', sinCookies: 'We do not use cookies. That is why we do not ask you to accept any.', tarjetas: 'We count how many times our cards are seen and pressed, without knowing who you are.',
    apartados: 'Sections', aviso: 'Legal notice', privacidad: 'Privacy',
    quien: 'Who is behind it', es: 'is', quienP: `The controller is Tu web a precio de estudiante (${WEB}), in Málaga, Spain. You can write to ${CORREO}. The controller’s identification details are not published here for security reasons; if you need them to exercise a right, ask for them by email.`,
    uso: 'Use', propiedad: 'Intellectual property', marcas: 'Any brands mentioned belong to their owners.',
    resp: 'Liability', respP: 'We try to keep everything working and the information correct, but we cannot guarantee there will be no errors or interruptions, and we do not control linked sites. None of this limits the rights the law gives you.',
    ley: 'Applicable law', leyP: 'Spanish law applies, without removing the protection given by the law of the country where you live.',
    responsable: 'Controller', local: 'What stays on your device', tratamos: 'What we do process', tablaDatos: 'Data processed', cabDatos: ['What', 'What for', 'Legal basis', 'How long'],
    ip: ['IP address when you open the page', 'To deliver the content and detect abuse', 'Legitimate interest in keeping it working and secure (GDPR art. 6.1.f)', 'The hosting service keeps it according to its policy'],
    totales: ['Totals from our cards: day, site, design and language', 'To know how many times they are seen, pressed or closed', 'Legitimate interest in knowing whether they are useful (GDPR art. 6.1.f)', 'No limit: they are sums that identify no one'],
    opinion: nota => [nota ? 'Your feedback: the rating, page, language and date' : 'Your feedback: the rating, page, language, date and, if you add them, the type and comment', 'To improve the site', 'Your consent when you send it (GDPR art. 6.1.a)', '12 months'],
    correo: ['Your email address and message, if you write to us', 'To reply to you', 'Legitimate interest in answering your message (GDPR art. 6.1.f)', 'As long as needed to help you, and 12 months at most'],
    abuso: 'With the cards and feedback, Cloudflare briefly uses your IP address to limit abusive submissions. We do not store it with the totals or the feedback.',
    interviene: 'Who is involved',
    github: `<b>GitHub</b> hosts the page and receives your IP address. ${ext('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub privacy')}.`,
    comunes: [
      `<b>Cloudflare</b> delivers the cards and the “Feedback” button, stores the totals and feedback, and forwards the emails you send us. ${ext('https://www.cloudflare.com/privacypolicy/', 'Cloudflare privacy')}.`,
      '<b>Gmail, by Google,</b> is the mailbox where we read your emails.',
      `<b>Stripe</b>, only if you buy us a coffee: you pay on its page. We do not receive your card number, but we see payment details such as the amount or email. ${ext('https://stripe.com/privacy', 'Stripe privacy')}.`,
    ],
    fuera: 'These providers may process data outside the European Economic Area. Their policies explain the safeguards they apply.',
    menores: 'Minors', sinNombre: 'Do not write your name or other personal data in a feedback comment.',
    derechos: 'Your rights', derechosP: `You can ask to access, correct or delete your data, object to its use, restrict it or take it to another service, and withdraw your consent, by writing to ${CORREO}.`,
    opinionesP: `Feedback carries no name. If you want to withdraw yours, tell us on which page and what day you sent it, and we will try to find it. You can also complain to the ${ext('https://www.aepd.es', 'Spanish Data Protection Agency')}.`,
    cookies: 'Cookies and storage', cookiesP: 'We do not use cookies of our own, for advertising or for tracking.', guarda: 'Your browser stores what is needed to work:',
    tablaGuardado: 'What is stored on your device', cabGuardado: ['Name', 'What it stores', 'Until when'], tema: ['legal-tema', 'The light or dark theme of this legal page, only if you change it', 'Until you delete it'],
    base: 'This storage', necesario: `is necessary for the service you ask for, so the law does not require your consent (art. 22.2 of the Spanish ${ext('https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758', 'LSSI')}). You can delete it in your browser’s settings.`,
    otras: 'Sites you open from here, such as Stripe or social networks, have their own cookies. If we ever use other cookies that need your permission, we will ask you first and update this text.',
    proyecto: 'A project by', volver: 'Back to',
  },
};

const tabla = (titulo, cabezas, filas) => `<div class="tabla" tabindex="0" role="region" aria-label="${titulo}"><table>
<thead><tr>${cabezas.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
<tbody>
${filas.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
const parrafos = lista => lista.map(p => `<p>${p}</p>`).join('\n');
const OSCURO = 'color-scheme:dark;--fondo:#14161c;--panel:#1e212a;--texto:#f1f2f6;--suave:#b9becb;--linea:#383d4a;--enlace:#a9c7ff';

function pagina(base, l) {
  const t = TXT[l];
  const s = l === 'en' ? { ...base, ...base.en } : base;
  const analitica = Boolean(base.cookies);
  const soloNota = base.soloNota || analitica; // «Opinar» sin comentario
  const volver = (l === 'en' ? '../' : '') + (base.volver ?? '../');
  const datos = [t.ip, ...(s.datos ?? []), t.totales, t.opinion(soloNota), t.correo];
  const resumen = [...(s.resumen ?? []), ...(analitica ? [] : [t.sinCookies]), t.tarjetas];
  const idiomas = [['es', 'Español', l === 'es' ? './' : '../'], ['en', 'English', l === 'es' ? 'en/' : './']]
    .map(([x, nombre, href]) => `<a href="${href}" hreflang="${x}" lang="${x}" aria-label="${x.toUpperCase()}, ${nombre}"${x === l ? ' aria-current="true"' : ''}>${x.toUpperCase()}</a>`).join('');
  const html = `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.titulo} · ${s.nombre}</title>
<meta name="description" content="${t.desc(s.nombre)}">
<script>try{const t=localStorage.getItem('legal-tema');if(t==='claro'||t==='oscuro')document.documentElement.dataset.tema=t}catch{}</script>
<style>
:root{color-scheme:light;--fondo:#fff;--panel:#f4f5f8;--texto:#1b1d24;--suave:#4d5261;--linea:#d9dce4;--marca:${s.color};--enlace:var(--marca)}
@media (prefers-color-scheme:dark){:root:not([data-tema=claro]){${OSCURO}}}
:root[data-tema=oscuro]{${OSCURO}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:16px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--fondo);color:var(--texto);font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{background:var(--marca);color:#fff}
header>*,main,footer>*{width:min(780px,100% - 36px);margin-inline:auto}
header>div{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding-block:6px}
header a,header button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;color:#fff;font:inherit;font-weight:700;line-height:1.2;text-decoration:none}
.volver{margin-right:auto}
.volver:hover{text-decoration:underline}
.idiomas{display:flex;overflow:hidden;border:1px solid rgb(255 255 255/.65);border-radius:12px}
.idiomas a{min-width:46px}
.idiomas a:hover,#tema:hover{background:rgb(255 255 255/.18)}
.idiomas [aria-current]{background:#fff;color:var(--marca)}
#tema{width:46px;padding:0;border:1px solid rgb(255 255 255/.65);border-radius:12px;background:none;cursor:pointer}
#tema svg{width:20px;height:20px}
main{padding-block:36px 24px}
h1,h2,h3{line-height:1.2;text-wrap:balance}
h1{margin:0;font-size:clamp(1.8rem,1.4rem + 2vw,2.6rem)}
h2{margin:0 0 12px;font-size:1.55rem}
h3{margin:26px 0 6px;font-size:1.12rem}
p{margin:0 0 12px}
a{color:var(--enlace);text-underline-offset:3px;overflow-wrap:anywhere}
a:focus-visible,button:focus-visible,.tabla:focus-visible{outline:3px solid var(--enlace);outline-offset:3px}
header :focus-visible{outline-color:#fff}
.idiomas a:focus-visible{outline-offset:-5px}
.idiomas [aria-current]:focus-visible{outline-color:var(--marca)}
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
<header><div><a class="volver" href="${volver}">← ${s.nombre}</a><div class="idiomas" role="group" aria-label="${t.idioma}">${idiomas}</div><button id="tema" type="button" data-oscuro="${t.oscuro}" data-claro="${t.claro}" hidden></button></div></header>
<main>
<h1>${t.titulo}</h1>
<p class="sub">${t.fecha}: ${(s.fecha ?? FECHA)[l]}.${s.app ? t.app : ''}</p>
<div class="resumen"><h2>${t.resumen}</h2><ul>
${resumen.map(x => `<li>${x}</li>`).join('\n')}
</ul></div>
<nav aria-label="${t.apartados}"><a href="#aviso">${t.aviso}</a><a href="#privacidad">${t.privacidad}</a><a href="#cookies">Cookies</a></nav>

<section id="aviso"><h2>${t.aviso}</h2>
<h3>${t.quien}</h3>
<p>${s.nombre} ${t.es} ${s.que}. ${t.quienP}</p>
<h3>${t.uso}</h3>
${parrafos(s.uso)}
<h3>${t.propiedad}</h3>
<p>${s.propiedad ? `${s.propiedad} ` : ''}${t.marcas}</p>
<h3>${t.resp}</h3>
<p>${t.respP}</p>
<h3>${t.ley}</h3>
<p>${t.leyP}</p></section>

<section id="privacidad"><h2>${t.privacidad}</h2>
<h3>${t.responsable}</h3>
<p>Tu web a precio de estudiante, ${CORREO}.</p>
${s.local ? `<h3>${t.local}</h3>\n<p>${s.local}</p>\n` : ''}<h3>${t.tratamos}</h3>
${tabla(t.tablaDatos, t.cabDatos, datos)}
<p>${t.abuso}${soloNota ? '' : ` ${t.sinNombre}`}${s.extra ? ` ${s.extra}` : ''}</p>
<h3>${t.interviene}</h3>
<ul>
${[t.github, ...s.terceros, ...t.comunes].map(x => `<li>${x}</li>`).join('\n')}
</ul>
<p>${t.fuera}</p>
${s.ninos ? `<h3>${t.menores}</h3>\n<p>${s.ninos}</p>\n` : ''}<h3>${t.derechos}</h3>
<p>${t.derechosP}</p>
<p>${t.opinionesP}</p></section>

<section id="cookies"><h2>${t.cookies}</h2>
<p>${s.cookies ?? t.cookiesP} ${t.guarda}</p>
${tabla(t.tablaGuardado, t.cabGuardado, [...s.guardado, t.tema])}
<p>${s.base ?? t.base} ${t.necesario}</p>
<p>${t.otras}</p></section>
</main>
<footer><p>${t.proyecto} <a href="https://tuwebapp.es/" target="_blank" rel="noopener">Tu web a precio de estudiante</a> · <a href="${volver}">${t.volver} ${s.nombre}</a></p></footer>
<script>
(() => {
  const raiz = document.documentElement, boton = document.getElementById('tema'), sistema = matchMedia('(prefers-color-scheme:dark)');
  const oscuro = () => raiz.dataset.tema ? raiz.dataset.tema === 'oscuro' : sistema.matches;
  const SOL = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', LUNA = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>';
  const pintar = () => {
    boton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (oscuro() ? SOL : LUNA) + '</svg>';
    boton.title = oscuro() ? boton.dataset.claro : boton.dataset.oscuro;
    boton.setAttribute('aria-label', boton.title);
  };
  boton.hidden = false;
  boton.addEventListener('click', () => {
    raiz.dataset.tema = oscuro() ? 'claro' : 'oscuro';
    try { localStorage.setItem('legal-tema', raiz.dataset.tema); } catch {}
    pintar();
  });
  sistema.addEventListener('change', pintar);
  pintar();
  // Al cambiar de idioma se sigue en el mismo apartado.
  document.querySelector('.idiomas').addEventListener('click', e => { const a = e.target.closest('a'); if (a) a.hash = location.hash; });
})();
</script>
</body>
</html>
`;
  if (l === 'es') return html;
  // La versión en inglés está una carpeta más adentro.
  return html.replace(/(<main>[\s\S]*<\/main>)/, m => m.replaceAll('href="../', 'href="../../'));
}

// Con un nombre solo se genera ese sitio: npm run legales -- "Verbo Rush"
const solo = process.argv[2];
if (solo && !SITIOS.some(s => s.nombre === solo)) { console.error(`No hay ningún sitio llamado ${solo}`); process.exit(1); }
for (const s of SITIOS.filter(s => !solo || s.nombre === solo)) {
  if (!existsSync(resolve(RAIZ, s.archivo.split('/')[0]))) { console.error(`Falta la carpeta de ${s.nombre}`); process.exitCode = 1; continue; }
  for (const [l, archivo] of [['es', s.archivo], ['en', s.archivo.replace(/index\.html$/, 'en/index.html')]]) {
    const destino = resolve(RAIZ, archivo);
    mkdirSync(dirname(destino), { recursive: true });
    writeFileSync(destino, pagina(s, l));
    console.log(archivo);
  }
}
