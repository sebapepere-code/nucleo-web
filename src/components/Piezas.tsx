import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";

export const LLAMADA = "https://wa.link/z137l0";
export const INSTAGRAM = "https://www.instagram.com/joelwebs_uy/";

export const Flecha = ({ diagonal = false, size = 20 }: { diagonal?: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {diagonal ? <path d="M7 17 17 7M8.5 7H17v8.5" /> : <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />}
  </svg>
);

export const Play = () => (
  <span className="play" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.6v14.800a1.300 1.300 0 0 0 2 1.100l11.600-7.400a1.300 1.300 0 0 0 0-2.200L9 3.500a1.300 1.300 0 0 0-2 1.100z" /></svg>
  </span>
);

/** Botón de la marca. Con `to` navega dentro de la web; con `href` abre afuera. */
export function Boton({ to, href, tipo = "", flecha = true, children }: { to?: string; href?: string; tipo?: "" | "blanco" | "linea"; flecha?: boolean; children: ReactNode }) {
  const clase = `btn${tipo ? ` btn--${tipo}` : ""}${flecha || tipo === "linea" ? "" : " btn--liso"}`;
  const interior = tipo === "linea" ? <><Contorno />{children}</> : <>{children}{flecha && <span className="flecha"><Flecha /></span>}</>;
  return to ? <Link to={to} className={clase}>{interior}</Link> : <a href={href} target="_blank" rel="noreferrer" className={clase}>{interior}</a>;
}

/** Contorno abierto con dos nodos, como los circuitos del logo. Se dibuja al tamaño real del botón. */
function Contorno() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current!;
    const dibujar = () => {
      const { offsetWidth: w, offsetHeight: h } = svg.parentElement!;
      const r = h / 2 - 1.5, a = 1.5, b = h - 1.5, x = Math.round(w * 0.9), y = Math.round(w * 0.1);
      const [p1, p2] = svg.querySelectorAll("path"), [c1, c2] = svg.querySelectorAll("circle");
      p1.setAttribute("d", `M${x - 6} ${a}H${r + a}A${r} ${r} 0 0 0 ${r * 0.62} ${b - r * 0.14}`);
      p2.setAttribute("d", `M${y + 6} ${b}H${w - r - a}A${r} ${r} 0 0 0 ${w - r * 0.62} ${a + r * 0.14}`);
      c1.setAttribute("cx", `${x}`); c1.setAttribute("cy", `${a}`);
      c2.setAttribute("cx", `${y}`); c2.setAttribute("cy", `${b}`);
    };
    dibujar();
    const ro = new ResizeObserver(dibujar);
    ro.observe(svg.parentElement!);
    return () => ro.disconnect();
  }, []);
  return <svg ref={ref} aria-hidden="true"><path /><path /><circle r="5" /><circle r="5" /></svg>;
}

/** Marca como «visto» cada elemento .sube al entrar en pantalla, y cada .aparece cuando ya se ve casi la mitad. */
export function useAparicion(dep?: unknown) {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { threshold: 0.12 });
    const medio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); medio.unobserve(e.target); } }), { threshold: 0.45 });
    document.querySelectorAll(".sube:not(.visto)").forEach((el) => io.observe(el));
    document.querySelectorAll(".aparece:not(.visto)").forEach((el) => medio.observe(el));
    return () => { io.disconnect(); medio.disconnect(); };
  }, [dep]);
}
