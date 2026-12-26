import { useEffect, useSyncExternalStore } from 'react';
import { alternarMusica, estaSonando, ponerMusica, suscribirse } from '../lib/musica.js';
import Icono from './Icono.jsx';

/** Inicia la música de fondo y permite apagarla. No aparece si el servidor no tiene canción. */
export default function BotonMusica({ url, flotante = false }) {
  const suena = useSyncExternalStore(suscribirse, estaSonando);
  useEffect(() => { ponerMusica(url); }, [url]);
  if (!url) return null;
  return (
    <button type="button" className={flotante ? 'chip chip-flotante' : 'chip'} aria-pressed={suena} aria-label="Música de fondo" onClick={alternarMusica}>
      <Icono nombre={suena ? 'musica' : 'sinMusica'} />{!flotante && <span>{suena ? 'Música sí' : 'Música no'}</span>}
    </button>
  );
}
