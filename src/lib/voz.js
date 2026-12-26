import { motorDeAudio } from './audio.js';
import { bajarPorVoz } from './musica.js';

/** Voz del capitán: reproduce una frase del servidor y avisa la forma de la boca en cada momento. */
let actual = null;
let turno = 0;
const listas = new Map();

async function cargar(id) {
  const r = await fetch(`/api/archivos/audios/${id}.mp3`, { credentials: 'same-origin' });
  if (!r.ok) throw new Error(`No se pudo cargar la voz: ${id}`);
  return motorDeAudio().decodeAudioData(await r.arrayBuffer());
}

function obtener(id) {
  if (!listas.has(id)) listas.set(id, cargar(id).catch((e) => { listas.delete(id); throw e; }));
  return listas.get(id);
}

function formaDeBoca(analizador, onda, espectro, hz) {
  analizador.getByteTimeDomainData(onda);
  analizador.getByteFrequencyData(espectro);
  let energia = 0;
  for (const v of onda) energia += ((v - 128) / 128) ** 2;
  if (Math.sqrt(energia / onda.length) < 0.03) return 'sonrisa';
  const banda = (desde, hasta) => {
    let suma = 0, n = 0;
    for (let i = Math.floor(desde / hz); i < hasta / hz; i++) { suma += espectro[i]; n++; }
    return suma / n;
  };
  const media = banda(650, 1300);
  if (banda(1800, 3200) > media * 0.92) return 'e';
  return banda(200, 550) > media * 1.22 ? 'o' : 'a';
}

export function callar() {
  turno++;
  if (!actual) return;
  const { fuente, reloj, terminar } = actual;
  actual = null;
  clearInterval(reloj);
  fuente.onended = null;
  fuente.stop();
  terminar();
}

/** Debe llamarse a partir de un toque o un clic: los navegadores bloquean el sonido automático. */
export async function decir(id, { alMover, alTerminar } = {}) {
  callar();
  const mio = turno;
  const terminar = () => { bajarPorVoz(false); alMover?.(null); alTerminar?.(); };
  try {
    const contexto = motorDeAudio();
    const audio = await obtener(id);
    if (mio !== turno) return terminar();

    const fuente = new AudioBufferSourceNode(contexto, { buffer: audio });
    const analizador = new AnalyserNode(contexto, { fftSize: 1024, smoothingTimeConstant: 0.35 });
    fuente.connect(analizador).connect(contexto.destination);
    const onda = new Uint8Array(1024), espectro = new Uint8Array(512), hz = contexto.sampleRate / 1024;
    let ultima = null;
    const reloj = setInterval(() => {
      const forma = formaDeBoca(analizador, onda, espectro, hz);
      if (forma !== ultima) alMover?.(ultima = forma);
    }, 75);
    actual = { fuente, reloj, terminar };
    fuente.onended = () => {
      if (actual?.fuente !== fuente) return;
      clearInterval(reloj);
      actual = null;
      terminar();
    };
    bajarPorVoz(true);
    fuente.start();
  } catch (e) {
    console.warn(e.message);
    terminar();
  }
}
