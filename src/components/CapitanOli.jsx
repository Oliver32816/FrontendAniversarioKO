// [boca, ojos, brazo] de cada estado
const ESTADOS = {
  reposo: ['sonrisa', 'abiertos', 'cadera'],
  saludo: ['sonrisa', 'abiertos', 'saluda'],
  feliz: ['risa', 'felices', 'saluda'],
  asombro: ['o', 'abiertos', 'cadera'],
  triste: ['triste', 'cerrados', 'cadera'],
};

/** `boca` viene de la voz mientras habla; `vista` recorta el dibujo (viewBox). */
export default function CapitanOli({ estado = 'reposo', boca: bocaVoz = null, vista = '0 0 440 800' }) {
  const [bocaEstado, ojos, brazo] = ESTADOS[estado];
  const boca = bocaVoz ?? bocaEstado;
  const voz = bocaVoz ? 'si' : 'no';

  return (
    <svg className="personaje ol" data-boca={boca} data-ojos={ojos} data-brazo={brazo} data-vivo="si" data-voz={voz} viewBox={vista} role="img" aria-label="Oli, capitán pirata de abrigo verde y sombrero con pluma">
    <g className="a-todo" stroke="#17110D" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
    {/* FALDÓN TRASERO */}
    <g className="pz p-faldon"><g className="a-fal">
    <path d="M140 440C112 540 78 610 58 690l46-16 20 34 34-26 26 26 26-22 28 22 26-26 34 26 18-34 48 14C344 610 308 540 280 440z" fill="#0F4B3F" />
    <path d="M104 674l22-90M158 682l12-92M262 682l-12-92M316 674l-22-90" strokeWidth="4" fill="none" />
    </g></g>
    {/* PIERNAS */}
    <g className="pz p-piernas">
    <path d="M150 452l-14 176h62l12-120 12 120h62l-14-176z" fill="#2B2F4A" />
    <path d="M210 508v-40M152 520c16 6 28 4 40-4M268 520c-16 6-28 4-40-4" fill="none" strokeWidth="4" />
    <path d="M128 612h76l-4 118c4 18 4 34 0 46h-96c-8-26 6-40 28-48z" fill="#7A3E1D" />
    <path d="M216 612h76l-4 116c22 8 36 22 28 48h-96c-4-12-4-28 0-46z" fill="#7A3E1D" />
    <path d="M120 604h90v34h-90zM210 604h90v34h-90z" fill="#C97A35" />
    <path d="M104 776h96M220 776h96" strokeWidth="12" />
    <path d="M136 684h60M224 684h60" strokeWidth="13" /><path d="M136 684h60M224 684h60" stroke="#F4B72B" strokeWidth="5" />
    </g>
    {/* BRAZO IZQUIERDO: en la cadera */}
    <g className="pz p-brazo-i">
    <path d="M134 312C92 336 62 392 60 432c14 34 56 48 92 44l6-36c-20-2-36-8-42-18 6-22 22-40 38-52z" fill="#17705C" />
    <path d="M84 404c10 4 22 6 34 4" fill="none" strokeWidth="4" />
    <path d="M128 432l-8 48 30 6 8-50z" fill="#F4B72B" />
    <path d="M152 442c18-4 34 2 38 14 2 12-10 22-34 24z" fill="#DE9F6E" />
    </g>
    {/* TORSO */}
    <g className="pz p-torso">
    <path d="M184 262h52v52c-14 14-38 14-52 0z" fill="#C98655" />
    <path d="M154 306l32-14c12 20 36 20 48 0l32 14 8 158H146z" fill="#FFF6E4" />
    <path d="M152 346c40 10 76 10 116 0M150 384c42 10 78 10 120 0M148 422c42 10 82 10 124 0" stroke="#7E8797" strokeWidth="10" fill="none" />
    <path d="M186 292c4 30 14 50 24 62 10-12 20-32 24-62-12 18-36 18-48 0z" fill="#DE9F6E" />
    <path d="M144 456h132v34H144z" fill="#7A3E1D" />
    <path d="M210 500c-24-16-32-28-24-40 6-9 19-7 24 4 5-11 18-13 24-4 8 12 0 24-24 40z" fill="#F4B72B" />
    <path d="M168 292c-24 6-48 14-56 30 4 60 14 110 14 156l4 46 36-10c4-60 0-130 22-196z" fill="#17705C" />
    <path d="M252 292c24 6 48 14 56 30-4 60-14 110-14 156l-4 46-36-10c-4-60 0-130-22-196z" fill="#17705C" />
    <path d="M168 290l-18 28 14 26-8 14 32 46c-2-40 0-70 4-94zM252 290l18 28-14 26 8 14-32 46c2-40 0-70-4-94z" fill="#F4B72B" />
    <g fill="#F4B72B" strokeWidth="4"><circle cx="146" cy="420" r="8" /><circle cx="146" cy="452" r="8" /><circle cx="274" cy="420" r="8" /><circle cx="274" cy="452" r="8" /></g>
    <path d="M188 296c4 40 14 64 22 76 8-12 18-36 22-76" fill="none" strokeWidth="4" />
    <g strokeWidth="4" fill="#F4B72B"><path d="M206 392h8v26h10v9h-10v7h8v8h-16z" /><circle cx="210" cy="382" r="13" /><circle cx="210" cy="382" r="4" fill="#17110D" /></g>
    </g>
    {/* BRAZO DERECHO: dos poses */}
    <g className="pz p-brazo-d">
    <g className="v r-cadera">
    <path d="M286 312c42 24 72 80 74 120-14 34-56 48-92 44l-6-36c20-2 36-8 42-18-6-22-22-40-38-52z" fill="#17705C" />
    <path d="M292 432l8 48-30 6-8-50z" fill="#F4B72B" />
    <path d="M268 442c-18-4-34 2-38 14-2 12 10 22 34 24z" fill="#DE9F6E" />
    </g>
    <g className="v r-saluda">
    <path d="M356 214c-8-20-14-42-10-50 6-8 15-4 19 6l5 14-3-34c0-12 16-14 19-2l5 33 5-36c3-12 18-10 18 2l-3 37 11-27c5-10 18-6 16 5-4 24-10 48-22 64l-8 20h-44z" fill="#DE9F6E" />
    <path d="M372 206c10-10 24-12 36-6" fill="none" strokeWidth="4" />
    <path d="M278 312c26-4 44 4 56 16 12-22 20-48 22-76l56 6c-2 60-22 118-58 146-28 8-60-4-80-30z" fill="#17705C" />
    <path d="M334 328c4 10 4 20 0 28" fill="none" strokeWidth="4" />
    <path d="M350 226l68 8-6 34-66-8z" fill="#F4B72B" />
    </g>
    </g>
    {/* CABEZA */}
    <g className="a-cab">
    <g className="pz p-pelo"><path d="M138 214c-14-36-8-84 22-104h100c30 20 36 68 22 104l-14 14H152z" fill="#1E1A24" /></g>
    <g className="pz p-cabeza">
    <path d="M150 196c-14-8-26 0-24 16 2 18 14 28 28 24zM270 196c14-8 26 0 24 16-2 18-14 28-28 24z" fill="#DE9F6E" />
    <path d="M136 208c4 2 8 6 8 14M284 208c-4 2-8 6-8 14" fill="none" strokeWidth="4" />
    <path d="M148 156c-4 44 4 84 28 108 18 18 50 18 68 0 24-24 32-64 28-108-16-22-108-22-124 0z" fill="#EDB382" />
    <path d="M180 268c18 15 42 15 60 0-12 20-48 20-60 0z" fill="#C98655" stroke="none" />
    </g>
    <path className="pz p-cabeza" d="M150 158c34 16 86 16 120 0l2 28c-40 14-84 14-124 0z" fill="#C98655" opacity=".55" stroke="none" />
    <g className="pz p-cara">
    <g className="v o-abiertos"><g className="a-par">
    <path d="M160 214c4-18 34-22 42-2-2 18-12 24-24 24-10 0-16-8-18-22zM260 214c-4-18-34-22-42-2 2 18 12 24 24 24 10 0 16-8 18-22z" fill="#fff" stroke="none" />
    <g stroke="none"><circle cx="184" cy="216" r="13" fill="#6B3514" /><circle cx="236" cy="216" r="13" fill="#6B3514" /><circle cx="184" cy="217" r="7" fill="#17110D" /><circle cx="236" cy="217" r="7" fill="#17110D" /><circle cx="188" cy="210" r="4.5" fill="#fff" /><circle cx="240" cy="210" r="4.5" fill="#fff" /></g>
    <path d="M157 216c4-22 38-26 46-4M263 216c-4-22-38-26-46-4" fill="none" strokeWidth="7" /><path d="M170 235c6 3 14 3 20 0M250 235c-6 3-14 3-20 0" fill="none" strokeWidth="3" />
    </g></g>
    <g className="v o-felices"><path d="M160 220c6-18 32-18 40 0M260 220c-6-18-32-18-40 0" fill="none" strokeWidth="8" /></g>
    <g className="v o-cerrados"><path d="M160 214c8 12 30 12 40 0M260 214c-8 12-30 12-40 0" fill="none" strokeWidth="7" /></g>
    <g className="cj-i"><path d="M154 190c12-12 30-14 46-6l-2 10c-14-6-28-4-40 4z" fill="#17110D" strokeWidth="3" /></g>
    <g className="cj-d"><path d="M266 190c-12-12-30-14-46-6l2 10c14-6 28-4 40 4z" fill="#17110D" strokeWidth="3" /></g>
    <path d="M212 224l8 16-12 2" fill="none" strokeWidth="4" />
    <path d="M162 244l8-6M170 247l8-6M250 244l-8-6M258 247l-8-6" stroke="#D9693F" strokeWidth="3.5" />
    <path className="v b-sonrisa" d="M184 254c18 12 40 10 56-6M240 243l5 7" fill="none" strokeWidth="5" />
    <g className="v b-a"><path d="M186 248c16 6 36 6 50-2 0 22-12 32-26 32s-24-12-24-30z" fill="#7C1520" strokeWidth="5" /><path d="M190 251c14 4 30 4 42-2v7c-14 5-30 5-40 1z" fill="#fff" stroke="none" /><path d="M196 270c8-8 22-8 28-2-6 8-20 10-28 2z" fill="#E8636B" stroke="none" /></g>
    <g className="v b-e"><path d="M182 248h56c-2 14-14 20-28 20s-26-6-28-20z" fill="#fff" strokeWidth="5" /><path d="M184 257h52" strokeWidth="3" /></g>
    <ellipse className="v b-o" cx="212" cy="258" rx="11" ry="13" fill="#7C1520" strokeWidth="5" />
    <g className="v b-risa"><path d="M172 242c26 8 52 8 76 0-2 28-18 40-38 40s-36-14-38-40z" fill="#7C1520" strokeWidth="5" /><path d="M176 246c24 6 46 6 68 0-1 6-2 10-4 13-20 5-40 5-60 0z" fill="#fff" stroke="none" /><path d="M192 274c8-10 28-10 36 0-10 8-26 8-36 0z" fill="#E8636B" stroke="none" /></g>
    <path className="v b-triste" d="M188 266c12-14 34-14 46 0" fill="none" strokeWidth="5" />
    </g>
    <g className="pz p-pelo">
    <path d="M142 206c-6-40 2-70 22-86h100c18 14 22 44 14 84-4-14-8-24-14-32-4 6-6 10-10 12 0-12-2-20-8-28-18 22-40 30-64 30 6-6 10-10 12-16-18 10-36 14-48 12z" fill="#1E1A24" />
    <path d="M172 146c10-4 22-10 28-16M206 154c14-4 28-12 34-20" stroke="#5B5570" strokeWidth="5" fill="none" />
    </g>
    {/* SOMBRERO */}
    <g className="pz p-sombrero">
    <g className="a-plu"><path d="M288 116c-2-46 18-92 62-108 18 24 14 74-22 104-10 8-28 12-40 4z" fill="#F0592B" /><path d="M294 112c10-36 24-62 48-88M306 86l20-2M316 64l22-4M300 102l18 2" fill="none" strokeWidth="4" /></g>
    <path d="M150 118C146 46 176 28 210 28s64 18 60 90z" fill="#17705C" />
    <path d="M74 140C84 86 132 62 166 76c18 8 32 24 44 42 12-18 26-34 44-42 34-14 82 10 92 64-46-22-94-18-136 14-42-32-90-36-136-14z" fill="#17705C" />
    <path d="M210 154c-42-32-90-36-136-14 44-6 84 0 122 34h28c38-34 78-40 122-34-46-22-94-18-136 14z" fill="#0F4B3F" />
    <path d="M78 128c12-36 52-56 86-44 18 8 32 26 46 48 14-22 28-40 46-48 34-12 74 8 86 44" strokeWidth="17" fill="none" /><path d="M78 128c12-36 52-56 86-44 18 8 32 26 46 48 14-22 28-40 46-48 34-12 74 8 86 44" stroke="#F4B72B" strokeWidth="8" fill="none" />
    <circle cx="210" cy="112" r="21" fill="#FFF6E4" /><path d="M210 95l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#D8232A" strokeWidth="3" />
    </g>
    </g>
    </g>
    </svg>
  );
}
