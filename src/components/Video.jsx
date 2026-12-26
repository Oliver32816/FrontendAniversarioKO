import { useState } from 'react';

/** YouTube se carga solo al tocar la portada. */
export default function Video({ id, titulo, Portada }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <figure className="video">
      {abierto ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1`} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" aria-label={`Ver video: ${titulo}`} onClick={() => setAbierto(true)}><Portada /></button>
      )}
      <figcaption>{titulo}</figcaption>
    </figure>
  );
}
