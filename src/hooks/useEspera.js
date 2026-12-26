import { useEffect, useState } from 'react';

/** Cuenta regresiva en segundos, para cuando el servidor pide esperar. */
export function useEspera() {
  const [hasta, setHasta] = useState(0);
  const [restan, setRestan] = useState(0);

  useEffect(() => {
    if (!hasta) return undefined;
    const contar = () => {
      const s = Math.max(0, Math.ceil((hasta - Date.now()) / 1000));
      setRestan(s);
      if (s === 0) setHasta(0);
    };
    contar();
    const reloj = setInterval(contar, 1000);
    return () => clearInterval(reloj);
  }, [hasta]);

  return [restan, (segundos) => setHasta(Date.now() + segundos * 1000)];
}
