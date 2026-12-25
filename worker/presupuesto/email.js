/* =========================================================
   PRESUPUESTO — LOS DOS CORREOS

   correoSolicitud: el que recibes tú, siempre en español.
   correoCopia: el que recibe el cliente, en el idioma de la web.
   No repite nada de lo que escribió, solo las opciones marcadas:
   así nadie puede usar el formulario para mandar sus propios
   mensajes a otras personas.

   Solo tablas y estilos en línea: Gmail y Outlook ignoran lo
   demás. Las fuentes de la web tampoco cargan ahí, por eso Arial.
========================================================= */

import { escapeHtml as e } from '../contacto/email.js';
import { OPCIONES } from './opciones.js';

const MARCA = ['Tu web a precio de estudiante', 'Your website at a student price'];

const ETIQUETAS = {
    secciones: ['Secciones', 'Sections'],
    contacto: ['Contacto', 'Contact'],
    funciones: ['Funciones', 'Features'],
    estilo: ['Imagen', 'Look'],
    accion: ['Objetivo', 'Goal'],
    evitar: ['Evitar', 'Avoid'],
};

/* [para ti, para el cliente, para el cliente en inglés] */
const DATOS = {
    tengo: ['Ya tiene', 'Ya tienes', 'You already have'],
    actual: ['Web actual'],
    material: ['Enviará textos y fotos', 'Me enviarás textos y fotos', 'Texts and photos'],
    fecha: ['La necesita', 'La necesitas', 'You need it'],
    dinero: ['Inversión', 'Inversión', 'Budget'],
    pago: ['Forma de pago', 'Forma de pago', 'Payment'],
    descuento: ['Descuento del 10 %', 'Descuento del 10 %', '10% discount'],
    extras: ['Extras', 'Extras', 'Extras'],
};


/* ---------- el correo que recibes tú ---------- */

export function correoSolicitud({ camino, idioma, r }, sitio) {
    const pide = titulo(camino, r);
    const corto = primerNombre(r.nombre) || r.nombre;
    const wa = enlaceWhatsApp(r.whatsapp);

    const negocio = [['A qué se dedica', r.dedicas], ['Su público', lista(r.quien)]];
    const etiquetas = grupos(r, 0);
    const datos = Object.keys(DATOS).map((id) => [DATOS[id][0], Array.isArray(r[id]) ? lista(r[id]) : r[id]]);
    const enlaces = (r.urls ?? []).map((x) => [x.u, x.w].filter(Boolean).join('\n'));

    const html = pagina({
        lang: 'es',
        sitio,
        marca: MARCA[0],
        resumen: `${pide}. ${r.dedicas}`,
        cabecera: `
          <h1 style="margin:0;font-size:34px;line-height:1.12;color:#ffffff">${e(r.nombre)}</h1>
          <p style="margin:8px 0 0;font-size:19px;line-height:1.4;color:#ffffff">${e(pide)}</p>
          <p style="margin:14px 0 0;font-size:16px;line-height:1.5;color:#ffffff"><a href="mailto:${e(r.correo)}" style="color:#ffffff">${e(r.correo)}</a>${r.whatsapp ? `<br>${e(r.whatsapp)}` : ''}</p>
          <p style="margin:12px 0 0">${boton(`Responder a ${corto}`, `mailto:${r.correo}?subject=${encodeURIComponent('Tu presupuesto web')}`, '#ffd23f', '#121429')}${wa ? boton('Abrir WhatsApp', wa, '#2b44ff', '#ffffff') : ''}</p>`,
        bloques: [
            bloque('Su negocio', filas(negocio)),
            r.idea && bloque('Su idea', parrafo(r.idea)),
            etiquetas.length && bloque('Qué quiere en su web', tablaEtiquetas(etiquetas)),
            enlaces.length && bloque('Páginas que le inspiran', enlaces.map(parrafo).join('')),
            bloque('Plazos y presupuesto', filas(datos)),
            r.nota && bloque('Algo más que deba saber', parrafo(r.nota)),
        ],
        pie: `Solicitud enviada desde el asistente de presupuesto${idioma === 'en' ? ', con la web en inglés' : ''}. Al responder, escribes directamente a ${corto}.`,
    });

    const text = [
        'Nueva solicitud de presupuesto',
        lineas([['Nombre', r.nombre], ['Pide', pide], ['Correo', r.correo], ['WhatsApp', r.whatsapp], ...negocio]),
        r.idea && `Su idea:\n${r.idea}`,
        lineas(etiquetas.map(([k, v]) => [k, v.join(', ')])),
        enlaces.length && `Páginas que le inspiran:\n${enlaces.join('\n')}`,
        lineas(datos),
        r.nota && `Algo más que deba saber:\n${r.nota}`,
        idioma === 'en' && 'Ha usado la web en inglés.',
    ].filter(Boolean).join('\n\n');

    return { subject: `Presupuesto web: ${r.nombre}, ${pide}`, text, html };
}


