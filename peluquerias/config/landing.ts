/**
 * TODO lo comercial de la landing se edita acá.
 * Los componentes leen estos valores; no hace falta tocar nada más.
 */

export const contacto = {
  marca: "feligatica_",
  /** Solo números, con código de país: 54 9 + área + número. */
  whatsapp: "5492664702385",
  whatsappVisible: "+54 9 266 470 2385",
  mensaje: "Hola, tengo una peluquería y quiero mi página web.",
  instagram: "feligatica_",
  /** Dejalo vacío para que no aparezca en la página. */
  email: "",
  demoUrl: "https://feligatica-web.netlify.app/",
};

/** Poné un número (ej.: 150_000) y aparece "$150.000". Con null la página dice "A presupuestar". */
export const precios: { inicial: number | null; mantenimiento: number | null } = {
  inicial: 150_000,
  mantenimiento: 45_000,
};

type Estado = "incluido" | "adicional" | null;

export const condiciones: { dominio: Estado; hosting: Estado; plazo: string } = {
  /** "incluido", "adicional" o null (= "Se define en tu presupuesto"). */
  dominio: null,
  hosting: null,
  /** Ej.: "entre 2 y 3 semanas". Con "" la página explica de qué depende. */
  plazo: "",
};

export const enlaceWhatsapp = (mensaje = contacto.mensaje) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const pesos = (n: number) => "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const estado = (e: Estado) => (e === "incluido" ? "Incluido" : e === "adicional" ? "Se paga aparte" : "Se define en tu presupuesto");

export const navegacion = [
  { href: "/#web", texto: "La página" },
  { href: "/#panel", texto: "El panel" },
  { href: "/#incluye", texto: "Qué incluye" },
  { href: "/#precios", texto: "Precios" },
  { href: "/#preguntas", texto: "Preguntas" },
];

/** Cada id tiene sus capturas reales en /public/capturas. */
export const pantallasWeb = [
  { id: "inicio", nombre: "Portada", texto: "Tu nombre en grande, si estás abierto o cerrado en ese momento y un botón para reservar." },
  { id: "barberos", nombre: "Servicios y precios", texto: "Cada barbero con su foto, sus servicios, cuánto dura cada uno, cuánto sale y sus próximos horarios libres." },
  { id: "turnos", nombre: "Turnos online", texto: "El cliente elige barbero, servicio, día y hora. Solo ve horarios que están libres de verdad." },
  { id: "cortes", nombre: "Galería de trabajos", texto: "Tus cortes, filtrados por barbero. Al que le gusta uno, lo reserva desde la misma foto." },
  { id: "local", nombre: "Ubicación y contacto", texto: "Dirección con Google Maps, horarios de atención y el WhatsApp de cada barbero." },
] as const;

export const pantallasPanel = [
  {
    id: "agenda",
    nombre: "Agenda",
    titulo: "Todos los turnos, por día.",
    texto: "Lo que tus clientes reservan en la web aparece acá, con nombre, horario, servicio, barbero y precio.",
    puntos: ["Filtrás por barbero", "Le escribís al cliente por WhatsApp con el mensaje ya armado", "Cancelás un turno y ese horario vuelve a quedar libre"],
  },
  {
    id: "bloqueos",
    nombre: "Bloqueos",
    titulo: "Vos decidís cuándo no se reserva.",
    texto: "Almuerzos, feriados o vacaciones: marcás desde cuándo y hasta cuándo, y la web deja de ofrecer esos horarios.",
    puntos: ["Para un barbero o para toda la peluquería", "Con un motivo que solo ves vos", "Lo liberás con un toque"],
  },
  {
    id: "precios",
    nombre: "Precios",
    titulo: "Cambiás un precio y listo.",
    texto: "Escribís el valor nuevo, tocás Guardar y se ve enseguida en tu página.",
    puntos: ["Un precio por servicio y por barbero", "Los turnos ya reservados conservan el precio que tenían"],
  },
] as const;

export const incluyeWeb = [
  "Diseño personalizado",
  "Adaptada a celulares y computadoras",
  "Catálogo de servicios con precio y duración",
  "Presentación de cada barbero",
  "Reserva de turnos online",
  "Galería de fotografías",
  "Horarios e información del negocio",
  "Contacto por WhatsApp",
  "Ubicación con Google Maps",
  "Preguntas frecuentes",
  "SEO básico",
];

export const incluyePanel = [
  "Acceso privado con correo y contraseña",
  "Agenda de turnos por día y por barbero",
  "Cancelación de turnos",
  "WhatsApp directo a cada cliente",
  "Bloqueo de horarios, feriados y vacaciones",
  "Precios por servicio y por barbero",
  "Funciona en celular y computadora",
];

