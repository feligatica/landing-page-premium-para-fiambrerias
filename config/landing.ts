/**
 * TODO lo comercial de la landing se edita acá.
 * Los componentes leen estos valores; no hace falta tocar nada más.
 */

export const contacto = {
  marca: "feligatica_",
  descripcion: "Diseño y mantenimiento de páginas web para fiambrerías.",
  /** Solo números, con código de país: 54 9 + área + número. */
  whatsapp: "5492664702385",
  whatsappVisible: "+54 9 266 470 2385",
  mensaje: "Hola, tengo una fiambrería y quiero mi página web.",
  instagram: "feligatica_",
  /** Dejalo vacío para que no aparezca en la página. */
  email: "",
  demoUrl: "https://feligatica-fiambreria-demo.netlify.app/",
};

export const precios = {
  moneda: "Pesos argentinos",
  inicial: 200_000,
  mantenimiento: 45_000,
};

export const condiciones = {
  /** Ej.: "entre 2 y 3 semanas". Con "" la página explica de qué depende. */
  plazo: "",
  /** Cambios chicos de contenido incluidos por mes: un número o "ilimitados". */
  cambiosPorMes: "ilimitados" as number | "ilimitados",
  /** true = incluido en el servicio, false = se paga aparte. */
  dominioIncluido: false,
  hostingIncluidoEnMantenimiento: true,
};

export const enlaceWhatsapp = (mensaje = contacto.mensaje) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const pesos = (n: number) => "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const n = condiciones.cambiosPorMes;
const sinLimite = n === "ilimitados";
const cambios = sinLimite ? "cambios chicos de contenido ilimitados" : `hasta ${n} ${n === 1 ? "cambio chico" : "cambios chicos"} de contenido por mes`;

export const navegacion = [
  { href: "#demostracion", texto: "Demostración" },
  { href: "#incluye", texto: "Qué incluye" },
  { href: "#proceso", texto: "Cómo se hace" },
  { href: "#precios", texto: "Precios" },
  { href: "#preguntas", texto: "Preguntas" },
];

export const pantallas = [
  { id: "inicio", nombre: "Inicio", texto: "La primera impresión: tu mejor tabla y un botón para empezar." },
  { id: "catalogo", nombre: "Catálogo", texto: "Cada producto con su foto y su precio, por kilo, por 100 gramos o por unidad." },
  { id: "producto", nombre: "Producto", texto: "El cliente elige los gramos y ve cuánto va a pagar." },
  { id: "combos", nombre: "Combos", texto: "Picadas armadas, para cuántas personas son y qué trae cada una." },
  { id: "local", nombre: "El local", texto: "Dirección, horarios, WhatsApp y cómo llegar." },
] as const;

export const aparte = [
  "Dominio propio",
  "WhatsApp Business API",
  "Pagos online",
  "Inteligencia artificial",
  "Integraciones con otros sistemas",
].filter((x) => !(condiciones.dominioIncluido && x === "Dominio propio"));

export const pasos = [
  { titulo: "Reunión inicial", texto: "Hablamos de tu negocio, de cómo te compran hoy y de qué querés lograr con la web." },
  { titulo: "Recopilación", texto: "Nos pasás el logo, las fotos, los productos con sus precios, los horarios y los datos de contacto." },
  { titulo: "Diseño y desarrollo", texto: "Con ese material armamos una web propia, con la identidad de tu fiambrería." },
  { titulo: "Revisión y ajustes", texto: "La mirás en tu celular y en la compu. Nos marcás los cambios contemplados en el servicio y los hacemos." },
  { titulo: "Publicación", texto: "Configuramos el dominio y el hosting. Tu página queda online y lista para funcionar." },
];

export const incluidoInicial = [
  "Diseño personalizado",
  "Catálogo con tus productos y combos",
  "Pedidos online para retirar en el local",
  "WhatsApp, botones de contacto y Google Maps",
  "Versión para celular, tablet y computadora",
  "SEO básico y optimización de velocidad",
  "Configuración de dominio y hosting",
  "Publicación de la página",
];

export const incluidoMensual = [
  ...(condiciones.hostingIncluidoEnMantenimiento ? ["Hosting"] : []),
  "Supervisión del funcionamiento",
  "Corrección de errores técnicos",
  "Actualizaciones de seguridad",
  "Copias de seguridad",
  "Soporte técnico",
  cambios[0].toUpperCase() + cambios.slice(1),
];

