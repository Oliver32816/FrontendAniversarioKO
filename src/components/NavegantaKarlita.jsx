/** Karlita, la navegante. */
export default function NavegantaKarlita({ feliz = false, vista = '0 0 400 760' }) {
  const boca = feliz ? 'risa' : 'sonrisa';
  const ojos = feliz ? 'felices' : 'abiertos';

  return (
    <svg className="personaje ka" data-boca={boca} data-ojos={ojos} data-vivo="si" viewBox={vista} role="img" aria-label="Karlita, navegante de lentes con un mapa del tesoro">
    <g className="a-todo" stroke="#17110D" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
    {/* pelo atrás */}
    <g className="a-pelo"><path d="M136 130C92 190 104 290 70 372c18 2 30-4 38-14-4 30-14 46-24 60 30 0 52-14 64-34l6 30 46-40 46 40 6-30c12 20 34 34 64 34-10-14-20-30-24-60 8 10 20 16 38 14-34-82-22-182-66-242z" fill="#6B3A1E" />
    <path d="M88 332c-4 14-10 28-18 40 18 2 30-4 38-14-4 30-14 46-24 60 30 0 52-14 64-34-10-20-32-34-60-52zM312 332c4 14 10 28 18 40-18 2-30-4-38-14 4 30 14 46 24 60-30 0-52-14-64-34 10-20 32-34 60-52z" fill="#D9963F" /></g>
    {/* piernas */}
    <path d="M154 560l-4 70h42l6-70zM246 560l4 70h-42l-6-70z" fill="#E9B48B" />
    <path d="M142 616h54l-4 104c2 10 2 16 0 22h-74c-6-18 6-30 24-34z" fill="#A9382B" /><path d="M258 616h-54l4 104c-2 10-2 16 0 22h74c6-18-6-30-24-34z" fill="#A9382B" />
    <path d="M136 608h64v26h-64zM200 608h64v26h-64z" fill="#FFF6E4" /><path d="M118 742h74M208 742h74" strokeWidth="11" />
    <path d="M156 652l26 12-26 12 26 12M244 652l-26 12 26 12-26 12" stroke="#F4B72B" strokeWidth="5" fill="none" />
    {/* falda */}
    <path d="M150 446C136 500 120 540 108 578l36-8 18 16 38-10 38 10 18-16 36 8c-12-38-28-78-42-132z" fill="#5A3A8C" />
    <path d="M144 570l20-96M200 576v-98M256 570l-20-96" fill="none" strokeWidth="4" />
    {/* torso: chamarra de navegante */}
    <path d="M180 258h40v50h-40z" fill="#CF9366" />
    <path d="M144 304c-14 8-22 20-24 36l24 116h112l24-116c-2-16-10-28-24-36l-34-12h-44z" fill="#E6E9F2" />
    <path d="M176 296l24 70 24-70" fill="#EF6A4D" /><path d="M200 366v90" fill="none" strokeWidth="5" />
    <path d="M146 430h108v30H146z" fill="#7A3E1D" /><path d="M184 424h32v42h-32z" fill="#F4B72B" />
    <path d="M132 340c4 26 8 46 14 66M268 340c-4 26-8 46-14 66" fill="none" stroke="#9BA3BA" strokeWidth="7" />
    {/* pañuelo */}
    <path d="M158 294c26 20 58 20 84 0l8 20c-30 24-70 24-100 0z" fill="#17A0A8" />
    <g className="a-pan"><path d="M224 318c28 6 44 24 78 18-8 14-16 18-26 20l10 16c-34 2-56-20-70-46z" fill="#17A0A8" /></g>
    <circle cx="222" cy="318" r="11" fill="#F4B72B" />
    {/* mapa y brazos */}
    <path d="M102 416l64-14 68 16 66-14 6 92-68 14-68-16-64 14z" fill="#F5D998" />
    <path d="M166 402l4 92M234 418l4 92" fill="none" strokeWidth="4" />
    <path d="M122 448c20-18 40 20 62 2s30-16 44 2 24 14 32 6" stroke="#8A5A24" strokeWidth="5" strokeDasharray="3 12" fill="none" /><path d="M264 444l18 18M282 444l-18 18" stroke="#D8232A" strokeWidth="8" />
    <path d="M142 312c-32 14-58 72-58 118l28 26 26-20c-8-34 6-56 20-72z" fill="#E6E9F2" /><path d="M258 312c32 14 58 72 58 118l-28 26-26-20c8-34-6-56-20-72z" fill="#E6E9F2" />
    <path d="M80 424l36 34 26-18-14-22zM320 424l-36 34-26-18 14-22z" fill="#17A0A8" />
    <path d="M98 448c-6 18 4 32 20 32s26-14 22-34l-14-6zM302 448c6 18-4 32-20 32s-26-14-22-34l14-6z" fill="#F2C39B" /><path d="M112 466l4 12M126 464l2 12M288 466l-4 12M274 464l-2 12" strokeWidth="4" />
    {/* cabeza */}
    <g className="a-cab">
    <path d="M142 158c-6 48 6 86 30 106 16 14 40 14 56 0 24-20 36-58 30-106-20-28-96-28-116 0z" fill="#F7CDA8" />
    <path d="M172 266c16 13 40 13 56 0-10 18-46 18-56 0z" fill="#CF9366" stroke="none" />
    <g className="v o-abiertos"><g className="a-par">
    <path d="M154 214c2-20 34-24 40-2 0 20-10 26-22 26s-18-10-18-24zM246 214c-2-20-34-24-40-2 0 20 10 26 22 26s18-10 18-24z" fill="#fff" stroke="none" />
    <g stroke="none"><ellipse cx="175" cy="217" rx="13" ry="16" fill="#8A5520" /><ellipse cx="225" cy="217" rx="13" ry="16" fill="#8A5520" /><ellipse cx="175" cy="218" rx="7" ry="9" fill="#17110D" /><ellipse cx="225" cy="218" rx="7" ry="9" fill="#17110D" /><circle cx="180" cy="210" r="5" fill="#fff" /><circle cx="230" cy="210" r="5" fill="#fff" /><circle cx="171" cy="226" r="3" fill="#fff" /><circle cx="221" cy="226" r="3" fill="#fff" /></g>
    <path d="M148 210c6-20 40-24 47 0M148 210l-8-6M252 210c-6-20-40-24-47 0M252 210l8-6" fill="none" strokeWidth="7" />
    </g></g>
    <g className="v o-felices"><path d="M152 222c6-20 34-20 42 0M248 222c-6-20-34-20-42 0" fill="none" strokeWidth="7" /></g>
    <path d="M154 184c10-8 24-10 36-4M246 184c-10-8-24-10-36-4" stroke="#4A2612" strokeWidth="7" fill="none" />
    <g strokeWidth="5" fill="#BFE6F5" fillOpacity=".22"><path d="M142 204c0-10 6-14 16-14h28c8 0 12 6 12 14-2 28-12 42-30 42s-26-16-26-42zM258 204c0-10-6-14-16-14h-28c-8 0-12 6-12 14 2 28 12 42 30 42s26-16 26-42z" /></g><path d="M197 206h6" strokeWidth="5" />
    <path d="M150 200l12-4M210 200l12-4" stroke="#fff" strokeWidth="4" />
    <path d="M200 232l5 9-8 2" fill="none" strokeWidth="3.5" />
    <ellipse cx="156" cy="250" rx="11" ry="6" fill="#F0805F" opacity=".55" stroke="none" /><ellipse cx="244" cy="250" rx="11" ry="6" fill="#F0805F" opacity=".55" stroke="none" />
    <path className="v b-sonrisa" d="M184 257c10 8 24 8 34-2" fill="none" strokeWidth="5" />
    <g className="v b-a"><path d="M184 252c12 4 24 4 34-1 0 16-8 24-18 24s-16-10-16-23z" fill="#7C1520" strokeWidth="5" /></g>
    <g className="v b-risa"><path d="M176 250c18 6 34 6 50 0-2 20-12 29-26 29s-24-10-24-29z" fill="#7C1520" strokeWidth="5" /><path d="M180 254c16 4 28 4 42 0l-3 9c-12 3-24 3-36 0z" fill="#fff" stroke="none" /></g>
    {/* fleco abierto */}
    <path d="M200 96c-54-6-86 30-80 92 2 28 8 44 14 58 2-36 14-62 34-82 14-14 26-26 32-40 6 14 18 26 32 40 20 20 32 46 34 82 6-14 12-30 14-58 6-62-26-98-80-92z" fill="#6B3A1E" />
    <path d="M134 246c-6-14-12-30-14-58 8 4 18 2 26 6-6 14-10 32-12 52zM266 246c6-14 12-30 14-58-8 4-18 2-26 6 6 14 10 32 12 52z" fill="#D9963F" />
    <path d="M148 142c8-14 20-22 34-26M252 142c-8-14-20-22-34-26" stroke="#B8713A" strokeWidth="6" fill="none" />
    {/* gorra de navegante */}
    <path d="M128 122c-12-52 28-86 74-88 48-2 86 34 72 84-46-16-98-14-146 4z" fill="#FFF6E4" />
    <path d="M126 128c46-22 102-24 148-6l4-22c-50-18-108-16-156 6z" fill="#EF6A4D" />
    <path d="M186 60c-8 12-10 24-8 36M232 60c8 10 10 22 8 34" fill="none" strokeWidth="4" />
    <path d="M200 128c-24-16-31-27-23-39 6-9 18-7 23 4 5-11 17-13 23-4 8 12 1 23-23 39z" fill="#F4B72B" strokeWidth="5" />
    </g>
    </g>
    </svg>
  );
}
