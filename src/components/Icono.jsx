const TRAZOS = {
  candado: <><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M4 11h16v11H4z" fill="currentColor" /></>,
  voz: <><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor" /><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></>,
  silencio: <><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor" /><path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></>,
  bitacora: <path d="M5 3h12l3 3v15H5zM9 9h7M9 13h7M9 17h4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />,
  salir: <path d="M10 4H4v16h6M9 12h11M16 8l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />,
};

export default function Icono({ nombre }) {
  return <svg className="icono" viewBox="0 0 24 24" aria-hidden="true">{TRAZOS[nombre]}</svg>;
}
