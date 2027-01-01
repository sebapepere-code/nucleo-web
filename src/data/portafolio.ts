import { PROPIOS_NUEVOS } from "@/data/propios-nuevos";
import { PROPUESTAS_MARCAS } from "@/data/propuestas-marcas";
// Proyectos y propuestas que se muestran en el portafolio.

export interface Project {
  title: string;
  img: string;
  link: string | null;
  desktopOnly?: boolean;
  comingSoon?: boolean;
  /** Web en actualización: muestra un aviso en lugar de abrir el enlace. Para restaurarla, borrar esta línea del proyecto. */
  enActualizacion?: boolean;
  /** No se muestra en la web, pero queda guardado. Para restaurarlo, borrar esta línea del proyecto. */
  oculto?: boolean;
}

export const PROJECTS: Record<string, Project[]> = {
  clientes: [
    { title: "Amira POS", img: "/portafolio/clientes/amira.webp", link: "https://amira-pos-web.vercel.app/" },
    { title: "Vanguardia", img: "/portafolio/clientes/vanguardia.webp", link: "https://vanguardia-formaciones.vercel.app/" },
    { title: "Inmobiliaria", img: "/portafolio/clientes/inmobiliaria.webp", link: "https://raz-group-bienes-raices.vercel.app/" },
    { title: "Yeni Inspira", img: "/portafolio/clientes/yeni-inspira.webp", link: "https://www.yeninspira.com/" },
    { title: "PG Perfumes", img: "/portafolio/clientes/pg-perfumes.webp", link: null },
    { title: "KIN, editor de video", img: "/portafolio/clientes/kin-editor.webp", link: "https://kin-editor-landing.vercel.app/" },
    { title: "Alquimia", img: "/portafolio/clientes/alquimia.webp", link: "https://alquimia-beta.vercel.app/" },
    { title: "SK001", img: "/portafolio/clientes/sk001.webp", link: "https://sk001-web.vercel.app/" },
    { title: "Brandon Martínez", img: "/portafolio/clientes/brandon-martinez.webp", link: "https://brandon-martinez-web.vercel.app/" },
    { title: "Venhux", img: "/portafolio/clientes/venhux.webp", link: "https://venhux-web.vercel.app/" },
    { title: "Gimnasio Esparta", img: "/portafolio/clientes/gimnasio-esparta.webp", link: "https://gimnasio-esparta.vercel.app/" },
    { title: "Neumáticos", img: "/portafolio/clientes/neumaticos.webp", link: "https://neumaticos-bigbang.vercel.app/" },
    { title: "Perfumes árabes", img: "/portafolio/clientes/perfumes-arabes.webp", link: "https://perfumes-arabes-kohl.vercel.app/" },
    { title: "Barbería", img: "/portafolio/landing-pages/barberia.png", link: "https://asset-organizer-sebapepere.replit.app/", oculto: true },
  ],
  "proyectos-propios": [
    { title: "Volkswagen", img: "/portafolio/proyectos-propios/volkswagen.webp", link: "https://volkswagen-uy-web.vercel.app/" },
    PROPIOS_NUEVOS.desvelo,
    PROPIOS_NUEVOS.lamborghini,
    PROPIOS_NUEVOS.xlizzard,
    { title: "Monster Energy", img: "/portafolio/proyectos-propios/monster.webp", link: "https://monster-energy-web-eta.vercel.app/" },
    PROPIOS_NUEVOS["logitech-g"],
    PROPIOS_NUEVOS.redragon,
    PROPIOS_NUEVOS.kitkat,
    PROPIOS_NUEVOS.grido,
    { title: "Spreen x GIGA", img: "/portafolio/proyectos-propios/spreen-giga.webp", link: "https://giga-landing-mocha.vercel.app/" },
    { title: "Doritos", img: "/portafolio/proyectos-propios/doritos.webp", link: "https://doritos-web.vercel.app/" },
    PROPIOS_NUEVOS.nintendo,
    PROPIOS_NUEVOS.malambo,
    PROPIOS_NUEVOS.nevado,
    PROPIOS_NUEVOS.muda,
    PROPIOS_NUEVOS.lenovo,
    PROPIOS_NUEVOS.oreo,
    { title: "Milka", img: "/portafolio/proyectos-propios/milka.webp", link: "https://milka-web.vercel.app/" },
    { title: "Lay's", img: "/portafolio/proyectos-propios/lays.webp", link: "https://lays-web.vercel.app/" },
    { title: "AdeS", img: "/portafolio/proyectos-propios/ades.webp", link: "https://ades-web.vercel.app/" },
    { title: "JBL", img: "/portafolio/proyectos-propios/jbl.webp", link: "https://jbl-uruguay-web.vercel.app/" },
    { title: "Coca-Cola", img: "/portafolio/proyectos-propios/coca-cola.webp", link: "https://coca-cola-uy-web.vercel.app/" },
    { title: "Ford", img: "/portafolio/proyectos-propios/ford.webp", link: "https://ford-uruguay-web.vercel.app/" },
    PROPIOS_NUEVOS["rog-strix"],
    { title: "Pringles", img: "/portafolio/proyectos-propios/pringles.webp", link: "https://pringles-web.vercel.app/" },
    { title: "Nutella", img: "/portafolio/proyectos-propios/nutella.webp", link: "https://nutella-web.vercel.app/" },
    { title: "McDonald's", img: "/portafolio/proyectos-propios/mcdonalds.webp", link: "https://mcdonalds-uy-web.vercel.app/" },
    PROPIOS_NUEVOS.afnan,
    { title: "Red Bull", img: "/portafolio/proyectos-propios/red-bull.webp", link: "https://redbull-web-omega.vercel.app/" },
    { title: "Messi x MÁS+", img: "/portafolio/proyectos-propios/mas-by-messi.webp", link: "https://mas-by-messi-web.vercel.app/" },
    { title: "Nike Jordan", img: "/portafolio/proyectos-propios/nike-jordan.webp", link: "https://nike-jordan-web.vercel.app/" },
    { title: "PUMA", img: "/portafolio/proyectos-propios/puma.webp", link: "https://puma-uy-web.vercel.app/" },
    { title: "BMW", img: "/portafolio/proyectos-propios/bmw.webp", link: "https://bmw-uruguay-web.vercel.app/" },
    { title: "Rolex", img: "/portafolio/proyectos-propios/rolex.webp", link: "https://rolex-web-seven.vercel.app/" },
    { title: "Gymshark", img: "/portafolio/proyectos-propios/gymshark.webp", link: "https://gymshark-web.vercel.app/" },
    { title: "CR7 Underwear", img: "/portafolio/proyectos-propios/cr7-underwear.webp", link: "https://cr7-underwear-web.vercel.app/" },
    { title: "Subway", img: "/portafolio/proyectos-propios/subway.webp", link: "https://subway-uy-web.vercel.app/" },
    { title: "JuegaGermán", img: "/portafolio/proyectos-propios/juegagerman.webp", link: "https://juegagerman-web.vercel.app/" },
    { title: "Luisito Comunica x Gran Malo", img: "/portafolio/proyectos-propios/gran-malo.webp", link: "https://gran-malo-web.vercel.app/" },
    { title: "Fede Vigevani x Cremoso", img: "/portafolio/proyectos-propios/cremoso.webp", link: "https://cremoso-web.vercel.app/" },
    { title: "El Xokas x Knoweats", img: "/portafolio/proyectos-propios/knoweats.webp", link: "https://knoweats-web.vercel.app/" },
    { title: "AuronPlay x AuronHouse", img: "/portafolio/proyectos-propios/auronhouse.webp", link: "https://auronhouse-web.vercel.app/" },
    { title: "Robleis x RBLS", img: "/portafolio/proyectos-propios/rbls.webp", link: "https://rbls-web.vercel.app/" },
    { title: "DJMaRiiO, perfume", img: "/portafolio/proyectos-propios/djmariio.webp", link: "https://djmariio-web.vercel.app/", oculto: true },
    { title: "Garoto", img: "/portafolio/proyectos-propios/garoto.webp", link: "https://garoto-web.vercel.app/" },
    { title: "Starbucks", img: "/portafolio/proyectos-propios/starbucks.webp", link: "https://starbuks-psi.vercel.app/", desktopOnly: true },
    { title: "Jordi x INVICTO", img: "/portafolio/proyectos-propios/invicto.webp", link: "https://jordi-segues-landing.vercel.app/" },
    { title: "Dan Fuentes", img: "/portafolio/proyectos-propios/dan-fuentes.webp", link: "https://compound-club-landing.vercel.app/" },
    { title: "Claude", img: "/portafolio/proyectos-propios/claude.webp", link: "https://pagina-seguidores-claude-3d.vercel.app/" },
  ],
  otros: [
    { title: "Clínica dental", img: "/portafolio/landing-pages/clinica-dental.png", link: "https://clinic-landing-page-sebapepere.replit.app/" },
    { title: "Clínica dermatológica", img: "/portafolio/landing-pages/clinica-dermatologica.png", link: "https://web-clinica-dermatologica.replit.app/" },
    { title: "Gym", img: "/portafolio/landing-pages/gym.png", link: "https://gym-landing-page.replit.app/#" },
    { title: "Pizza VIP", img: "/portafolio/landing-pages/pizza-vip.png", link: "https://pizza-vip.replit.app/" },
    { title: "Anillo Nova", img: "/portafolio/proyectos-propios/anillo-nova.png", link: null, comingSoon: true },
    { title: "Aurevia club de viajes", img: "/portafolio/proyectos-propios/aurevia-club-de-viajes.png", link: "https://vt.tiktok.com/ZSQwRfQob/" },
    { title: "Auriculares LYNQ", img: "/portafolio/proyectos-propios/auriculares-lynq.png", link: "https://vt.tiktok.com/ZSQwRLqWw/", desktopOnly: true },
    { title: "Laptop Nexus", img: "/portafolio/proyectos-propios/laptop-nexus.png", link: "https://vt.tiktok.com/ZSQwRjj6Y/", desktopOnly: true },
    { title: "Robot", img: "/portafolio/proyectos-propios/robot.png", link: "https://sebapepere-code.github.io/titan-ai/", desktopOnly: true },
    { title: "Yate de lujo", img: "/portafolio/proyectos-propios/yate.png", link: "https://yate-de-lujo.vercel.app/", desktopOnly: true },
  ],
};

