import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { CAMINOS, LIMITES, OPCIONES, UNA } from '../worker/presupuesto/opciones.js';
import { validateQuote } from '../worker/presupuesto/validate.js';
import { correoCopia, correoSolicitud, enlaceWhatsApp, primerNombre } from '../worker/presupuesto/email.js';
import { handleQuote } from '../worker/presupuesto/handler.js';

const SITIO = 'https://ejemplo.es';

function solicitud(respuestas = {}, extra = {}) {
    return {
        camino: 'saber', idioma: 'es', ms: 60_000, consentimiento: true, ...extra,
        respuestas: {
            dedicas: 'Hago tartas', quien: ['Familias'], tipo: ['Tienda online'], secciones: ['Opiniones'],
            pago: ['A tu ritmo'], nombre: 'Lucía Ferrer', correo: 'Lucia@Ejemplo.es', whatsapp: '600 000 000',
            nota: 'Texto libre de la clienta', ...respuestas,
        },
    };
}
const datos = (r, x) => validateQuote(solicitud(r, x)).data;

function pedir(body, env, headers = {}) {
    return handleQuote(new Request(`${SITIO}/api/presupuesto`, { method: 'POST', body: JSON.stringify(body), headers }), env);
}
/* Sustituye a Resend y guarda lo que se le envía. */
function resend(t, falla = () => false) {
    const enviados = [];
    mock.method(console, 'error', () => {});
    mock.method(globalThis, 'fetch', async (url, init) => {
        const m = JSON.parse(init.body);
        if (falla(m)) return new Response('no', { status: 403 });
        enviados.push(m);
        return new Response('{}');
    });
    t.after(() => mock.restoreAll());
    return enviados;
}
const ENV = { CONTACTO_DESTINO: 'yo@ejemplo.es', RESEND_API_KEY: 'x', RESEND_FROM: 'Web <web@ejemplo.es>' };

test('las opciones del servidor coinciden con las del asistente', () => {
    const js = readFileSync(new URL('../public/presupuesto.js', import.meta.url), 'utf8');
    const src = js.slice(js.indexOf('  const o = ('), js.indexOf('  /* ---------- estado'));
    const { Q, PATHS } = new Function(`${src}; return { Q, PATHS }`)();
    const q = Object.entries(Q);
    assert.deepEqual(OPCIONES, Object.fromEntries(q.filter(([, x]) => x.opts).map(([k, x]) => [k, x.opts.map((o) => o.t)])));
    assert.deepEqual([...UNA].sort(), q.filter(([, x]) => x.one).map(([k]) => k).sort());
    assert.deepEqual(LIMITES, Object.fromEntries(q.filter(([, x]) => x.max).map(([k, x]) => [k, x.max])));
    assert.deepEqual(CAMINOS, Object.fromEntries(Object.entries(PATHS).map(([k, p]) => [k, p.steps.flatMap((s) => s.f)])));
});

test('acepta una solicitud correcta y descarta lo que no es de su camino', () => {
    const r = datos({ idea: 'no toca', evitar: ['Animaciones'] }).r;
    assert.equal(r.correo, 'lucia@ejemplo.es');
    assert.ok(!('idea' in r) && !('evitar' in r));
});

test('rechaza valores desconocidos, vacíos y sin consentimiento', () => {
    const r = validateQuote(solicitud({ tipo: ['Inventada'], pago: ['Pago único', 'A tu ritmo'], secciones: 'x', nombre: ' ', correo: 'mal' }, { consentimiento: 'si' }));
    assert.deepEqual(r.fields, { tipo: 'invalid', secciones: 'invalid', pago: 'invalid', nombre: 'required', correo: 'invalid', consentimiento: 'required' });
    for (const x of [null, [], { camino: 'toString', respuestas: {} }, { camino: 'idea' }]) assert.equal(validateQuote(x).ok, false);
});

