const SCRIPT = 'https://accounts.google.com/gsi/client';
let carga = null;

/** Descarga una sola vez el botón oficial de Google. */
export function cargarGoogle() {
  carga ??= new Promise((listo, falla) => {
    const script = Object.assign(document.createElement('script'), { src: SCRIPT, async: true });
    script.onload = () => listo(window.google.accounts.id);
    script.onerror = () => { script.remove(); carga = null; falla(new Error('No se pudo cargar Google.')); };
    document.head.append(script);
  });
  return carga;
}