export const CATEGORY_META: Record<string, { title: string; description: string }> = {
  clientes: {
    title: "Páginas de clientes",
    description: "Webs y landing pages desarrolladas para negocios reales. Con estrategia, diseño personalizado y enfoque en el objetivo del cliente.",
  },
  propuestas: {
    title: "Propuestas",
    description: "Páginas que diseñé para perfiles reales de Instagram, con el objetivo de mostrarles una propuesta personalizada. Entrá a cada una para ver el análisis que hice antes de desarrollarla.",
  },
  "proyectos-propios": {
    title: "Proyectos propios",
    description: "Webs ficticias, rediseños y páginas de marcas conocidas desarrolladas para explorar estilos, técnicas y nuevas ideas.",
  },
  otros: {
    title: "Otros",
    description: "Otros proyectos y exploraciones de diseño que forman parte de mi recorrido como diseñador web.",
  },
};

export interface AnalisisBloque {
  titulo: string;
  texto: string;
  pasos?: string[];
  recorrido?: string[];
}

export interface Propuesta {
  slug: string;
  nombre: string;
  rubro: string;
  handle: string;
  instagram: string;
  web: string;
  /** Proporción real de la captura del perfil, para no recortarla ni provocar layout shift. */
  perfilRatio: string;
  resumen: string;
  bloques: AnalisisBloque[];
  cierre?: string;
  /** Sin página de análisis: la tarjeta abre directamente la web. */
  directa?: boolean;
}

