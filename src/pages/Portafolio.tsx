import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Boton, Flecha, LLAMADA, useAparicion } from "@/components/Piezas";
import { Play, VerTestimonio, useTestimonio } from "@/components/Video";
import { useCatalogo, useWebs, websDe, type Categoria, type Web } from "@/data/catalogo";
import { detalleDe, type Detalle } from "@/data/detalles";
import { TESTIMONIOS } from "@/data/inicio";
import { CATEGORY_META, type AnalisisBloque } from "@/data/portafolio";

/** Webs de las columnas inclinadas de la presentación. */
const COLUMNAS = [
  ["clientes/amira", "proyectos-propios/volkswagen", "clientes/inmobiliaria", "proyectos-propios/lamborghini", "clientes/pg-perfumes", "proyectos-propios/logitech-g"],
  ["proyectos-propios/xlizzard", "clientes/vanguardia", "clientes/venhux", "clientes/alquimia", "proyectos-propios/desvelo", "clientes/sk001"],
];

const FORMAS = [
  { a: "clientes", clase: "", titulo: "Páginas de clientes", texto: "Webs para negocios reales", img: "/rediseno/forma-clientes.webp" },
  { a: "proyectos-propios", clase: " forma--noche", titulo: "Proyectos propios", texto: "Ideas propias llevadas a la web", img: "/rediseno/forma-propios.webp" },
  { a: "propuestas", clase: " forma--perla", titulo: "Propuestas", texto: "Webs diseñadas para perfiles reales", img: "/rediseno/forma-propuestas.webp" },
];

