const GIROS = ['-2deg', '1.5deg', '-1deg', '2.5deg', '-2deg', '1deg'];

function Tira({ fotos, copia }) {
  return (
    <ul className="galeria-tira" aria-hidden={copia || undefined}>
      {fotos.map((f, i) => (
        <li key={f.url} className={f.ancha ? 'cartel cartel-ancho' : 'cartel'} style={{ rotate: GIROS[i % GIROS.length] }}>
          <img src={f.url} alt={copia ? '' : f.alt} style={{ objectPosition: f.foco }} loading="lazy" decoding="async" />
          <h3>{f.titulo}</h3>
          {f.descripcion && <p>{f.descripcion}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Avanza sola y se detiene al tocarla. La segunda tira solo sirve para que no se note el corte. */
export default function Galeria({ fotos }) {
  if (!fotos.length) return null;
  return (
    <div className="galeria" tabIndex={0} role="region" aria-label="Galería de fotos">
      <div className="galeria-cinta" style={{ animationDuration: `${Math.max(24, fotos.length * 8)}s` }}>
        <Tira fotos={fotos} />
        <Tira fotos={fotos} copia />
      </div>
    </div>
  );
}