/** Las primeras que hice: van al final del listado. */
const PROPUESTAS_ANTERIORES: Propuesta[] = [
  {
    slug: "decita",
    nombre: "DeCita",
    rubro: "Juego de mesa para parejas, de David y Raquel",
    handle: "@decita.juego",
    instagram: "https://www.instagram.com/decita.juego/",
    web: "https://juegodecita-web.vercel.app/",
    perfilRatio: "1184 / 485",
    resumen: "La página es el tablero: cada sección avanza una casilla hasta llegar a la reserva.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé el juego, la web que tenían, sus reels y la historia de David y Raquel. Su público son parejas de España que repiten el plan de sofá y serie, con poco tiempo y pocas ganas de organizar algo distinto.",
      },
      {
        titulo: "La conclusión",
        texto: "El producto era muy bueno, pero lo que más convence no se veía: la caja aparecía recién al bajar, el precio no estaba claro y no se contaba que detrás hay una pareja real, con una psicóloga de parejas como creadora. La propuesta tenía que poner esas tres cosas adelante.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso ordené el recorrido así:",
        pasos: [
          "La caja, el precio y la reserva gratis desde el primer momento",
          "El juego explicado con tres cartas que se giran: Conoce, Coopera y Compite",
          "Quiénes lo crearon, contado por ellos mismos",
          "Preguntas frecuentes: cuánto dura, si funciona como regalo, qué implica reservar",
          "La reserva final, presentada como un ticket dorado",
        ],
      },
      {
        titulo: "El diseño",
        texto: "El concepto es que la página sea el tablero: las casillas con forma de corazón separan las secciones y la ficha del pingüino avanza hasta la meta, donde está la reserva. Usé el negro de la caja, vino y el magenta de la marca, para que se sienta elegante y de noche, sin caer en lo cursi.",
      },
    ],
  },
  {
    slug: "ajedrez-con-kevin",
    nombre: "Ajedrez con Kevin",
    rubro: "Academia de ajedrez para niños",
    handle: "@ajedrezconkevin",
    instagram: "https://www.instagram.com/ajedrezconkevin/",
    web: "https://ajedrezconkevin-landing.vercel.app/",
    perfilRatio: "1184 / 496",
    resumen: "Una web que les habla a los papás: de mover piezas a ganar partidas.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé la academia de Kevin, sus más de 1000 alumnos formados, sus programas, el contenido que publica y quién toma la decisión: el que juega es el niño, pero los que preguntan, comparan y se inscriben son los papás.",
      },
      {
        titulo: "La conclusión",
        texto: "Su pack de libros ya tenía una página de venta, pero la academia, que es su servicio principal, no. Por eso enfoqué la propuesta ahí, con los libros como complemento, y puse adelante la prueba más fuerte que tiene: el video de Mirko, un alumno que ya suma 22 trofeos.",
      },
      {
        titulo: "La estructura",
        texto: "Ordené la página según lo que un papá necesita saber:",
        pasos: [
          "Qué va a lograr su hijo, con la presentación de Kevin",
          "Una prueba real: el caso de Mirko y sus trofeos",
          "Qué se entrena y qué opciones hay: programa vacacional, club y libros",
          "Las preguntas que más hacen los papás",
          "Un cierre directo a WhatsApp para separar la vacante",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Usé el tablero como base de toda la página: azul noche, marfil y dorado de trofeo, casillas alternadas para mostrar lo que se entrena y el caballo como símbolo. Busqué que se sintiera serio para los papás sin dejar de ser atractivo para los chicos.",
      },
    ],
  },
  {
    slug: "ari-marasco",
    nombre: "Ari Marasco",
    rubro: "Masterclasses para diseñadores gráficos",
    handle: "@arimarascodg",
    instagram: "https://www.instagram.com/arimarascodg/",
    web: "https://arimarascodg-landing.vercel.app/",
    perfilRatio: "1184 / 551",
    resumen: "El portfolio es el pendiente eterno de todo diseñador. Esta página lo tacha de la lista.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé su perfil, sus dos masterclasses (portfolio y reels), los casos de sus alumnos, sus proyectos de Behance y, sobre todo, a su público: diseñadores que ya saben diseñar pero no consiguen clientes, con el portfolio desactualizado y miedo a mostrarse en cámara.",
      },
      {
        titulo: "La conclusión",
        texto: "La prueba más fuerte no era una frase, sino un cambio que se puede ver: el portfolio de Giuli antes de la masterclass y cinco días después. Por eso decidí mostrar ese caso antes de hablar de precios.",
      },
      {
        titulo: "La estructura",
        texto: "El recorrido quedó así:",
        pasos: [
          "Una promesa clara y el video de ventas, con acceso directo a la masterclass",
          "El caso de Giuli, con un interruptor para ver el antes y el después",
          "Las dos masterclasses, con su tráiler, su precio y la compra directa",
          "Preguntas frecuentes para resolver las últimas dudas",
          "Un cierre que invita a tener el portfolio listo antes del próximo cliente",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Partí del amarillo y de la tipografía pesada de sus propios flyers. El símbolo de la página es la casilla de una tarea que se tilda: aparece en el logo, en las listas y en las preguntas, y resume la idea de pasar del pendiente al hecho.",
      },
    ],
  },
  {
    slug: "bauti-editor",
    nombre: "Bauti",
    rubro: "Edición de video y contenido con IA",
    handle: "@iinzabautista",
    instagram: "https://www.instagram.com/iinzabautista/",
    web: "https://bauti-editor-landing.vercel.app/",
    perfilRatio: "1184 / 471",
    resumen: "La línea de tiempo de un editor convertida en página web.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé su perfil, sus ediciones, la forma en la que explica su trabajo y los testimonios en video de sus clientes: creadores y marcas personales que graban, pero no tienen tiempo ni ganas de editar.",
      },
      {
        titulo: "La conclusión",
        texto: "Lo que más repiten sus clientes no es que edita bien, sino que les saca un peso de encima. Por eso la página no vende edición: vende delegar el contenido. De ahí salió el título: «Vos grabás. Yo hago el resto.».",
      },
      {
        titulo: "La estructura",
        texto: "Armé una estructura corta y enfocada en generar conversaciones:",
        pasos: [
          "El mensaje principal y su video de presentación",
          "Testimonios en video de seis clientes",
          "El proceso de un mes de trabajo, mostrado en una línea de tiempo",
          "Preguntas frecuentes sobre el servicio",
          "Un cierre directo a su Instagram",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Tomé la interfaz de un programa de edición como lenguaje visual: línea de tiempo, clips, cabezal de reproducción y una capa de texto seleccionada para la palabra importante. El fondo grafito con verde hace que los videos sean los protagonistas.",
      },
    ],
  },
];

// GOG queda en espera hasta que Joel la confirme.
export const PROPUESTAS: Propuesta[] = [...PROPUESTAS_MARCAS.filter((p) => p.slug !== "gog-masks"), ...PROPUESTAS_ANTERIORES];

export const propuestaBySlug = (slug: string) => PROPUESTAS.find((p) => p.slug === slug);
export const propuestaPortada = (slug: string) => `/portafolio/propuestas/${slug}/portada.webp`;
export const propuestaPerfil = (slug: string) => `/portafolio/propuestas/${slug}/perfil.webp`;

export const CATEGORIAS_ANTERIORES: Record<string, string> = {
  institucionales: "clientes",
  "landing-pages": "clientes",
  otros: "",
};
