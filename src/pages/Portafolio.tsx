import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Boton, Flecha, LLAMADA, useAparicion } from "@/components/Piezas";
import { CATEGORY_META, PROJECTS, PROPUESTAS, propuestaBySlug, propuestaPerfil, propuestaPortada, type Project, type Propuesta } from "@/data/portafolio";

/** Columnas inclinadas de la presentación: [captura, web] */
const COLUMNAS: [string, string][][] = [
  [["clientes/amira", "amira-pos-web"], ["proyectos-propios/volkswagen", "volkswagen-uy-web"], ["clientes/inmobiliaria", "raz-group-bienes-raices"], ["proyectos-propios/doritos", "doritos-web"], ["clientes/pg-perfumes", "pg-perfumes-web"], ["proyectos-propios/monster", "monster-energy-web-eta"]],
  [["proyectos-propios/coca-cola", "coca-cola-uy-web"], ["clientes/vanguardia", "vanguardia-formaciones"], ["proyectos-propios/ford", "ford-uruguay-web"], ["clientes/alquimia", "alquimia-beta"], ["proyectos-propios/jbl", "jbl-uruguay-web"], ["clientes/sk001", "sk001-web"]],
];

const FORMAS = [
  { a: "clientes", clase: "", titulo: "Páginas de clientes", texto: "Webs para negocios reales", img: "/rediseno/forma-clientes.webp" },
  { a: "proyectos-propios", clase: " forma--noche", titulo: "Proyectos propios", texto: "Ideas propias llevadas a la web", img: "/rediseno/forma-propios.webp" },
  { a: "propuestas", clase: " forma--perla", titulo: "Propuestas", texto: "Webs diseñadas para perfiles reales", img: "/rediseno/forma-propuestas.webp" },
];

