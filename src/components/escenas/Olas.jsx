// Miden lo mismo en cualquier pantalla y sobran por los lados, para que nunca se corte una cresta
const ola = (y, alto) => `M-320 ${y}q40-${alto} 80 0${'t80 0'.repeat(70)}V200H-320z`;

export default function Olas() {
  return (
    <svg aria-hidden="true" className="olas">
      <g stroke="#17110D" strokeWidth="6">
        <path className="esc-ola2" fill="#2577C9" d={ola(48, 36)} />
        <path className="esc-ola" fill="#1B62B8" d={ola(98, 34)} />
      </g>
    </svg>
  );
}
