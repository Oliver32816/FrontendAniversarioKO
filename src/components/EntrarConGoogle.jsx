import { useEffect, useRef, useState } from 'react';
import { useSesion } from '../context/Sesion.jsx';
import { acabaDeSalir, cargarGoogle } from '../lib/google.js';
import { api } from '../services/api.js';

const PROBLEMAS = {
  apagado: 'Falta poner el ID de Google en el servidor.',
  falla: 'Google no respondió. Recarga la página o usa tu contraseña.',
};

/** Botón oficial de Google. Con `solo`, además entra sin tocar nada si la persona ya usó Google aquí. */
export default function EntrarConGoogle({ alFallar, nota, solo = false }) {
  const { entrarConGoogle } = useSesion();
  const caja = useRef(null);
  const alRecibir = useRef(null);
  const [estado, setEstado] = useState('cargando'); // cargando | listo | apagado | falla

  useEffect(() => {
    alRecibir.current = ({ credential }) => { alFallar(null); entrarConGoogle(credential).catch(alFallar); };
  });

  useEffect(() => {
    let vigente = true;
    let google;
    (async () => {
      const { cliente, nonce } = await api.google();
      if (!cliente) { if (vigente) setEstado('apagado'); return; }
      google = await cargarGoogle();
      if (!vigente) return;
      google.initialize({ client_id: cliente, nonce, callback: (r) => alRecibir.current(r), ux_mode: 'popup', auto_select: solo });
      caja.current.replaceChildren();
      const ancho = Math.min(400, Math.max(200, caja.current.closest('.pergamino').querySelector('form').clientWidth));
      google.renderButton(caja.current, { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center', locale: 'es', width: ancho });
      setEstado('listo');
      if (solo && !acabaDeSalir()) google.prompt();
    })().catch((e) => { console.warn(e.message); if (vigente) setEstado('falla'); });
    return () => { vigente = false; google?.cancel(); };
  }, [solo]);

  return (
    <div className="acceso-google">
      <p className="acceso-o">o</p>
      <div ref={caja} className="acceso-google-boton" hidden={estado !== 'listo'} />
      {estado !== 'listo' && <button type="button" className="google-espera" disabled>Continuar con Google</button>}
      {PROBLEMAS[estado] && <p className="acceso-nota" role="status">{PROBLEMAS[estado]}</p>}
      {nota && estado === 'listo' && <p className="acceso-nota">{nota}</p>}
    </div>
  );
}
