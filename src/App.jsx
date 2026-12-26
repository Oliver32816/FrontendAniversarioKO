import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Aviso from './components/Aviso.jsx';
import { useSesion } from './context/Sesion.jsx';
import Entrar from './pages/Entrar.jsx';
import Registro from './pages/Registro.jsx';

// Cada pantalla se descarga solo cuando hace falta
const Cofre = lazy(() => import('./pages/Cofre.jsx'));
const Historia = lazy(() => import('./pages/Historia.jsx'));
const Carta = lazy(() => import('./pages/Carta.jsx'));
const Bitacora = lazy(() => import('./pages/Bitacora.jsx'));

/** Comodidad para navegar. La protección real está en la API, que revisa sesión y rol en cada petición. */
function Privada({ children, soloAdmin = false }) {
  const { usuario } = useSesion();
  if (!usuario) return <Navigate to="/entrar" replace />;
  if (soloAdmin && usuario.rol === 'usuario') return <Navigate to="/" replace />;
  return children;
}

function Publica({ children }) {
  const { usuario } = useSesion();
  return usuario ? <Navigate to="/" replace /> : children;
}

export default function App() {
  const { estado, revisar } = useSesion();
  if (estado === 'cargando') return <Aviso texto="Izando las velas…" />;
  if (estado === 'error') return <Aviso texto="No encontramos el puerto. Revisa tu conexión." alReintentar={revisar} />;

  return (
    <Suspense fallback={<Aviso texto="Izando las velas…" />}>
      <Routes>
        <Route path="/entrar" element={<Publica><Entrar /></Publica>} />
        <Route path="/registro" element={<Publica><Registro /></Publica>} />
        <Route path="/" element={<Privada><Cofre /></Privada>} />
        <Route path="/historia" element={<Privada><Historia /></Privada>} />
        <Route path="/carta" element={<Privada><Carta /></Privada>} />
        <Route path="/bitacora" element={<Privada soloAdmin><Bitacora /></Privada>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
