import { useEffect, useState } from 'react';
import { api } from '../services/api.js';

/** Página provisional: confirma que el frontend y el backend se comunican. */
export default function Inicio() {
  const [estado, setEstado] = useState('Buscando el barco…');

  useEffect(() => {
    let vigente = true;
    api.salud()
      .then(() => vigente && setEstado('¡Barco y puerto conectados!'))
      .catch((e) => vigente && setEstado(e.message));
    return () => { vigente = false; };
  }, []);

  return (
    <main className="inicio">
      <h1>AniversarioKO</h1>
      <p role="status">{estado}</p>
    </main>
  );
}
