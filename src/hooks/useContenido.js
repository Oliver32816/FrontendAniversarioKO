import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api.js';

/** Fotos, textos y contador. Si el cofre está cerrado, regresa al candado. */
export function useContenido() {
  const [contenido, setContenido] = useState(null);
  const [error, setError] = useState(null);
  const navegar = useNavigate();

  const cargar = useCallback(async () => {
    setError(null);
    try {
      setContenido(await api.contenido());
    } catch (e) {
      if (e.codigo === 'COFRE_CERRADO') navegar('/', { replace: true });
      else setError(e.message);
    }
  }, [navegar]);

  useEffect(() => { cargar(); }, [cargar]);
  return { contenido, error, reintentar: cargar };
}
