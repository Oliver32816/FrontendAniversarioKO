export default function Aviso({ texto, alReintentar }) {
  return (
    <main className="aviso">
      <p className="globo" role="status">{texto}</p>
      {alReintentar && <button type="button" className="boton" onClick={alReintentar}>Intentar de nuevo</button>}
    </main>
  );
}
