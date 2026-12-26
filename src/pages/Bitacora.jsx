import { useState } from 'react';
import { Link } from 'react-router-dom';
import Accesos from '../components/Accesos.jsx';
import Tripulacion from '../components/Tripulacion.jsx';
import '../styles/bitacora.css';

export default function Bitacora() {
  const [seccion, setSeccion] = useState('entradas');
  const boton = (valor, nombre) => <button type="button" className="chip chip-grande" aria-pressed={seccion === valor} onClick={() => setSeccion(valor)}>{nombre}</button>;

  return (
    <main className="bitacora">
      <header>
        <h1 className="titulo">Bitácora del capitán</h1>
        <Link className="boton" to="/">Volver al cofre</Link>
      </header>
      <div className="filtros" role="group" aria-label="Sección">{boton('entradas', 'Entradas')}{boton('tripulacion', 'Tripulación')}</div>
      {seccion === 'entradas' ? <Accesos /> : <Tripulacion />}
    </main>
  );
}
