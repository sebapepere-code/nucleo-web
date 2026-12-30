import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import "@/estilos/panel.css";
import { CATEGORIAS, actualizarCatalogo, useCatalogo, websDe, type Categoria, type Guardado, type Web } from "@/data/catalogo";

async function pedir(accion: string, cuerpo?: unknown) {
  const esFoto = cuerpo instanceof Blob;
  const r = await fetch(accion ? `/api/panel?a=${accion}` : "/api/panel", cuerpo === undefined ? {} : { method: "POST", headers: { "content-type": esFoto ? "application/octet-stream" : "application/json" }, body: esFoto ? cuerpo : JSON.stringify(cuerpo) }).catch(() => null);
  if (!r) throw Object.assign(new Error("No hay conexión. Probá de nuevo."), { estado: 0 });
  const d = await r.json().catch(() => ({ error: "Algo falló. Probá de nuevo." }));
  if (!r.ok) throw Object.assign(new Error(d.error), { estado: r.status });
  return d;
}

/** Deja la captura en el formato de las tarjetas (16:9) y liviana. `alto` elige qué parte se ve si es más larga. */
async function preparar(archivo: File, alto: number) {
  const im = await createImageBitmap(archivo);
  const w = Math.min(im.width, Math.round((im.height * 16) / 9)), h = Math.round((w * 9) / 16);
  const c = document.createElement("canvas");
  c.width = Math.min(1280, w);
  c.height = Math.round((c.width * 9) / 16);
  c.getContext("2d")!.drawImage(im, (im.width - w) / 2, (im.height - h) * alto, w, h, 0, 0, c.width, c.height);
  const a = (tipo: string) => new Promise<Blob | null>((r) => c.toBlob(r, tipo, 0.88));
  const webp = await a("image/webp");
  const salida = webp?.type === "image/webp" ? webp : await a("image/jpeg");
  if (!salida) throw new Error("No pude leer esa imagen. Probá con otra captura.");
  return salida;
}

function Entrar({ listo }: { listo: () => void }) {
  const [error, setError] = useState(""), [ocupado, setOcupado] = useState(false);
  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clave = new FormData(e.currentTarget).get("clave");
    setOcupado(true); setError("");
    try { await pedir("entrar", { clave }); listo(); } catch (x) { setError((x as Error).message); setOcupado(false); }
  };
  return (
    <form className="adm-entrar" onSubmit={enviar}>
      <img src="/rediseno/logo.webp" alt="NucleoWeb" width={96} height={96} />
      <h1 className="titulo">Panel de tus webs</h1>
      <label>Contraseña<input name="clave" type="password" autoComplete="current-password" required autoFocus /></label>
      {error && <p className="adm-error" role="alert">{error}</p>}
      <button className="btn btn--liso" disabled={ocupado}>{ocupado ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}

function Editor({ web, categoria, cerrar, vencida }: { web: Web | null; categoria: Categoria; cerrar: (aviso?: string) => void; vencida: () => void }) {
  const caja = useRef<HTMLDialogElement>(null);
  const [cat, setCat] = useState(categoria);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [vista, setVista] = useState(web?.img ?? "");
  const [larga, setLarga] = useState(false), [alto, setAlto] = useState(0);
  const [error, setError] = useState(""), [ocupado, setOcupado] = useState(false), [seguro, setSeguro] = useState(false);

  useEffect(() => { const d = caja.current!; d.showModal(); return () => d.close(); }, []);
  useEffect(() => {
    if (!archivo) return;
    const u = URL.createObjectURL(archivo);
    setVista(u); setAlto(0);
    return () => URL.revokeObjectURL(u);
  }, [archivo]);
  const elegir = (f?: File | null) => { if (!f) return; if (!f.type.startsWith("image/")) return setError("Ese archivo no es una imagen."); setError(""); setArchivo(f); };
  // En la compu también se puede pegar la captura con Ctrl + V.
  useEffect(() => {
    const pegar = (e: ClipboardEvent) => { const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/")); if (f) { e.preventDefault(); elegir(f); } };
    window.addEventListener("paste", pegar);
    return () => window.removeEventListener("paste", pegar);
  }, []);

  const hacer = async (tarea: () => Promise<Guardado>, aviso: string) => {
    setOcupado(true); setError("");
    try { actualizarCatalogo(await tarea()); cerrar(aviso); } catch (x) {
      if ((x as { estado?: number }).estado === 401) return vencida();
      setError((x as Error).message); setOcupado(false);
    }
  };
  const guardar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!web && !archivo) return setError("Falta la captura de la página.");
    hacer(async () => {
      const img = archivo ? (await pedir("foto", await preparar(archivo, alto))).url : undefined;
      const datos = { titulo: f.get("titulo"), link: f.get("link"), img };
      return web ? pedir("editar", { id: web.id, ...datos }) : pedir("agregar", { categoria: cat, ...datos });
    }, web ? "Cambios guardados." : "Página agregada.");
  };

  return (
    <dialog ref={caja} className="adm-editor" aria-label={web ? `Editar ${web.titulo}` : "Agregar una página"} onCancel={(e) => { e.preventDefault(); if (!ocupado) cerrar(); }}>
      <form onSubmit={guardar}>
        <div className="adm-editor__cab">
          <h2>{web ? "Editar página" : "Agregar página"}</h2>
          <button type="button" className="adm-x" aria-label="Cerrar" disabled={ocupado} onClick={() => cerrar()}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
        <label className={`adm-foto${vista ? " con" : ""}`} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); elegir(e.dataTransfer.files[0]); }}>
          <input type="file" accept="image/*" onChange={(e) => elegir(e.target.files?.[0])} />
          {vista && <img src={vista} alt="" style={{ objectPosition: `50% ${alto * 100}%` }} onLoad={(e) => setLarga(!!archivo && e.currentTarget.naturalHeight / e.currentTarget.naturalWidth > 0.58)} />}
          <span>{vista ? "Cambiar imagen" : "Tocá para subir la captura"}</span>
        </label>
        {larga && <label className="adm-campo">Parte de la captura que se ve<input type="range" min="0" max="1" step="0.005" value={alto} onChange={(e) => setAlto(+e.target.value)} /></label>}
        {!web && (
          <fieldset className="adm-cats">
            <legend>Dónde va</legend>
            {CATEGORIAS.map((c) => <label key={c.id}><input type="radio" name="categoria" checked={cat === c.id} onChange={() => setCat(c.id)} /><span>{c.nombre}</span></label>)}
          </fieldset>
        )}
        <label className="adm-campo">Nombre<input name="titulo" defaultValue={web?.titulo} maxLength={80} required autoComplete="off" /></label>
        <label className="adm-campo">Link de la página<input name="link" defaultValue={web?.link ?? ""} inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="https://" required autoComplete="off" /></label>
        {error && <p className="adm-error" role="alert">{error}</p>}
        <div className="adm-editor__pie">
          {web?.nueva && <button type="button" className="adm-borrar" disabled={ocupado} onClick={() => (seguro ? hacer(() => pedir("eliminar", { id: web.id }), "Página eliminada.") : setSeguro(true))}>{seguro ? "Sí, eliminarla" : "Eliminar"}</button>}
          <button className="btn btn--liso" disabled={ocupado}>{ocupado ? "Guardando…" : "Guardar"}</button>
        </div>
      </form>
    </dialog>
  );
}

