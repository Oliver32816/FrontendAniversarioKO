import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs';
import trabajador from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
import { useEffect, useRef, useState } from 'react';

GlobalWorkerOptions.workerSrc = trabajador;

/** Dibuja el PDF dentro de la página: muchos teléfonos no lo muestran de otra forma. */
export default function VisorPdf({ url, titulo }) {
  const hojas = useRef(null);
  const [estado, setEstado] = useState('cargando');

  useEffect(() => {
    let vigente = true;
    const tarea = getDocument({ url, withCredentials: true, isEvalSupported: false, enableXfa: false });
    (async () => {
      try {
        const pdf = await tarea.promise;
        const lienzos = [];
        for (let n = 1; n <= pdf.numPages; n++) {
          const pagina = await pdf.getPage(n);
          const base = pagina.getViewport({ scale: 1 });
          const vista = pagina.getViewport({ scale: Math.min(3, 1700 / base.width) });
          const lienzo = Object.assign(document.createElement('canvas'), { width: vista.width, height: vista.height });
          lienzo.setAttribute('role', 'img');
          lienzo.setAttribute('aria-label', `${titulo}, página ${n} de ${pdf.numPages}`);
          await pagina.render({ canvas: lienzo, viewport: vista }).promise;
          lienzos.push(lienzo);
        }
        if (!vigente) return;
        hojas.current.replaceChildren(...lienzos);
        setEstado('listo');
      } catch {
        if (vigente) setEstado('error');
      }
    })();
    return () => { vigente = false; tarea.destroy(); };
  }, [url, titulo]);

  return (
    <div className="visor">
      {estado !== 'listo' && <p role="status">{estado === 'error' ? 'No se pudo mostrar aquí.' : 'Desenrollando el pergamino…'}</p>}
      <div ref={hojas} className="visor-hojas" tabIndex={0} role="region" aria-label={titulo} />
      <a href={url} target="_blank" rel="noreferrer">Abrir el PDF aparte</a>
    </div>
  );
}
