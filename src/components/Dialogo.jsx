import { useEffect, useRef, useState } from 'react';

/** Ventana con formulario. `alEnviar` puede fallar: el mensaje se muestra aquí mismo. */
export default function Dialogo({ titulo, boton, peligro = false, alEnviar, alCerrar, children }) {
  const ventana = useRef(null);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => { ventana.current.showModal(); }, []);

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    try {
      await alEnviar();
    } catch (fallo) {
      setError(fallo);
      setEnviando(false);
    }
  }

  return (
    <dialog ref={ventana} className="dialogo pergamino" aria-label={titulo} onClose={alCerrar}>
      <form onSubmit={enviar} noValidate>
        <h2>{titulo}</h2>
        {typeof children === 'function' ? children(error?.campos ?? {}) : children}
        {error && <p className="dialogo-error" role="alert">{error.message}</p>}
        <div className="dialogo-botones">
          <button type="button" className="boton boton-claro" onClick={alCerrar}>Cancelar</button>
          <button type="submit" className={peligro ? 'boton boton-peligro' : 'boton'} disabled={enviando}>{enviando ? 'Guardando…' : boton}</button>
        </div>
      </form>
    </dialog>
  );
}
