import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BotonMusica from '../components/BotonMusica.jsx';
import CapitanOli from '../components/CapitanOli.jsx';
import Cofre3D from '../components/Cofre3D.jsx';
import Contador from '../components/Contador.jsx';
import NocheEnElMar from '../components/escenas/NocheEnElMar.jsx';
import Icono from '../components/Icono.jsx';
import { useSesion } from '../context/Sesion.jsx';
import { useEspera } from '../hooks/useEspera.js';
import { useVoz } from '../hooks/useVoz.js';
import { quitarMusica } from '../lib/musica.js';
import { api } from '../services/api.js';
import '../styles/cofre.css';

const TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Pista', '0', 'Borrar'];
const FRASES = {
  saludo: '¡Karlita! Dime la fecha secreta y suelto la llave del cofre.',
  pista: 'La pista es: día, mes y año en que empezó nuestra aventura.',
  error: '¡Rayos! Esa no es la fecha. Piensa en el día en que zarpamos.',
  llave: '¡Ahí viene la llave!',
};

export default function Cofre() {
  const { usuario, salir } = useSesion();
  const navegar = useNavigate();
  const cofre = useRef(null);
  const [clave, setClave] = useState('');
  const [frase, setFrase] = useState('saludo');
  const [paso, setPaso] = useState('cerrado'); // cerrado | revisando | abriendo | abierto
  const [aviso, setAviso] = useState(null);
  const [contenido, setContenido] = useState(null);
  const [conVoz, setConVoz] = useState(true);
  const [restan, esperar] = useEspera();
  const { boca, hablar, callar } = useVoz();
  const bloqueado = paso !== 'cerrado' || restan > 0;

  const decir = (id) => { if (conVoz) hablar(id); };

  async function revisar(intento) {
    setPaso('revisando');
    try {
      await api.abrirCofre(intento);
      setFrase('llave');
      setPaso('abriendo');
      decir('llave');
      cofre.current.abrir();
      setContenido(await api.contenido().catch(() => null));
    } catch (e) {
      setPaso('cerrado');
      cofre.current?.error();
      if (e.codigo === 'CLAVE_INCORRECTA') { setFrase('error'); decir('error'); }
      else setAviso(e.message);
      if (e.espera) esperar(e.espera);
    }
  }

  function pulsar(tecla) {
    if (bloqueado) return;
    setAviso(null);
    const base = frase === 'error' && clave.length === 6 ? '' : clave;
    if (tecla === 'Pista') { setClave(base); setFrase('pista'); decir('pista'); return; }
    if (tecla === 'Borrar') { setClave(base.slice(0, -1)); return; }
    if (base.length === 6) return;
    if (frase === 'error') setFrase('saludo');
    const nueva = base + tecla;
    setClave(nueva);
    cofre.current?.toque();
    if (nueva.length === 6) revisar(nueva);
  }

  useEffect(() => quitarMusica(), []); // con el cofre cerrado no hay música

  // También se puede escribir con el teclado
  const pulsarActual = useRef(pulsar);
  useEffect(() => { pulsarActual.current = pulsar; });
  useEffect(() => {
    const teclear = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^\d$/.test(e.key)) pulsarActual.current(e.key);
      else if (e.key === 'Backspace') pulsarActual.current('Borrar');
    };
    window.addEventListener('keydown', teclear);
    return () => window.removeEventListener('keydown', teclear);
  }, []);

  const fallo = frase === 'error' || Boolean(aviso);
  const animo = paso === 'abriendo' ? 'feliz' : fallo ? 'triste' : clave ? 'asombro' : 'reposo';
  const color = (i) => (fallo && clave.length === 6 ? 'mal' : i < clave.length ? 'llena' : '');

  return (
    <main className={`cofre ${paso === 'abierto' ? 'cofre-abierto' : ''}`}>
      <NocheEnElMar />
      {paso === 'abierto' && <div className="cofre-rayos" aria-hidden="true"><div /></div>}

      <nav className="barra" aria-label="Opciones">
        {usuario.rol !== 'usuario' && <Link className="chip" to="/bitacora"><Icono nombre="bitacora" /><span>Bitácora</span></Link>}
        <BotonMusica url={contenido?.musica} />
        <button type="button" className="chip" aria-pressed={conVoz} onClick={() => { if (conVoz) callar(); setConVoz(!conVoz); }}>
          <Icono nombre={conVoz ? 'voz' : 'silencio'} /><span>{conVoz ? 'Voz sí' : 'Voz no'}</span>
        </button>
        <button type="button" className="chip chip-rojo" onClick={() => salir().catch((e) => setAviso(e.message))}><Icono nombre="salir" /><span>Cerrar sesión</span></button>
      </nav>

      <div className="cofre-centro">
        <Cofre3D ref={cofre} alAbrir={() => { setPaso('abierto'); decir('bienvenida'); }} />

        {paso !== 'abierto' ? (
          <section className="candado" aria-label="Candado del cofre">
            <div className="candado-guia">
              <button type="button" aria-label="Oír al capitán Oli" onClick={() => decir(frase)}>
                <CapitanOli estado={animo} boca={boca} vista="40 0 350 410" />
              </button>
              <p className="globo" aria-live="polite">{aviso ?? FRASES[frase]}</p>
            </div>
            <div className="pergamino candado-panel">
              <div className="casillas" role="status" aria-label={`${clave.length} de 6 números`}>
                {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={color(i)}>{clave[i] ?? ''}</span>)}
              </div>
              <div className="teclas">
                {TECLAS.map((t) => <button key={t} type="button" className={`tecla tecla-${t.toLowerCase()}`} disabled={bloqueado} onClick={() => pulsar(t)}>{t}</button>)}
              </div>
            </div>
          </section>
        ) : (
          <section className="bienvenida">
            <h1 className="titulo">¡Bienvenida, Karlita!<span>Feliz aniversario</span></h1>
            {contenido && (
              <div className="pergamino">
                <p>Llevamos navegando juntos:</p>
                <Contador desde={contenido.desde} tipo="rojo" />
              </div>
            )}
            <button type="button" className="boton boton-grande" onClick={() => navegar('/historia')}>¡A zarpar!</button>
          </section>
        )}
      </div>
    </main>
  );
}
