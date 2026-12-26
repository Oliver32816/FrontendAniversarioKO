import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fechaLegible } from '../lib/tiempo.js';
import { api } from '../services/api.js';
import '../styles/bitacora.css';

const FILTROS = [['', 'Todos'], ['exito', 'Entraron'], ['fallo', 'Fallaron'], ['bloqueado', 'Bloqueados']];
const NOMBRES = { exito: 'Entró', fallo: 'Falló', bloqueado: 'Bloqueado' };

/** Solo consulta: la API tampoco acepta cambios aquí. */
export default function Bitacora() {
  const [resumen, setResumen] = useState(null);
  const [filtro, setFiltro] = useState('');
  const [lista, setLista] = useState({ accesos: [], siguiente: null });
  const [estado, setEstado] = useState('cargando');
  const [error, setError] = useState(null);

  const cargar = useCallback(async (antesDe) => {
    setEstado('cargando');
    setError(null);
    try {
      const nueva = await api.accesos({ limite: 25, ...(filtro && { resultado: filtro }), ...(antesDe && { antesDe }) });
      setLista((l) => ({ accesos: antesDe ? [...l.accesos, ...nueva.accesos] : nueva.accesos, siguiente: nueva.siguiente }));
    } catch (e) {
      setError(e.message);
    }
    setEstado('listo');
  }, [filtro]);

  useEffect(() => { cargar(); }, [cargar]);
  useEffect(() => { api.resumen().then(setResumen).catch(() => {}); }, []);

  return (
    <main className="bitacora">
      <header>
        <h1 className="titulo">Bitácora del capitán</h1>
        <Link className="boton" to="/">Volver al cofre</Link>
      </header>
      <p className="globo">Quién ha subido al barco. Esta página es de solo lectura.</p>

      {resumen && (
        <dl className="resumen" aria-label={`Últimos ${resumen.dias} días`}>
          <div className="exito"><dt>Entraron</dt><dd>{resumen.exitos}</dd></div>
          <div className="fallo"><dt>Fallaron</dt><dd>{resumen.fallos}</dd></div>
          <div className="bloqueado"><dt>Bloqueados</dt><dd>{resumen.bloqueados}</dd></div>
          <div className="ultimo"><dt>Última entrada</dt><dd>{fechaLegible(resumen.ultimo)}</dd></div>
        </dl>
      )}

      <div className="filtros" role="group" aria-label="Filtrar accesos">
        {FILTROS.map(([valor, nombre]) => <button key={nombre} type="button" className="chip" aria-pressed={filtro === valor} onClick={() => setFiltro(valor)}>{nombre}</button>)}
      </div>

      {error && <p className="globo" role="alert">{error} <button type="button" className="chip" onClick={() => cargar()}>Intentar de nuevo</button></p>}
      {!error && estado === 'listo' && !lista.accesos.length && <p className="globo">Todavía no hay registros aquí.</p>}

      {lista.accesos.length > 0 && (
        <table>
          <thead><tr><th>Resultado</th><th>Quién</th><th>Cuándo</th><th>Desde</th><th>Red</th></tr></thead>
          <tbody>
            {lista.accesos.map((a) => (
              <tr key={a.id}>
                <td><span className={`sello ${a.resultado}`}>{NOMBRES[a.resultado]}</span></td>
                <td>{a.nombre ?? 'Desconocido'}<small>{a.correo}</small></td>
                <td data-titulo="Cuándo">{fechaLegible(a.fecha)}</td>
                <td data-titulo="Desde">{a.dispositivo}, {a.navegador}</td>
                <td data-titulo="Red">{a.red}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {lista.siguiente && <button type="button" className="boton" disabled={estado === 'cargando'} onClick={() => cargar(lista.siguiente)}>{estado === 'cargando' ? 'Buscando…' : 'Ver más'}</button>}
    </main>
  );
}
