import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { validateContact, OPTIONS } from '../worker/contacto/validate.js';
import { buildEmailContent } from '../worker/contacto/email.js';

const NOW = 1_800_000_000_000;

function form(overrides = {}) {
    const fd = new FormData();
    const base = {
        nombre: 'Ana López',
        correo: 'Ana@Example.com',
        necesidad: 'Tienda online',
        pago: 'Pago único',
        animaciones: 'Sí, me gustaron los ejemplos',
        web_actual: '',
        mensaje: 'Quiero vender mis cuadros.',
        consentimiento: 'si',
        website: '',
        renderedAt: String(NOW - 10_000),
        ...overrides,
    };
    for (const [k, v] of Object.entries(base)) if (v !== undefined) fd.set(k, v);
    return fd;
}

test('acepta un envío correcto y normaliza el correo', () => {
    const r = validateContact(form(), { now: NOW });
    assert.equal(r.ok, true);
    assert.equal(r.spam, false);
    assert.equal(r.data.correo, 'ana@example.com');
});

test('el campo trampa y el envío demasiado rápido se tratan como spam', () => {
    assert.deepEqual(validateContact(form({ website: 'x' }), { now: NOW }), { ok: true, spam: true });
    assert.deepEqual(validateContact(form({ renderedAt: String(NOW - 500) }), { now: NOW }), { ok: true, spam: true });
});

test('rechaza datos que faltan o no son válidos', () => {
    const r = validateContact(form({ nombre: '', correo: 'no-es-correo', pago: 'Gratis', consentimiento: undefined, web_actual: 'ftp://x' }), { now: NOW });
    assert.equal(r.ok, false);
    assert.deepEqual(r.fields, { nombre: 'required', correo: 'invalid', pago: 'invalid', web_actual: 'invalid', consentimiento: 'required' });
});

test('las opciones del servidor coinciden con las del formulario', () => {
    const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
    for (const [id, key] of [['ft', 'necesidad'], ['fp', 'pago'], ['fx', 'animaciones']]) {
        const select = html.match(new RegExp(`<select id="${id}"[^>]*>([\\s\\S]*?)</select>`))[1];
        const options = [...select.matchAll(/<option(?: selected)?>(.*?)<\/option>/g)].map((m) => m[1]);
        assert.deepEqual(options, OPTIONS[key], `opciones de ${key}`);
    }
});

test('el correo escapa el HTML que escribe el visitante', () => {
    const r = validateContact(form({ nombre: '<script>x</script>' }), { now: NOW });
    const { html, subject } = buildEmailContent(r.data);
    assert.ok(!html.includes('<script>'));
    assert.ok(subject.includes('Tienda online'));
});
