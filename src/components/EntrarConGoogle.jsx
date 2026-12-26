import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

/** Aparece solo si el servidor tiene Google configurado. Es un enlace: Google abre su propia página. */
export default function EntrarConGoogle({ nota }) {
  const [disponible, setDisponible] = useState(false);

  useEffect(() => {
    let vigente = true;
    api.opciones().then((o) => vigente && setDisponible(o.google)).catch(() => {});
    return () => { vigente = false; };
  }, []);

  if (!disponible) return null;
  return (
    <div className="acceso-google">
      <p className="acceso-o">o</p>
      <a className="boton boton-ancho boton-google" href="/api/auth/google">Continuar con Google</a>
      {nota && <p className="acceso-nota">{nota}</p>}
    </div>
  );
}
