import BotonVoz from './BotonVoz.jsx';

export default function Capitulo({ numero, titulo, tono, frase, voz, children, fondo }) {
  return (
    <section className={`capitulo tono-${tono}`}>
      {fondo}
      <div className="ancho">
        <div className="capitulo-cabeza">
          <p className="etiqueta">Capítulo {numero}</p>
          {frase && <BotonVoz frase={frase} voz={voz} capitulo={titulo} />}
        </div>
        <h2 className="titulo">{titulo}</h2>
      </div>
      {children}
    </section>
  );
}
