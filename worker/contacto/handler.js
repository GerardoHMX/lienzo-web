/* =========================================================
   CONTACTO — POST /api/contacto

   Recibe el formulario (multipart/form-data), lo valida y lo
   envía por correo a cada dirección de CONTACTO_DESTINO.

   Los proveedores de correo están en ../comun/enviar.js.
========================================================= */

import { MAX_BODY_BYTES, validateContact } from './validate.js';
import { buildEmailContent } from './email.js';
import { destinatarios, enviarATodos, hayProveedor } from '../comun/enviar.js';
import { json } from '../comun/http.js';


export async function handleContact(request, env) {
    if (request.method !== 'POST') {
        return json({ ok: false, error: 'method' }, 405, { Allow: 'POST' });
    }

    /* Solo envíos desde la propia web (frena a otras webs, no a scripts). */
    const origin = request.headers.get('Origin');
    if (origin && origin !== new URL(request.url).origin) {
        return json({ ok: false, error: 'origin' }, 403);
    }

    if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY_BYTES) {
        return json({ ok: false, error: 'too-large' }, 413);
    }

    let formData;
    try {
        formData = await request.formData();
    } catch {
        return json({ ok: false, error: 'body' }, 400);
    }

    const result = validateContact(formData);

    if (!result.ok) {
        return json({ ok: false, fields: result.fields }, 422);
    }
    if (result.spam) {
        return json({ ok: true });
    }

    const recipients = destinatarios(env);

    if (recipients.length === 0 || !hayProveedor(env)) {
        console.error('[CONTACTO] Falta CONTACTO_DESTINO, RESEND_API_KEY o el binding CONTACTO_EMAIL.');
        return json({ ok: false, error: 'not-configured' }, 503);
    }

    try {
        await enviarATodos(env, recipients, result.data.correo, buildEmailContent(result.data));
    } catch (error) {
        console.error('[CONTACTO] Falló el envío.', error);
        return json({ ok: false, error: 'send' }, 502);
    }

    return json({ ok: true });
}
