import { lazy, Suspense, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso.jsx';
import BotonMusica from '../components/BotonMusica.jsx';
import BotonVoz from '../components/BotonVoz.jsx';
import CapitanOli from '../components/CapitanOli.jsx';
import Capitulo from '../components/Capitulo.jsx';
import Contador from '../components/Contador.jsx';
import BarcoFondo from '../components/escenas/BarcoFondo.jsx';
import BarcoFrente from '../components/escenas/BarcoFrente.jsx';
import CieloDeDia from '../components/escenas/CieloDeDia.jsx';
import CorazonesFlotantes from '../components/escenas/CorazonesFlotantes.jsx';
import MapaDelTesoro from '../components/escenas/MapaDelTesoro.jsx';
import Olas from '../components/escenas/Olas.jsx';
import PortadaAtardecer from '../components/escenas/PortadaAtardecer.jsx';
import PortadaCorazon from '../components/escenas/PortadaCorazon.jsx';
import FrasesAlTocar from '../components/FrasesAlTocar.jsx';
import Galeria from '../components/Galeria.jsx';
import Icono from '../components/Icono.jsx';
import NavegantaKarlita from '../components/NavegantaKarlita.jsx';
import Resaltado from '../components/Resaltado.jsx';
import Video from '../components/Video.jsx';
import { useContenido } from '../hooks/useContenido.js';
import { useVoz } from '../hooks/useVoz.js';
import { api } from '../services/api.js';
import '../styles/historia.css';

const VisorPdf = lazy(() => import('../components/VisorPdf.jsx'));
const PORTADAS = [PortadaAtardecer, PortadaCorazon];

function Pdf({ pdf, nombre, titulo }) {
  const archivo = pdf.find((p) => p.nombre === nombre);
  if (!archivo) return <p className="panel">Este documento todavía no está en el barco.</p>;
  return <Suspense fallback={<p className="panel">Desenrollando el pergamino…</p>}><VisorPdf url={archivo.url} titulo={titulo} /></Suspense>;
}

function BotonSalir({ children }) {
  const navegar = useNavigate();
  const volver = async () => { await api.cerrarCofre().catch(() => {}); navegar('/'); };
  return <button type="button" className="chip chip-rojo chip-grande" onClick={volver}><Icono nombre="candado" />{children}</button>;
}

export default function Historia() {
  const { contenido, error, reintentar } = useContenido();
  const voz = useVoz();
  const [abierto, setAbierto] = useState({ tesoro: false, ingenieros: false });
  const alternar = (cual) => setAbierto({ ...abierto, [cual]: !abierto[cual] });

  if (error) return <Aviso texto={error} alReintentar={reintentar} />;
  if (!contenido) return <Aviso texto="Levando anclas…" />;
  const { historia: h, carta, fotos, pdf, desde, visitas, musica } = contenido;
  if (!h) return <Aviso texto="La historia todavía no llega al barco." alReintentar={reintentar} />;

  return (
    <FrasesAlTocar frases={h.frases}>
      <main>
        <header className="portada">
          <div className="portada-cielo">
            <CieloDeDia />
            <div className="portada-salir"><BotonSalir>Salir</BotonSalir></div>
            <div className="ancho portada-centro">
              <div className="portada-texto">
                <h1>{h.portada.nombre} <span>{h.portada.linea}</span><strong>{h.portada.remate}</strong></h1>
                <p className="globo">{h.portada.texto}</p>
                <BotonVoz frase="portada" voz={voz} capitulo="portada" />
              </div>
              <div className="barco">
                <div className="barco-mece">
                  <BarcoFondo />
                  <div className="barco-oli"><CapitanOli estado="saludo" vista="20 0 424 520" /></div>
                  <div className="barco-karlita"><NavegantaKarlita vista="30 10 340 500" /></div>
                  <BarcoFrente />
                </div>
              </div>
            </div>
          </div>
          <section className="ancho balsa" aria-label="Tiempo juntos">
            <p>Llevamos navegando juntos</p>
            <Contador desde={desde} />
          </section>
          <Olas />
        </header>

        <Capitulo numero={1} titulo={h.fotos.titulo} tono="madera"><Galeria fotos={fotos} /></Capitulo>

        <Capitulo numero={2} titulo={h.codigo.titulo} tono="tormenta" frase="codigo" voz={voz} fondo={<div className="relampago" aria-hidden="true" />}>
          <div className="ancho versos">{h.codigo.versos.map((v) => <p key={v} className="panel"><Resaltado texto={v} /></p>)}</div>
        </Capitulo>

        <Capitulo numero={3} titulo={h.amanecer.titulo} tono="amanecer" frase="amanecer" voz={voz} fondo={<div className="sol" aria-hidden="true" />}>
          <div className="ancho amanecer">
            {h.amanecer.parrafos.map((p) => <p key={p} className="panel">{p}</p>)}
            <div className="panel fe"><h3>{h.amanecer.fe.titulo}</h3><p>{h.amanecer.fe.texto}</p></div>
          </div>
        </Capitulo>

        <Capitulo numero={4} titulo={h.tesoro.titulo} tono="mar" frase="tesoro" voz={voz}>
          <div className="ancho">
            <div className="tesoro">
              <div className="tesoro-guia">
                <p className="globo">{h.tesoro.globo}</p>
                <CapitanOli estado={abierto.tesoro ? 'feliz' : 'reposo'} boca={voz.suena === 'tesoro' ? voz.boca : null} vista="20 0 420 490" />
              </div>
              <div className="mapa">
                <MapaDelTesoro />
                <div className="mapa-botones">
                  <button type="button" className="boton" aria-expanded={abierto.tesoro} onClick={() => alternar('tesoro')}>{abierto.tesoro ? 'Guardar' : h.tesoro.boton}</button>
                  {carta && <Link className="boton boton-rosa" to="/carta">{h.tesoro.botonCarta}</Link>}
                </div>
              </div>
            </div>
            {abierto.tesoro && <Pdf pdf={pdf} nombre={h.tesoro.pdf} titulo={h.tesoro.boton} />}
          </div>
        </Capitulo>

        <Capitulo numero={5} titulo={h.ingenieros.titulo} tono="puerto" frase="ingenieros" voz={voz}>
          <div className="ancho">
            <div className="equipo">
              <p className="globo"><Resaltado texto={h.ingenieros.poema} /></p>
              <div className="pareja"><NavegantaKarlita feliz vista="10 10 380 520" /><CapitanOli estado="feliz" vista="16 0 454 545" /></div>
            </div>
            <div className="panel intento">
              <h3>{h.ingenieros.intento}</h3>
              <button type="button" className="boton" aria-expanded={abierto.ingenieros} onClick={() => alternar('ingenieros')}>{abierto.ingenieros ? 'Cerrar carta' : h.ingenieros.boton}</button>
            </div>
            {abierto.ingenieros && <Pdf pdf={pdf} nombre={h.ingenieros.pdf} titulo={h.ingenieros.intento} />}
            <p className="consigna">{h.ingenieros.frase} <strong>{h.ingenieros.remate}</strong></p>
          </div>
        </Capitulo>

        <Capitulo numero={6} titulo={h.mares.titulo} tono="rojo" frase="mares" voz={voz}>
          <div className="ancho mares">
            {fotos[0] && <div className="retrato"><img src={fotos[0].url} alt={fotos[0].alt} style={{ objectPosition: fotos[0].foco }} /><CorazonesFlotantes /></div>}
            <div className="escenas">
              <p className="globo">{h.mares.globo}</p>
              {h.mares.escenas.map((e) => <p key={e.nombre} className="panel"><strong>{e.nombre}</strong>{e.texto}</p>)}
              <p className="panel yo"><strong>{h.mares.yo.titulo}</strong>{h.mares.yo.texto}</p>
            </div>
          </div>
        </Capitulo>

        <Capitulo numero={7} titulo={h.videos.titulo} tono="noche">
          <div className="ancho videos">{h.videos.lista.map((v, i) => <Video key={v.id} {...v} Portada={PORTADAS[i % PORTADAS.length]} />)}</div>
        </Capitulo>

        <footer className="capitulo tono-cielo final">
          <h2 className="titulo">{h.final.titulo}</h2>
          <p>{h.final.firma}</p>
          <div className="final-botones"><BotonVoz frase="final" voz={voz} capitulo="final" /><BotonSalir>Volver al cofre</BotonSalir></div>
          <div className="pareja"><CapitanOli estado="feliz" vista="16 0 454 610" /><NavegantaKarlita feliz vista="20 10 360 590" /></div>
          <div className="continuara">
            <p>Continuará…</p>
            <p className="visitas">{visitas === 1 ? 'Este cofre se ha abierto 1 vez' : `Este cofre se ha abierto ${visitas} veces`}</p>
          </div>
        </footer>
      </main>
      <BotonMusica url={musica} flotante />
    </FrasesAlTocar>
  );
}
