/* =========================================================
   CONTACTO — CONTENIDO DEL CORREO

   Módulo puro: arma asunto, texto, HTML y (para Cloudflare
   Email) el mensaje MIME. Sin APIs de Cloudflare.
========================================================= */

export function buildEmailContent(data) {
    const rows = [
        ['Nombre', data.nombre],
        ['Correo', data.correo],
        ['Necesita', data.necesidad],
        ['Forma de pago', data.pago],
        ['Animaciones', data.animaciones],
        ['Web actual', data.web_actual || 'No tiene'],
    ];

    const mensaje = data.mensaje || '(No ha escrito nada)';

    const subject = `Nuevo presupuesto: ${data.nombre} — ${data.necesidad}`;

    const text = [
        'Nueva solicitud de presupuesto desde Lienzo Web',
        '',
        ...rows.map(([label, value]) => `${label}: ${value}`),
        '',
        'Su idea:',
        mensaje,
        '',
        'Responde a este correo para contestar directamente a la persona.',
    ].join('\n');

    const html = `<!doctype html>
<html lang="es">
<body style="margin:0;padding:24px;background:#eef0ff;font-family:Arial,Helvetica,sans-serif;color:#121429">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #d8dbf3">
    <div style="background:#2b44ff;padding:20px 24px;border-bottom:4px solid #ffd23f">
      <p style="margin:0;color:#ffd23f;font-size:13px;font-weight:bold">Nueva solicitud de presupuesto</p>
      <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px">${escapeHtml(data.nombre)}</h1>
      <p style="margin:4px 0 0;color:#dfe3ff;font-size:15px">${escapeHtml(data.necesidad)}</p>
    </div>
    <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px">
      ${rows.map(([label, value]) => `
      <tr>
        <th style="text-align:left;padding:10px 24px;border-bottom:1px solid #eeeeee;width:40%;color:#50536e;font-weight:normal">${escapeHtml(label)}</th>
        <td style="padding:10px 24px;border-bottom:1px solid #eeeeee;font-weight:bold">${escapeHtml(value)}</td>
      </tr>`).join('')}
    </table>
    <div style="padding:20px 24px">
      <p style="margin:0 0 8px;color:#50536e;font-size:13px;font-weight:bold">Su idea</p>
      <p style="margin:0;white-space:pre-wrap;line-height:1.6">${escapeHtml(mensaje)}</p>
    </div>
    <div style="padding:16px 24px;background:#f7f8ff;color:#50536e;font-size:13px">
      Responde a este correo para contestar directamente a la persona.
    </div>
  </div>
</body>
</html>`;

    return { subject, text, html };
}


/* ---------- MIME (solo Cloudflare Email; Resend lo arma solo) ---------- */

export function buildMime({ from, to, replyTo, subject, text, html, messageId, date = new Date() }) {
    const alternative = `----lienzo-alt-${crypto.randomUUID()}`;

    return [
        `From: ${from}`,
        `To: ${to}`,
        `Reply-To: ${replyTo}`,
        `Subject: ${encodeHeader(subject)}`,
        `Message-ID: ${messageId}`,
        `Date: ${date.toUTCString()}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${alternative}"`,
        '',
        `--${alternative}`,
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        wrap(utf8Base64(text)),
        `--${alternative}`,
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        wrap(utf8Base64(html)),
        `--${alternative}--`,
        '',
    ].join('\r\n');
}


/* ---------- helpers ---------- */

export function escapeHtml(value = '') {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function utf8Base64(value) {
    const bytes = new TextEncoder().encode(value);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
}

function encodeHeader(value) {
    return `=?UTF-8?B?${utf8Base64(value)}?=`;
}

function wrap(base64) {
    return base64.replace(/.{1,76}/g, '$&\r\n').trimEnd();
}