/* ---------- la copia del cliente ---------- */

export function correoCopia({ idioma, r }, sitio) {
    const n = idioma === 'en' ? 1 : 0;
    const t = (es, en) => (n ? en : es);
    const nombre = primerNombre(r.nombre);
    const tipo = r.tipo?.[0] && r.tipo[0] !== 'Otro' ? traducir('tipo', r.tipo[0], n) : '';

    const saludo = nombre
        ? t(`${nombre}, ya tengo tu solicitud`, `${nombre}, I have your request`)
        : t('Ya tengo tu solicitud', 'I have your request');
    const gracias = t(
        'Gracias por contármelo. Te contesto por correo con un presupuesto cerrado y sin compromiso.',
        "Thanks for telling me about it. I'll reply by email with a fixed quote, no strings attached.",
    );
    const pasos = [
        t('Leo tu solicitud y, si me falta algún dato, te escribo.', "I read your request and write to you if anything is missing."),
        t('Te envío por correo un presupuesto cerrado y sin compromiso.', 'I email you a fixed quote, no strings attached.'),
        t('Si te convence, respondes a ese correo para aceptarlo.', 'If you like it, reply to that email to accept it.'),
    ];
    const tituloPasos = t('Qué pasa ahora', 'What happens next');
    const tituloPedido = t('Lo que me pediste', 'What you asked for') + (tipo ? `: ${tipo}` : '');
    const cambios = t('¿Algo no está bien o quieres añadir algo? Responde a este correo.', 'Is something wrong, or would you like to add anything? Reply to this email.');
    const aviso = t(
        'Recibes este correo porque alguien pidió un presupuesto con esta dirección. Si no fuiste tú, ignóralo.',
        "You're receiving this email because someone requested a quote with this address. If it wasn't you, ignore it.",
    );

    const etiquetas = grupos(r, n);
    const datos = Object.keys(DATOS)
        .filter((id) => id !== 'actual')
        .map((id) => [DATOS[id][n + 1], lista((r[id] ?? []).map((v) => traducir(id, v, n)))])
        .filter(([, v]) => v);
    const pedido = (etiquetas.length ? tablaEtiquetas(etiquetas) : '') + (datos.length ? filas(datos) : '');

    const html = pagina({
        lang: idioma,
        sitio,
        marca: MARCA[n],
        resumen: gracias,
        cabecera: `
          <h1 style="margin:0;font-size:32px;line-height:1.15;color:#ffffff">${e(saludo)}</h1>
          <p style="margin:12px 0 0;font-size:17px;line-height:1.5;color:#ffffff">${e(gracias)}</p>`,
        bloques: [
            bloque(tituloPasos, tablaPasos(pasos)),
            pedido && bloque(tituloPedido, pedido),
            parrafo(cambios),
        ],
        pie: aviso,
    });

    const text = [
        saludo,
        gracias,
        `${tituloPasos}:\n${pasos.map((p, i) => `${i + 1}. ${p}`).join('\n')}`,
        pedido && `${tituloPedido}\n${lineas([...etiquetas.map(([k, v]) => [k, v.join(', ')]), ...datos])}`,
        cambios,
        aviso,
    ].filter(Boolean).join('\n\n');

    return { subject: t('He recibido tu solicitud de presupuesto', 'I have received your quote request'), text, html };
}


/* ---------- datos ---------- */

function titulo(camino, r) {
    if (r.tipo_otro) return r.tipo_otro;
    if (r.tipo?.[0]) return r.tipo[0];
    return { idea: 'Tiene una idea', saber: 'Sabe lo que necesita', sorpresa: 'Quiere que le sorprendas' }[camino];
}

function grupos(r, n) {
    return Object.keys(ETIQUETAS)
        .filter((id) => r[id]?.length)
        .map((id) => [ETIQUETAS[id][n], r[id].map((v) => traducir(id, v, n))]);
}

function traducir(id, valor, n) {
    return OPCIONES[id].find(([es]) => es === valor)?.[n] ?? valor;
}

function lista(valores = []) {
    return valores.join(', ');
}

