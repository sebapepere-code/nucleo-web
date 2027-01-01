import { PROPUESTAS, propuestaPerfil, type AnalisisBloque } from "@/data/portafolio";

/** Todo lo que muestra la página de un proyecto, sea de un cliente o una propuesta. */
export interface Detalle {
  /** Color de la marca: fondo de la tarjeta y de la portada. */
  tono: string;
  /** El tono es claro: el texto va en azul noche. */
  clara?: boolean;
  rubro: string;
  resumen: string;
  celu: string;
  /** Otras secciones de la web: la primera acompaña al inicio y la segunda al cierre. */
  interiores: string[];
  /** Nombre del recorrido grabado en /recorridos. */
  recorrido?: string;
  bloques: AnalisisBloque[];
  cierre?: string;
  sinLink?: string;
  perfil?: { img: string; link: string; usuario: string; ratio: string };
  testimonio?: { nombre: string; frase: string };
}

type Cliente = Omit<Detalle, "celu" | "interiores">;

const CLIENTES: Record<string, Cliente> = {
  amira: {
    tono: "#3b32d9",
    rubro: "Software para comercios",
    resumen: "La página de un sistema de ventas para comercios, hecha para explicar qué hace, cuánto cuesta y cómo empezar a usarlo.",
    recorrido: "amira",
    bloques: [
      { titulo: "Cómo llegó", texto: "Amira POS ya tenía su página, pero obligaba a recorrerla de una sola manera: cada movimiento pasaba una animación, como si fueran diapositivas. El que solo quería ver el precio tenía que pasar por todo lo demás." },
      { titulo: "Qué buscaba", texto: "La misma información, con un estilo que representara a la marca, que no pareciera hecho con inteligencia artificial y que se pudiera recorrer con libertad." },
      { titulo: "Qué hicimos", texto: "Partimos del día a día de un comercio y mostramos la aplicación resolviendo cada problema.", pasos: ["Una portada con una comerciante real y la app a la vista", "Un antes y después con tres problemas del mostrador: la ganancia, el fiado y el cierre de caja", "Las funciones, presentadas como las teclas de una caja", "La venta con escáner, mostrada paso a paso", "El precio, claro y en un solo lugar"] },
      { titulo: "Qué se logró", texto: "Una página que explica el sistema completo de forma clara: el comerciante entiende qué problemas le resuelve, ve la aplicación en uso y conoce el precio antes de empezar. Conserva toda la información de la anterior, pero ahora se recorre con libertad, tanto en la computadora como en el celular." },
    ],
  },
  vanguardia: {
    tono: "#0d2a5c",
    rubro: "Academia de seguridad, Argentina",
    resumen: "La página de una academia de seguridad para presentar sus formaciones y módulos, con un búho en 3D que los va mostrando.",
    recorrido: "vanguardia",
    bloques: [
      { titulo: "Cómo llegó", texto: "Vanguardia forma personas para trabajar en seguridad. Tenía una identidad fuerte, con el escudo y el búho, y necesitaba una página a la altura para presentar sus formaciones y módulos." },
      { titulo: "Qué buscaba", texto: "Transmitir seriedad y respaldo sin verse antigua, y que cada formación se entendiera rápido." },
      { titulo: "Qué hicimos", texto: "Tomamos los elementos del escudo y los convertimos en el lenguaje de toda la página.", pasos: ["El búho del logo, modelado en 3D", "Las formaciones en carteles que el búho toma y muestra", "Las franjas celestes y doradas del escudo, de punta a punta", "Un camino directo hasta la inscripción"] },
      { titulo: "Qué se logró", texto: "La academia pasó a tener una página institucional y moderna que presenta sus formaciones de manera clara. Quien entra entiende qué puede estudiar y tiene un camino directo para inscribirse, con un personaje propio que hace reconocible a la marca." },
    ],
  },
  inmobiliaria: {
    tono: "#152b4d",
    rubro: "Inmobiliaria, Montevideo",
    resumen: "El sitio de una inmobiliaria con buscador, mapa de propiedades y un panel propio para publicar y actualizar cada una.",
    recorrido: "raz",
    bloques: [
      { titulo: "Cómo llegó", texto: "Edda dirige RAZ GROUP Bienes Raíces. En la primera videollamada me contó lo que tenía en mente, y desde ahí definimos juntos cómo tenía que funcionar la página." },
      { titulo: "Qué buscaba", texto: "Una página sencilla y fácil de usar, con una idea muy clara: menos es más, sin perder profesionalismo ni calidad." },
      { titulo: "Qué hicimos", texto: "Armamos el sitio completo y el sistema con el que administra sus propiedades. El mapa no estaba en el pedido: se lo propuse durante el trabajo porque ayudaba a quien busca por zona.", pasos: ["Un buscador por operación, tipo de propiedad y zona", "El mapa de Montevideo con todas las propiedades", "Una página para cada propiedad, con sus fotos y sus datos", "Los servicios: comprar, vender, alquilar, invertir y tasar", "Un panel propio para cargar y actualizar las publicaciones"] },
      { titulo: "Qué se logró", texto: "Un sitio que presenta a la inmobiliaria con una imagen profesional y reúne todas sus propiedades en un solo lugar. Quien busca puede filtrar, ver la ubicación en el mapa y consultar por la que le interesa. Edda publica y actualiza todo por su cuenta, sin depender de nadie." },
    ],
    testimonio: { nombre: "Edda Razquin", frase: "El resultado en sí superó las expectativas que teníamos." },
  },
  "yeni-inspira": {
    tono: "#5b2a86",
    rubro: "Mentora de emprendedoras",
    resumen: "Cinco páginas pensadas para que las personas conozcan su formación y la contacten para contratar sus servicios.",
    recorrido: "yeni",
    bloques: [
      { titulo: "Cómo llegó", texto: "Yeni acompaña a emprendedoras y necesitaba un lugar propio donde contar quién es, qué hace y cómo trabajar con ella. El celular era la prioridad absoluta." },
      { titulo: "Qué buscaba", texto: "Que la página hablara como habla ella, en primera persona y con calidez, y que la visita terminara en una reserva de su Sesión de Claridad." },
      { titulo: "Qué hicimos", texto: "Diseñamos todo primero para el celular y dejamos que su voz guiara el recorrido.", pasos: ["Un inicio que presenta la Sesión de Claridad", "Testimonios de sus clientas, en video y por escrito", "Páginas para conocerla, ver sus servicios y sus masterclasses", "Una sección de reflexiones donde publica y recibe comentarios", "Un panel para manejar el contenido"] },
      { titulo: "Qué se logró", texto: "Un sitio donde las personas conocen a Yeni, su formación, sus servicios y la experiencia de sus clientas antes de escribirle. Todo el recorrido lleva a reservar una Sesión de Claridad, y ella puede mantenerlo al día desde su propio panel." },
    ],
  },
  "pg-perfumes": {
    tono: "#22252b",
    rubro: "Tienda de perfumes",
    resumen: "Una tienda online de perfumes con el catálogo completo, una página por producto y un panel para cambiar precios.",
    recorrido: "pg",
    bloques: [
      { titulo: "Cómo llegó", texto: "La marca vendía desde una página muy básica, con los productos en una sola columna. Los perfumes eran de lujo, pero la tienda no lo transmitía." },
      { titulo: "Qué buscaba", texto: "Una tienda que estuviera al nivel de sus perfumes y que se viera todavía mejor en el celular." },
      { titulo: "Qué hicimos", texto: "Llevamos el plateado y la corona de su logo a toda la tienda.", pasos: ["El catálogo completo desde la portada", "Cada perfume montado sobre una chapa plateada con la corona", "Dos columnas en el celular, para comparar sin perderse", "Un panel para cambiar productos y precios"] },
      { titulo: "Qué se logró", texto: "La marca reemplazó una página muy básica por una tienda al nivel de los perfumes que vende. El catálogo se recorre con facilidad desde el celular, cada perfume tiene su propia página y los productos se actualizan sin depender de nadie." },
    ],
  },
  "kin-editor": {
    tono: "#c40f1e",
    rubro: "Editor de video",
    resumen: "El portafolio de un editor de video, hecho para mostrar sus trabajos y que los interesados le escriban por WhatsApp.",
    recorrido: "kin",
    bloques: [
      { titulo: "Cómo llegó", texto: "KIN es editor de video creativo. Sus trabajos estaban publicados como reels en Instagram y necesitaba un lugar donde mostrarlos juntos." },
      { titulo: "Qué buscaba", texto: "Que los interesados vieran su trabajo y le escribieran directo por WhatsApp para cerrar el proyecto." },
      { titulo: "Qué hicimos", texto: "Como la mayoría iba a entrar desde el teléfono, el celular mandó en cada decisión.", pasos: ["Sus videos al frente, en formato vertical", "El proceso de trabajo en tarjetas que se deslizan, para no alargar el recorrido", "Todos los botones directo a su WhatsApp", "Un panel para sumar proyectos, clientes y categorías"] },
      { titulo: "Qué se logró", texto: "Se logró reunir en un solo lugar los trabajos que estaban sueltos en Instagram. Un posible cliente ve sus ediciones, las marcas con las que trabajó y cómo es el proceso, resuelve sus dudas y le escribe directo por WhatsApp." },
    ],
  },
  alquimia: {
    tono: "#12392a",
    rubro: "Juego de mesa con propósito",
    resumen: "Una página para transmitir el valor de un juego de mesa con propósito, con un embudo de ventas que lleva hasta la compra.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Ángela creó Alquimia, un juego de mesa que invita a reflexionar, cuestionar creencias y mirar hacia el interior. Cada pieza de la torre trae una pregunta o una reflexión, y quería darlo a conocer más allá de los encuentros en los que se juega." },
      { titulo: "Qué buscaba", texto: "Que las personas entendieran por qué Alquimia va mucho más allá de un juego de mesa, conectaran con su propósito y pudieran comprarlo desde la página." },
      { titulo: "Qué hicimos", texto: "Armamos un embudo de ventas que primero transmite el propósito del juego y después acompaña la compra.", pasos: ["Videos reales de personas jugando", "Cómo se juega, en cuatro pasos", "Una pieza para sacar en la propia web, con un mensaje distinto", "La compra con tamaño, color y cuotas", "Cada pedido le llega con todos los datos del envío"] },
      { titulo: "Qué se logró", texto: "Se logró una página que comunica el verdadero valor de Alquimia y guía a las personas desde que lo descubren hasta que lo compran. A Ángela, cada venta le llega con el producto elegido y los datos del envío." },
    ],
    testimonio: { nombre: "Ángela", frase: "Realmente se lo tomaron muy en serio al proyecto, y conectaron directamente con mi necesidad." },
  },
  sk001: {
    tono: "#1230c4",
    rubro: "Marca de camisas, Colombia",
    resumen: "La tienda de una marca de ropa con un sistema automatizado de compra integrado con WhatsApp.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Santiago tiene su propia marca de camisas y vende en toda Colombia. Lo que necesitaba lo resumió en una frase: quería un lugar donde la gente pudiera descubrirlo, conocer la empresa y comprar fácilmente." },
      { titulo: "Qué buscaba", texto: "Presentar bien la marca y las prendas, y vender con un sistema automatizado: el cliente elige su camisa en la página y el pedido llega por WhatsApp con todos los detalles." },
      { titulo: "Qué hicimos", texto: "Pusimos las camisas en el centro y dejamos la historia de Santiago como respaldo.", pasos: ["La promoción en la primera pantalla", "Una página para cada camisa, con fotos, talles y colores", "Camisas personalizadas a partir de la idea del cliente", "Videos de quienes ya la llevan puesta", "El pedido llega por WhatsApp con la camisa y sus detalles"] },
      { titulo: "Qué se logró", texto: "Una tienda que le da a la marca una presencia profesional y automatiza la compra. Las personas conocen la historia de Santiago, eligen su camisa y confirman por WhatsApp, y él recibe cada pedido con el producto y sus detalles." },
    ],
    testimonio: { nombre: "Santiago", frase: "Cuando alguien quiere comprar, ya le llega un mensaje con el producto y sus detalles." },
  },
  "brandon-martinez": {
    tono: "#4a1fb8",
    rubro: "Entrenador de calistenia y musculación",
    resumen: "Un entrenador que buscaba ofrecer sus servicios mediante un embudo de ventas diseñado para convertir visitas en potenciales clientes.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Brandon entrena personas de forma presencial y online. Tenía la experiencia, los diplomas y mensajes de agradecimiento de sus alumnos: faltaba reunir todo en una página." },
      { titulo: "Qué buscaba", texto: "Explicar que su entrenamiento se adapta a cada persona y que dieran ganas de consultarle, sobre todo desde el celular." },
      { titulo: "Qué hicimos", texto: "Dejamos que las pruebas hablaran por él.", pasos: ["Una portada que aclara qué hace y cómo trabaja", "Seis opiniones, cada una con su mensaje original", "Su método explicado en cinco pasos", "Su historia, con los diplomas a la vista", "La consulta siempre a mano"] },
      { titulo: "Qué se logró", texto: "Se logró construir un embudo de ventas claro, que presenta sus años de experiencia y a las personas que ya ayudó, con el objetivo de mejorar la conversión y que más potenciales clientes lo contacten." },
    ],
  },
  venhux: {
    tono: "#a8481a",
    rubro: "Agencia de marketing para negocios",
    resumen: "Una agencia de marketing que necesitaba un espacio digital para presentar sus servicios de manera clara y visualmente llamativa.",
    recorrido: "venhux",
    bloques: [
      { titulo: "Cómo llegó", texto: "Venhux diseña el marketing de negocios locales: redes, menús, cartelería y páginas web. Necesitaba un sitio que explicara todo eso junto sin marear." },
      { titulo: "Qué buscaba", texto: "Que un comerciante entendiera qué puede pedir, qué trae cada plan mensual y cómo se empieza." },
      { titulo: "Qué hicimos", texto: "Trabajamos sobre bocetos aprobados por el cliente antes de programar.", pasos: ["Una portada con las piezas reales que entrega la agencia", "Los servicios mostrados con ejemplos de distintos rubros", "Los planes, con un perfil que crece en el celular según cuál elegís", "Un catálogo de trabajos para inspirarse", "Cuatro pasos y un formulario para empezar"] },
      { titulo: "Qué se logró", texto: "Se logró construir un espacio digital que transmite la identidad de la marca y permite conocer todos sus servicios de marketing de manera clara, específica y visualmente llamativa. Cada negocio puede ver qué incluye cada plan, cuánto cuesta y cómo empezar." },
    ],
  },
  "gimnasio-esparta": {
    tono: "#8f1414",
    rubro: "Gimnasio, Montevideo",
    resumen: "Una página para un gimnasio de Montevideo, hecha para mostrar sus instalaciones y que más personas se acerquen a entrenar.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Esta página nació como una propuesta mía. Conocí el gimnasio, vi que tenía una identidad muy marcada y la desarrollé completa para mostrarles hasta dónde podía llegar." },
      { titulo: "Qué tenía que lograr", texto: "Que alguien del barrio viera el lugar, leyera lo que dicen sus alumnos y se decidiera a ir." },
      { titulo: "Qué hicimos", texto: "Usamos sus propias fotos y videos, con el rojo de su casco como color principal.", pasos: ["Una portada con el gimnasio en movimiento", "Las instalaciones en una galería", "Ocho reseñas reales de sus alumnos", "La ubicación, los horarios y el contacto"] },
      { titulo: "Qué se logró", texto: "Una página que muestra el gimnasio tal como es y responde lo que una persona quiere saber antes de ir: cómo son las instalaciones, qué opinan los alumnos, dónde queda y en qué horarios abre. Todo eso en un solo recorrido que termina en el contacto." },
    ],
  },
  neumaticos: {
    tono: "#c8142a",
    rubro: "Venta de neumáticos",
    resumen: "Una tienda online de neumáticos para moto, con catálogo completo, filtros por uso y marca, y carrito de compra.",
    bloques: [
      { titulo: "Qué es", texto: "Big Bang vende neumáticos para moto, baterías, lubricantes y llantas. Son productos técnicos: quien entra suele saber qué medida necesita y quiere encontrarla rápido." },
      { titulo: "Qué tenía que resolver", texto: "Ordenar un catálogo con muchos datos para que comparar fuera simple, y sumar los demás productos sin que compitieran con las cubiertas." },
      { titulo: "Qué hicimos", texto: "Armamos la tienda alrededor de la búsqueda.", pasos: ["Una portada que muestra de entrada qué se vende", "El catálogo con filtros por uso y por marca", "La medida, el uso y el precio a la vista en cada producto", "Secciones para baterías, lubricantes y llantas", "Un carrito para juntar el pedido"] },
      { titulo: "El resultado", texto: "Se logró desarrollar una tienda clara y visualmente llamativa, con un catálogo completo, testimonios y contenido para conocer el negocio. Todo está pensado para que las personas puedan entrar, comprar un neumático y conocer mejor la marca." },
    ],
  },
  "perfumes-arabes": {
    tono: "#3a2410",
    rubro: "Tienda de perfumes árabes",
    resumen: "Una tienda online de perfumes árabes, con catálogo completo y una página con las notas de cada fragancia.",
    recorrido: "perfumes",
    bloques: [
      { titulo: "Qué es", texto: "Una tienda dedicada a los perfumes árabes, con fragancias para hombre y para mujer de las marcas más buscadas." },
      { titulo: "Qué tenía que resolver", texto: "Un perfume no se puede oler desde una pantalla. Había que ayudar a imaginarlo y dar confianza para comprarlo." },
      { titulo: "Qué hicimos", texto: "Le dimos a cada perfume su propio espacio.", pasos: ["Una portada con el clima de la perfumería árabe", "Los más elegidos, a la vista", "Un catálogo completo para recorrer", "Una página por perfume, con sus notas y su carácter", "La historia de la tienda y el contacto directo"] },
      { titulo: "El resultado", texto: "Se logró una tienda con una imagen de lujo, acorde a los perfumes que vende. Las personas pueden recorrer el catálogo, conocer cómo es cada fragancia, informarse sobre el negocio y resolver sus dudas antes de comprar." },
    ],
  },
};

