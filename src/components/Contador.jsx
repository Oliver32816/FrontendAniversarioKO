import { useEffect, useState } from 'react';
import { transcurrido } from '../lib/tiempo.js';
import '../styles/contador.css';

/** Tiempo juntos, segundo a segundo. */
export default function Contador({ desde, tipo = 'madera' }) {
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const reloj = setInterval(() => setAhora(new Date()), 1000);
    return () => clearInterval(reloj);
  }, []);

  return (
    <dl className={`contador contador-${tipo}`}>
      {transcurrido(new Date(desde), ahora).map(({ numero, unidad, clave }) => (
        <div key={clave}>
          <dd>{numero}</dd>
          <dt>{unidad}</dt>
        </div>
      ))}
    </dl>
  );
}
