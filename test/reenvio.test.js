import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/reenvio/index.js';

const env = { CONTACTO_DESTINO: 'a@ejemplo.com, b@ejemplo.com,c@ejemplo.com' };

function mensaje(fallan = []) {
    const enviados = [];
    return {
        enviados,
        async forward(to) {
            if (fallan.includes(to)) throw new Error('no verificado');
            enviados.push(to);
        },
    };
}

test('reenvía a todos los destinos', async (t) => {
    t.mock.method(console, 'log', () => {});
    const m = mensaje();
    await worker.email(m, env);
    assert.deepEqual(m.enviados, ['a@ejemplo.com', 'b@ejemplo.com', 'c@ejemplo.com']);
});

test('si uno falla, los demás lo reciben; si fallan todos o no hay destinos, da error', async (t) => {
    t.mock.method(console, 'error', () => {});
    t.mock.method(console, 'log', () => {});
    const m = mensaje(['a@ejemplo.com']);
    await worker.email(m, env);
    assert.deepEqual(m.enviados, ['b@ejemplo.com', 'c@ejemplo.com']);
    await assert.rejects(worker.email(mensaje(['a@ejemplo.com', 'b@ejemplo.com', 'c@ejemplo.com']), env));
    await assert.rejects(worker.email(mensaje(), {}));
});