export default function Portafolio() {
  useAparicion();
  const datos = useCatalogo();
  const webs = [...websDe(datos, "clientes"), ...websDe(datos, "proyectos-propios")];
  const columnas = COLUMNAS.map((c) => c.map((id) => webs.find((w) => w.id === id)!));
  return (
    <>
      <section className="porta">
        <svg className="porta__azul" viewBox="0 0 1440 860" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#0b57d9" d="M880 0H1440V860H560Z" />
          <path fill="#0849ba" d="M1440 330V860H1130Z" />
          <path fill="none" stroke="#02b5fb" strokeWidth="5" vectorEffect="non-scaling-stroke" d="M868 0L548 860" />
        </svg>
        <div className="porta__texto ancho">
          <h1 className="titulo sube"><span>Más de 150 webs.</span><span>Con diseños</span><span>diferenciales.</span></h1>
          <p className="bajada sube" style={{ "--i": 2 } as React.CSSProperties}>Acá reuní las mejores, desde proyectos de clientes hasta proyectos propios.</p>
          <div className="sube" style={{ "--i": 4 } as React.CSSProperties}><a className="btn" href="#formas">Ver webs<span className="flecha"><Flecha /></span></a></div>
        </div>
        <div className="porta__webs">
          {columnas.map((c, i) => (
            <div className="columna" key={i}>
              <div className="columna__pista">
                {[...c, ...c].map((w, j) => {
                  const img = <img src={w.img} alt={j < c.length ? `Web de ${w.titulo}` : ""} width={960} height={540} />;
                  return w.link
                    ? <a key={j} href={w.link} target="_blank" rel="noreferrer" tabIndex={j < c.length ? 0 : -1} aria-hidden={j >= c.length}>{img}</a>
                    : <Link key={j} to={`/portafolio/${w.ficha ?? w.id.split("/")[0]}`} tabIndex={j < c.length ? 0 : -1} aria-hidden={j >= c.length}>{img}</Link>;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="formas" id="formas">
        <div className="ancho">
          <div className="formas__cabeza sube">
            <h2 className="titulo">Tres formas de trabajar. <br />Elegí por dónde empezar.</h2>
            <p className="bajada">Cada una tiene su propio objetivo. Entrá a la que quieras ver.</p>
          </div>
          <div className="formas__fila">
            {FORMAS.map((f, i) => (
              <div className="sube" key={f.a} style={{ "--i": i } as React.CSSProperties}>
                <Link to={`/portafolio/${f.a}`} className={`forma${f.clase}`}>
                  <h3>{f.titulo}</h3>
                  <img src={f.img} alt="" loading="lazy" />
                  <span className="forma__pie"><span>{f.texto}</span><i><Flecha /></i></span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- Listado de una categoría ---------- */
type AvisoTipo = "compu" | "actualizacion" | null;
const AVISOS = {
  compu: { titulo: "Esta web se ve en computadora", texto: "Tiene animaciones pensadas para pantallas grandes. Entrá desde una compu para verla completa." },
  actualizacion: { titulo: "Esta web se está actualizando", texto: "Pronto vas a poder volver a visitarla." },
};

function Aviso({ tipo, cerrar }: { tipo: Exclude<AvisoTipo, null>; cerrar: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [cerrar]);
  return (
    <div className="aviso" role="dialog" aria-modal="true" aria-label={AVISOS[tipo].titulo} onClick={cerrar}>
      <div onClick={(e) => e.stopPropagation()}>
        <h3>{AVISOS[tipo].titulo}</h3>
        <p>{AVISOS[tipo].texto}</p>
        <button className="btn btn--liso" autoFocus onClick={cerrar}>Entendido</button>
      </div>
    </div>
  );
}

/** Tarjeta grande de clientes y propuestas: el color de la marca, su nombre y la web asomando. */
function TarjetaProyecto({ w }: { w: Web }) {
  const d = detalleDe(w.ficha!)!;
  return (
    <Link className={`muestra${d.clara ? " muestra--clara" : ""}`} to={`/portafolio/${w.ficha}`} style={{ "--tono": d.tono } as React.CSSProperties}>
      <span className="muestra__texto">
        <span><b>{w.titulo}</b><small>{d.rubro}</small></span>
        <i><Flecha size={20} /></i>
      </span>
      <span className="muestra__web"><img src={w.img} alt="" width={1366} height={768} loading="lazy" /></span>
    </Link>
  );
}

function TarjetaWeb({ w, avisar }: { w: Web; avisar: (t: AvisoTipo) => void }) {
  const interior = (
    <>
      <span className="tarjeta__img"><img src={w.img} alt="" width={960} height={540} loading="lazy" /></span>
      <span className="tarjeta__pie"><b>{w.titulo}</b>{w.base?.comingSoon ? <small>Próximamente</small> : w.link && <i><Flecha diagonal size={18} /></i>}</span>
    </>
  );
  if (!w.link) return <div className="tarjeta">{interior}</div>;
  if (w.base?.enActualizacion) return <button className="tarjeta" onClick={() => avisar("actualizacion")}>{interior}</button>;
  return (
    <a className="tarjeta" href={w.link} target="_blank" rel="noreferrer" onClick={(e) => { if (w.base?.desktopOnly && window.innerWidth < 900) { e.preventDefault(); avisar("compu"); } }}>{interior}</a>
  );
}

const Volver = ({ to, children }: { to: string; children: string }) => <Link className="volver" to={to}><Flecha size={18} />{children}</Link>;

export function CategoriaPortafolio({ categoria }: { categoria: string }) {
  if (!["clientes", "proyectos-propios", "propuestas"].includes(categoria)) return <Navigate to="/portafolio" replace />;
  return <Listado key={categoria} categoria={categoria as Categoria} />;
}

const FORMA: Record<Categoria, string> = { clientes: "clientes", "proyectos-propios": "propios", propuestas: "propuestas" };

function Listado({ categoria }: { categoria: Categoria }) {
  const [aviso, setAviso] = useState<AvisoTipo>(null);
  const webs = useWebs(categoria), meta = CATEGORY_META[categoria];
  useAparicion(webs.map((w) => w.id).join());
  return (
    <section>
      <header className={`cabeza cabeza--${FORMA[categoria]}`}>
        <svg className="cabeza__fondo" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true"><path d="M960 0H1440V460H770Z" /><path d="M1440 150V460H1235Z" /></svg>
        <div className="ancho cabeza__grilla">
          <div>
            <Volver to="/portafolio">Portafolio</Volver>
            <h1 className="titulo">{meta.title}</h1>
            <p className="bajada">{meta.description}</p>
          </div>
          <img className="cabeza__forma" src={`/rediseno/forma-${FORMA[categoria]}.webp`} alt="" />
        </div>
      </header>
      <div className={`ancho ${categoria === "proyectos-propios" ? "tarjetas" : "muestras"}`}>
        {webs.map((w, i) => (
          <div className="sube" key={w.id} style={{ "--i": i % 2 } as React.CSSProperties}>
            {w.ficha && detalleDe(w.ficha) ? <TarjetaProyecto w={w} /> : <TarjetaWeb w={w} avisar={setAviso} />}
          </div>
        ))}
      </div>
      {aviso && <Aviso tipo={aviso} cerrar={() => setAviso(null)} />}
    </section>
  );
}

/* ---------- Página de un cliente o de una propuesta ---------- */
/** La web en una compu y un celular. Si tiene recorrido grabado, se ve en movimiento. */
function Equipos({ d, img, titulo }: { d: Detalle; img: string; titulo: string }) {
  const quieto = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const medio = (tipo: "compu" | "celu", foto: string, alt: string) => d.recorrido && !quieto
    ? <video src={`/recorridos/${d.recorrido}-${tipo}.mp4`} poster={`/recorridos/${d.recorrido}-${tipo}.webp`} autoPlay muted loop playsInline aria-label={alt} />
    : <img src={foto} alt={alt} />;
  return (
    <div className="equipos ficha__equipos">
      <div className="compu">
        <div className="compu__tapa"><div className="compu__pantalla">{medio("compu", img, `Web de ${titulo} en computadora`)}</div></div>
        <div className="compu__base" />
      </div>
      <div className="celu"><div className="celu__pantalla">{medio("celu", d.celu, `Web de ${titulo} en celular`)}</div></div>
    </div>
  );
}

const Bloque = ({ b }: { b: AnalisisBloque }) => (
  <>
    <h2 className="titulo">{b.titulo}</h2>
    <p>{b.texto}</p>
  </>
);

const Pasos = ({ b }: { b: AnalisisBloque }) => {
  const pasos = b.pasos ?? b.recorrido;
  return pasos ? <ol className="ruta">{pasos.map((x) => <li className="aparece" key={x}>{x}</li>)}</ol> : null;
};

export function ProyectoIndividual({ categoria, proyecto }: { categoria: string; proyecto: string }) {
  const d = detalleDe(`${categoria}/${proyecto}`);
  const webs = useWebs(categoria === "propuestas" ? "propuestas" : "clientes");
  const { abierto, abrir, cerrar } = useTestimonio();
  const i = webs.findIndex((x) => x.id === `${categoria}/${proyecto}`), w = webs[i];
  useAparicion(`${categoria}/${proyecto}`);
  if (!d || !w) return <Navigate to={CATEGORY_META[categoria] ? `/portafolio/${categoria}` : "/portafolio"} replace />;
  const [primero, segundo, ...resto] = d.bloques, ultimo = resto.length > 1 ? resto.pop() : undefined;
  const sig = webs.slice(i + 1).concat(webs.slice(0, i)).find((x) => x.ficha && detalleDe(x.ficha));
  const t = d.testimonio ? TESTIMONIOS.find((x) => x.nombre === d.testimonio!.nombre) : undefined;
  return (
    <article className={`ficha${d.clara ? " ficha--clara" : ""}`} style={{ "--tono": d.tono } as React.CSSProperties}>
      <header className="ficha__portada">
        <svg className="cabeza__fondo" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true"><path d="M960 0H1440V460H770Z" /><path d="M1440 150V460H1235Z" /></svg>
        <div className="ancho ficha__grilla">
          <div>
            <Volver to={`/portafolio/${categoria}`}>{categoria === "propuestas" ? "Propuestas" : "Páginas de clientes"}</Volver>
            <h1 className="titulo">{w.titulo}</h1>
            <p className="ficha__rubro">{d.rubro}</p>
            <p className="ficha__bajada">{d.resumen}</p>
            {w.link ? <a className="btn btn--blanco" href={w.link} target="_blank" rel="noreferrer">Ver la web<span className="flecha"><Flecha diagonal /></span></a> : <p className="ficha__cerrada">{d.sinLink ?? "Esta web ya no está en línea."}</p>}
          </div>
          <Equipos d={d} img={w.img} titulo={w.titulo} />
        </div>
      </header>

      <section className={`ancho ficha__inicio${d.perfil || d.interiores[0] ? "" : " ficha__inicio--solo"}`}>
        <div className="sube"><Bloque b={primero} /><Pasos b={primero} /></div>
        {d.perfil ? (
          <a className="perfil sube" href={d.perfil.link} target="_blank" rel="noreferrer">
            <img src={d.perfil.img} alt={`Perfil de Instagram de ${w.titulo}`} style={{ aspectRatio: d.perfil.ratio }} loading="lazy" />
            <span><b>{d.perfil.usuario}</b>Ver el perfil<Flecha diagonal size={18} /></span>
          </a>
        ) : d.interiores[0] && <img className="ficha__foto sube" src={d.interiores[0]} alt={`Sección de la web de ${w.titulo}`} loading="lazy" width={1366} height={768} />}
      </section>

      {segundo && (
        <section className="ficha__idea">
          <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#04245a" d="M0 0h430L0 430z" /><path fill="#0b57d9" d="M1440 130v250L1080 620H860z" /><path fill="#0c3c84" d="M1440 380v240h-360z" /></svg>
          <div className="ancho sube"><Bloque b={segundo} /><Pasos b={segundo} /></div>
        </section>
      )}

      {resto.map((b) => (
        <section className="ancho ficha__pasos" key={b.titulo}>
          <div className="sube"><Bloque b={b} /></div>
          <Pasos b={b} />
        </section>
      ))}

      {ultimo && (
        <section className="ficha__cierre">
          <div className="ancho">
            <div className="sube"><Bloque b={ultimo} />{d.cierre && <p>{d.cierre}</p>}<Pasos b={ultimo} /></div>
            {d.interiores[1] && <img className="ficha__foto sube" src={d.interiores[1]} alt={`Otra sección de la web de ${w.titulo}`} loading="lazy" width={1366} height={768} />}
          </div>
        </section>
      )}

      {t && d.testimonio && (
        <section className="ancho ficha__voz">
          <button className="testi__video" aria-label={`Ver el testimonio de ${t.nombre}`} onClick={() => abrir(t)}><img src={t.portada} alt="" width={576} height={720} loading="lazy" /><Play /></button>
          <div className="sube">
            <blockquote>{d.testimonio.frase}</blockquote>
            <p className="ficha__firma"><img src={t.perfil} alt="" width={54} height={54} loading="lazy" /><span><b>{t.nombre}</b>{t.negocio}</span></p>
          </div>
          {abierto && <VerTestimonio t={abierto} cerrar={cerrar} />}
        </section>
      )}

      <section className="ancho ficha__final">
        <div>
          <h2 className="titulo">¿Querés una web así para tu marca?</h2>
          <p className="bajada">Te muestro un boceto antes de que inviertas un solo peso.</p>
          <Boton href={LLAMADA}>Quiero mi página</Boton>
        </div>
        {sig && <Link className="siguiente" to={`/portafolio/${sig.ficha}`}><img src={sig.img} alt="" width={1366} height={768} loading="lazy" /><span><span>Ver {sig.titulo}</span><i><Flecha size={20} /></i></span></Link>}
      </section>
    </article>
  );
}
