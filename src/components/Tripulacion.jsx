import { useCallback, useEffect, useState } from 'react';
import { fechaLegible } from '../lib/tiempo.js';
import { api } from '../services/api.js';
import Campo from './Campo.jsx';
import Dialogo from './Dialogo.jsx';

const ROLES = { usuario: 'Usuario', admin: 'Admin', superusuario: 'Superusuario' };
const OPCIONES = [
  ['usuario', 'Usuario', 'Entra al cofre. No ve la bitácora.'],
  ['admin', 'Admin', 'También consulta la bitácora, sin poder cambiar nada.'],
];

function Editar({ cuenta, ...resto }) {
  const [datos, setDatos] = useState({ nombre: cuenta.nombre, correo: cuenta.correo });
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });
  return (
    <Dialogo titulo="Editar cuenta" boton="Guardar" alEnviar={() => resto.hacer(() => api.editarUsuario(cuenta.id, datos))} alCerrar={resto.alCerrar}>
      {(campos) => (
        <>
          <Campo etiqueta="Nombre" name="nombre" maxLength={60} autoComplete="off" value={datos.nombre} onChange={cambiar} error={campos.nombre} />
          <Campo etiqueta="Correo" name="correo" tipo="email" autoComplete="off" value={datos.correo} onChange={cambiar} error={campos.correo} />
        </>
      )}
    </Dialogo>
  );
}

function Rol({ cuenta, ...resto }) {
  const [rol, setRol] = useState(cuenta.rol);
  return (
    <Dialogo titulo={`Rol de ${cuenta.nombre}`} boton="Guardar" alEnviar={() => resto.hacer(() => api.cambiarRol(cuenta.id, rol))} alCerrar={resto.alCerrar}>
      <div className="roles" role="radiogroup" aria-label="Rol">
        {OPCIONES.map(([valor, nombre, detalle]) => (
          <label key={valor}><input type="radio" name="rol" value={valor} checked={rol === valor} onChange={() => setRol(valor)} /><span><strong>{nombre}</strong>{detalle}</span></label>
        ))}
      </div>
    </Dialogo>
  );
}

function Eliminar({ cuenta, ...resto }) {
  return (
    <Dialogo titulo={`¿Eliminar a ${cuenta.nombre}?`} boton="Eliminar" peligro alEnviar={() => resto.hacer(() => api.eliminarUsuario(cuenta.id))} alCerrar={resto.alCerrar}>
      <p>Se borra la cuenta <strong>{cuenta.correo}</strong> y se cierra su sesión. No se puede deshacer.</p>
      <p>Sus entradas siguen en la bitácora. Como el registro es abierto, podría crear otra cuenta.</p>
    </Dialogo>
  );
}

const VENTANAS = { editar: Editar, rol: Rol, eliminar: Eliminar };

/** Cuentas. Los botones aparecen solo al superusuario conectado a Tailscale; la API comprueba lo mismo. */
export default function Tripulacion() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);
  const [ventana, setVentana] = useState(null);

  const cargar = useCallback(async () => {
    setError(null);
    try { setDatos(await api.usuarios()); } catch (e) { setError(e.message); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  if (error) return <p className="globo" role="alert">{error} <button type="button" className="chip" onClick={cargar}>Intentar de nuevo</button></p>;
  if (!datos) return <p className="globo" role="status">Pasando lista…</p>;

  const { usuarios, yo, superusuario, gestiona } = datos;
  const Ventana = ventana && VENTANAS[ventana.accion];
  const cerrar = () => setVentana(null);
  const hacer = async (accion) => { await accion(); cerrar(); await cargar(); };

  return (
    <>
      {superusuario && !gestiona && <p className="globo">Para editar cuentas, enciende Tailscale en este dispositivo y recarga la página.</p>}
      <table>
        <thead><tr><th>Quién</th><th>Rol</th><th>Última entrada</th><th>Entra con</th>{gestiona && <th>Acciones</th>}</tr></thead>
        <tbody>
          {usuarios.map((u) => {
            const abrir = (accion) => () => setVentana({ accion, cuenta: u });
            const protegida = u.rol === 'superusuario';
            return (
              <tr key={u.id}>
                <td>{u.nombre}{u.id === yo && ' (tú)'}<small>{u.correo}</small></td>
                <td data-titulo="Rol"><span className={`sello rol-${u.rol}`}>{ROLES[u.rol]}</span></td>
                <td data-titulo="Última entrada">{fechaLegible(u.ultimaEntrada)}</td>
                <td data-titulo="Entra con">{[u.conGoogle && 'Google', u.conClave && 'contraseña'].filter(Boolean).join(' y ')}</td>
                {gestiona && (
                  <td>
                    <div className="acciones">
                      {(!protegida || u.id === yo) && <button type="button" className="chip" aria-label={`Editar a ${u.nombre}`} onClick={abrir('editar')}>Editar</button>}
                      {!protegida && <button type="button" className="chip" aria-label={`Cambiar el rol de ${u.nombre}`} onClick={abrir('rol')}>Rol</button>}
                      {!protegida && <button type="button" className="chip chip-rojo" aria-label={`Eliminar a ${u.nombre}`} onClick={abrir('eliminar')}>Eliminar</button>}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      {Ventana && <Ventana cuenta={ventana.cuenta} hacer={hacer} alCerrar={cerrar} />}
    </>
  );
}
