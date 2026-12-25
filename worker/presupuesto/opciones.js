/* =========================================================
   PRESUPUESTO — OPCIONES DEL ASISTENTE

   Copia de las preguntas de public/presupuesto.js: el servidor
   rechaza cualquier valor que no esté aquí. Si cambias una,
   cambia la otra; npm test comprueba que coinciden.

   Cada opción va como [español, inglés].
========================================================= */

export const OPCIONES = {
    quien: [
        ['Gente de mi zona', 'People in my area'],
        ['Clientes de toda España', 'Customers all over Spain'],
        ['Clientes de otros países', 'Customers in other countries'],
        ['Empresas', 'Businesses'],
        ['Jóvenes', 'Young people'],
        ['Familias', 'Families'],
        ['No lo sé, aconséjame', 'Not sure, advise me'],
    ],
    accion: [
        ['Que me escriba o me llame', 'Write to me or call me'],
        ['Que compre', 'Buy'],
        ['Que reserve', 'Book'],
        ['Que conozca mi trabajo', 'See my work'],
        ['Que se apunte a un evento', 'Sign up for an event'],
        ['No lo sé, aconséjame', 'Not sure, advise me'],
    ],
    tipo: [
        ['Página de presentación', 'Landing page'],
        ['Web de empresa', 'Business website'],
        ['Tienda online', 'Online shop'],
        ['Reservas y citas', 'Bookings and appointments'],
        ['Catálogo o menú digital', 'Digital catalogue or menu'],
        ['Portfolio', 'Portfolio'],
        ['Web personal o CV', 'Personal website or CV'],
        ['Eventos e inscripciones', 'Events and registrations'],
        ['Sistema a medida', 'Custom system'],
        ['Renovar mi web actual', 'Renew my current website'],
        ['Otro', 'Other'],
    ],
    secciones: [
        ['Quiénes somos', 'About us'],
        ['Servicios o productos', 'Services or products'],
        ['Galería de fotos', 'Photo gallery'],
        ['Preguntas frecuentes', 'FAQ'],
        ['Blog o noticias', 'Blog or news'],
        ['Opiniones', 'Reviews'],
        ['No lo sé, aconséjame', 'Not sure, advise me'],
    ],
    contacto: [
        ['Formulario', 'Contact form'],
        ['Botón de WhatsApp', 'WhatsApp button'],
        ['Mapa', 'Map'],
        ['Redes sociales', 'Social media'],
        ['Chat en vivo', 'Live chat'],
        ['Boletín de correo', 'Newsletter'],
        ['No lo sé, aconséjame', 'Not sure, advise me'],
    ],
    funciones: [
        ['Reservas en línea', 'Online booking'],
        ['Catálogo con precios', 'Catalogue with prices'],
        ['Carrito de compra', 'Shopping cart'],
        ['Pago en línea', 'Online payment'],
        ['Registro de usuarios', 'User accounts'],
        ['Buscador', 'Search'],
        ['Varios idiomas', 'Several languages'],
        ['Actualizarla yo', 'Update it myself'],
        ['No lo sé, aconséjame', 'Not sure, advise me'],
    ],
    estilo: [
        ['Animaciones', 'Animations'],
        ['Carrusel', 'Carousel'],
        ['Vídeos', 'Videos'],
        ['Modo noche', 'Dark mode'],
        ['No lo sé, aconséjame', 'Not sure, advise me'],
    ],
    evitar: [
        ['Colores muy vivos', 'Very bright colours'],
        ['Fondos oscuros', 'Dark backgrounds'],
        ['Animaciones', 'Animations'],
        ['Mucho texto', 'Lots of text'],
        ['Un estilo muy serio', 'A very serious style'],
        ['Un estilo infantil', 'A childish style'],
        ['Nada, sorpréndeme', 'Nothing, surprise me'],
    ],
    tengo: [
        ['Logo', 'Logo'],
        ['Textos', 'Texts'],
        ['Fotos', 'Photos'],
        ['Dominio', 'Domain'],
        ['Una web actual', 'A current website'],
        ['Nada todavía', 'Nothing yet'],
    ],
    fecha: [
        ['Lo antes posible', 'As soon as possible'],
        ['En un mes', 'Within a month'],
        ['En dos o tres meses', 'In two or three months'],
        ['Sin prisa', 'No rush'],
    ],
    material: [
        ['Ya los tengo listos', 'They are ready'],
        ['En una semana', 'Within a week'],
        ['En dos o tres semanas', 'In two or three weeks'],
        ['Necesito ayuda para prepararlos', 'I need help preparing them'],
        ['No lo sé', 'Not sure'],
    ],
    dinero: [
        ['Hasta 100 €', 'Up to €100'],
        ['100–300 €', '€100–300'],
        ['300–600 €', '€300–600'],
        ['Más de 600 €', 'More than €600'],
        ['No lo sé', 'Not sure'],
    ],
    pago: [
        ['Pago único', 'One-time payment'],
        ['A tu ritmo', 'At your own pace'],
        ['Trabajo urgente', 'Rush job'],
        ['Colaboración gratuita', 'Free collaboration'],
        ['Aún no lo sé', 'Not sure yet'],
    ],
    descuento: [
        ['Sí, con una línea en el pie', 'Yes, with a line in the footer'],
    ],
    extras: [
        ['Correo con tu dominio', 'Email with your domain'],
        ['Estadísticas de visitas', 'Visitor statistics'],
        ['Mantenimiento', 'Maintenance'],
    ],
};

/* Preguntas de una sola respuesta. */
export const UNA = ['tipo', 'fecha', 'material', 'dinero', 'pago'];

/* Largo máximo de los textos. */
export const LIMITES = {
    dedicas: 300,
    idea: 1200,
    actual: 200,
    nombre: 80,
    correo: 120,
    whatsapp: 30,
    nota: 600,
};

/* Preguntas de cada camino. */
export const CAMINOS = {
    idea: ['dedicas', 'quien', 'idea', 'accion', 'urls', 'tengo', 'actual', 'material', 'fecha', 'dinero', 'pago', 'descuento', 'extras', 'nombre', 'correo', 'whatsapp', 'nota'],
    saber: ['dedicas', 'quien', 'tipo', 'secciones', 'contacto', 'funciones', 'estilo', 'tengo', 'actual', 'material', 'fecha', 'dinero', 'pago', 'descuento', 'extras', 'nombre', 'correo', 'whatsapp', 'nota'],
    sorpresa: ['dedicas', 'quien', 'evitar', 'tengo', 'actual', 'material', 'fecha', 'dinero', 'pago', 'descuento', 'extras', 'nombre', 'correo', 'whatsapp', 'nota'],
};
