/* =========================================================
   ENVÍO DE CORREOS (contacto y presupuesto)

   PROVEEDOR, por orden de preferencia:
   1. Resend, si existe el secreto RESEND_API_KEY.
   2. Cloudflare Email, si existe el binding CONTACTO_EMAIL.
   3. Ninguno: quien llama responde 503 y la web ofrece enviarlo
      desde el correo del visitante.
========================================================= */

import { buildMime } from '../contacto/email.js';

const MARCA = 'Tu web a precio de estudiante';

/* CONTACTO_DESTINO admite varios correos separados por comas. */
export function destinatarios(env) {
    return (env.CONTACTO_DESTINO ?? '')
        .split(',')
        .map((address) => address.trim())
        .filter(Boolean);
}

export function hayProveedor(env) {
    return Boolean(env.RESEND_API_KEY || env.CONTACTO_EMAIL);
}

/* Escribir a cualquier dirección exige un dominio verificado en Resend. */
export function puedeEscribirAClientes(env) {
    return Boolean(env.RESEND_API_KEY && env.RESEND_FROM);
}

export function enviar(env, { to, replyTo, content }) {
    return env.RESEND_API_KEY
        ? sendWithResend(env, to, replyTo, content)
        : sendWithCloudflare(env, to, replyTo, content);
}

/*
 * Un envío independiente por destinatario: si uno falla (p. ej. Resend
 * sin dominio verificado solo deja enviar al dueño de la cuenta), los
 * demás llegan igual. Solo es un fallo si no llegó a nadie.
 */
export async function enviarATodos(env, recipients, replyTo, content) {
    const results = await Promise.allSettled(recipients.map((to) => enviar(env, { to, replyTo, content })));
    const failed = results.filter((r) => r.status === 'rejected');

    failed.forEach((r) => console.error('[CORREO] Falló un destinatario.', r.reason));

    if (failed.length === results.length) {
        throw failed[0].reason;
    }
}


async function sendWithResend(env, to, replyTo, content) {
    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            /* Sin dominio verificado solo vale onboarding@resend.dev
               y solo hacia el correo dueño de la cuenta de Resend. */
            from: env.RESEND_FROM || `${MARCA} <onboarding@resend.dev>`,
            to: [to],
            reply_to: replyTo,
            subject: content.subject,
            text: content.text,
            html: content.html,
        }),
    });

    if (!response.ok) {
        throw new Error(`Resend ${response.status}: ${await response.text()}`);
    }
}


async function sendWithCloudflare(env, to, replyTo, content) {
    /* El remitente debe ser del dominio con Email Routing activo. */
    const from = env.CONTACTO_REMITENTE;
    if (!from) {
        throw new Error('Falta CONTACTO_REMITENTE para Cloudflare Email.');
    }

    /* Se carga aquí para poder probar el resto con Node. */
    const { EmailMessage } = await import('cloudflare:email');

    const raw = buildMime({
        from: `${MARCA} <${from}>`,
        to,
        replyTo,
        subject: content.subject,
        text: content.text,
        html: content.html,
        messageId: `<${crypto.randomUUID()}@${from.split('@')[1]}>`,
    });

    await env.CONTACTO_EMAIL.send(new EmailMessage(from, to, raw));
}
