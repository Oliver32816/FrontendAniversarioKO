import CapitanOli from './CapitanOli.jsx';
import NocheEnElMar from './escenas/NocheEnElMar.jsx';
import '../styles/acceso.css';

/** Marco compartido por la entrada y el registro. */
export default function Acceso({ titulo, mensaje, animo, children }) {
  return (
    <main className="acceso">
      <NocheEnElMar />
      <div className="acceso-centro">
        <section className="acceso-guia">
          <h1 className="titulo acceso-titulo">{titulo}</h1>
          <div className="acceso-capitan">
            <CapitanOli estado={animo} vista="20 0 424 500" />
            <p className="globo" aria-live="polite">{mensaje}</p>
          </div>
        </section>
        <section className="pergamino">{children}</section>
      </div>
    </main>
  );
}
