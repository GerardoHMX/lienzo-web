/* =========================================================
   PRESUPUESTO — POST /api/presupuesto

   Recibe en JSON las respuestas del asistente, te las envía a
   CONTACTO_DESTINO y manda una copia al cliente. Si la copia
   falla o aún no hay dominio verificado, la solicitud cuenta
   igual: la web solo anuncia la copia cuando ha salido.
========================================================= */

import { MAX_BODY_BYTES, validateQuote } from './validate.js';
import { correoCopia, correoSolicitud } from './email.js';
import { destinatarios, enviar, enviarATodos, hayProveedor, puedeEscribirAClientes } from '../comun/enviar.js';
import { json } from '../comun/http.js';

/* A dónde contesta el cliente: el correo público de la web. No se usa
   CONTACTO_DESTINO porque puede incluir direcciones ocultas. */
const RESPUESTA = 'familiahuizarcastro@gmail.com';


export async function handleQuote(request, env) {
    if (request.method !== 'POST') {
        return json({ ok: false, error: 'method' }, 405, { Allow: 'POST' });
    }

    const sitio = new URL(request.url).origin;
    const origin = request.headers.get('Origin');
    if (origin && origin !== sitio) {
        return json({ ok: false, error: 'origin' }, 403);
    }

    if (!(await permitido(env, `ip:${request.headers.get('CF-Connecting-IP') ?? ''}`))) {
        return json({ ok: false, error: 'rate' }, 429);
    }

    if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY_BYTES) {
        return json({ ok: false, error: 'too-large' }, 413);
    }

    let body;
    try {
        body = await request.json();
    } catch {
        return json({ ok: false, error: 'body' }, 400);
    }

    const result = validateQuote(body);

    if (!result.ok) {
        return json({ ok: false, fields: result.fields }, 422);
    }
    if (result.spam) {
        return json({ ok: true, copia: false });
    }

    const recipients = destinatarios(env);

    if (recipients.length === 0 || !hayProveedor(env)) {
        console.error('[PRESUPUESTO] Falta CONTACTO_DESTINO, RESEND_API_KEY o el binding CONTACTO_EMAIL.');
        return json({ ok: false, error: 'not-configured' }, 503);
    }

    const { data } = result;

    try {
        await enviarATodos(env, recipients, data.r.correo, correoSolicitud(data, sitio));
    } catch (error) {
        console.error('[PRESUPUESTO] Falló el envío.', error);
        return json({ ok: false, error: 'send' }, 502);
    }

    let copia = false;

    if (puedeEscribirAClientes(env) && (await permitido(env, `correo:${data.r.correo}`))) {
        try {
            await enviar(env, { to: data.r.correo, replyTo: RESPUESTA, content: correoCopia(data, sitio) });
            copia = true;
        } catch (error) {
            console.error('[PRESUPUESTO] Falló la copia del cliente.', error);
        }
    }

    return json({ ok: true, copia });
}


/* Límite de envíos de wrangler.jsonc; sin él (pruebas) no se limita. */
async function permitido(env, key) {
    if (!env.LIMITE_PRESUPUESTO) return true;
    const { success } = await env.LIMITE_PRESUPUESTO.limit({ key });
    return success;
}
