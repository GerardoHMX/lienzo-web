# Tu web a precio de estudiante

**Visita la web: https://tuwebapp.es**

Landing promocional: página estática en `public/` y un worker de Cloudflare que atiende el formulario de contacto (`POST /api/contacto`) y el asistente de presupuesto (`POST /api/presupuesto`) y los envía por correo.

## Estructura

```
public/index.html            Portada
public/ejemplos.html         Proyectos reales; las capturas están en img/proyectos/
public/inspirate.html         Ocho ejemplos animados (escenas en inspirate.js)
public/web.css, web.js       Estilos, menú y animaciones comunes a portada, ejemplos e Inspírate
public/presupuesto.html      Asistente para pedir presupuesto (preguntas en presupuesto.js)
public/ejemplo-presupuesto.html  Presupuesto de muestra: alcance, pagos y cambios
public/img/favicon.svg         La «W»: cabeceras, favicon y widget
public/img/mascota.svg       Mascota de la portada
public/videos/                Videos para compartir (versión web, 720 px) y sus portadas; en inglés terminan en -en
videos/N-*/build.py           Genera cada video: python3 build.py (español) o python3 build.py en (inglés)
public/img/compartir.jpg     Imagen al compartir el enlace (1200 × 630)
public/img/, favicon.ico     Favicones e iconos para móvil
public/sitemap.xml, robots.txt  Páginas que debe encontrar Google; añade aquí las nuevas
public/_headers              Permite a otros sitios usar las fuentes del widget (Cloudflare)
public/widget/v1.js          Widget promocional para los demás sitios
public/widget/demo.html      Página para probarlo y generar su etiqueta
worker/index.js              Solo atiende /api/*; el resto lo sirve Cloudflare desde public/
worker/redireccion/index.js  Lleva el .com y los www a tuwebapp.es (wrangler.redireccion.jsonc)
worker/reenvio/index.js      Reenvía contacto@tuwebapp.es a varios correos (wrangler.reenvio.jsonc)
worker/contacto/handler.js   Recibe, valida y envía (Resend o Cloudflare Email)
worker/contacto/validate.js  Validación y opciones permitidas (deben coincidir con el formulario)
worker/contacto/email.js     Asunto, texto y HTML del correo
worker/presupuesto/          Lo mismo para el asistente: opciones, validación y los dos correos
worker/comun/enviar.js       Envío con Resend o Cloudflare Email
test/                        Pruebas (npm test)
herramientas/auditar-ejemplos.mjs  Revisa los sitios de Ejemplos (npm run auditar); reglas y pendientes en docs/auditoria-ejemplos.md
wrangler.jsonc               Configuración de Cloudflare
```

## Requisitos

Node 22 o superior (wrangler 4 no funciona con Node 20). Con nvm: `nvm use` (lee `.nvmrc`).

```
npm install
npm test
```

## Probar en local

1. `cp .dev.vars.example .dev.vars` y pon tus correos y tu clave de Resend.
2. `npm run dev` y abre http://localhost:8787

Sin `RESEND_API_KEY` el formulario responde 503 y la web ofrece al visitante enviarlo desde su propio correo.

## Widget promocional

Se instala con una etiqueta y cada sitio elige su diseño con `data-theme`: `glass` (cristal), `white` o `black`.

```html
<script src="https://tuwebapp.es/widget/v1.js" data-theme="glass" defer></script>
```

Aparece a los 5 segundos en cada carga y dura 15. El resto de opciones (idioma, posición, tiempos) está al principio de `v1.js`. No se muestra en apps instaladas.

Si el sitio está en otro dominio y tiene CSP, hay que permitir `https://tuwebapp.es` en `script-src`, `img-src` y `font-src`, y `https://feedback-hub.lienzoweb.workers.dev` en `connect-src` para las estadísticas.

Cada aparición, clic y cierre se suma en la API del proyecto `feedback-hub`. El sitio debe estar en su lista de sitios permitidos.

### Invítame a un café

