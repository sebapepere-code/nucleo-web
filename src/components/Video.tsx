import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Testimonio } from "@/data/inicio";

export const Play = () => (
  <span className="play" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.6v14.800a1.300 1.300 0 0 0 2 1.100l11.600-7.400a1.300 1.300 0 0 0 0-2.200L9 3.500a1.300 1.300 0 0 0-2 1.100z" /></svg>
  </span>
);

/**
 * Arranca un video con un solo toque. Hay que llamarla dentro del mismo toque: los celulares
 * (y los navegadores de Instagram y TikTok) no dejan arrancar con sonido un video que aparece después.
 * Si igual lo bloquean, arranca en silencio. Devuelve si quedó sin sonido.
 */
async function reproducir(v: HTMLVideoElement): Promise<boolean> {
  try {
    await v.play();
  } catch (e) {
    if ((e as DOMException).name !== "NotAllowedError") return false;
    v.muted = true;
    await v.play().catch(() => {});
    return !v.paused;
  }
  return false;
}

const Sonido = ({ activar }: { activar: () => void }) => <button className="video__sonido" onClick={activar}>Activar sonido</button>;

/** Video con portada propia. El video ya está en la página, así un solo toque alcanza. */
export function VideoConTapa({ src, tapa, alt, etiqueta, className }: { src: string; tapa: string; alt: string; etiqueta: string; className: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [viendo, setViendo] = useState(false), [cargando, setCargando] = useState(false), [mudo, setMudo] = useState(false);
  const empezar = () => {
    setViendo(true);
    setCargando(true);
    reproducir(video.current!).then(setMudo);
    video.current!.focus({ preventScroll: true });
  };
  return (
    <div className={`${className} video${viendo ? " video--viendo" : ""}`}>
      <video ref={video} src={src} poster={tapa} preload="metadata" controls={viendo} playsInline tabIndex={viendo ? 0 : -1}
        onPlaying={() => setCargando(false)} onWaiting={() => setCargando(true)} onPause={() => setCargando(false)} onError={() => setCargando(false)} />
      {!viendo && <button className="video__tapa" aria-label={etiqueta} onClick={empezar}><img src={tapa} alt={alt} width={1600} height={900} /><Play /></button>}
      {cargando && <span className="video__carga" role="status" aria-label="Cargando el video" />}
      {mudo && <Sonido activar={() => { video.current!.muted = false; setMudo(false); }} />}
    </div>
  );
}

/** Abre un testimonio y lo arranca en el mismo toque. */
export function useTestimonio() {
  const [abierto, setAbierto] = useState<Testimonio | null>(null);
  const abrir = useCallback((t: Testimonio) => {
    flushSync(() => setAbierto(t));
    document.querySelector<HTMLVideoElement>(".visor video")?.dispatchEvent(new Event("arrancar"));
  }, []);
  const cerrar = useCallback(() => setAbierto(null), []);
  return { abierto, abrir, cerrar };
}

/** El testimonio se abre completo, en vertical, para no cortar la imagen ni los subtítulos. */
export function VerTestimonio({ t, cerrar }: { t: Testimonio; cerrar: () => void }) {
  const caja = useRef<HTMLDialogElement>(null), video = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(false);
  useLayoutEffect(() => {
    const d = caja.current!, v = video.current!;
    const arrancar = () => { reproducir(v).then(setMudo); };
    d.showModal();
    v.addEventListener("arrancar", arrancar);
    return () => { v.removeEventListener("arrancar", arrancar); v.pause(); d.close(); };
  }, []);
  return (
    <dialog ref={caja} className="visor" aria-label={`Testimonio de ${t.nombre}`} onCancel={cerrar} onClick={(e) => e.target === e.currentTarget && cerrar()}>
      <div className="visor__caja">
        <video ref={video} src={t.video} poster={t.portada} controls playsInline />
        {mudo && <Sonido activar={() => { video.current!.muted = false; setMudo(false); }} />}
        <button className="visor__cerrar" aria-label="Cerrar" onClick={cerrar}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      </div>
    </dialog>
  );
}
