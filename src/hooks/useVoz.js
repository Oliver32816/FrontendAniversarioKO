import { useCallback, useEffect, useRef, useState } from 'react';
import { callar, decir } from '../lib/voz.js';

/** Frase que suena y forma de la boca. Al salir de la pantalla, el capitán se calla. */
export function useVoz() {
  const [estado, setEstado] = useState({ suena: null, boca: null });
  const montado = useRef(false);

  useEffect(() => {
    montado.current = true;
    return () => { montado.current = false; callar(); };
  }, []);

  const hablar = useCallback((id) => {
    const solo = (cambio) => montado.current && setEstado((e) => (e.suena === id ? cambio(e) : e));
    decir(id, {
      alMover: (boca) => solo((e) => ({ ...e, boca })),
      alTerminar: () => solo(() => ({ suena: null, boca: null })),
    });
    setEstado({ suena: id, boca: null });
  }, []);

  return { ...estado, hablar, callar };
}