export const adicionales = [
  { nombre: "Dominio", detalle: "La dirección de tu web, por ejemplo tupeluqueria.com.ar.", estado: estado(condiciones.dominio) },
  { nombre: "Hosting", detalle: "El servicio que mantiene tu página en internet.", estado: estado(condiciones.hosting) },
  { nombre: "Mantenimiento y soporte", detalle: "El cuidado técnico de la página y del panel.", estado: "Abono mensual" },
  { nombre: "Integraciones externas", detalle: "Pagos online, avisos automáticos u otros sistemas.", estado: "Según presupuesto" },
];

export const pasos = [
  { titulo: "Conocemos tu peluquería", texto: "Hablamos de cómo trabajás, quiénes cortan y cómo te piden turno hoy." },
  { titulo: "Juntamos el material", texto: "Nos pasás logo, fotos, servicios, precios y los datos del negocio." },
  { titulo: "Personalizamos todo", texto: "Armamos tu página y configuramos tu panel con tus barberos y horarios." },
  { titulo: "Probamos y aprobás", texto: "Hacemos las pruebas y te mostramos el resultado. Sale cuando lo aprobás." },
  { titulo: "Publicamos", texto: "Tu web queda online y te entregamos los accesos al panel." },
];

export const mantenimiento = {
  incluye: [
    ["Supervisión técnica", "Controlamos que la página y el panel estén funcionando."],
    ["Corrección de errores", "Si algo del sistema falla, lo arreglamos."],
    ["Seguridad", "Aplicamos las actualizaciones cuando corresponden."],
    ["Copias de seguridad", "Las hacemos cuando la infraestructura lo permite."],
    ["Soporte técnico", "Tenés a quién escribirle si algo no anda o no sabés cómo hacerlo."],
  ],
  aparte: ["Secciones o páginas nuevas", "Funciones que hoy no están en el sistema", "Rediseños", "Integraciones con otros servicios"],
};

export const beneficios = [
  ["Los turnos entran solos", "La web toma turnos aunque estés con las manos ocupadas."],
  ["Se ve tu trabajo", "Tus cortes y tus servicios, en un lugar propio."],
  ["Precios al día", "Los cambiás vos, sin pedirle nada a nadie."],
  ["Todo ordenado", "Turnos, bloqueos y precios en un solo panel."],
  ["Más fácil contactarte", "WhatsApp y cómo llegar, a un toque."],
  ["Una imagen a tu altura", "El cliente te conoce antes de sentarse."],
];

export const preguntas = [
  { p: "¿Qué diferencia hay entre la página web y el panel de administración?", r: "La página web es pública: la ven tus clientes y desde ahí reservan. El panel es privado: entrás vos, con correo y contraseña, para ver los turnos, bloquear horarios y cambiar precios. Lo que hacés en el panel se refleja en la página." },
  { p: "¿Puedo administrar mi página sin conocimientos técnicos?", r: "Sí. El panel tiene tres secciones, Agenda, Bloqueos y Precios, y se usa desde el celular. Es completar un campo y tocar un botón." },
  { p: "¿Puedo modificar los precios?", r: "Sí, desde el panel. Cada barbero puede tener su propio precio en cada servicio. El cambio se ve enseguida en la web y los turnos ya reservados conservan el precio anterior." },
  { p: "¿Puedo agregar fotografías?", r: "Hoy las fotos no se cargan desde el panel. Nos las mandás y las subimos nosotros." },
  { p: "¿Puedo cambiar los horarios?", r: "Desde el panel bloqueás los horarios en los que no atendés: un almuerzo, un feriado o tus vacaciones. El horario general de apertura y cierre lo cambiamos nosotros cuando nos lo pedís." },
  { p: "¿La página funciona en celulares?", r: "Sí, la página y también el panel. Abrí la demostración desde tu teléfono y probala." },
  { p: "¿Cuánto tarda el desarrollo?", r: condiciones.plazo ? `Lleva ${condiciones.plazo} desde que tenemos todo el material.` : "Depende de cuándo tengamos el logo, las fotos y los datos, y de lo que quieras sumar. La fecha la acordamos antes de empezar." },
  { p: "¿Incluye dominio y hosting?", r: condiciones.dominio || condiciones.hosting ? `Dominio: ${estado(condiciones.dominio).toLowerCase()}. Hosting: ${estado(condiciones.hosting).toLowerCase()}.` : "Son servicios externos que tu página necesita para estar online. En el presupuesto te detallamos cómo se paga cada uno, antes de empezar." },
  { p: "¿Qué incluye el mantenimiento?", r: "Supervisión técnica de la página y del panel, corrección de errores, actualizaciones de seguridad cuando corresponden y soporte. Las funciones nuevas se presupuestan aparte." },
  { p: "¿Qué pasa si dejo de pagar el mantenimiento?", r: "Se interrumpen la supervisión, las correcciones y el soporte. Qué pasa con la página publicada depende de cómo quede contratado el hosting, y eso lo dejamos por escrito antes de empezar." },
  { p: "¿Puedo solicitar nuevas funcionalidades?", r: "Sí. Nos contás qué necesitás, vemos si se puede hacer y te pasamos un presupuesto antes de avanzar." },
];
