/* =========================================================
   PRESUPUESTO — VALIDACIÓN EN SERVIDOR

   Módulo puro para probarlo con Node. Recibe lo que envía
   public/presupuesto.js y devuelve solo datos conocidos: las
   respuestas van en español aunque la web esté en inglés.
========================================================= */

import { CAMINOS, LIMITES, OPCIONES, UNA } from './opciones.js';

export const MAX_BODY_BYTES = 32 * 1024;

/* Un envío más rápido que esto lo ha hecho un script. */
export const MIN_FILL_MS = 3000;

const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const LARGOS = ['idea', 'nota', 'dedicas'];
const MAX_ENLACES = 3;


/**
 * @returns {{ ok: true, spam: true }
 *   | { ok: true, spam: false, data: { camino: string, idioma: 'es'|'en', r: object } }
 *   | { ok: false, fields: Record<string, string> }}
 */
export function validateQuote(body) {
    const camino = body?.camino;
    const a = body?.respuestas;

    if (typeof camino !== 'string' || !Object.hasOwn(CAMINOS, camino) || !a || typeof a !== 'object') {
        return { ok: false, fields: { camino: 'invalid' } };
    }
    if (!(Number(body.ms) >= MIN_FILL_MS)) {
        return { ok: true, spam: true };
    }

    const r = {};
    const fields = {};

    for (const id of CAMINOS[camino]) {
        const v = a[id];

        if (OPCIONES[id]) {
            const elegidas = v === undefined ? [] : v;
            const validas = OPCIONES[id].map(([es]) => es);

            if (!Array.isArray(elegidas) || !elegidas.every((x) => validas.includes(x)) || (UNA.includes(id) && elegidas.length > 1)) {
                fields[id] = 'invalid';
            } else {
                r[id] = [...new Set(elegidas)];
            }
        } else if (id === 'urls') {
            r.urls = (Array.isArray(v) ? v : [])
                .slice(0, MAX_ENLACES)
                .map((x) => ({ u: linea(x?.u).slice(0, 200), w: linea(x?.w).slice(0, 160) }))
                .filter((x) => x.u || x.w);
        } else {
            r[id] = LARGOS.includes(id) ? parrafos(v) : linea(v);
            if (r[id].length > LIMITES[id]) fields[id] = 'too-long';
        }
    }

    if (r.tipo?.includes('Otro')) {
        r.tipo_otro = linea(a.tipo_otro).slice(0, 160);
    }

    for (const id of ['dedicas', 'nombre', 'correo']) {
        if (!r[id]) fields[id] = 'required';
    }
    if (camino === 'idea' && !r.idea) fields.idea = 'required';

    r.correo = r.correo.toLowerCase();
    if (r.correo && !EMAIL_PATTERN.test(r.correo)) fields.correo = 'invalid';

    if (body.consentimiento !== true) fields.consentimiento = 'required';

    if (Object.keys(fields).length) {
        return { ok: false, fields };
    }

    return { ok: true, spam: false, data: { camino, idioma: body.idioma === 'en' ? 'en' : 'es', r } };
}


/* ---------- helpers ---------- */

function linea(value) {
    return typeof value === 'string'
        ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim()
        : '';
}

function parrafos(value) {
    return typeof value === 'string'
        ? value
            .replace(/\r\n?/g, '\n')
            .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ')
            .replace(/\n{3,}/g, '\n\n')
            .trim()
        : '';
}
