import { useEffect, useRef, useState } from 'react';
import { useSesion } from '../context/Sesion.jsx';
import { cargarGoogle } from '../lib/google.js';
import { api } from '../services/api.js';

/** Botón oficial de Google. Aparece solo si el servidor tiene configurado el ID de cliente. */
export default function EntrarConGoogle({ alFallar, nota }) {
  const { entrarConGoogle } = useSesion();
  const caja = useRef(null);
  const alRecibir = useRef(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    alRecibir.current = ({ credential }) => { alFallar(null); entrarConGoogle(credential).catch(alFallar); };
  });

  useEffect(() => {
    let vigente = true;
    (async () => {
      const { cliente, nonce } = await api.google();
      if (!cliente) return;
      const google = await cargarGoogle();
      if (!vigente) return;
      google.initialize({ client_id: cliente, nonce, callback: (r) => alRecibir.current(r), ux_mode: 'popup' });
      caja.current.replaceChildren();
      const ancho = Math.min(400, Math.max(200, caja.current.closest('.pergamino').querySelector('form').clientWidth));
      google.renderButton(caja.current, { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center', locale: 'es', width: ancho });
      setListo(true);
    })().catch((e) => console.warn(e.message));
    return () => { vigente = false; };
  }, []);

  return (
    <div className="acceso-google" hidden={!listo}>
      <p className="acceso-o">o</p>
      <div ref={caja} className="acceso-google-boton" />
      {nota && <p className="acceso-nota">{nota}</p>}
    </div>
  );
}
