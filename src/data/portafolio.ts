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
    { title: "PG Perfumes", img: "/portafolio/clientes/pg-perfumes.webp", link: "https://pg-perfumes-web.vercel.app/" },
    { title: "KIN, editor de video", img: "/portafolio/clientes/kin-editor.webp", link: "https://kin-editor-landing.vercel.app/" },
    { title: "Alquimia", img: "/portafolio/clientes/alquimia.webp", link: "https://alquimia-beta.vercel.app/" },
    { title: "SK001", img: "/portafolio/clientes/sk001.webp", link: "https://sk001-web.vercel.app/" },
    { title: "Gimnasio Esparta", img: "/portafolio/clientes/gimnasio-esparta.webp", link: "https://gimnasio-esparta.vercel.app/" },
    { title: "Neumáticos", img: "/portafolio/clientes/neumaticos.webp", link: "https://neumaticos-bigbang.vercel.app/" },
    { title: "Perfumes árabes", img: "/portafolio/clientes/perfumes-arabes.webp", link: "https://perfumes-arabes-kohl.vercel.app/" },
    { title: "Barbería", img: "/portafolio/landing-pages/barberia.png", link: "https://asset-organizer-sebapepere.replit.app/", oculto: true },
  ],
  "proyectos-propios": [
    { title: "Volkswagen", img: "/portafolio/proyectos-propios/volkswagen.webp", link: "https://volkswagen-uy-web.vercel.app/" },
    { title: "Monster Energy", img: "/portafolio/proyectos-propios/monster.webp", link: "https://monster-energy-web-eta.vercel.app/" },
    { title: "Doritos", img: "/portafolio/proyectos-propios/doritos.webp", link: "https://doritos-web.vercel.app/" },
    { title: "Spreen x GIGA", img: "/portafolio/proyectos-propios/spreen-giga.webp", link: "https://giga-landing-mocha.vercel.app/" },
    { title: "JBL", img: "/portafolio/proyectos-propios/jbl.webp", link: "https://jbl-uruguay-web.vercel.app/" },
    { title: "Ford", img: "/portafolio/proyectos-propios/ford.webp", link: "https://ford-uruguay-web.vercel.app/" },
    { title: "Pringles", img: "/portafolio/proyectos-propios/pringles.webp", link: "https://pringles-web.vercel.app/" },
    { title: "Nutella", img: "/portafolio/proyectos-propios/nutella.webp", link: "https://nutella-web.vercel.app/" },
    { title: "Coca-Cola", img: "/portafolio/proyectos-propios/coca-cola.webp", link: "https://coca-cola-uy-web.vercel.app/" },
    { title: "McDonald's", img: "/portafolio/proyectos-propios/mcdonalds.webp", link: "https://mcdonalds-uy-web.vercel.app/" },
    { title: "Red Bull", img: "/portafolio/proyectos-propios/red-bull.webp", link: "https://redbull-web-omega.vercel.app/" },
    { title: "Messi x MÁS+", img: "/portafolio/proyectos-propios/mas-by-messi.webp", link: "https://mas-by-messi-web.vercel.app/" },
    { title: "Nike Jordan", img: "/portafolio/proyectos-propios/nike-jordan.webp", link: "https://nike-jordan-web.vercel.app/" },
    { title: "PUMA", img: "/portafolio/proyectos-propios/puma.webp", link: "https://puma-uy-web.vercel.app/" },
    { title: "BMW", img: "/portafolio/proyectos-propios/bmw.webp", link: "https://bmw-uruguay-web.vercel.app/" },
    { title: "Rolex", img: "/portafolio/proyectos-propios/rolex.webp", link: "https://rolex-web-seven.vercel.app/" },
    { title: "Milka", img: "/portafolio/proyectos-propios/milka.webp", link: "https://milka-web.vercel.app/" },
    { title: "Lay's", img: "/portafolio/proyectos-propios/lays.webp", link: "https://lays-web.vercel.app/" },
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
    { title: "AdeS", img: "/portafolio/proyectos-propios/ades.webp", link: "https://ades-web.vercel.app/" },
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

export const PROPUESTAS: Propuesta[] = [
  {
    slug: "luciernagas-studio",
    nombre: "Luciérnagas Studio",
    rubro: "Estudio de branding",
    handle: "@luciernagasdym",
    instagram: "https://www.instagram.com/luciernagasdym/",
    web: "https://luciernagas-landing.vercel.app/",
    perfilRatio: "1184 / 551",
    resumen: "Una noche azul y amarilla donde cada marca que crearon se enciende con su propio universo de color.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Antes de diseñar la web, analicé los servicios del estudio (naming, branding, packaging, papelería y redes), los proyectos que tienen publicados, los mensajes de sus clientes y a quién le hablan: emprendedores y negocios que quieren crecer y todavía no tienen una marca ordenada.",
      },
      {
        titulo: "La conclusión",
        texto: "El trabajo ya era muy bueno, pero en Instagram aparecía suelto: las marcas por un lado, los mensajes de los clientes por otro y los servicios en destacados. Lo que hacía falta era reunirlo en un solo recorrido, para que el emprendedor llegue a la asesoría gratis ya confiando en ellas.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso ordené la página de esta manera:",
        pasos: [
          "Un video de presentación que deja claro qué hacen y para quién",
          "Las marcas que ya crearon: al elegir una, la página cambia a su universo de color",
          "Los mensajes de sus clientes, cada uno con su captura original",
          "Los servicios en carpetas y el proceso de trabajo en cuatro pasos",
          "Preguntas frecuentes y la asesoría gratis por WhatsApp",
        ],
      },
      {
        titulo: "El diseño",
        texto: "El concepto sale de su propio nombre: la luciérnaga es la luz que hace que una marca se vea. Usé un azul noche con su amarillo, pequeñas luces en el fondo y las carpetas y texturas de papel que ya aparecen en sus historias.",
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
    slug: "montx",
    nombre: "Montx",
    rubro: "Branding y packaging",
    handle: "@the_montx",
    instagram: "https://www.instagram.com/the_montx/",
    web: "https://montx-landing.vercel.app/",
    perfilRatio: "1184 / 471",
    resumen: "Una estantería, una caja que se despliega y un Bronce en los Pentawards como carta de presentación.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé el perfil de Ramón, sus proyectos en Behance, la forma en la que explica su trabajo (análisis, estrategia y diseño) y el cliente al que apunta: marcas de gran consumo que necesitan que su producto se destaque en la góndola.",
      },
      {
        titulo: "La conclusión",
        texto: "Ramón no publica testimonios, así que no tenía sentido inventar una sección para eso. Su mejor argumento son sus envases y el Bronce que ganó en los Pentawards 2026, uno de los premios más importantes del packaging. La web tenía que poner eso adelante y explicar cómo llega a ese resultado.",
      },
      {
        titulo: "La estructura",
        texto: "La página sigue el camino que hace un producto hasta la tienda:",
        pasos: [
          "Una propuesta directa y el video de presentación",
          "Sus proyectos en una estantería, para tomar un envase y conocer su historia",
          "Su método, explicado con una caja que se despliega",
          "Su historia y el premio, para reforzar la autoridad",
          "Preguntas frecuentes y contacto directo por Instagram",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Todo el lenguaje visual sale del packaging: rojo, cartón kraft y negro, con troqueles, dobleces y estantes. La idea es que la propia web se sienta como un envase bien diseñado.",
      },
    ],
  },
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
    slug: "trazo-azul",
    nombre: "Trazo Azul",
    rubro: "Cursos de ilustración arquitectónica en iPad",
    handle: "@trazo.azul",
    instagram: "https://www.instagram.com/trazo.azul/",
    web: "https://trazoazul-landing.vercel.app/",
    perfilRatio: "1184 / 583",
    resumen: "Del boceto a la ilustración, capa por capa, para que se entienda el curso antes de comprarlo.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé el contenido de Fátima, sus dos cursos (interiores y plantas arquitectónicas), las reseñas de sus alumnos y el perfil de quien la sigue: arquitectos, interioristas y estudiantes que quieren presentar mejor sus proyectos, pero creen que no saben dibujar.",
      },
      {
        titulo: "La conclusión",
        texto: "La duda principal no era el precio, sino «¿yo puedo hacer eso?». Entonces la web no podía limitarse a mostrar ilustraciones terminadas: tenía que mostrar cómo se llega a ellas.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso planteé este recorrido:",
        pasos: [
          "El video de presentación dentro de un iPad, con los datos de los cursos",
          "Un comparador que muestra cómo un boceto se convierte en ilustración, capa por capa",
          "Reseñas reales de alumnos, con su captura original",
          "Los dos cursos y todo lo que incluye cada uno",
          "Preguntas frecuentes y acceso directo a la inscripción",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Junté los dos mundos de su trabajo: el plano azul de arquitectura y el panel de capas de Procreate. Las secciones funcionan como láminas sobre cuadrícula, en azul con acentos amarillos y rosas tomados de sus propias portadas.",
      },
    ],
  },
  {
    slug: "pao-rizzuto",
    nombre: "Pao Rizzuto",
    rubro: "Ingresos digitales para mujeres",
    handle: "@pao.rizzuto",
    instagram: "https://www.instagram.com/pao.rizzuto/",
    web: "https://pao-rizzuto-landing.vercel.app/",
    perfilRatio: "1184 / 471",
    resumen: "Una agenda que se reescribe: de tener horarios a ser dueña de tu tiempo.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé su historia, sus reels, los destacados con resultados de alumnas y el público que la sigue: mujeres latinas, muchas de ellas mamás, con trabajos de horario fijo, que quieren empezar en lo digital pero sienten miedo o vergüenza.",
      },
      {
        titulo: "La conclusión",
        texto: "Lo que más conecta no son los números, sino el cambio de vida que cuenta: cómo eran sus sábados antes y cómo son ahora. La página tenía que partir de ahí y responder con honestidad la primera duda de ese público: «¿es estafa?».",
      },
      {
        titulo: "La estructura",
        texto: "El recorrido acompaña a la persona paso a paso:",
        pasos: [
          "Una promesa clara, tomada de su propia biografía, y su video",
          "Su historia contada con el antes y el ahora",
          "Resultados y testimonios en video de mujeres a las que acompañó",
          "Cómo se empieza, explicado como una hoja de agenda",
          "Preguntas frecuentes y la clase gratis por WhatsApp",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Como su promesa es el tiempo, convertí la página en su agenda: papel punteado, horarios tachados, casillas que se tildan y hojas troqueladas que unen las secciones. El rosa y la tipografía salen de sus propios videos.",
      },
    ],
  },
  {
    slug: "carlos-vercellone",
    nombre: "Carlos Vercellone",
    rubro: "Setter con IA y software a medida",
    handle: "@carlosvercellone_",
    instagram: "https://www.instagram.com/carlosvercellone_/",
    web: "https://carlos-vercellone-landing.vercel.app/",
    perfilRatio: "1184 / 471",
    resumen: "Un servicio técnico explicado con una sola imagen: un núcleo que conecta todo el negocio.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé su perfil, la cuenta de su software, los videos de YouTube donde explica el sistema y los testimonios de sus clientes. Su público son infoproductores, coaches y equipos que ya tienen mensajes entrando, pero no llegan a contestarlos a todos.",
      },
      {
        titulo: "El contexto",
        texto: "Los casos con números estaban en una cuenta, la explicación en YouTube y los testimonios en destacados. Alguien que llegaba por primera vez tenía que recorrer tres lugares distintos para entender qué vende.",
      },
      {
        titulo: "La conclusión",
        texto: "Era un servicio con mucha prueba, pero difícil de entender rápido. La web tenía que mostrar primero los resultados y después explicar el sistema de la forma más simple posible.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso la organicé así:",
        pasos: [
          "La promesa principal y el video de ventas",
          "Resultados: cifras, casos y testimonios en video de sus clientes",
          "El sistema, en un gráfico interactivo con el núcleo y sus cuatro capas",
          "Las objeciones más comunes: bloqueos, si suena a robot, cuánto tarda",
          "Un llamado a la acción directo a su Instagram",
        ],
      },
      {
        titulo: "El diseño",
        texto: "El concepto es «el núcleo», una palabra que él mismo usa para explicar el servicio. Lo representé con un eclipse dorado y órbitas sobre negro, que combina el logo de su software con la estética nocturna de sus fotos.",
      },
    ],
  },
  {
    slug: "alvaro-iaccarino",
    nombre: "Álvaro Iaccarino",
    rubro: "Coaching 1 a 1 para ganar músculo",
    handle: "@alvaro.entrenamiento",
    instagram: "https://www.instagram.com/alvaro.entrenamiento/",
    web: "https://alvaroentrenamiento-landing.vercel.app/",
    perfilRatio: "1184 / 551",
    resumen: "Una barra que se va cargando para explicar un sistema simple, pilar por pilar.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé su contenido, los cambios de sus alumnos, los audios que le mandan y su propia historia. Le habla a un público muy concreto: hombres de más de 25 años, ocupados, que entrenan y siguen siendo flacos.",
      },
      {
        titulo: "La conclusión",
        texto: "Esa persona ya probó entrenar más y comer más. No necesita otra rutina, sino creer que esta vez va a ser distinto. Por eso la página muestra primero a otros que estaban igual que él y después explica el sistema.",
      },
      {
        titulo: "La estructura",
        texto: "Planteé una estructura pensada para que al formulario lleguen personas ya convencidas:",
        pasos: [
          "Un mensaje directo para su público y el video de ventas",
          "Los cambios de sus alumnos, con su historia y audios reales de WhatsApp",
          "El sistema explicado por pilares, y para quién es y para quién no",
          "Su historia: él también fue flaco",
          "Preguntas frecuentes y el formulario para aplicar",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Usé el celeste, el naranja y el negro de sus historias, con una tipografía grande e inclinada que transmite fuerza. El elemento central es una barra que suma un disco por cada pilar: entrenamiento, alimentación, descanso y seguimiento.",
      },
    ],
  },
  {
    slug: "meelfiit",
    nombre: "Meel Fit",
    rubro: "Entrenamiento personalizado para mujeres",
    handle: "@meelfiit",
    instagram: "https://www.instagram.com/meelfiit/",
    web: "https://meelfiit-landing.vercel.app/",
    perfilRatio: "1184 / 471",
    resumen: "Un plan que se adapta a tu vida, contado a través de un caso real.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Analicé el perfil de Mel, cómo trabaja (llamada 1 a 1, plan en la app, videos y corrección de técnica), los mensajes de sus alumnas y su público: mujeres de 30 a 50 años, muchas de ellas mamás, que quieren bajar de peso y ya abandonaron otros planes.",
      },
      {
        titulo: "La conclusión",
        texto: "A esas mujeres no les falta voluntad, les falta un plan que entre en su semana. Y Mel ya tenía la mejor forma de demostrarlo: el caso de Mariana, que a los 46 años y odiando el gimnasio bajó 3 kilos en 4 meses.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso el caso real es el eje de la página:",
        pasos: [
          "Una promesa concreta y el video de presentación",
          "La historia de Mariana, paso a paso: sus obstáculos y cómo los resolvieron",
          "Cómo se trabaja, desde la primera llamada hasta los ajustes del plan",
          "Mensajes reales de sus alumnas, con la captura original",
          "Preguntas frecuentes y un cierre para escribirle por WhatsApp",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Mantuve el malva y el ciruela de sus publicaciones, con títulos en mayúsculas como los subtítulos de sus videos. El caso de Mariana está presentado como una agenda, para reforzar la idea de un plan pensado para la vida real y no para una ideal.",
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
  {
    slug: "etina-beauty",
    nombre: "Etina Beauty",
    rubro: "Curso de extensiones de pestañas",
    handle: "@etinabeauty",
    instagram: "https://www.instagram.com/etinabeauty/",
    web: "https://etina-beauty.vercel.app/",
    perfilRatio: "632 / 267",
    resumen: "Una estructura enfocada en conversión para un curso que ya tenía todo el valor, pero no la presentación.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Antes de diseñar la página, analicé la propuesta actual de Etina Beauty, el curso online, cómo están presentando la oferta y principalmente a qué tipo de persona buscan llegar.",
      },
      {
        titulo: "La conclusión",
        texto: "A partir de eso, llegué a la conclusión de que no hacía falta agregar más información, sino ordenar y presentar de una manera mucho más atractiva todo el valor que ya tiene el curso: la formación profesional, la certificación, el acompañamiento, las técnicas de pestañas y también la parte de negocio.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso planteé una estructura enfocada en conversión:",
        pasos: [
          "Un VSL que genere interés y explique la transformación",
          "Testimonios en video para generar confianza",
          "Una sección de diferenciales para reforzar el valor del curso",
          "Preguntas frecuentes para resolver objeciones",
          "Un CTA directo a la compra",
        ],
      },
      {
        titulo: "El diseño",
        texto: "A nivel visual, busqué adaptar la estética femenina y sofisticada de la marca a una experiencia más premium y moderna, utilizando una base blanca, violetas suaves, imágenes de la mentora y del propio curso, junto con elementos decorativos sutiles.",
      },
      {
        titulo: "El recorrido",
        texto: "La idea fue que cada sección tenga un propósito dentro del proceso de decisión y que la persona pase naturalmente de:",
        recorrido: ["me interesa", "confío", "entiendo el valor", "quiero hacerlo"],
      },
    ],
  },
  {
    slug: "jota-arevalo",
    nombre: "Jota Arévalo",
    rubro: "Créditos hipotecarios",
    handle: "@jotaarevalofinanzas",
    instagram: "https://www.instagram.com/jotaarevalofinanzas/",
    web: "https://jota-arevalo-landing.vercel.app/",
    perfilRatio: "645 / 254",
    resumen: "Confianza, experiencia y claridad: los tres factores que necesita alguien antes de pedir un crédito.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Para hacer esta web, primero analicé el rubro, el modelo de negocio, el contenido que Jota publica en Instagram y, sobre todo, qué necesita sentir una persona antes de confiarle una decisión financiera tan importante como un crédito hipotecario.",
      },
      {
        titulo: "La conclusión",
        texto: "A partir de eso, llegué a la conclusión de que había que desarrollar una landing enfocada en generar confianza y convertir visitas en conversaciones por WhatsApp.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso estructuré la página siguiendo el recorrido natural del potencial cliente:",
        pasos: [
          "Primero explicarle claramente qué puede conseguir con Jota",
          "Después mostrarle cómo funciona el proceso",
          "Demostrarle que otras personas ya confiaron en él",
          "Reforzar su autoridad mostrando su experiencia y trayectoria",
          "Terminar con un CTA directo y sin fricciones",
        ],
      },
      {
        titulo: "El diseño",
        texto: "En cuanto al diseño, me basé en su identidad de azul, amarillo y blanco y busqué una estética moderna, profesional y limpia, utilizando fotografías reales, jerarquía visual, espacios amplios y elementos minimalistas.",
      },
    ],
    cierre: "De esta forma, tanto el contenido como la estructura y el diseño están pensados específicamente para transmitir confianza, experiencia y claridad, que son los tres factores más importantes para que una persona que está buscando un crédito se anime a dar el siguiente paso.",
  },
  {
    slug: "danprodits",
    nombre: "Dani Cervantes",
    rubro: "Edición de video de alta retención",
    handle: "@danprodits",
    instagram: "https://www.instagram.com/danprodits/",
    web: "https://danprodits-landing.vercel.app/",
    perfilRatio: "614 / 235",
    resumen: "Dark mode premium con acentos rojos para despegarlo del concepto de editor barato.",
    bloques: [
      {
        titulo: "El punto de partida",
        texto: "Para armar esta propuesta, arranqué analizando a fondo la marca de Dan, su presencia en Instagram y el dolor de su cliente ideal, llegando a la conclusión de que él no vende simple edición, sino un sistema integral de alto valor (la Fórmula NOEC) para creadores y emprendedores que necesitan escalar su autoridad sin perder tiempo.",
      },
      {
        titulo: "La estrategia",
        texto: "A partir de ahí, definí que la mejor estrategia era una estructura web 100% orientada a la conversión:",
        pasos: [
          "Un Hero con un VSL que vaya directo al grano",
          "Pura prueba social",
          "La explicación de su metodología",
          "Un cierre sin fricciones directo al calendario",
        ],
      },
      {
        titulo: "El diseño",
        texto: "Elegí respaldar todo este embudo con un diseño visual premium y minimalista en dark mode, usando acentos rojos y detalles sutiles de glassmorphism, porque es exactamente la estética elegante y de alta gama que necesitamos para proyectar autoridad instantánea, despegarlo del concepto de “editor barato” y convencer a ese cliente high-ticket de que somos la opción definitiva para su negocio.",
      },
    ],
  },
  {
    slug: "grecco-editor",
    nombre: "Grecco Editor",
    rubro: "Edición de video",
    handle: "@grecco.editor",
    instagram: "https://www.instagram.com/grecco.editor/",
    web: "https://grecco-editor.vercel.app/",
    perfilRatio: "617 / 217",
    resumen: "Una web que funciona como herramienta de conversión, no como un portfolio más.",
    bloques: [
      {
        titulo: "El análisis",
        texto: "Antes de diseñar la web analicé su Instagram, el tipo de contenido que publica, los servicios que ofrece, la forma en la que actualmente consigue clientes y, sobre todo, a quién está dirigido su trabajo.",
      },
      {
        titulo: "La conclusión",
        texto: "Llegué a la conclusión de que la web tenía que funcionar principalmente como una herramienta de conversión y no simplemente como un portfolio, porque actualmente la comunicación depende mucho del contacto por Instagram y correo.",
      },
      {
        titulo: "La estructura",
        texto: "Por eso planteé una estructura corta y estratégica:",
        pasos: [
          "Primero presentamos a Felipe y dejamos claro qué hace",
          "Después mostramos directamente las ediciones de sus clientes y testimonios para generar confianza",
          "Luego explicamos sus servicios, proceso y diferenciales",
          "Y finalmente llevamos al visitante al contacto",
        ],
      },
      {
        titulo: "El diseño",
        texto: "A nivel visual opté por una estética negra, minimalista y cinematográfica, con blanco y un amarillo inspirado en su propio cabello, utilizando videos, texturas y elementos gráficos para que la identidad de la web esté alineada con lo que él hace y, al mismo tiempo, no compita con sus ediciones.",
      },
    ],
    cierre: "En conjunto, tanto el contenido como la estructura y el diseño están pensados para que alguien que llegue desde Instagram entienda rápidamente quién es, vea la calidad de su trabajo, tenga motivos para confiar en él y pueda contactarlo con la menor fricción posible.",
  },
];

export const propuestaBySlug = (slug: string) => PROPUESTAS.find((p) => p.slug === slug);
export const propuestaPortada = (slug: string) => `/portafolio/propuestas/${slug}/portada.webp`;
export const propuestaPerfil = (slug: string) => `/portafolio/propuestas/${slug}/perfil.webp`;

export const CATEGORIAS_ANTERIORES: Record<string, string> = {
  institucionales: "clientes",
  "landing-pages": "clientes",
  otros: "",
};
