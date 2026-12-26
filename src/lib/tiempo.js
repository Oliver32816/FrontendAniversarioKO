const ZONA = 'America/Mexico_City';

/** Años, meses, días, horas, minutos y segundos entre dos momentos, por calendario. */
export function transcurrido(desde, hasta) {
  const dia = desde.getDate();
  const sumarMeses = (n) => {
    const f = new Date(desde);
    f.setDate(1);
    f.setMonth(desde.getMonth() + n);
    f.setDate(Math.min(dia, new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate()));
    return f;
  };
  let meses = (hasta.getFullYear() - desde.getFullYear()) * 12 + hasta.getMonth() - desde.getMonth();
  if (sumarMeses(meses) > hasta) meses--;
  const s = Math.max(0, Math.floor((hasta - sumarMeses(meses)) / 1000));
  return [
    [Math.floor(meses / 12), 'año', 'años'],
    [meses % 12, 'mes', 'meses'],
    [Math.floor(s / 86400), 'día', 'días'],
    [Math.floor(s / 3600) % 24, 'hora', 'horas'],
    [Math.floor(s / 60) % 60, 'minuto', 'minutos'],
    [s % 60, 'segundo', 'segundos'],
  ].map(([numero, uno, varios]) => ({ numero, unidad: numero === 1 ? uno : varios, clave: varios }));
}

const formato = new Intl.DateTimeFormat('es-MX', { timeZone: ZONA, day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
export const fechaLegible = (iso) => (iso ? formato.format(new Date(iso)) : 'Sin registro');
