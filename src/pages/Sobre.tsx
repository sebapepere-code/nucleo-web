import { Boton, INSTAGRAM, LLAMADA, useAparicion } from "@/components/Piezas";

export default function Sobre() {
  useAparicion();
  return (
    <>
      <section className="sobre1">
        <div className="ancho sobre1__grilla">
          <div>
            <h1 className="titulo"><span>Diseño web</span> <span>con propósito real</span></h1>
            <p className="bajada">Acá podés conocer quién está detrás de Núcleo Web, por qué se creó y cuál es la visión que mueve cada proyecto.</p>
            <Boton href={LLAMADA}>Agendá una llamada</Boton>
          </div>
          <div className="retrato">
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
          <div className="sube" style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className="titulo">¿Quién está detrás?</h2>
            <p className="bajada">Tengo 19 años y desde chico me obsesionó la idea de construir algo propio. A los 14 un libro me cambió la forma de ver el dinero y los negocios, y desde entonces no paré. A los 17 dejé la UTU porque entendí que lo que quería no se conseguía siguiendo un camino tradicional, y me lancé. Vendí tazas automezcladoras, artículos varios e intenté con todo. Nada funcionó hasta que llegué al diseño web.</p>
            <p className="bajada">Mandé más de 2000 mensajes sin vender nada, pero en vez de cambiar de rubro me pregunté por qué no estaba funcionando. Decidí meterle foco real: aprender la plataforma, entender la estrategia y dominar el diseño. De a poco llegaron los primeros clientes, y hoy sigo creciendo con cada proyecto.</p>
            <div className="cifras">
              <div><b>+130</b><span>páginas realizadas</span></div>
              <div><b>+2</b><span>años de experiencia en diseño web</span></div>
              <div><b>Gino</b><span>formación avanzada en diseño web</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sobre3">
        <div className="ancho sobre3__grilla">
          <div className="historia">
            <time dateTime="2025-10-01">01 / 10 / 2025</time>
            <h2 className="titulo">Cómo nació Núcleo Web</h2>
            <p>Núcleo Web nació el 1 de octubre de 2025, aunque el camino empezó unos meses antes. El negocio arrancó con un socio, más de 2000 mensajes enviados y cero ventas. Después de separarnos, estuve dos meses formándome en serio: aprendí Framer, descubrí el desarrollo con inteligencia artificial y herramientas como Replit, y empecé a enfocarme en estrategia, estructura, diseño y marca.</p>
            <p>Núcleo Web se creó porque el diseño web me llamó desde el primer momento. Venía del diseño gráfico y, cuando vi las animaciones, los efectos y la forma de comunicar una marca en una web, supe que era lo mío. El propósito hoy es claro: crear páginas web que realmente le sirvan al negocio, con diseño que se destaque y una estrategia que convierta.</p>
            <Boton href={LLAMADA} tipo="blanco">Hablemos de tu web</Boton>
          </div>
          <img className="sobre3__logo sube" src="/rediseno/logo-grande.webp" alt="Logo de NucleoWeb" loading="lazy" />
        </div>
      </section>

      <section className="sobre4">
        <div className="ancho sobre4__grilla">
          <div className="sube">
            <h2 className="titulo">También muestro el proceso en Instagram</h2>
            <p>Comparto proyectos, ideas y procesos de diseño web para que puedas ver cómo trabajo más allá del resultado final.</p>
            <Boton href={INSTAGRAM} tipo="blanco">Ver mi Instagram</Boton>
          </div>
          <img className="sube" style={{ "--i": 1 } as React.CSSProperties} src="/rediseno/instagram.webp" alt="Ícono de Instagram con la web de Volkswagen dentro del lente" loading="lazy" />
        </div>
      </section>
    </>
  );
}
