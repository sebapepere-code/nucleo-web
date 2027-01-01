import { useSyncExternalStore } from "react";
import { PROJECTS, PROPUESTAS, propuestaPortada, type Project } from "@/data/portafolio";

export type Categoria = "clientes" | "proyectos-propios" | "propuestas";
export const CATEGORIAS: { id: Categoria; nombre: string }[] = [
  { id: "clientes", nombre: "Clientes" },
  { id: "proyectos-propios", nombre: "Proyectos propios" },
  { id: "propuestas", nombre: "Propuestas" },
];

/** Una web de cualquiera de los tres catálogos. `ficha` = dirección de su página dentro del portafolio. */
export interface Web { id: string; titulo: string; img: string; link: string | null; nueva?: boolean; rubro?: string; ficha?: string; base?: Project }
interface Editable { titulo?: string; img?: string; link?: string }
export interface Guardado { version: number; cambios: Record<string, Editable>; nuevos: Record<Categoria, (Required<Editable> & { id: string })[]> }

const VACIO: Guardado = { version: 0, cambios: {}, nuevos: { clientes: [], "proyectos-propios": [], propuestas: [] } };
const COPIA = "nw-catalogo";

/** Webs que vienen con la página. El panel no las toca: guarda aparte lo que cambia. */
const deProyecto = (c: Categoria) => (p: Project): Web => ({ id: `${c}/${p.img.split("/").pop()!.replace(/\.\w+$/, "")}`, titulo: p.title, img: p.img, link: p.link, base: p });
const BASE: Record<Categoria, Web[]> = {
  clientes: PROJECTS.clientes.filter((p) => !p.oculto).map(deProyecto("clientes")).map((w) => ({ ...w, ficha: w.id })),
  "proyectos-propios": PROJECTS["proyectos-propios"].filter((p) => !p.oculto).map(deProyecto("proyectos-propios")),
  propuestas: PROPUESTAS.map((p) => ({ id: `propuestas/${p.slug}`, titulo: p.nombre, img: propuestaPortada(p.slug), link: p.web, rubro: p.rubro, ficha: p.directa ? undefined : `propuestas/${p.slug}` })),
};

let actual: Guardado = VACIO;
try { actual = { ...VACIO, ...JSON.parse(localStorage.getItem(COPIA) || "{}") }; } catch { /* sin copia guardada */ }
const oyentes = new Set<() => void>();
let pedido = false;

export function actualizarCatalogo(d: Guardado) {
  if (JSON.stringify(d) === JSON.stringify(actual)) return;
  actual = d;
  try { localStorage.setItem(COPIA, JSON.stringify(d)); } catch { /* sin espacio: no pasa nada */ }
  oyentes.forEach((f) => f());
}
function suscribir(f: () => void) {
  oyentes.add(f);
  if (!pedido) {
    pedido = true;
    // Si el servidor no responde, quedan las webs que vienen con la página.
    fetch("/api/catalogo").then((r) => (r.ok ? r.json() : null)).then((d) => d?.nuevos && actualizarCatalogo(d)).catch(() => {});
  }
  return () => { oyentes.delete(f); };
}

export const websDe = (d: Guardado, c: Categoria): Web[] => [
  ...(d.nuevos[c] ?? []).map((w) => ({ ...w, nueva: true })),
  ...BASE[c].map((w) => ({ ...w, ...d.cambios[w.id] })),
];
export const useCatalogo = () => useSyncExternalStore(suscribir, () => actual);
export const useWebs = (c: Categoria) => websDe(useCatalogo(), c);
