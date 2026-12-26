import { useState } from 'react';
import { Link } from 'react-router-dom';
import Acceso from '../components/Acceso.jsx';
import Campo from '../components/Campo.jsx';
import EntrarConGoogle from '../components/EntrarConGoogle.jsx';
import { useSesion } from '../context/Sesion.jsx';

const enGrupos = (t) => (t.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16).match(/.{1,4}/g) ?? []).join('-');

export default function Registro() {
  const { registrar } = useSesion();
  const [datos, setDatos] = useState({ nombre: '', correo: '', clave: '', codigo: '' });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const cambiar = ({ target: { name, value } }) => setDatos({ ...datos, [name]: name === 'codigo' ? enGrupos(value) : value });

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
    <Acceso titulo="Únete a la tripulación" mensaje={error?.message ?? 'Este barco solo lleva invitados. ¿Traes tu código?'} animo={error ? 'triste' : 'saludo'}>
      <h2>Tu cuenta</h2>
      <form onSubmit={enviar} noValidate>
        <Campo etiqueta="Nombre" name="nombre" autoComplete="given-name" maxLength={60} value={datos.nombre} onChange={cambiar} error={campos.nombre} />
        <Campo etiqueta="Correo" name="correo" tipo="email" autoComplete="username" inputMode="email" value={datos.correo} onChange={cambiar} error={campos.correo} ayuda="El mismo al que llegó tu invitación." />
        <Campo etiqueta="Contraseña" name="clave" tipo="password" autoComplete="new-password" maxLength={128} value={datos.clave} onChange={cambiar} error={campos.clave} ayuda="10 caracteres o más. Una frase corta funciona muy bien." />
        <Campo etiqueta="Código de invitación" name="codigo" autoComplete="off" spellCheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" value={datos.codigo} onChange={cambiar} error={campos.codigo} />
        <button type="submit" className="boton boton-ancho" disabled={enviando}>{enviando ? 'Preparando tu camarote…' : 'Unirme'}</button>
      </form>
      <EntrarConGoogle alFallar={setError} nota="Usa el correo de tu invitación; no te pediremos el código." />
      <p className="acceso-nota">Guardamos la fecha, la hora y el tipo de dispositivo de cada entrada. Solo los ve el capitán.</p>
      <p className="acceso-otro">¿Ya tienes cuenta? <Link to="/entrar">Entrar</Link></p>
    </Acceso>
  );
}
