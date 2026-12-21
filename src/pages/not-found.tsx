import { Boton } from "@/components/Piezas";

export default function NotFound() {
  return (
    <section className="listado" style={{ textAlign: "center" }}>
      <div className="ancho">
        <h1 className="titulo">Esta página no existe</h1>
        <p className="bajada" style={{ marginBottom: 28 }}>Puede que el enlace haya cambiado. Volvé al inicio y seguí desde ahí.</p>
        <Boton to="/">Ir al inicio</Boton>
      </div>
    </section>
  );
}