test('tu correo lleva todo y escapa el HTML', () => {
    const c = correoSolicitud(datos({ nota: '<script>x</script>', nombre: 'Lucía "L" Ferrer' }), SITIO);
    assert.ok(!c.html.includes('<script>'));
    assert.ok(c.html.includes('https://wa.me/34600000000'));
    assert.equal(c.subject, 'Presupuesto web: Lucía "L" Ferrer, Tienda online');
});

test('la copia no repite nada escrito por el cliente', () => {
    const libre = { dedicas: 'LIBRE1', nota: 'LIBRE2', actual: 'https://LIBRE3.es', tipo: ['Otro'], tipo_otro: 'LIBRE4', nombre: 'LIBRE5.com oferta', whatsapp: 'LIBRE6' };
    for (const idioma of ['es', 'en']) {
        const c = correoCopia(datos(libre, { idioma }), SITIO);
        assert.ok(!/LIBRE/.test(c.html + c.text + c.subject));
    }
    const en = correoCopia(datos({}, { idioma: 'en' }), SITIO);
    assert.ok(en.html.includes('Online shop') && en.html.includes('At your own pace') && !en.html.includes('Tienda'));
});

test('el descuento llega a los dos correos solo si se pide', () => {
    const con = { descuento: ['Sí, con una línea en el pie'] };
    assert.ok(correoSolicitud(datos(con), SITIO).text.includes('Descuento del 10 %: Sí, con una línea en el pie'));
    assert.ok(correoCopia(datos(con, { idioma: 'en' }), SITIO).text.includes('10% discount: Yes, with a line in the footer'));
    assert.ok(!correoSolicitud(datos(), SITIO).text.includes('Descuento'));
});

test('nombres y teléfonos', () => {
    assert.equal(primerNombre('José Luis'), 'José');
    assert.equal(primerNombre('http://spam.com'), '');
    assert.equal(enlaceWhatsApp('+52 55 1234 5678'), 'https://wa.me/525512345678');
    assert.equal(enlaceWhatsApp('0034 600 000 000'), 'https://wa.me/34600000000');
    assert.equal(enlaceWhatsApp('55 1234 5678'), '');
    assert.equal(enlaceWhatsApp(), '');
});

test('envía los dos correos y cada uno responde a la otra persona', async (t) => {
    const enviados = resend(t);
    const r = await pedir(solicitud(), ENV);
    assert.deepEqual(await r.json(), { ok: true, copia: true });
    assert.deepEqual(enviados.map((m) => m.to[0]), ['yo@ejemplo.es', 'lucia@ejemplo.es']);
    assert.equal(enviados[0].reply_to, 'lucia@ejemplo.es');
    assert.notEqual(enviados[1].reply_to, 'lucia@ejemplo.es');
});

test('sin dominio verificado, o si la copia falla, la solicitud llega igual', async (t) => {
    const enviados = resend(t, (m) => m.to[0] === 'lucia@ejemplo.es');
    assert.deepEqual(await (await pedir(solicitud(), ENV)).json(), { ok: true, copia: false });
    assert.deepEqual(await (await pedir(solicitud(), { ...ENV, RESEND_FROM: undefined })).json(), { ok: true, copia: false });
    assert.equal(enviados.length, 2);
});

test('avisa cuando no se puede enviar', async (t) => {
    const enviados = resend(t, () => true);
    assert.equal((await pedir(solicitud(), ENV)).status, 502);
    assert.equal((await pedir(solicitud(), {})).status, 503);
    assert.equal((await pedir(solicitud(), ENV, { Origin: 'https://otra.es' })).status, 403);
    assert.equal((await pedir(solicitud(), { ...ENV, LIMITE_PRESUPUESTO: { limit: async () => ({ success: false }) } })).status, 429);
    assert.deepEqual(await (await pedir(solicitud({}, { ms: 10 }), ENV)).json(), { ok: true, copia: false });
    assert.equal(enviados.length, 0);
});
