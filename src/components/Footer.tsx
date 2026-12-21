import { Link } from "react-router-dom";
import { Marca } from "./Navbar";
import { INSTAGRAM, LLAMADA } from "./Piezas";

export default function Footer() {
  return (
    <footer className="pie">
      <div className="ancho">
        <div className="pie__fila">
          <div className="pie__marca">
            <Marca />
            <p>Diseños extraordinarios. Webs que convierten.</p>
          </div>
          <nav aria-label="Páginas">
            <h3>Páginas</h3>
            <Link to="/">Inicio</Link>
            <Link to="/portafolio">Portafolio</Link>
            <Link to="/sobre">Sobre el negocio</Link>
          </nav>
          <nav aria-label="Contacto">
            <h3>Contacto</h3>
            <a href={LLAMADA} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="mailto:nucleoweb1@gmail.com">nucleoweb1@gmail.com</a>
          </nav>
          <nav aria-label="Redes">
            <h3>Redes</h3>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://tiktok.com/@nucleoweb" target="_blank" rel="noreferrer">TikTok</a>
          </nav>
        </div>
        <p className="pie__legal">© 2026 NucleoWeb. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