export default function Portafolio() {
  useAparicion();
  return (
    <>
      <section className="porta">
        <svg className="porta__azul" viewBox="0 0 1440 860" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#0b57d9" d="M880 0H1440V860H560Z" />
          <path fill="#0849ba" d="M1440 330V860H1130Z" />
          <path fill="none" stroke="#02b5fb" strokeWidth="5" vectorEffect="non-scaling-stroke" d="M868 0L548 860" />
        </svg>
        <div className="porta__texto ancho">
          <h1 className="titulo"><span>Más de 130 webs.</span><span>Ninguna igual</span><span>a otra.</span></h1>
          <p className="bajada">Acá reuní las mejores, desde proyectos de clientes hasta proyectos propios.</p>
          <a className="btn" href="#formas">Ver webs<span className="flecha"><Flecha /></span></a>
        </div>
        <div className="porta__webs">
          {COLUMNAS.map((c, i) => (
            <div className="columna" key={i}>
              <div className="columna__pista">
                {[...c, ...c].map(([img, web], j) => (
                  <a key={j} href={`https://${web}.vercel.app/`} target="_blank" rel="noreferrer" tabIndex={j < c.length ? 0 : -1} aria-hidden={j >= c.length}>
                    <img src={`/portafolio/${img}.webp`} alt={j < c.length ? `Web de ${img.split("/")[1].replace(/-/g, " ")}` : ""} width={960} height={540} />
                  </a>
                ))}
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

function TarjetaProyecto({ p, avisar }: { p: Project; avisar: (t: AvisoTipo) => void }) {
  const interior = (
    <>
      <span className="tarjeta__img"><img src={p.img} alt="" width={960} height={540} loading="lazy" /></span>
      <span className="tarjeta__pie"><b>{p.title}</b>{p.link && <i><Flecha diagonal size={18} /></i>}</span>
      {p.comingSoon && <small>Próximamente</small>}
    </>
  );
  if (!p.link) return <div className="tarjeta">{interior}</div>;
  if (p.enActualizacion) return <button className="tarjeta" onClick={() => avisar("actualizacion")}>{interior}</button>;
  return (
    <a className="tarjeta" href={p.link} target="_blank" rel="noreferrer" onClick={(e) => { if (p.desktopOnly && window.innerWidth < 900) { e.preventDefault(); avisar("compu"); } }}>{interior}</a>
  );
}

function TarjetaPropuesta({ p }: { p: Propuesta }) {
  const interior = (
    <>
      <span className="tarjeta__img"><img src={propuestaPortada(p.slug)} alt="" width={960} height={540} loading="lazy" /></span>
      <span className="tarjeta__pie"><b>{p.nombre}</b><i><Flecha diagonal={p.directa} size={18} /></i></span>
      <small>{p.rubro}</small>
    </>
  );
  return p.directa
    ? <a className="tarjeta" href={p.web} target="_blank" rel="noreferrer">{interior}</a>
    : <Link className="tarjeta" to={`/portafolio/propuestas/${p.slug}`}>{interior}</Link>;
}

const Volver = ({ to, children }: { to: string; children: string }) => <Link className="volver" to={to}><Flecha size={18} />{children}</Link>;

export function CategoriaPortafolio({ categoria }: { categoria: string }) {
  useAparicion(categoria);
  const [aviso, setAviso] = useState<AvisoTipo>(null);
  const meta = CATEGORY_META[categoria];
  if (!meta) return <Navigate to="/portafolio" replace />;
  return (
    <section className="listado">
      <div className="ancho">
        <Volver to="/portafolio">Portafolio</Volver>
        <h1 className="titulo">{meta.title}</h1>
        <p className="bajada listado__bajada">{meta.description}</p>
        <div className="tarjetas">
          {categoria === "propuestas"
            ? PROPUESTAS.map((p) => <TarjetaPropuesta key={p.slug} p={p} />)
            : (PROJECTS[categoria] ?? []).filter((p) => !p.oculto).map((p) => <TarjetaProyecto key={p.title} p={p} avisar={setAviso} />)}
        </div>
      </div>
      {aviso && <Aviso tipo={aviso} cerrar={() => setAviso(null)} />}
    </section>
  );
}

/* ---------- Ficha de una propuesta ---------- */
export function ProyectoIndividual({ categoria, proyecto }: { categoria: string; proyecto: string }) {
  const p = categoria === "propuestas" ? propuestaBySlug(proyecto) : undefined;
  if (!p || p.directa) return <Navigate to={CATEGORY_META[categoria] ? `/portafolio/${categoria}` : "/portafolio"} replace />;
  return (
    <article className="ficha">
      <div className="ancho">
        <Volver to="/portafolio/propuestas">Propuestas</Volver>
        <h1 className="titulo">{p.nombre}</h1>
        <p className="ficha__datos">{p.rubro} · <a href={p.instagram} target="_blank" rel="noreferrer"><b>{p.handle}</b></a></p>
        <p className="ficha__bajada">{p.resumen}</p>
        <div className="ficha__medios">
          <a className="tarjeta" href={p.web} target="_blank" rel="noreferrer">
            <span className="tarjeta__img"><img src={propuestaPortada(p.slug)} alt={`Web diseñada para ${p.nombre}`} width={960} height={540} /></span>
            <span className="tarjeta__pie"><b>Ver la web</b><i><Flecha diagonal size={18} /></i></span>
          </a>
          <a className="tarjeta" href={p.instagram} target="_blank" rel="noreferrer">
            <span className="tarjeta__img"><img src={propuestaPerfil(p.slug)} alt={`Perfil de Instagram de ${p.nombre}`} style={{ aspectRatio: p.perfilRatio }} /></span>
            <span className="tarjeta__pie"><b>Ver el perfil</b><i><Flecha diagonal size={18} /></i></span>
          </a>
        </div>
        <div className="ficha__cuerpo">
          <h2 className="titulo">El análisis antes de diseñar</h2>
          {p.bloques.map((b) => (
            <section className="bloque" key={b.titulo}>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
              {b.pasos && <ol>{b.pasos.map((x) => <li key={x}>{x}</li>)}</ol>}
              {b.recorrido && <div className="recorrido">{b.recorrido.map((x, i) => <span key={x}>{x}{i < b.recorrido!.length - 1 && <Flecha size={18} />}</span>)}</div>}
            </section>
          ))}
          {p.cierre && <p className="ficha__cierre">{p.cierre}</p>}
        </div>
        <div className="ficha__final">
          <h2 className="titulo">¿Querés una web así para tu marca?</h2>
          <p className="bajada">Te muestro un boceto antes de que inviertas un solo peso.</p>
          <Boton href={LLAMADA}>Quiero mi página</Boton>
        </div>
      </div>
    </article>
  );
}