export default function Panel() {
  const [sesion, setSesion] = useState<"viendo" | "fuera" | "dentro">("viendo");
  const [cat, setCat] = useState<Categoria>("clientes");
  const [editando, setEditando] = useState<Web | "nueva" | null>(null);
  const [aviso, setAviso] = useState("");
  const datos = useCatalogo(), webs = websDe(datos, cat);
  const [pausa, setPausa] = useState("");

  const cargar = useCallback(async () => {
    try { actualizarCatalogo(await pedir("")); setPausa(""); setSesion("dentro"); } catch (x) {
      // 503: la contraseña está bien, pero el almacenamiento está pausado. Se entra igual y se avisa.
      const e = x as Error & { estado?: number };
      if (e.estado === 503) { setPausa(e.message); setSesion("dentro"); } else setSesion("fuera");
    }
  }, []);
  useEffect(() => {
    document.title = "Panel · NucleoWeb";
    cargar();
  }, [cargar]);
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 3500);
    return () => clearTimeout(t);
  }, [aviso]);

  if (sesion === "viendo") return <div className="adm" />;
  if (sesion === "fuera") return <div className="adm"><Entrar listo={cargar} /></div>;
  return (
    <div className="adm">
      <header className="adm-cab">
        <img src="/rediseno/logo.webp" alt="" width={48} height={48} />
        <b>Panel</b>
        <a href="/portafolio" target="_blank" rel="noreferrer">Ver la web</a>
        <button onClick={async () => { await pedir("salir", {}).catch(() => {}); setSesion("fuera"); }}>Salir</button>
      </header>
      <div className="adm-hoja">
        {pausa && <p className="adm-error" role="alert" style={{ marginBottom: 20 }}>{pausa}</p>}
        <div className="adm-barra">
          <div className="selector" role="tablist" aria-label="Catálogos">
            {CATEGORIAS.map((c) => <button key={c.id} role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)}>{c.nombre}</button>)}
          </div>
          <button className="btn btn--liso" onClick={() => setEditando("nueva")}>Agregar página</button>
        </div>
        <div className="adm-lista">
          {webs.map((w) => (
            <button key={w.id} className="adm-web" onClick={() => setEditando(w)}>
              <img src={w.img} alt="" width={960} height={540} loading="lazy" />
              <b>{w.titulo}</b>
              <span>{w.link?.replace(/^https?:\/\/(www\.)?|\/$/g, "") ?? "Sin link"}</span>
              <i>Editar</i>
            </button>
          ))}
        </div>
      </div>
      {editando && <Editor web={editando === "nueva" ? null : editando} categoria={cat} vencida={() => { setEditando(null); setSesion("fuera"); }} cerrar={(a) => { setEditando(null); if (a) setAviso(a); }} />}
      <p className={`adm-aviso${aviso ? " visible" : ""}`} role="status">{aviso}</p>
    </div>
  );
}
