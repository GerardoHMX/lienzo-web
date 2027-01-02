# Compendio y auditoría de los sitios de Ejemplos

Qué debe cumplir cada sitio de `public/ejemplos.html`, cómo está hoy y qué falta. Motobox queda fuera.

`npm run auditar` revisa los sitios **publicados** y repite la tabla. Al añadir un ejemplo, añádelo también a `herramientas/auditar-ejemplos.mjs`.

## Reglas

1. **Widgets.** La página enlazada carga `https://tuwebapp.es/widget/v1.js`: promoción, café y «Opinar».
2. **Aviso legal, Privacidad y Cookies.** Tres enlaces en el pie, que pueden llevar a una sola página con tres apartados.
3. **Enlace a la web principal.** Un enlace fijo a https://tuwebapp.es en el pie. El widget no basta: desaparece a los 15 segundos y no sale en apps instaladas.
4. **Nombre.** El nombre del autor solo aparece en Torneo Al-Ándalus. En los demás se quita del pie, de `<meta name="author">` y de los datos de muestra.
5. **Idioma y tema.** La página legal está en español e inglés (`legal/en/`) y tiene un botón de tema claro u oscuro, que solo guarda la elección si se cambia.
6. **Correo.** El contacto público es siempre contacto@tuwebapp.es. No afecta a la identidad de git.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Textos legales de 13 sitios | `herramientas/textos-legales.mjs`. Se cambian ahí, se generan con `npm run legales` (o `npm run legales -- "Nombre"` para uno solo) y se publica cada sitio |
| Textos de Hojea, en español e inglés | `hojea/landing/privacidad.ts` |
| Textos de Hora de cepillarse | `cepillado/public/conoce/legal/index.html` y `en/index.html` |
| Permiso para Google Analytics en Torneo | `TorneoEscolar-main/js/ui/consent.js`. Sin permiso no se carga; la decisión dura 12 meses |
| Sitios que pueden usar las estadísticas y «Opinar» | `feedback-hub/comun/datos.js` |

En todos, el responsable es Tu web a precio de estudiante, contacto@tuwebapp.es (decidido el 27 de diciembre de 2026). Los enlaces al código en GitHub se mantienen.

Si un sitio empieza a guardar algo nuevo o a usar otro servicio, hay que actualizar su texto legal.

## Estado

Al empezar, el 27 de diciembre de 2026, solo cumplía Hora de cepillarse. Ese mismo día se corrigieron y publicaron los demás: **cumplen los 13**.

El 29 de diciembre de 2026 se añadió Verbo Rush. Como lo usan niños, «Opinar» solo pide la nota.

El 30 de diciembre de 2026 se añadió +Activo. Como trata de ejercicio y salud, «Opinar» solo pide la nota.

El 2 de enero de 2027 se añadió Al Filo. Como pueden jugar menores desde 14 años, «Opinar» solo pide la nota. Su sitio publicado está en el repositorio `al-filo-juego`.

## Mejoras posibles

- Servir las tipografías desde el propio sitio en Historia de nuestro planeta, Tabla periódica, Búho Focus y Rifa, para no enviar la IP a Google.
- Las seis páginas antiguas de Historia de nuestro planeta no llevan widget; la portada sí.
- Los términos de la rifa siguen redactados en nombre del instituto.

Los textos legales son una base práctica, no asesoría: conviene que los revise un profesional, sobre todo Torneo (menores) y MedTime (salud).
