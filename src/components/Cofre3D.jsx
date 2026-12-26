import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import fotoAbierto from '../assets/cofre-abierto.webp';
import fotoCerrado from '../assets/cofre-cerrado.webp';
import { crearCofre } from '../lib/cofre3d.js';

/** Cofre 3D. En equipos sin 3D muestra un dibujo y todo sigue funcionando. */
export default function Cofre3D({ ref, alAbrir }) {
  const lienzo = useRef(null);
  const cofre = useRef(null);
  const avisar = useRef(alAbrir);
  const [dibujo, setDibujo] = useState(null);

  useEffect(() => { avisar.current = alAbrir; });

  useEffect(() => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    cofre.current = crearCofre(lienzo.current, { quieto, alAbrir: () => avisar.current() });
    if (!cofre.current) setDibujo(fotoCerrado);
    return () => { cofre.current?.destruir(); cofre.current = null; };
  }, []);

  useImperativeHandle(ref, () => ({
    toque: () => cofre.current?.pista(),
    error: () => cofre.current?.error(),
    abrir: () => {
      if (cofre.current) return cofre.current.abrir();
      setDibujo(fotoAbierto);
      setTimeout(() => avisar.current(), 900);
    },
  }), []);

  return (
    <div className="cofre-3d">
      <canvas ref={lienzo} role="img" aria-label="Cofre del tesoro de madera, hierro y oro, con un corazón de rubí" hidden={Boolean(dibujo)} />
      {dibujo && <img src={dibujo} alt="Cofre del tesoro con un corazón de rubí" />}
    </div>
  );
}