/** Color de la marca de cada propuesta. */
const TONOS: Record<string, [tono: string, clara?: true]> = {
  "bauti-editor": ["#101418"], "ari-marasco": ["#8a1f3d"], decita: ["#5c0f2c"], "ajedrez-con-kevin": ["#123a6b"],
  torhild: ["#61001e"], fragmentos: ["#3d4430"], parriwatt: ["#27435a"], alfawine: ["#6b1019"], "tiny-house-uruguay": ["#3d3938"], qaya: ["#11626d"], voraz: ["#3f542b"],
  karumbe: ["#0b3f82"], "paradox-effects": ["#c4121c"], "fiore-en-jaque": ["#1b543b"], "tu-cuento": ["#4b2a9b"], tabano: ["#c94a05"], rubrum: ["#8e1b17"], "gog-masks": ["#7a0a46"], location: ["#7a1a1c"], "dos-amigos": ["#c24a00"],
};

export function detalleDe(id: string): Detalle | undefined {
  const [categoria, slug] = id.split("/");
  if (categoria === "clientes") {
    const c = CLIENTES[slug], base = `/portafolio/clientes/${slug}`;
    return c && { ...c, celu: `${base}-celu.webp`, interiores: [`${base}-2.webp`, `${base}-3.webp`] };
  }
  const p = categoria === "propuestas" ? PROPUESTAS.find((x) => x.slug === slug) : undefined;
  if (!p || p.directa) return undefined;
  const [tono, clara] = TONOS[slug] ?? ["#0c3c84"], base = `/portafolio/propuestas/${slug}`;
  return {
    tono, clara, rubro: p.rubro, resumen: p.resumen, bloques: p.bloques, cierre: p.cierre,
    celu: `${base}/celu.webp`, interiores: p.perfilRatio ? ["", `${base}/seccion.webp`] : [`${base}/seccion.webp`],
    perfil: p.perfilRatio ? { img: propuestaPerfil(slug), link: p.instagram, usuario: p.handle, ratio: p.perfilRatio } : undefined,
  };
}
