import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Boton, LLAMADA } from "./Piezas";

const LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/portafolio", label: "Portafolio" },
  { to: "/sobre", label: "Sobre el negocio" },
];

export function Marca() {
  return (
    <Link to="/" className="marca">
      <img src="/rediseno/logo.webp" alt="" width={54} height={54} />
      NucleoWeb
    </Link>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLElement>(null);
  const [linea, setLinea] = useState<{ d: string; x: number; y: number } | null>(null);
  const activa = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  useEffect(() => setAbierto(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [abierto]);

  // La línea celeste corre por el borde de abajo, sube a 45° y subraya la página activa.
  useEffect(() => {
    const medir = () => {
      const el = barra.current, a = el?.querySelector<HTMLElement>(".barra__links a.activa");
      if (!el || !a || !a.offsetWidth) return setLinea(null);
      const r = el.getBoundingClientRect(), b = a.getBoundingClientRect();
      const h = r.height, y = Math.round(b.bottom - r.top) + 1, x1 = Math.round(b.left - r.left) - 4, x2 = Math.round(b.right - r.left) + 8;
      const sube = h - 5 - y;
      setLinea({ d: `M92 ${h - 5}L${x1 - sube} ${h - 5}L${x1} ${y}L${x2} ${y}`, x: x2, y });
    };
    medir();
    document.fonts?.ready.then(medir);
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [pathname]);

  // En celular, el menú se abre con un círculo que crece desde el punto exacto donde se tocó la barra.
  const alternar = (e: React.MouseEvent) => {
    if (!abierto) {
      const r = (e.target as Element).closest("button")?.getBoundingClientRect(), el = panel.current!;
      const [x, y] = e.clientX || e.clientY || !r ? [e.clientX, e.clientY] : [r.left + r.width / 2, r.top + r.height / 2];
      // Primero se ubica el círculo cerrado en el punto (sin animar) y recién después crece.
      el.classList.add("quieto");
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      void el.offsetWidth;
      getComputedStyle(el.firstElementChild!).clipPath;
      el.classList.remove("quieto");
    }
    setAbierto(!abierto);
  };
  const tocarBarra = (e: React.MouseEvent) => {
    if (window.innerWidth < 900 && !(e.target as Element).closest("a")) alternar(e);
  };

  return (
    <>
      <header className="barra" ref={barra} onClick={tocarBarra}>
        {linea && (
          <svg className="barra__antena" aria-hidden="true">
            <path d={linea.d} style={{ d: `path("${linea.d}")` } as React.CSSProperties} />
            <circle cx={linea.x} cy={linea.y} r="4" />
          </svg>
        )}
        <Marca />
        <nav className="barra__links" aria-label="Principal">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={activa(l.to) ? "activa" : ""} aria-current={activa(l.to) ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
        <Boton href={LLAMADA} flecha={false}>Agendá una llamada</Boton>
        <button className="barra__menu" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto}><i /><i /></button>
      </header>
      <div className={`panel${abierto ? " abierto" : ""}`} ref={panel}>
        <div className="panel__fondo">
          {LINKS.map((l) => <Link key={l.to} to={l.to} className={activa(l.to) ? "activa" : ""} onClick={() => setAbierto(false)}>{l.label}</Link>)}
          <Boton href={LLAMADA}>Agendá una llamada</Boton>
        </div>
      </div>
    </>
  );
}
