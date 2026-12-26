import { useEffect, useRef, useState } from 'react';

/** Al tocar cualquier parte libre de la página aparece una frase. */
export default function FrasesAlTocar({ frases, children }) {
  const [vivas, setVivas] = useState([]);
  const cuenta = useRef(0);
  const relojes = useRef(new Set());

  useEffect(() => {
    const pendientes = relojes.current;
    return () => pendientes.forEach(clearTimeout);
  }, []);

  function lanzar(e) {
    if (!frases.length || e.target.closest('a, button, iframe, .visor')) return;
    const caja = e.currentTarget.getBoundingClientRect();
    const id = cuenta.current++;
    const x = Math.min(caja.width - 145, Math.max(145, e.clientX - caja.left));
    setVivas((v) => [...v.slice(-4), { id, x, y: Math.max(120, e.clientY - caja.top), texto: frases[id % frases.length] }]);
    const reloj = setTimeout(() => { relojes.current.delete(reloj); setVivas((v) => v.filter((f) => f.id !== id)); }, 2600);
    relojes.current.add(reloj);
  }

  return (
    <div className="historia" onClick={lanzar}>
      {children}
      <div className="frases" aria-hidden="true">
        {vivas.map((f) => <p key={f.id} style={{ left: f.x, top: f.y }}>{f.texto}</p>)}
      </div>
    </div>
  );
}
