import { useEffect, useRef } from "react";
import { Boton, INSTAGRAM, LLAMADA, useAparicion } from "@/components/Piezas";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

const HISTORIA = [
  "Núcleo Web nació el 1 de octubre de 2025, aunque el camino empezó unos meses antes. El negocio arrancó con un socio, más de 2000 mensajes enviados y cero ventas.",
  "Estuve unos meses utilizando Framer y Figma, dos herramientas que me ayudaron a descubrir que me gustaba bastante el diseño moderno. Después me pasé al desarrollo con inteligencia artificial, con herramientas como Replit y Claude Code, que es la que utilizo actualmente.",
  "Decidí aprender estrategia de conversión, estructura, diseño y marca con Gino Patti, y también con cursos de YouTube y de otros mentores.",
  "Núcleo Web se creó porque quería conseguir un negocio rentable y las páginas web me parecían una buena oportunidad. Un día vi un video de Adrián Sanz que decía que se podía ganar bien con las páginas web, y en poco tiempo. Y es lo que hice.",
  "Nada más lejos de la realidad. Tuve unos seis meses sin vender una página. Después vendí una, y estuve estancado por mucho tiempo.",
  "Cuando me empezó a ir bien con el contenido, las cosas empezaron a funcionar y empecé a tener clientes de manera un poco más recurrente. Actualmente, el negocio sigue en crecimiento.",
];

/** La línea se llena a medida que se baja y cada parte de la historia aparece cuando la línea llega. */
function Historia() {
  const caja = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = caja.current!;
    const mover = () => {
      const r = el.getBoundingClientRect(), llega = window.innerHeight * 0.72 - r.top;
      el.style.setProperty("--avance", `${Math.min(1, Math.max(0, llega / r.height))}`);
      el.querySelectorAll<HTMLElement>(".hito").forEach((h) => { if (h.offsetTop < llega) h.classList.add("visto"); });
    };
    mover();
    window.addEventListener("scroll", mover, { passive: true });
    window.addEventListener("resize", mover);
    return () => { window.removeEventListener("scroll", mover); window.removeEventListener("resize", mover); };
  }, []);
  return (
    <div className="historia" ref={caja}>
      <span className="historia__linea" aria-hidden="true" />
      <div className="hito hito--inicio">
        <time dateTime="2025-10-01">01 / 10 / 2025</time>
        <h2 className="titulo">Cómo nació Núcleo Web</h2>
      </div>
      {HISTORIA.map((t) => <p className="hito" key={t}>{t}</p>)}
      <div className="hito hito--fin"><Boton href={LLAMADA} tipo="blanco">Hablemos de tu web</Boton></div>
    </div>
  );
}

/** El núcleo aparece entero, el láser lo atraviesa y lo parte. Debajo, qué significa cada cosa. */
function Nucleo() {
  return (
    <div className="nucleo aparece">
      <div className="nucleo__logo" role="img" aria-label="Logo de NucleoWeb: un núcleo atravesado por un láser">
        <img className="nucleo__a" src="/rediseno/nucleo-a.webp" alt="" width={910} height={960} />
        <img className="nucleo__b" src="/rediseno/nucleo-b.webp" alt="" width={910} height={960} />
        <img className="nucleo__laser" src="/rediseno/nucleo-laser.webp" alt="" width={910} height={960} />
      </div>
      <h3>Ir más allá de lo establecido</h3>
      <dl>
        <div><dt>El núcleo</dt><dd>Representa lo establecido.</dd></div>
        <div><dt>El láser</dt><dd>Representa romper ese núcleo e ir más allá.</dd></div>
      </dl>
    </div>
  );
}

export default function Sobre() {
  useAparicion();
  return (
    <>
      <section className="sobre1">
        <div className="ancho sobre1__grilla">
          <div>
            <h1 className="titulo"><span className="sube">Diseño web</span> <span className="sube" style={i(1)}>con propósito real</span></h1>
            <p className="bajada sube" style={i(3)}>Acá podés conocer quién está detrás de Núcleo Web, por qué se creó y cuál es la visión que mueve cada proyecto.</p>
            <div className="sube" style={i(5)}><Boton href={LLAMADA}>Agendá una llamada</Boton></div>
          </div>
          <div className="retrato sube">
            <svg viewBox="0 0 600 560" aria-hidden="true">
              <defs><clipPath id="marco"><rect x="0" y="70" width="600" height="560" rx="56" /></clipPath></defs>
              <g clipPath="url(#marco)">
                <path fill="#0b57d9" d="M0 0h600v560H0z" />
                <path fill="#0c3c84" d="M600 70v490H250z" />
              </g>
            </svg>
            <img src="/rediseno/joel.webp" alt="Joel, diseñador de NucleoWeb" />
          </div>
        </div>
      </section>

      <section className="sobre2">
        <div className="ancho sobre2__grilla">
          <div className="sobre2__foto sube">
            <img src="/rediseno/joel-trabajando.webp" alt="Joel trabajando en su escritorio" loading="lazy" />
            <blockquote>Mi trabajo no es venderte cualquier web, sino ayudarte a construir la que realmente tenga sentido para tu negocio.</blockquote>
          </div>
          <div>
            <h2 className="titulo sube">¿Quién está detrás?</h2>
            <p className="bajada sube" style={i(1)}>Tengo 19 años y desde chico me obsesionó la idea de construir algo propio. A los 14 un libro me cambió la forma de ver el dinero y los negocios, y desde entonces no paré. A los 17 dejé la UTU porque entendí que lo que quería no se conseguía siguiendo un camino tradicional, y me lancé. Vendí tazas automezcladoras, artículos varios e intenté con todo. Nada funcionó hasta que llegué al diseño web.</p>
            <p className="bajada sube" style={i(2)}>Mandé más de 2000 mensajes sin vender nada, pero en vez de cambiar de rubro me pregunté por qué no estaba funcionando. Decidí meterle foco real: aprender la plataforma, entender la estrategia y dominar el diseño. De a poco llegaron los primeros clientes, y hoy sigo creciendo con cada proyecto.</p>
            <div className="cifras">
              <div className="sube"><b>+130</b><span>páginas realizadas</span></div>
              <div className="sube" style={i(2)}><b>+2</b><span>años de experiencia en diseño web</span></div>
              <div className="sube" style={i(4)}><b>Gino</b><span>formación avanzada en diseño web</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sobre3">
        <div className="ancho sobre3__grilla">
          <Historia />
          <Nucleo />
        </div>
      </section>

      <section className="sobre4">
        <div className="ancho sobre4__grilla">
          <div>
            <h2 className="titulo sube">También muestro el proceso en Instagram</h2>
            <p className="sube" style={i(2)}>Comparto proyectos, ideas y procesos de diseño web para que puedas ver cómo trabajo más allá del resultado final.</p>
            <div className="sube" style={i(4)}><Boton href={INSTAGRAM} tipo="blanco">Ver mi Instagram</Boton></div>
          </div>
          <img className="sube" style={i(1)} src="/rediseno/instagram.webp" alt="Ícono de Instagram con la web de Volkswagen dentro del lente" loading="lazy" />
        </div>
      </section>
    </>
  );
}
