import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/redireccion/index.js';

test('los dominios secundarios llevan al principal con ruta y parámetros', () => {
    for (const [desde, hasta] of [
        ['http://tuwebapp.com/', 'https://tuwebapp.es/'],
        ['https://www.tuwebapp.es/presupuesto?pago=unico', 'https://tuwebapp.es/presupuesto?pago=unico'],
        ['https://tuwebapp.com//otra.com/x', 'https://tuwebapp.es//otra.com/x'],
    ]) {
        const r = worker.fetch(new Request(desde));
        assert.equal(r.status, 301);
        assert.equal(r.headers.get('Location'), hasta);
    }
});
