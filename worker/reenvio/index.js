/* =========================================================
   REENVÍO DE CONTACTO@TUWEBAPP.ES

   Email Routing entrega aquí cada correo recibido y se reenvía
   a todas las direcciones del secreto CONTACTO_DESTINO. Cada
   una debe estar verificada en Email Routing. Es un worker
   aparte (wrangler.reenvio.jsonc).
========================================================= */

import { destinatarios } from '../comun/enviar.js';

export default {
    async email(message, env) {
        const destinos = destinatarios(env);
        if (destinos.length === 0) throw new Error('Falta CONTACTO_DESTINO.');

        const results = await Promise.allSettled(destinos.map((to) => message.forward(to)));
        const failed = results.filter((r) => r.status === 'rejected');

        console.log(`[REENVÍO] Aceptado por ${results.length - failed.length} de ${results.length} destinos.`);
        failed.forEach((r) => console.error('[REENVÍO] Falló un destinatario.', r.reason));

        /* Solo es un fallo si no llegó a nadie. */
        if (failed.length === results.length) throw failed[0].reason;
    },
};
