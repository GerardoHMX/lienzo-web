# Ideas por implementar

## Pagos con Stripe

Empezar con un botón de compra en modo de pruebas.

- [ ] Crear una cuenta de Stripe y usar el modo de pruebas (tarjetas falsas, sin dinero real).
- [ ] Hacer un botón «Comprar» con un enlace de pago de Stripe, sin programar.
- [ ] Crear una tienda de demostración para los ejemplos, con carrito y pago de prueba.
- [ ] Añadir los pagos en línea a la pregunta «¿Qué puedo incluir en mi web?».

Bizum queda para más adelante: para empresas pasa por el TPV del banco y es más complejo.

## Video de la mascota

Hacer un video con HyperFrames.

- [x] Reunir las poses originales en `videos/src/`:
  - `mascota-web-dev.svg` (principal)
  - `mascota-web-dev-saludo.svg`
  - `mascota-web-dev-correr-la-voz.svg`
  - `mascota-web-dev-trabajando.svg`
  - `mascota-web-dev-perfil.svg`
- [ ] Definir la idea del video: mensaje, duración y formato.
- [ ] Separar brazos, piernas y ojos si la mascota va a caminar, parpadear o moverse por partes.

## Envío directo del asistente de presupuesto

Al pasar a Cloudflare, enviar el resumen por el worker en vez de abrir el correo del visitante.
