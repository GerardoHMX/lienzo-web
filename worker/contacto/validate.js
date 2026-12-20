/* =========================================================
   CONTACTO — VALIDACIÓN EN SERVIDOR

   Módulo puro (sin APIs de Cloudflare) para probarlo con Node.
   El navegador valida lo básico, pero aquí es donde cuenta:
   cualquiera puede enviar un POST sin pasar por el formulario.

   Las opciones deben coincidir EXACTAMENTE con los <option> de
   public/index.html (selects #ft, #fp y #fx). Si cambias una,
   cambia la otra: el servidor rechaza cualquier valor que no
   conozca.
========================================================= */

/* Tope del cuerpo: solo texto, sin adjuntos. */
export const MAX_BODY_BYTES = 32 * 1024;

/* Un envío más rápido que esto lo ha hecho un script. */
export const MIN_FILL_MS = 3000;

export const OPTIONS = {
    necesidad: [
        'Página de presentación',
        'Web de empresa',
        'Tienda online',
        'Reservas y citas',
        'Catálogo o menú digital',
        'Portfolio',
        'Web personal o CV',
        'Eventos e inscripciones',
        'Sistema a medida',
        'Renovar mi web actual',
        'Cambios o secciones nuevas en una web que me hiciste tú',
        'Aún no lo sé, necesito consejo',
    ],
    pago: [
        'Pago único',
        'Pago a plazos',
        'Trabajo urgente',
        'Mantenimiento mensual',
        'Colaboración gratuita',
        'Aún no lo sé',
    ],
    animaciones: [
        'Sin animaciones, algo sencillo',
        'Sí, me gustaron los ejemplos',
        'Aún no lo sé, necesito consejo',
    ],
};

export const LIMITS = {
    nombre: 80,
    correo: 120,
    web_actual: 200,
    mensaje: 2000,
};

const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;


/**
 * @param {FormData} formData
 * @param {{ now?: number }} [options]
 * @returns {{ ok: true, spam: true }
 *   | { ok: true, spam: false, data: object }
 *   | { ok: false, fields: Record<string, string> }}
 */
export function validateContact(formData, { now = Date.now() } = {}) {
    /*
     * Trampas para bots: un campo invisible que una persona nunca
     * rellena y la hora a la que se pintó el formulario. Se responde
     * «ok» para no darle pistas al bot.
     */
    if (text(formData, 'website')) {
        return { ok: true, spam: true };
    }

    const renderedAt = Number(text(formData, 'renderedAt'));

    if (!Number.isFinite(renderedAt) || now - renderedAt < MIN_FILL_MS) {
        return { ok: true, spam: true };
    }

    const data = {
        nombre: clean(text(formData, 'nombre')),
        correo: clean(text(formData, 'correo')).toLowerCase(),
        necesidad: text(formData, 'necesidad'),
        pago: text(formData, 'pago'),
        animaciones: text(formData, 'animaciones'),
        web_actual: clean(text(formData, 'web_actual')),
        mensaje: cleanMultiline(text(formData, 'mensaje')),
        consentimiento: text(formData, 'consentimiento') === 'si',
    };

    const fields = {};

    if (!data.nombre) fields.nombre = 'required';
    if (!data.correo) fields.correo = 'required';

    for (const key of Object.keys(LIMITS)) {
        if (data[key].length > LIMITS[key]) {
            fields[key] = 'too-long';
        }
    }

    if (!fields.correo && !EMAIL_PATTERN.test(data.correo)) {
        fields.correo = 'invalid';
    }

    for (const key of Object.keys(OPTIONS)) {
        if (!data[key]) {
            fields[key] = 'required';
        } else if (!OPTIONS[key].includes(data[key])) {
            fields[key] = 'invalid';
        }
    }

    if (data.web_actual && !fields.web_actual && !/^https?:\/\/\S+$/i.test(data.web_actual)) {
        fields.web_actual = 'invalid';
    }

    if (!data.consentimiento) {
        fields.consentimiento = 'required';
    }

    if (Object.keys(fields).length) {
        return { ok: false, fields };
    }

    return { ok: true, spam: false, data };
}


/* ---------- helpers ---------- */

function text(formData, key) {
    const value = formData.get(key);
    return typeof value === 'string' ? value : '';
}

/* Una línea: sin saltos ni caracteres de control. */
function clean(value) {
    return value
        .replace(/[\u0000-\u001f\u007f]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/* Texto largo: conserva saltos de línea, nada más. */
function cleanMultiline(value) {
    return value
        .replace(/\r\n?/g, '\n')
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
