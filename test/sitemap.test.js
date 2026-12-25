import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const leer = (f) => readFileSync(new URL(`../public/${f}`, import.meta.url), 'utf8');

test('el mapa del sitio lista las páginas públicas y cada una declara su dirección oficial', () => {
    const publicas = readdirSync(new URL('../public/', import.meta.url))
        .filter((f) => f.endsWith('.html') && !leer(f).includes('content="noindex"'));
    const direcciones = publicas.map((f) => `https://tuwebapp.es/${f === 'index.html' ? '' : f.replace('.html', '')}`);

    publicas.forEach((f, i) => assert.ok(leer(f).includes(`<link rel="canonical" href="${direcciones[i]}">`), f));
    assert.deepEqual([...leer('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(), direcciones.sort());
});