export const gastosExternos = [
  {
    nombre: "Dominio",
    detalle: "La dirección de tu web, por ejemplo tufiambreria.com.ar. Tiene un costo de registro y de renovación.",
    estado: condiciones.dominioIncluido ? "Incluido" : "Se paga aparte",
  },
  {
    nombre: "Hosting",
    detalle: "El servicio que mantiene la página en internet. Usamos Netlify.",
    estado: condiciones.hostingIncluidoEnMantenimiento ? "Incluido en el mantenimiento" : "Se paga aparte",
  },
  {
    nombre: "Herramientas externas",
    detalle: "WhatsApp Business API, pagos online, inteligencia artificial o integraciones con otros sistemas.",
    estado: "Se presupuesta si lo necesitás",
  },
];

export const mantenimiento = {
  tecnico: [
    ["Supervisión", "Controlamos que la página esté online y funcione bien."],
    ["Corrección de errores", "Si algo técnico falla, lo arreglamos."],
    ["Seguridad", "Aplicamos las actualizaciones cuando corresponden."],
    ["Copias de seguridad", "Guardamos copias cuando la infraestructura lo permite."],
    ["Rendimiento", "Revisamos que siga cargando rápido."],
    ["Soporte", "Nos escribís y te ayudamos."],
  ],
  contenido: ["Cambiar un horario o un teléfono", "Actualizar un precio", "Reemplazar una foto", "Sumar o sacar un producto"],
  presupuesto: ["Secciones nuevas", "Cargas grandes de productos", "Rediseños", "Funciones que hoy no están"],
};

export const beneficios = [
  ["Tus productos, en orden", "Quesos con quesos, fiambres con fiambres."],
  ["Más confianza", "Una web propia muestra que hay un negocio serio detrás."],
  ["Consultas por WhatsApp", "Del producto al mensaje, en un toque."],
  ["Un lugar para lo nuevo", "Promociones, combos y novedades siempre a la vista."],
  ["Distinta al resto", "Tu identidad, no la de una red social."],
  ["Mejor atención", "El cliente llega sabiendo qué quiere y cuánto sale."],
];

export const preguntas = [
  {
    p: "¿Cuánto tarda en estar lista mi página?",
    r: condiciones.plazo
      ? `El desarrollo lleva ${condiciones.plazo} desde que tenemos todo el material.`
      : "Depende de cuántos productos haya que cargar y de cuándo tengamos las fotos y los datos. En la reunión inicial acordamos la fecha de entrega.",
  },
  { p: "¿Necesito tener conocimientos técnicos?", r: "No. Vos nos pasás la información de tu negocio y nosotros nos ocupamos del diseño, el desarrollo y la publicación." },
  { p: "¿Puedo modificar los productos y precios?", r: `Sí. Nos mandás los cambios y los cargamos. El mantenimiento incluye ${cambios}.${sinLimite ? "" : " Si necesitás más, te pasamos un presupuesto."}` },
  { p: "¿La página funciona en celulares?", r: "Sí. Se adapta a celulares, tablets y computadoras. Podés comprobarlo abriendo la demostración desde tu teléfono." },
  {
    p: "¿Incluye dominio y hosting?",
    r: `${condiciones.hostingIncluidoEnMantenimiento ? "El hosting está incluido en el mantenimiento mensual." : "El hosting se paga aparte."} ${condiciones.dominioIncluido ? "El dominio también está incluido." : "El dominio propio se paga aparte."} La configuración de los dos está incluida en el precio inicial.`,
  },
  { p: "¿Puedo agregar nuevos productos?", r: "Sí. Sumar un producto entra en el mantenimiento. Una carga grande, como una línea completa, se presupuesta aparte." },
  { p: "¿Cómo funciona el mantenimiento?", r: `Son ${pesos(precios.mantenimiento)} por mes. Cubre el cuidado técnico de la página, el soporte y ${cambios}.` },
  {
    p: "¿Qué sucede si dejo de pagar el mantenimiento?",
    r: `${condiciones.hostingIncluidoEnMantenimiento ? "El mantenimiento cubre el hosting, así que la página lo necesita para seguir online. " : "Se interrumpen el soporte, la supervisión y los cambios. "}Las condiciones para darlo de baja las acordamos antes de empezar.`,
  },
  { p: "¿La página permite recibir pedidos?", r: "Sí, y está incluido en el precio inicial. El cliente arma el pedido en la web y lo retira con un código, como en la demostración. También te puede escribir por WhatsApp. El cobro online se presupuesta aparte." },
  { p: "¿Puedo solicitar cambios después de publicarla?", r: "Sí. Los chicos entran en el mantenimiento. Para secciones nuevas, rediseños o funciones extra te pasamos un presupuesto antes de hacerlos." },
];