/* Solo si parece un nombre: un enlace o un anuncio no llega al correo de nadie. */
export function primerNombre(nombre) {
    const primero = nombre.split(' ')[0];
    return /^[\p{L}\p{M}'’-]{1,30}$/u.test(primero) ? primero : '';
}

/* wa.me necesita el prefijo del país; sin él se supone un móvil español. */
export function enlaceWhatsApp(numero = '') {
    const digitos = numero.replace(/\D/g, '');
    if (/^\s*\+/.test(numero) && digitos.length >= 8) return `https://wa.me/${digitos}`;
    if (/^00\d{8,}$/.test(digitos)) return `https://wa.me/${digitos.slice(2)}`;
    if (/^[67]\d{8}$/.test(digitos)) return `https://wa.me/34${digitos}`;
    return '';
}

function lineas(pares) {
    return pares.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
}


/* ---------- piezas del correo ---------- */

const TABLA = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';

function pagina({ lang, sitio, marca, resumen, cabecera, bloques, pie }) {
    return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
</head>
<body style="margin:0;padding:0;background:#dfe3ff">
  <div style="display:none;max-height:0;overflow:hidden">${e(resumen)}</div>
  <table ${TABLA} bgcolor="#dfe3ff" style="background:#dfe3ff;font-family:Arial,Helvetica,sans-serif;color:#121429">
    <tr><td align="center" style="padding:24px 12px">
      <table ${TABLA} bgcolor="#ffffff" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;text-align:left">
        <tr><td bgcolor="#2b44ff" style="background:#2b44ff;border-radius:16px 16px 0 0;padding:26px 28px 30px;color:#ffffff">
          <p style="margin:0 0 24px;font-size:14px;line-height:32px;font-weight:bold;color:#ffffff"><img src="${e(sitio)}/img/icon-192.png" width="32" height="32" alt="" style="vertical-align:middle;border:0;border-radius:6px;margin-right:10px">${e(marca)}</p>${cabecera}
        </td></tr>
        <tr><td style="padding:30px 28px 6px">${bloques.filter(Boolean).map((b) => `
          <div style="margin:0 0 28px">${b}</div>`).join('')}
        </td></tr>
        <tr><td bgcolor="#eef0ff" style="background:#eef0ff;border-radius:0 0 16px 16px;padding:18px 28px;font-size:13px;line-height:1.5;color:#50536e">${e(pie)}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function bloque(titular, contenido) {
    return `<h2 style="margin:0 0 12px;font-size:19px;line-height:1.25;color:#121429">${e(titular)}</h2>${contenido}`;
}

function parrafo(texto) {
    return `<p style="margin:0 0 10px;font-size:16px;line-height:1.55;overflow-wrap:anywhere">${e(texto).replaceAll('\n', '<br>')}</p>`;
}

function filas(pares) {
    return `<table ${TABLA} style="font-size:16px;line-height:1.4">${pares.filter(([, v]) => v).map(([k, v]) => `
            <tr><td width="38%" valign="top" style="padding:11px 12px 11px 0;border-top:1px solid #d8dbf3;color:#50536e">${e(k)}</td><td valign="top" style="padding:11px 0;border-top:1px solid #d8dbf3;font-weight:bold;overflow-wrap:anywhere">${e(v).replaceAll('\n', '<br>')}</td></tr>`).join('')}
          </table>`;
}

function tablaEtiquetas(pares) {
    return `<table ${TABLA} style="margin-bottom:14px">${pares.map(([k, v]) => `
            <tr><td width="24%" valign="top" style="padding:7px 12px 0 0;font-size:15px;line-height:1.3;color:#50536e">${e(k)}</td><td valign="top">${v.map((x) => `<span style="display:inline-block;margin:0 6px 6px 0;padding:7px 12px;border-radius:99px;background:#eef0ff;color:#1c2fc4;font-size:14px;line-height:1.2;font-weight:bold">${e(x)}</span>`).join(' ')}</td></tr>`).join('')}
          </table>`;
}

function tablaPasos(pasos) {
    return `<table ${TABLA}>${pasos.map((p, i) => `
            <tr><td width="46" valign="top" style="padding:0 0 12px"><div style="width:32px;height:32px;border-radius:50%;background:#ffd23f;color:#121429;font-size:16px;line-height:32px;font-weight:bold;text-align:center">${i + 1}</div></td><td style="padding:0 0 12px;font-size:16px;line-height:1.45">${e(p)}</td></tr>`).join('')}
          </table>`;
}

function boton(texto, href, fondo, color) {
    return `<a href="${e(href)}" style="display:inline-block;margin:10px 10px 0 0;padding:13px 22px;border:2px solid ${fondo === '#2b44ff' ? '#ffffff' : fondo};border-radius:99px;background:${fondo};color:${color};font-size:16px;line-height:1.2;font-weight:bold;text-decoration:none">${e(texto)}</a>`;
}