Sale 8 segundos después de ocultarse la promoción, en su misma esquina, y dura lo mismo. No aparece si la persona ya abrió «Opinar» ni en apps instaladas. Se desactiva en un sitio con `data-coffee="off"`. Con `data-promo="off"` no sale ninguna de las dos tarjetas: así lo usa tuwebapp.es, que solo muestra «Opinar».

Los importes y los enlaces de pago de Stripe están en `COFFEE_PRICES` y `COFFEE_LINKS`, al principio de `v1.js`. El importe que se cobra es el del enlace: si cambia uno, hay que crear otro enlace en Stripe y actualizar los dos. Si falta un enlace o es de prueba (`buy.stripe.com/test_…`), la tarjeta solo se ve en local.

### Opiniones

Con `data-feedback="on"` aparece también el botón «Opinar», en la esquina contraria a la promoción. Al elegir una cara se guarda la nota, y después se puede añadir un comentario.

Con `data-feedback="auto"` además se abre solo, 20 segundos después de la promoción. Para no repetirse guarda una fecha en `localStorage` (7 días si se cierra, 30 si se responde): **antes de usarlo hay que confirmar si necesita consentimiento**. Con `on` no se guarda nada en el navegador.

Con `data-feedback="manual"` no hay botón flotante: el sitio pone el suyo y abre el formulario con `document.dispatchEvent(new Event('lienzo-opinar'))`. Conviene mostrarlo solo cuando `<html>` tenga el atributo `data-lienzo-opinar`, que indica que el widget cargó.

### Apps y barras fijas

- `data-when="selector"`: solo se muestra mientras algo de la página cumpla ese selector. Al cambiar de pantalla se oculta y el tiempo se pausa.
- `data-position="top-right"` o `top-left`: la promoción sale arriba.
- `--lienzo-arriba` y `--lienzo-abajo`: variables CSS del sitio, en px, para separarlo de cabeceras o barras.

En `gerardohmx.github.io` todos los sitios comparten dominio: sus service workers deben dejar fuera `/lienzo-web/` para no guardar una versión vieja del widget.

En MedTime, Torneo Escolar, Rifa Escolar, Cepillado y Verbo Rush solo se pide la nota (`RATING_ONLY` en `v1.js` y `SOLO_NOTA` en `feedback-hub`).

### Cómo se ve en los sitios

De izquierda a derecha y de arriba abajo: Tabla Periódica, Eras de la Tierra, Ecualizador, Calculadora, Laboratorio de materiales, Hojea, Búho Focus, Hora de cepillarse, MedTime y Torneo Escolar.

**En computadora**

![El widget en los diez sitios, vistos en computadora](docs/widget/computadora.jpg)

**En el móvil**

![El widget en los diez sitios, vistos en el móvil](docs/widget/movil.jpg)

## Buscador de preguntas

Busca en el texto de cada pregunta de `public/index.html`. Si una debe aparecer con una palabra que no contiene, añádela en su atributo `data-k`.

## Al cambiar estilos o textos en inglés

`site.js`, `web.css`, `web.js`, `legal.css`, `i18n-en.js`, `presupuesto.js` y `inspirate.js` se cargan con un número de versión (`?v=2`). Si cambias uno, sube su número en todas las páginas que lo usan: así los navegadores no mezclan la página nueva con una copia antigua del archivo.

## Páginas legales

`public/aviso-legal.html`, `public/privacidad.html` y `public/cookies.html`. No publican el nombre ni el NIF del responsable: se envían por correo a quien los necesite para contratar o ejercer un derecho. Si se añade un dato pendiente con `<mark class="todo">`, `npm run deploy` se detiene hasta completarlo (`npm run check-legal`).

Las tipografías (Inter y Unbounded, licencia OFL) están en `public/fonts/`: la web no carga nada de Google ni de otros servicios externos, por eso no necesita aviso de cookies.

## Publicación actual

La web está en https://tuwebapp.es (Cloudflare) y se publica a mano con `npm run deploy`. `tuwebapp.com` y los `www` redirigen a ella; solo hay que volver a publicar ese worker (`npm run deploy:redireccion`) si cambia.

