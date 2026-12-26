/** Convierte *texto* en resaltado y respeta los saltos de línea. */
export default function Resaltado({ texto }) {
  return texto.split('\n').map((linea, i) => (
    <span key={i} className="linea">
      {linea.split(/\*(.+?)\*/).map((parte, j) => (j % 2 ? <strong key={j}>{parte}</strong> : parte))}
    </span>
  ));
}
