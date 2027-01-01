import { Boton } from "@/components/Piezas";

export default function NotFound() {
  return (
    <section style={{ textAlign: "center", padding: "170px 0 120px" }}>
      <div className="ancho">
        <h1 className="titulo">Esta página no existe</h1>
        <p className="bajada" style={{ marginBottom: 28 }}>Puede que el enlace haya cambiado. Volvé al inicio y seguí desde ahí.</p>
        <Boton to="/">Ir al inicio</Boton>
      </div>
    </section>
  );
}
