import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import Ondas from "@/components/Ondas";
import { Boton, Flecha, LLAMADA, Play, useAparicion } from "@/components/Piezas";
import { DESTACADOS, PASOS, TESTIMONIOS, VSL, type Testimonio } from "@/data/inicio";

/** Carrusel de celular y tablet: flechas a los costados que pasan de a una tarjeta. En compu no aparecen. */
function Carrusel({ fila, tarjeta, children }: { fila: RefObject<HTMLDivElement | null>; tarjeta: string; children: ReactNode }) {
  const [tope, setTope] = useState([false, false]);
  useEffect(() => {
    const f = fila.current!;
    const ver = () => setTope([f.scrollLeft < 24, f.scrollLeft > f.scrollWidth - f.clientWidth - 24]);
    ver();
    f.addEventListener("scroll", ver, { passive: true });
    window.addEventListener("resize", ver);
    return () => { f.removeEventListener("scroll", ver); window.removeEventListener("resize", ver); };
  }, [fila]);
  const pasar = (d: number) => {
    const f = fila.current!, c = f.querySelectorAll<HTMLElement>(tarjeta);
    f.scrollBy({ left: d * (c[1].offsetLeft - c[0].offsetLeft), behavior: "smooth" });
  };
  return (
    <div className="carrusel">
      {children}
      <button className="carrusel__flecha carrusel__flecha--izq" aria-label="Anterior" disabled={tope[0]} onClick={() => pasar(-1)}><Flecha /></button>
      <button className="carrusel__flecha" aria-label="Siguiente" disabled={tope[1]} onClick={() => pasar(1)}><Flecha /></button>
    </div>
  );
}

