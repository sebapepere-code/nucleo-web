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
    resumen: "El sistema que usa un almacén para vender, fiar y cerrar la caja, explicado como lo vive quien atiende el mostrador.",
    recorrido: "amira",
    bloques: [
      { titulo: "Cómo llegó", texto: "Amira POS ya tenía su página, pero obligaba a recorrerla de una sola manera: cada movimiento pasaba una animación, como si fueran diapositivas. El que solo quería ver el precio tenía que pasar por todo lo demás." },
      { titulo: "Qué buscaba", texto: "La misma información, con un estilo que representara a la marca, que no pareciera hecho con inteligencia artificial y que se pudiera recorrer con libertad." },
      { titulo: "Qué hicimos", texto: "Partimos del día a día de un comercio y mostramos la aplicación resolviendo cada problema.", pasos: ["Una portada con una comerciante real y la app a la vista", "Un antes y después con tres problemas del mostrador: la ganancia, el fiado y el cierre de caja", "Las funciones, presentadas como las teclas de una caja", "La venta con escáner, mostrada paso a paso", "El precio, claro y en un solo lugar"] },
      { titulo: "Qué se logró", texto: "Una página que se recorre sin trabas, conserva toda la información y se siente propia de la marca, tanto en la computadora como en el celular." },
    ],
  },
  vanguardia: {
    tono: "#0d2a5c",
    rubro: "Academia de seguridad, Argentina",
    resumen: "Una academia seria e institucional, con un búho en 3D que presenta cada formación.",
    recorrido: "vanguardia",
    bloques: [
      { titulo: "Cómo llegó", texto: "Vanguardia forma personas para trabajar en seguridad. Tenía una identidad fuerte, con el escudo y el búho, y necesitaba una página a la altura para presentarla a sus socios y a su equipo." },
      { titulo: "Qué buscaba", texto: "Transmitir seriedad y respaldo sin verse antigua, y que cada formación se entendiera rápido." },
      { titulo: "Qué hicimos", texto: "Tomamos los elementos del escudo y los convertimos en el lenguaje de toda la página.", pasos: ["El búho del logo, modelado en 3D", "Las formaciones en carteles que el búho toma y muestra", "Las franjas celestes y doradas del escudo, de punta a punta", "Un camino directo hasta la inscripción"] },
      { titulo: "Qué se logró", texto: "Una presencia institucional y moderna, con un personaje que se recuerda y que hace más fácil elegir una formación." },
    ],
  },
  inmobiliaria: {
    tono: "#152b4d",
    rubro: "Inmobiliaria, Montevideo",
    resumen: "Una inmobiliaria donde encontrar una propiedad es tan simple como mirar el mapa.",
    recorrido: "raz",
    bloques: [
      { titulo: "Cómo llegó", texto: "Edda dirige RAZ GROUP Bienes Raíces. En la primera videollamada me contó lo que tenía en mente, y desde ahí definimos juntos cómo tenía que funcionar la página." },
      { titulo: "Qué buscaba", texto: "Una página sencilla y fácil de usar, con una idea muy clara: menos es más, sin perder profesionalismo ni calidad." },
      { titulo: "Qué hicimos", texto: "Armamos el sitio completo y el sistema con el que administra sus propiedades. El mapa no estaba en el pedido: se lo propuse durante el trabajo porque ayudaba a quien busca por zona.", pasos: ["Un buscador por operación, tipo de propiedad y zona", "El mapa de Montevideo con todas las propiedades", "Una página para cada propiedad, con sus fotos y sus datos", "Los servicios: comprar, vender, alquilar, invertir y tasar", "Un panel propio para cargar y actualizar las publicaciones"] },
      { titulo: "Qué se logró", texto: "Edda publica y actualiza sus propiedades por su cuenta, y quien entra encuentra lo que busca sin dar vueltas." },
    ],
    testimonio: { nombre: "Edda Razquin", frase: "El resultado en sí superó las expectativas que teníamos." },
  },
  "yeni-inspira": {
    tono: "#5b2a86",
    rubro: "Mentora de emprendedoras",
    resumen: "Cinco páginas pensadas para el celular que llevan a una conversación con Yeni.",
    recorrido: "yeni",
    bloques: [
      { titulo: "Cómo llegó", texto: "Yeni acompaña a emprendedoras y necesitaba un lugar propio donde contar quién es, qué hace y cómo trabajar con ella. El celular era la prioridad absoluta." },
      { titulo: "Qué buscaba", texto: "Que la página hablara como habla ella, en primera persona y con calidez, y que la visita terminara en una reserva de su Sesión de Claridad." },
      { titulo: "Qué hicimos", texto: "Diseñamos todo primero para el celular y dejamos que su voz guiara el recorrido.", pasos: ["Un inicio que presenta la Sesión de Claridad", "Testimonios de sus clientas, en video y por escrito", "Páginas para conocerla, ver sus servicios y sus masterclasses", "Una sección de reflexiones donde publica y recibe comentarios", "Un panel para manejar el contenido"] },
      { titulo: "Qué se logró", texto: "Un sitio con su voz, que ella puede mantener vivo publicando sus propias reflexiones." },
    ],
  },
  "pg-perfumes": {
    tono: "#22252b",
    rubro: "Tienda de perfumes",
    resumen: "Una tienda plateada y oscura donde cada perfume se ve como una pieza de colección.",
    recorrido: "pg",
    bloques: [
      { titulo: "Cómo llegó", texto: "La marca vendía desde una página muy básica, con los productos en una sola columna. Los perfumes eran de lujo, pero la tienda no lo transmitía." },
      { titulo: "Qué buscaba", texto: "Una tienda que estuviera al nivel de sus perfumes y que se viera todavía mejor en el celular." },
      { titulo: "Qué hicimos", texto: "Llevamos el plateado y la corona de su logo a toda la tienda.", pasos: ["El catálogo completo desde la portada", "Cada perfume montado sobre una chapa plateada con la corona", "Dos columnas en el celular, para comparar sin perderse", "Un panel para cambiar productos y precios"] },
      { titulo: "Qué se logró", texto: "Una tienda con identidad propia, donde el perfume es lo primero que se ve y el catálogo se actualiza sin depender de nadie." },
    ],
  },
  "kin-editor": {
    tono: "#c40f1e",
    rubro: "Editor de video",
    resumen: "Un portafolio de video pensado para verse en el celular y terminar en una charla.",
    bloques: [
      { titulo: "Cómo llegó", texto: "KIN es editor de video creativo. Sus trabajos estaban publicados como reels en Instagram y necesitaba un lugar donde mostrarlos juntos." },
      { titulo: "Qué buscaba", texto: "Que los interesados vieran su trabajo y le escribieran directo por WhatsApp para cerrar el proyecto." },
      { titulo: "Qué hicimos", texto: "Como la mayoría iba a entrar desde el teléfono, el celular mandó en cada decisión.", pasos: ["Sus videos al frente, en formato vertical", "El proceso de trabajo en tarjetas que se deslizan, para no alargar el recorrido", "Todos los botones directo a su WhatsApp", "Un panel para sumar proyectos, clientes y categorías"] },
      { titulo: "Qué se logró", texto: "Un portafolio corto y directo, donde el trabajo habla primero y escribirle queda a un toque." },
    ],
  },
  alquimia: {
    tono: "#12392a",
    rubro: "Juego de mesa con propósito",
    resumen: "Un juego de madera que abre conversaciones, con una web que también te hace una pregunta.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Ángela creó Alquimia, un juego donde cada pieza de la torre trae una pregunta o una reflexión. Quería darlo a conocer más allá de los encuentros en los que se juega." },
      { titulo: "Qué buscaba", texto: "Un lugar donde mostrar el producto, que la gente pudiera conectar con él y que también se pudiera comprar." },
      { titulo: "Qué hicimos", texto: "En vez de explicar el juego, hicimos que se pudiera probar desde la página.", pasos: ["Videos reales de personas jugando", "Cómo se juega, en cuatro pasos", "Una pieza para sacar en la propia web, con un mensaje distinto", "La compra con tamaño, color y cuotas", "Cada pedido le llega con todos los datos del envío"] },
      { titulo: "Qué se logró", texto: "Quien entra vive un pedacito de la experiencia antes de comprar, y a Ángela la venta le llega resuelta: solo tiene que preparar el envío." },
    ],
    testimonio: { nombre: "Ángela", frase: "Realmente se lo tomaron muy en serio al proyecto, y conectaron directamente con mi necesidad." },
  },
  sk001: {
    tono: "#1230c4",
    rubro: "Marca de camisas, Colombia",
    resumen: "La tienda de una marca joven donde también podés pedir la camisa que imaginás.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Santiago tiene su propia marca de camisas y vende en toda Colombia. Lo que necesitaba lo resumió en una frase: quería un lugar donde la gente pudiera descubrirlo, conocer la empresa y comprar fácilmente." },
      { titulo: "Qué buscaba", texto: "Presentar bien la marca y las prendas, y que la promoción por llevar tres camisas se entendiera apenas se entra." },
      { titulo: "Qué hicimos", texto: "Pusimos las camisas en el centro y dejamos la historia de Santiago como respaldo.", pasos: ["La promoción en la primera pantalla", "Una página para cada camisa, con fotos, talles y colores", "Camisas personalizadas a partir de la idea del cliente", "Videos de quienes ya la llevan puesta", "El pedido llega por WhatsApp con la camisa y sus detalles"] },
      { titulo: "Qué se logró", texto: "La marca ganó una presencia más profesional y una forma de vender en la que cada mensaje ya llega con el producto elegido." },
    ],
    testimonio: { nombre: "Santiago", frase: "Cuando alguien quiere comprar, ya le llega un mensaje con el producto y sus detalles." },
  },
  "brandon-martinez": {
    tono: "#4a1fb8",
    rubro: "Entrenador de calistenia y musculación",
    resumen: "Un entrenador que primero escucha, contado por las personas que ya entrenaron con él.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Brandon entrena personas de forma presencial y online. Tenía la experiencia, los diplomas y mensajes de agradecimiento de sus alumnos: faltaba reunir todo en una página." },
      { titulo: "Qué buscaba", texto: "Explicar que su entrenamiento se adapta a cada persona y que dieran ganas de consultarle, sobre todo desde el celular." },
      { titulo: "Qué hicimos", texto: "Dejamos que las pruebas hablaran por él.", pasos: ["Una portada que aclara qué hace y cómo trabaja", "Seis opiniones, cada una con su mensaje original", "Su método explicado en cinco pasos", "Su historia, con los diplomas a la vista", "La consulta siempre a mano"] },
      { titulo: "Qué se logró", texto: "Una página que genera confianza antes del primer mensaje, porque lo que dice de él lo dicen sus propios alumnos." },
    ],
  },
  venhux: {
    tono: "#a8481a",
    rubro: "Agencia de comunicación para negocios",
    resumen: "Una agencia que muestra lo que hace con las piezas puestas sobre la mesa.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Venhux diseña la comunicación de negocios locales: redes, menús, cartelería y páginas web. Necesitaba un sitio que explicara todo eso junto sin marear." },
      { titulo: "Qué buscaba", texto: "Que un comerciante entendiera qué puede pedir, qué trae cada plan mensual y cómo se empieza." },
      { titulo: "Qué hicimos", texto: "Trabajamos sobre bocetos aprobados por el cliente antes de programar.", pasos: ["Una portada con las piezas reales que entrega la agencia", "Los servicios mostrados con ejemplos de distintos rubros", "Los planes, con un perfil que crece en el celular según cuál elegís", "Un catálogo de trabajos para inspirarse", "Cuatro pasos y un formulario para empezar"] },
      { titulo: "Qué se logró", texto: "Los planes dejaron de ser una lista: se ve en el momento qué cambia entre uno y otro." },
    ],
  },
  "gimnasio-esparta": {
    tono: "#8f1414",
    rubro: "Gimnasio, Montevideo",
    resumen: "La fuerza de un gimnasio de barrio, llevada a una página a pantalla completa.",
    bloques: [
      { titulo: "Cómo llegó", texto: "Esta página nació como una propuesta mía. Conocí el gimnasio, vi que tenía una identidad muy marcada y la desarrollé completa para mostrarles hasta dónde podía llegar." },
      { titulo: "Qué tenía que lograr", texto: "Que alguien del barrio viera el lugar, leyera lo que dicen sus alumnos y se decidiera a ir." },
      { titulo: "Qué hicimos", texto: "Usamos sus propias fotos y videos, con el rojo de su casco como color principal.", pasos: ["Una portada con el gimnasio en movimiento", "Las instalaciones en una galería", "Ocho reseñas reales de sus alumnos", "La ubicación, los horarios y el contacto"] },
      { titulo: "Qué se logró", texto: "Una presencia con el mismo carácter que se siente al entrar al gimnasio." },
    ],
  },
  neumaticos: {
    tono: "#c8142a",
    rubro: "Venta de neumáticos",
    resumen: "Un catálogo de cubiertas donde primero encontrás tu medida.",
    bloques: [
      { titulo: "Qué es", texto: "Big Bang vende neumáticos para moto, baterías, lubricantes y llantas. Son productos técnicos: quien entra suele saber qué medida necesita y quiere encontrarla rápido." },
      { titulo: "Qué tenía que resolver", texto: "Ordenar un catálogo con muchos datos para que comparar fuera simple, y sumar los demás productos sin que compitieran con las cubiertas." },
      { titulo: "Qué hicimos", texto: "Armamos la tienda alrededor de la búsqueda.", pasos: ["Una portada que muestra de entrada qué se vende", "El catálogo con filtros por uso y por marca", "La medida, el uso y el precio a la vista en cada producto", "Secciones para baterías, lubricantes y llantas", "Un carrito para juntar el pedido"] },
      { titulo: "El resultado", texto: "Una tienda clara, con la energía de las motos, donde llegar a la cubierta correcta lleva pocos toques." },
    ],
  },
  "perfumes-arabes": {
    tono: "#3a2410",
    rubro: "Tienda de perfumes árabes",
    resumen: "Negro, dorado y perfumes que se eligen por cómo huelen.",
    bloques: [
      { titulo: "Qué es", texto: "Una tienda dedicada a los perfumes árabes, con fragancias para hombre y para mujer de las marcas más buscadas." },
      { titulo: "Qué tenía que resolver", texto: "Un perfume no se puede oler desde una pantalla. Había que ayudar a imaginarlo y dar confianza para comprarlo." },
      { titulo: "Qué hicimos", texto: "Le dimos a cada perfume su propio espacio.", pasos: ["Una portada con el clima de la perfumería árabe", "Los más elegidos, a la vista", "Un catálogo completo para recorrer", "Una página por perfume, con sus notas y su carácter", "La historia de la tienda y el contacto directo"] },
      { titulo: "El resultado", texto: "Una tienda con ambiente propio, donde cada fragancia se presenta con tiempo y con detalle." },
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
