import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Inicio from "@/pages/Inicio";
import Sobre from "@/pages/Sobre";
import Portafolio, { CategoriaPortafolio, ProyectoIndividual } from "@/pages/Portafolio";
import { CATEGORIAS_ANTERIORES } from "@/data/portafolio";
// Planes ocultos de la web pública. Para restaurarlos, ver src/pages/planes/README.md
// import PlanProfesional from "@/pages/planes/PlanProfesional";
// import PlanPro from "@/pages/planes/PlanPro";
import NotFound from "@/pages/not-found";

// Panel privado para editar los catálogos: se carga solo al entrar a /panel.
const Panel = lazy(() => import("@/pages/Panel"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function CategoriaWrapper() {
  const { categoria } = useParams<{ categoria: string }>();
  const nueva = categoria ? CATEGORIAS_ANTERIORES[categoria] : undefined;
  if (nueva !== undefined) return <Navigate to={nueva ? `/portafolio/${nueva}` : "/portafolio"} replace />;
  return <CategoriaPortafolio categoria={categoria ?? ""} />;
}

function ProyectoWrapper() {
  const { categoria, proyecto } = useParams<{ categoria: string; proyecto: string }>();
  return <ProyectoIndividual categoria={categoria ?? ""} proyecto={proyecto ?? ""} />;
}

function AppRoutes() {
  if (useLocation().pathname.replace(/\/$/, "") === "/panel") return <Suspense><Panel /></Suspense>;
  return (
    <div className="pagina">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/portafolio" element={<Portafolio />} />
          <Route path="/portafolio/:categoria" element={<CategoriaWrapper />} />
          <Route path="/portafolio/:categoria/:proyecto" element={<ProyectoWrapper />} />
          {/* Planes ocultos de la web pública. Para restaurarlos, ver src/pages/planes/README.md */}
          {/* <Route path="/planes/profesional" element={<PlanProfesional />} /> */}
          {/* <Route path="/planes/pro" element={<PlanPro />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
  return (
    <BrowserRouter basename={base}>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
