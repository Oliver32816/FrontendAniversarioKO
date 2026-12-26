import { useEffect, useRef, useState } from 'react';
import { pausarPor } from '../lib/musica.js';
import { callar } from '../lib/voz.js';

const YOUTUBE = 'https://www.youtube-nocookie.com';
const [TERMINO, REPRODUCE, PAUSA] = [0, 1, 2];

/** YouTube se carga solo al tocar la portada. Mientras el video corre, la música y la voz guardan silencio. */
export default function Video({ id, titulo, Portada }) {
  const [abierto, setAbierto] = useState(false);
  const marco = useRef(null);

  useEffect(() => {
    if (!abierto) return undefined;
    const motivo = `video-${id}`;
    // YouTube informa su estado a quien se presenta; se insiste hasta que responda
    const presentarse = () => marco.current?.contentWindow.postMessage(JSON.stringify({ event: 'listening', id, channel: 'widget' }), YOUTUBE);
    const reloj = setInterval(presentarse, 500);
    const escuchar = (e) => {
      if (e.origin !== YOUTUBE || e.source !== marco.current?.contentWindow) return;
      clearInterval(reloj);
      let estado;
      try { estado = JSON.parse(e.data).info?.playerState; } catch { return; }
      if (estado === REPRODUCE) { callar(); pausarPor(motivo, true); }
      if (estado === PAUSA || estado === TERMINO) pausarPor(motivo, false);
    };
    window.addEventListener('message', escuchar);
    return () => { clearInterval(reloj); window.removeEventListener('message', escuchar); pausarPor(motivo, false); };
  }, [abierto, id]);

  const abrir = () => { callar(); pausarPor(`video-${id}`, true); setAbierto(true); };
  const direccion = `${YOUTUBE}/embed/${encodeURIComponent(id)}?${new URLSearchParams({ autoplay: 1, enablejsapi: 1, origin: window.location.origin })}`;

  return (
    <figure className="video">
      {abierto ? (
        <iframe ref={marco} src={direccion} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" aria-label={`Ver video: ${titulo}`} onClick={abrir}><Portada /></button>
      )}
      <figcaption>{titulo}</figcaption>
    </figure>
  );
}
