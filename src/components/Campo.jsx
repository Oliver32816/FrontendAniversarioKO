import { useId, useState } from 'react';
import '../styles/campo.css';

export default function Campo({ etiqueta, error, ayuda, tipo = 'text', ...resto }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const esClave = tipo === 'password';

  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <div className="campo-caja">
        <input id={id} type={esClave && visible ? 'text' : tipo} aria-invalid={Boolean(error)} aria-describedby={error || ayuda ? `${id}-nota` : undefined} {...resto} />
        {esClave && (
          <button type="button" aria-pressed={visible} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setVisible(!visible)}>
            {visible ? 'Ocultar' : 'Ver'}
          </button>
        )}
      </div>
      {(error || ayuda) && <p id={`${id}-nota`} className={error ? 'campo-error' : 'campo-ayuda'}>{error || ayuda}</p>}
    </div>
  );
}