/* ---------- 1 · Presentación ---------- */
function Hero() {
  const [viendo, setViendo] = useState(false);
  return (
    <section className="hero">
      <Ondas />
      <div className="ancho">
        <h1>
          <span className="uno">Diseños extraordinarios.</span>
          <span className="dos">Webs que convierten.</span>
        </h1>
        <p className="bajada hero__video-texto">En el video me presento, te cuento qué servicios ofrezco, cómo es mi proceso de trabajo y un estimado de precios.</p>
        {viendo ? (
          <div className="vsl"><video src={VSL.video} poster={VSL.portada} controls autoPlay playsInline /></div>
        ) : (
          <button className="vsl" aria-label="Ver el video de presentación" onClick={() => VSL.video && setViendo(true)}>
            <img src={VSL.portada} alt="Joel, de NucleoWeb, con seis webs que diseñó" width={1600} height={900} />
            <Play />
          </button>
        )}
        <div className="hero__botones">
          <Boton to="/portafolio" tipo="linea">Ver portafolio</Boton>
          <Boton href={LLAMADA}>Quiero mi página</Boton>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2 · Testimonios ---------- */
/** El testimonio se abre completo, en vertical, para no cortar la imagen ni los subtítulos. */
function VerTestimonio({ t, cerrar }: { t: Testimonio; cerrar: () => void }) {
  const caja = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = caja.current!; d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={caja} className="visor" aria-label={`Testimonio de ${t.nombre}`} onCancel={cerrar} onClick={(e) => e.target === e.currentTarget && cerrar()}>
      <div className="visor__caja">
        <video src={t.video} poster={t.portada} controls autoPlay playsInline />
        <button className="visor__cerrar" aria-label="Cerrar" onClick={cerrar}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      </div>
    </dialog>
  );
}

function Tarjeta({ t, i, lugar, ver, traer }: { t: Testimonio; i: number; lugar: number; ver: () => void; traer: () => void }) {
  return (
    <div className="giro" data-lugar={lugar} onClickCapture={(e) => { if (lugar && enGiro()) { e.preventDefault(); e.stopPropagation(); traer(); } }}>
    <article className="testi sube" style={{ "--i": i } as React.CSSProperties}>
      <img className="testi__placa" src="/rediseno/marmol.webp" alt="" loading="lazy" />
      <div className="testi__quien">
        <img src={t.perfil} alt="" width={54} height={54} loading="lazy" />
        <span><b>{t.nombre}</b><span>{t.negocio}</span></span>
      </div>
      <button className="testi__video" aria-label={`Ver el testimonio de ${t.nombre}`} onClick={ver}>
        <img src={t.portada} alt="" width={576} height={720} loading="lazy" />
        <Play />
      </button>
      <a className="testi__ver" href={t.web} target="_blank" rel="noreferrer">Ver página<i><Flecha diagonal /></i></a>
    </article>
    </div>
  );
}

/** En celular y tablet las tarjetas van apiladas y rotan; en compu se ven las tres juntas. */
const enGiro = () => window.innerWidth < 900;

function Testimonios() {
  const total = TESTIMONIOS.length;
  const [centro, setCentro] = useState(1);
  const [abierto, setAbierto] = useState<Testimonio | null>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const girar = (d: number) => setCentro((c) => (c + d + total) % total);
  // 0 = adelante, 1 = atrás a la derecha, -1 = atrás a la izquierda
  const lugar = (i: number) => { const d = (i - centro + total) % total; return d > total / 2 ? d - total : d; };
  return (
    <section className="testis">
      <svg className="testis__fondo" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path fill="#04245a" d="M0 0h560L0 560z" />
        <path fill="#0b57d9" d="M1440 250v330L1120 900H790z" />
        <path fill="#0c3c84" d="M1440 580v320h-320z" />
      </svg>
      <h2 className="titulo ancho sube">Lo que dicen<br />quienes ya tienen su web</h2>
      <div className="carrusel">
        <div className="testis__fila ancho"
          onTouchStart={(e) => { toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchEnd={(e) => {
            const a = toque.current, b = e.changedTouches[0];
            toque.current = null;
            if (!a || !enGiro()) return;
            const dx = b.clientX - a.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(b.clientY - a.y) * 1.2) girar(dx < 0 ? 1 : -1);
          }}>
          {TESTIMONIOS.map((t, i) => <Tarjeta key={t.nombre} t={t} i={i} lugar={lugar(i)} ver={() => setAbierto(t)} traer={() => setCentro(i)} />)}
        </div>
        <button className="carrusel__flecha carrusel__flecha--izq" aria-label="Testimonio anterior" onClick={() => girar(-1)}><Flecha /></button>
        <button className="carrusel__flecha" aria-label="Testimonio siguiente" onClick={() => girar(1)}><Flecha /></button>
      </div>
      {abierto && <VerTestimonio t={abierto} cerrar={() => setAbierto(null)} />}
    </section>
  );
}

/* ---------- 3 · Proyectos ---------- */
function Proyectos() {
  const [tipo, setTipo] = useState<"clientes" | "propios">("clientes");
  const [n, setN] = useState(0);
  const [cerca, setCerca] = useState(false);
  const zona = useRef<HTMLElement>(null), compu = useRef<HTMLVideoElement>(null), celu = useRef<HTMLVideoElement>(null);
  const p = DESTACADOS[tipo][n];
  const [sonido, setSonido] = useState(false);

  const equipos = useRef<HTMLDivElement>(null), dentro = useRef(false);

  // Los videos se cargan un poco antes, pero arrancan (desde el principio) recién al entrar a la sección.
  useEffect(() => {
    const carga = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setCerca(true); carga.disconnect(); } }, { rootMargin: "700px 0px" });
    carga.observe(zona.current!);
    const entrada = new IntersectionObserver(([e]) => {
      const vs = [compu.current, celu.current];
      if (e.intersectionRatio >= 0.35 && !dentro.current) {
        dentro.current = true;
        setCerca(true);
        vs.forEach((v) => { if (v) { v.currentTime = 0; v.play().catch(() => {}); } });
      } else if (!e.isIntersecting && dentro.current) {
        dentro.current = false;
        vs.forEach((v) => v?.pause());
      }
    }, { threshold: [0, 0.35] });
    entrada.observe(equipos.current!);
    return () => { carga.disconnect(); entrada.disconnect(); };
  }, []);

  // El celular sigue el reloj de la compu, para que los dos recorridos vayan siempre a la par.
  useEffect(() => {
    if (!cerca) return;
    const a = compu.current, b = celu.current;
    if (!a || !b) return;
    let raf = 0;
    const seguir = () => {
      if (b.readyState > 1 && a.readyState > 1) {
        const dif = a.currentTime - b.currentTime;
        if (Math.abs(dif) > 0.35) b.currentTime = a.currentTime;
        else b.playbackRate = Math.abs(dif) > 0.04 ? 1 + Math.max(-0.15, Math.min(0.15, dif)) : 1;
        if (!a.paused && b.paused) b.play().catch(() => {});
      }
      raf = requestAnimationFrame(seguir);
    };
    // Los recorridos con audio suenan al elegirlos; si el navegador no lo permite, siguen en silencio.
    a.muted = !p.sonido;
    setSonido(!!p.sonido);
    if (dentro.current) a.play().catch((e) => { if (e.name !== "NotAllowedError") return; a.muted = true; setSonido(false); a.play().catch(() => {}); });
    if (dentro.current) b.play().catch(() => {});
    raf = requestAnimationFrame(seguir);
    return () => cancelAnimationFrame(raf);
  }, [cerca, p.slug, p.sonido]);

  const elegir = (t: "clientes" | "propios") => { setTipo(t); setN(0); };
  const media = (v: string) => ({ src: cerca ? `/recorridos/${p.slug}-${v}.mp4` : undefined, poster: `/recorridos/${p.slug}-${v}.webp`, muted: true, loop: true, playsInline: true, preload: "auto" as const });

  return (
    <section className="proyectos" ref={zona}>
      <div className="ancho proyectos__grilla">
        <h2 className="titulo sube">Elegí un proyecto.<br />Mirá cómo quedó.</h2>
        <div className="sube">
          <div className="selector" role="tablist" aria-label="Tipo de proyecto">
            <button role="tab" aria-selected={tipo === "clientes"} onClick={() => elegir("clientes")}>Clientes</button>
            <button role="tab" aria-selected={tipo === "propios"} onClick={() => elegir("propios")}>Proyectos propios</button>
          </div>
          <ul className="lista">
            {DESTACADOS[tipo].map((d, i) => (
              <li key={d.slug}>
                <button aria-pressed={i === n} onClick={(e) => { setN(i); const li = e.currentTarget.parentElement!, ul = li.parentElement!; if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: "smooth" }); }}>
                  <img src={`/recorridos/${d.slug}-mini.webp`} alt="" loading="lazy" />{d.nombre}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="escena sube" style={{ "--i": 1 } as React.CSSProperties}>
          <svg className="escena__forma" viewBox="0 0 1000 600" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
            <path fill="#dfe8f2" d="M118 58Q132 34 160 34H420L160 566H34Q-12 566 8 526Z" />
            <path fill="#0b57d9" d="M292 34Q310 0 348 0H1400V600H110Q46 600 74 544Z" />
            <path fill="#0849ba" d="M1400 0V600H640L934 0Z" />
            <path fill="#001435" d="M1400 330V600H860L972 372Q992 330 1040 330Z" />
          </svg>
          <div className="equipos" ref={equipos}>
            <div className="compu">
              <div className="compu__tapa"><div className="compu__pantalla"><video key={p.slug} ref={compu} {...media("compu")} aria-label={`Recorrido por la web de ${p.nombre} en computadora`} /></div></div>
              <div className="compu__base" />
            </div>
            <div className="celu"><div className="celu__pantalla"><video key={p.slug} ref={celu} {...media("celu")} aria-label={`Recorrido por la web de ${p.nombre} en celular`} /></div></div>
          </div>
        </div>
        <div className="proyectos__pie">
          {p.sonido && (
            <button className="sonido" aria-pressed={sonido} onClick={() => { const a = compu.current!; a.muted = !a.muted; setSonido(!a.muted); a.play().catch(() => {}); }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path fill="currentColor" d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" />{sonido ? <path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11" /> : <path d="m16 9.500 5 5m0-5-5 5" />}</svg>
              {sonido ? "Silenciar" : "Activar sonido"}
            </button>
          )}
          <Boton to="/portafolio">Ver portafolio completo</Boton>
          {p.web && <a className="visitar" href={p.web} target="_blank" rel="noreferrer">Entrar a la web de {p.nombre}</a>}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 · Cómo trabajo ---------- */
function Pasos() {
  const caja = useRef<HTMLElement>(null), pista = useRef<HTMLDivElement>(null), zona = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const [alto, setAlto] = useState<number>();

  // En compu, al bajar, las tarjetas corren hacia la izquierda hasta mostrar la última.
  useEffect(() => {
    const total = PASOS.length - 1;
    let sobra = 0;
    const mover = () => {
      const celu = window.innerWidth < 900;
      const z = zona.current!, t = pista.current!;
      const f = celu
        ? z.scrollLeft / Math.max(1, z.scrollWidth - z.clientWidth)
        : Math.min(1, Math.max(0, -caja.current!.getBoundingClientRect().top / Math.max(1, caja.current!.offsetHeight - window.innerHeight)));
      if (!celu) t.style.transform = `translate3d(${-f * sobra}px,0,0)`;
      t.style.setProperty("--avance", `${f}`);
      setActivo(Math.round(f * total));
    };
    const medir = () => {
      sobra = Math.max(0, pista.current!.scrollWidth - document.documentElement.clientWidth);
      setAlto(window.innerWidth < 900 ? undefined : window.innerHeight + Math.max(sobra, 500) * 1.15);
      requestAnimationFrame(mover);
    };
    medir();
    document.fonts?.ready.then(medir);
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", mover, { passive: true });
    zona.current!.addEventListener("scroll", mover, { passive: true });
    return () => { window.removeEventListener("resize", medir); window.removeEventListener("scroll", mover); };
  }, []);

  return (
    <section className="pasos" ref={caja} style={{ height: alto }}>
      <div className="pasos__fijo">
        <div className="pasos__cabeza ancho">
          <h2 className="titulo">Cómo trabajo</h2>
          <p className="bajada">De la primera llamada a la entrega final.</p>
        </div>
        <Carrusel fila={zona} tarjeta=".paso">
        <div className="pasos__zona" ref={zona}>
          <div className="pasos__pista" ref={pista}>
            <div className="pasos__linea"><i /></div>
            {PASOS.map((p, i) => (
              <article key={p.titulo} className={`paso${i === activo ? " activo" : ""}${i <= activo ? " hecho" : ""}`}>
                <img className="paso__icono" src={`/rediseno/paso-${i + 1}.webp`} alt="" />
                <div className="paso__caja">
                  <div className="paso__num">0{i + 1}</div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        </Carrusel>
      </div>
    </section>
  );
}

/* ---------- 5 · Llamado final ---------- */
/** En el orden en que aparecen. Amira va primero porque tapa el borde interno de las otras cuatro. */
const WEBS_CIERRE = ["amira", "vanguardia", "pg", "coca", "vw"];

function Cierre() {
  return (
    <section className="cierre">
      <svg className="cierre__forma" viewBox="0 0 860 780" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#0b57d9" d="M330 0H860V780H60Q-20 780 20 700Z" />
        <path fill="#0849ba" d="M860 300V780H470Z" />
      </svg>
      <div className="ancho cierre__grilla">
        <div className="cierre__texto">
          <h2 className="sube"><span className="uno">Llevemos tu marca</span><span className="dos">más allá.</span></h2>
          <p className="sube" style={{ "--i": 4 } as React.CSSProperties}>Contame qué tenés en mente. Te digo qué web te conviene y te muestro un boceto antes de que inviertas un solo peso.</p>
          <div className="sube" style={{ "--i": 8 } as React.CSSProperties}><Boton href={LLAMADA} tipo="blanco">Quiero mi página</Boton></div>
        </div>
        <div className="cierre__webs sube" role="img" aria-label="Webs diseñadas por NucleoWeb: Amira POS, Vanguardia, PG Perfumes, Coca-Cola y Volkswagen">
          {WEBS_CIERRE.map((w, i) => <img key={w} className={`cierre__web cierre__web--${w}`} style={{ "--n": i } as React.CSSProperties} src={`/rediseno/cierre-${w}.webp`} alt="" width={1450} height={948} />)}
        </div>
      </div>
    </section>
  );
}

export default function Inicio() {
  useAparicion();
  return <><Hero /><Testimonios /><Proyectos /><Pasos /><Cierre /></>;
}
