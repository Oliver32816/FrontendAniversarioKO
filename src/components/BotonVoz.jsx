import CapitanOli from './CapitanOli.jsx';

export default function BotonVoz({ frase, voz, capitulo }) {
  const suena = voz.suena === frase;
  return (
    <button type="button" className="boton-voz" aria-pressed={suena} aria-label={`${suena ? 'Detener' : 'Oír'} al capitán: ${capitulo}`} onClick={() => (suena ? voz.callar() : voz.hablar(frase))}>
      <span className="medallon"><CapitanOli boca={suena ? voz.boca : null} vista="70 0 290 300" /></span>
      {suena ? 'Detener' : 'Escúchame'}
    </button>
  );
}
