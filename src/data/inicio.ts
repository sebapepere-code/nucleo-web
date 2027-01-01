/** Video de presentación (VSL). */
export const VSL = { portada: "/rediseno/portada-vsl.webp", video: "/video/presentacion.mp4" };

export interface Testimonio { nombre: string; negocio: string; perfil: string; portada: string; web: string; /** Ruta del video editado. Vacío = solo portada. */ video: string }
export const TESTIMONIOS: Testimonio[] = [
  { nombre: "Santiago", negocio: "Marca de ropa SK", perfil: "/rediseno/perfil-santiago.webp", portada: "/rediseno/testi-santiago.webp", web: "https://sk001-web.vercel.app/", video: "/testimonios/santiago.mp4" },
  { nombre: "Edda Razquin", negocio: "Inmobiliaria RAZ GROUP", perfil: "/rediseno/perfil-edda.webp", portada: "/rediseno/testi-edda.webp", web: "https://raz-group-nueva.vercel.app/", video: "/testimonios/edda.mp4" },
  { nombre: "Ángela", negocio: "Alquimia, juegos de mesa", perfil: "/rediseno/perfil-angela.webp", portada: "/rediseno/testi-angela.webp", web: "https://alquimia-beta.vercel.app/", video: "/testimonios/angela.mp4" },
];

/** Cada proyecto tiene dos videos del mismo recorrido, con el mismo tiempo: /recorridos/<slug>-compu.mp4 y /recorridos/<slug>-celu.mp4 */
export interface Destacado { slug: string; nombre: string; /** null = la web ya no está en línea: se muestra sin link. */ web: string | null; /** El recorrido tiene audio propio y suena al elegirlo. */ sonido?: boolean }
export const DESTACADOS: Record<"clientes" | "propios", Destacado[]> = {
  clientes: [
    { slug: "raz", nombre: "RAZ GROUP", web: "https://raz-group-nueva.vercel.app/" },
    { slug: "amira", nombre: "Amira POS", web: "https://amira-pos-web.vercel.app/" },
    { slug: "perfumes", nombre: "Perfumes árabes", web: "https://perfumes-arabes-kohl.vercel.app/" },
    { slug: "venhux", nombre: "Venhux", web: "https://venhux-web.vercel.app/" },
    { slug: "yeni", nombre: "Yeni Inspira", web: "https://www.yeninspira.com/" },
    { slug: "vanguardia", nombre: "Vanguardia", web: "https://vanguardia-formaciones.vercel.app/" },
  ],
  propios: [
    { slug: "volkswagen", nombre: "Volkswagen", web: "https://volkswagen-uy-web.vercel.app/" },
    { slug: "monster", nombre: "Monster Energy", web: "https://monster-energy-web-eta.vercel.app/" },
    { slug: "doritos", nombre: "Doritos", web: "https://doritos-web.vercel.app/" },
    { slug: "jbl", nombre: "JBL", web: "https://jbl-uruguay-web.vercel.app/", sonido: true },
    { slug: "coca-cola", nombre: "Coca-Cola", web: "https://coca-cola-uy-web.vercel.app/" },
    { slug: "ford", nombre: "Ford", web: "https://ford-uruguay-web.vercel.app/" },
  ],
};

export const PASOS = [
  { titulo: "Primer contacto", texto: "Agendamos una llamada o completás un formulario para conocer tu negocio, tus necesidades y tus objetivos." },
  { titulo: "Análisis y propuesta", texto: "Preparo una propuesta con alcance, tiempos y precio, y un boceto de tu web. Ves cómo quedaría antes de invertir un solo peso." },
  { titulo: "Pago inicial", texto: "Para comenzar, abonás el 50 % del presupuesto acordado." },
  { titulo: "Planificación", texto: "Definimos tu público, tu mensaje y qué tiene que transmitir tu marca. Con eso ajusto el boceto y cierro el recorrido hacia la venta." },
  { titulo: "Desarrollo", texto: "Desarrollo la web y podés seguir el avance y solicitar revisiones durante el proceso." },
  { titulo: "Revisión y entrega", texto: "Revisás la web y solicitás hasta 100 cambios. Cuando estés conforme con el resultado final, abonás el 50 % restante y realizo la entrega." },
];
