import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso.jsx';
import BotonMusica from '../components/BotonMusica.jsx';
import Resaltado from '../components/Resaltado.jsx';
import { useContenido } from '../hooks/useContenido.js';
import '../styles/carta.css';

export default function Carta() {
  const { contenido, error, reintentar } = useContenido();
  if (error) return <Aviso texto={error} alReintentar={reintentar} />;
  if (!contenido) return <Aviso texto="Desenrollando el pergamino…" />;
  const { carta } = contenido;
  if (!carta) return <Aviso texto="La carta todavía no llega al barco." alReintentar={reintentar} />;

  return (
    <main className="carta">
      <article>
        <svg className="carta-emblema" viewBox="0 0 100 80" aria-hidden="true">
          <path d="M50 74C14 50 4 32 14 16c9-13 29-9 36 8 7-17 27-21 36-8 10 16 0 34-36 58z" fill="#c0392b" stroke="#17110D" strokeWidth="5" />
          <path d="M50 22v32M38 46c4 12 20 12 24 0M42 30h16" stroke="#fdf6e3" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
        <header><p>{carta.etiqueta}</p><h1>{carta.nombre}</h1></header>
        <p className="carta-saludo">{carta.saludo}</p>
        {carta.bloques.map((b) => (b.poema ? (
          <section key={b.poema} className="poema"><h2>{b.poema}</h2><p><Resaltado texto={b.versos.join('\n')} /></p></section>
        ) : <p key={b.parrafo}><Resaltado texto={b.parrafo} /></p>))}
        <footer><p>{carta.despedida}</p><p className="firma">{carta.firma}<strong>{carta.nombreFirma}</strong></p><p>{carta.posfirma}</p></footer>
      </article>
      <Link className="boton" to="/historia">Volver al barco</Link>
      <BotonMusica url={contenido.musica} flotante />
    </main>
  );
}
