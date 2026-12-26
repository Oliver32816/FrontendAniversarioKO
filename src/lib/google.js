const SCRIPT = 'https://accounts.google.com/gsi/client';
const SALIO = 'aniversario:salio';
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

/** Quien cerró su sesión no debe volver a entrar solo: se recuerda hasta que entre otra vez o cierre la pestaña. */
export function recordarSalida(salio) {
  window.google?.accounts.id.disableAutoSelect();
  try { if (salio) sessionStorage.setItem(SALIO, '1'); else sessionStorage.removeItem(SALIO); } catch { /* sin almacenamiento no pasa nada */ }
}
export function acabaDeSalir() {
  try { return sessionStorage.getItem(SALIO) === '1'; } catch { return false; }
}
