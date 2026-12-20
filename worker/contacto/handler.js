/* =========================================================
   CONTACTO — POST /api/contacto

   Recibe el formulario (multipart/form-data), lo valida y lo
   envía por correo a cada dirección de CONTACTO_DESTINO.

   PROVEEDOR DE CORREO (por orden de preferencia):
   1. Resend, si existe el secreto RESEND_API_KEY.
   2. Cloudflare Email, si existe el binding CONTACTO_EMAIL.
   3. Ninguno: responde 503 y la web ofrece enviarlo desde el
      correo del visitante. Nadie cree que envió algo que no llegó.
========================================================= */

import { EmailMessage } from 'cloudflare:email';
import { MAX_BODY_BYTES, validateContact } from './validate.js';
import { buildEmailContent, buildMime } from './email.js';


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

    /* CONTACTO_DESTINO admite varios correos separados por comas. */
    const recipients = (env.CONTACTO_DESTINO ?? '')
        .split(',')
        .map((address) => address.trim())
        .filter(Boolean);

    if (recipients.length === 0) {
        console.error('[CONTACTO] Falta CONTACTO_DESTINO.');
        return json({ ok: false, error: 'not-configured' }, 503);
    }

    const content = buildEmailContent(result.data);

    try {
        if (env.RESEND_API_KEY) {
            await sendToAll(recipients, (to) => sendWithResend(env, to, result.data, content));
        } else if (env.CONTACTO_EMAIL) {
            await sendToAll(recipients, (to) => sendWithCloudflare(env, to, result.data, content));
        } else {
            console.error('[CONTACTO] No hay proveedor: falta RESEND_API_KEY o el binding CONTACTO_EMAIL.');
            return json({ ok: false, error: 'not-configured' }, 503);
        }
    } catch (error) {
        console.error('[CONTACTO] Falló el envío.', error);
        return json({ ok: false, error: 'send' }, 502);
    }

    return json({ ok: true });
}


/*
 * Un envío independiente por destinatario: si uno falla (p. ej. Resend
 * sin dominio verificado solo deja enviar al dueño de la cuenta), los
 * demás llegan igual. Solo es un fallo si no llegó a nadie.
 */
async function sendToAll(recipients, send) {
    const results = await Promise.allSettled(recipients.map(send));
    const failed = results.filter((r) => r.status === 'rejected');

    failed.forEach((r) => console.error('[CONTACTO] Falló un destinatario.', r.reason));

    if (failed.length === results.length) {
        throw failed[0].reason;
    }
}


async function sendWithResend(env, to, data, content) {
    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            /* Sin dominio verificado solo vale onboarding@resend.dev
               y solo hacia el correo dueño de la cuenta de Resend. */
            from: env.RESEND_FROM || 'Tu web a precio de estudiante <onboarding@resend.dev>',
            to: [to],
            reply_to: data.correo,
            subject: content.subject,
            text: content.text,
            html: content.html,
        }),
    });

    if (!response.ok) {
        throw new Error(`Resend ${response.status}: ${await response.text()}`);
    }
}


async function sendWithCloudflare(env, to, data, content) {
    /* El remitente debe ser del dominio con Email Routing activo. */
    const from = env.CONTACTO_REMITENTE;
    if (!from) {
        throw new Error('Falta CONTACTO_REMITENTE para Cloudflare Email.');
    }

    const raw = buildMime({
        from: `Tu web a precio de estudiante <${from}>`,
        to,
        replyTo: data.correo,
        subject: content.subject,
        text: content.text,
        html: content.html,
        messageId: `<${crypto.randomUUID()}@${from.split('@')[1]}>`,
    });

    await env.CONTACTO_EMAIL.send(new EmailMessage(from, to, raw));
}


function json(body, status = 200, headers = {}) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            ...headers,
        },
    });
}