Cada push a `main` publica también `public/` en GitHub Pages (https://gerardohmx.github.io/lienzo-web/) con `.github/workflows/pages.yml`. Se mantiene un tiempo por si queda alguna página guardada que cargue el widget desde ahí; los proyectos ya usan el dominio nuevo. Ahí no funciona el worker, por eso la sección de contacto está oculta en `public/index.html`.

## Publicar en Cloudflare

```
npx wrangler login
npx wrangler secret put CONTACTO_DESTINO   # correo_publico@gmail.com,correo_oculto@gmail.com (cada uno recibe su propia copia)
npx wrangler secret put RESEND_API_KEY
npm run deploy
```

Los destinatarios van como secreto, no en `wrangler.jsonc`, para que no queden publicados en el repositorio. Cada dirección recibe un correo independiente: si una falla, las demás llegan igual. Al pulsar «Responder» contestas directamente a quien escribió (`reply_to`).

Al cambiar de dirección, actualiza `og:url` y `og:image` en `public/index.html` (necesitan la URL completa) y el enlace de este README.

Los dominios están en `routes`, en `wrangler.jsonc` y `wrangler.redireccion.jsonc`: al publicar, Cloudflare crea los registros DNS y los certificados.

### Resend

- Crea la cuenta en resend.com y una API key.
- **Sin dominio verificado** solo se puede enviar desde `onboarding@resend.dev` y **solo al correo con el que creaste la cuenta de Resend**. El resto de destinatarios fallará hasta que verifiques un dominio.
- Con dominio verificado, añade en `wrangler.jsonc`: `"vars": { "RESEND_FROM": "Tu web a precio de estudiante <contacto@tuwebapp.es>" }`.

### Correo recibido en contacto@tuwebapp.es

Email Routing lo entrega al worker `lienzo-web-reenvio`, que lo reenvía a cada dirección de su secreto `CONTACTO_DESTINO` (es independiente del secreto de la web). Para añadir un destino, primero hay que verificarlo en Cloudflare (Email Routing → Destination addresses). Si cambia el código, se publica con `npm run deploy:reenvio`.

### Alternativa: Cloudflare Email

Requiere un dominio en Cloudflare con Email Routing y los destinos verificados. Añade el binding `send_email` con nombre `CONTACTO_EMAIL` y la variable `CONTACTO_REMITENTE` (una dirección de ese dominio). Se usa solo si no hay `RESEND_API_KEY`.

## Asistente de presupuesto

`public/presupuesto.html` tiene tres caminos («Tengo una idea», «Sé lo que necesito» y «Sorpréndeme»). Las preguntas y opciones, en español e inglés, están al principio de `public/presupuesto.js`. Al terminar envía la solicitud al worker, que te la manda a ti y, si `RESEND_FROM` está configurado (dominio verificado), envía una copia al cliente en su idioma. La copia solo lleva su nombre y las opciones marcadas, no los textos que escribió. En GitHub Pages, o si el envío falla, abre el correo del visitante con el resumen escrito.

Las opciones se repiten en `worker/presupuesto/opciones.js`; `npm test` comprueba que coinciden. Los botones de precios lo abren con `?pago=unico|plazos|urgente|gratis` o `?extra=mantenimiento`, y el del descuento con `?descuento=si`.

## Descuento por la línea en el pie

10 % del precio de crear la web, con un máximo de 40 €, si el cliente lo pide. Sin extras ni mantenimiento. La línea se mantiene 12 meses; si la quita antes, devuelve el descuento. Anota la fecha de publicación en su presupuesto. En el pie de la web del cliente:

```html
<a href="https://tuwebapp.es/" rel="sponsored noopener" target="_blank">Web hecha por tuwebapp.es</a>
```

Los proyectos gratuitos llevan la misma línea, salvo que se acuerde lo contrario por escrito.

`sponsored` es necesario: Google trata como pagado un enlace a cambio de un descuento.

## Cambiar las opciones del formulario

Las opciones de los `<select id="ft">`, `#fp` y `#fx` de `public/index.html` deben ser exactamente las de `OPTIONS` en `worker/contacto/validate.js`. `npm test` comprueba que coinciden.
