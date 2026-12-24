/* =========================================================
   REDIRECCIÓN AL DOMINIO PRINCIPAL

   tuwebapp.com, www.tuwebapp.com y www.tuwebapp.es llevan a
   tuwebapp.es y conservan la ruta y los parámetros. Es un
   worker aparte (wrangler.redireccion.jsonc) para que la web
   se siga sirviendo directamente desde public/.
========================================================= */

const PRINCIPAL = 'tuwebapp.es';

export default {
    fetch(request) {
        const { pathname, search } = new URL(request.url);
        return new Response(null, {
            status: 301,
            headers: { Location: `https://${PRINCIPAL}${pathname}${search}` },
        });
    },
};
