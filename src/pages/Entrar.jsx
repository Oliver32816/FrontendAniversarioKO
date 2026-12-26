import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Acceso from '../components/Acceso.jsx';
import Campo from '../components/Campo.jsx';
import EntrarConGoogle from '../components/EntrarConGoogle.jsx';
import { useSesion } from '../context/Sesion.jsx';
import { useEspera } from '../hooks/useEspera.js';

// Avisos con los que el servidor regresa a la persona después de pasar por Google
const AVISOS = {
  'google-sin-invitacion': 'Ese correo de Google todavía no tiene invitación. Pídesela al capitán.',
  'google-cancelado': 'No terminaste con Google. Cuando quieras, lo intentamos otra vez.',
  'google-vencido': 'Esa entrada con Google ya venció. Inténtalo de nuevo.',
  'google-espera': 'Demasiados intentos con Google. Espera unos 15 minutos.',
  'google-fallo': 'Google no respondió bien. Prueba de nuevo o usa tu contraseña.',
  'google-apagado': 'La entrada con Google todavía no está lista. Usa tu contraseña.',
};

const minutos = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Entrar() {
  const { entrar } = useSesion();
  const [datos, setDatos] = useState({ correo: '', clave: '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [restan, esperar] = useEspera();
  const [direccion, setDireccion] = useSearchParams();
  const aviso = AVISOS[direccion.get('aviso')];
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    setDireccion({}, { replace: true });
    try {
      await entrar(datos);
    } catch (fallo) {
      setError(fallo);
      if (fallo.espera) esperar(fallo.espera);
      setEnviando(false);
    }
  }

  const mensaje = restan ? `Demasiados intentos. Podrás probar de nuevo en ${minutos(restan)}.` : error?.message ?? aviso ?? 'Dime quién eres y te dejo subir a bordo.';

  return (
    <Acceso titulo="¡Alto ahí, navegante!" mensaje={mensaje} animo={error || aviso ? 'triste' : 'saludo'}>
      <h2>Subir a bordo</h2>
      <form onSubmit={enviar} noValidate>
        <Campo etiqueta="Correo" name="correo" tipo="email" autoComplete="username" inputMode="email" value={datos.correo} onChange={cambiar} error={error?.campos?.correo} />
        <Campo etiqueta="Contraseña" name="clave" tipo="password" autoComplete="current-password" value={datos.clave} onChange={cambiar} error={error?.campos?.clave} />
        <button type="submit" className="boton boton-ancho" disabled={enviando || restan > 0}>{enviando ? 'Subiendo…' : 'Entrar'}</button>
      </form>
      <EntrarConGoogle />
      <p className="acceso-otro">¿Te invitaron? <Link to="/registro">Únete a la tripulación</Link></p>
    </Acceso>
  );
}
