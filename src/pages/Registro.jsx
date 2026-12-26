import { useState } from 'react';
import { Link } from 'react-router-dom';
import Acceso from '../components/Acceso.jsx';
import Campo from '../components/Campo.jsx';
import EntrarConGoogle from '../components/EntrarConGoogle.jsx';
import { useSesion } from '../context/Sesion.jsx';

export default function Registro() {
  const { registrar } = useSesion();
  const [datos, setDatos] = useState({ nombre: '', correo: '', clave: '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      await registrar(datos);
    } catch (fallo) {
      setError(fallo);
      setEnviando(false);
    }
  }

  const campos = error?.campos ?? {};

  return (
    <Acceso titulo="Únete a la tripulación" mensaje={error?.message ?? 'Dime cómo te llamas y te preparo un camarote.'} animo={error ? 'triste' : 'saludo'}>
      <h2>Tu cuenta</h2>
      <form onSubmit={enviar} noValidate>
        <Campo etiqueta="Nombre" name="nombre" autoComplete="given-name" maxLength={60} value={datos.nombre} onChange={cambiar} error={campos.nombre} />
        <Campo etiqueta="Correo" name="correo" tipo="email" autoComplete="username" inputMode="email" value={datos.correo} onChange={cambiar} error={campos.correo} />
        <Campo etiqueta="Contraseña" name="clave" tipo="password" autoComplete="new-password" maxLength={128} value={datos.clave} onChange={cambiar} error={campos.clave} ayuda="10 caracteres o más. Una frase corta funciona muy bien." />
        <button type="submit" className="boton boton-ancho" disabled={enviando}>{enviando ? 'Preparando tu camarote…' : 'Unirme'}</button>
      </form>
      <EntrarConGoogle alFallar={setError} />
      <p className="acceso-nota">Guardamos la fecha, la hora y el tipo de dispositivo de cada entrada. Solo los ven el capitán y a quien él autorice.</p>
      <p className="acceso-otro">¿Ya tienes cuenta? <Link to="/entrar">Entrar</Link></p>
    </Acceso>
  );
}
