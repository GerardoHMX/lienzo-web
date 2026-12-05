/* =========================================================
   WORKER DE LIENZO WEB

   La web es estática: Cloudflare sirve public/ sin pasar por
   aquí. Solo /api/* llega a este código (ver run_worker_first
   en wrangler.jsonc).
========================================================= */

import { handleContact } from './contacto/handler.js';

export default {
    async fetch(request, env) {
        const { pathname } = new URL(request.url);

        if (pathname === '/api/contacto') {
            return handleContact(request, env);
        }

        return env.ASSETS.fetch(request);
    },
};
