import { motorDeAudio } from './audio.js';

/**
 * Música de fondo. Siempre suena más bajo que la voz, baja todavía más mientras el capitán habla
 * y se detiene mientras haya un video o la página esté oculta.
 */
const NORMAL = 0.18;
const CON_VOZ = 0.05;
const GUARDADO = 'aniversario:musica';

const pausas = new Set();
const oyentes = new Set();
let pista = null;
let volumen = null;
let hablando = false;
let encendida = leerGusto();
let sonando = false;

function leerGusto() {
  try { return localStorage.getItem(GUARDADO) !== 'no'; } catch { return true; }
}
function avisar(valor) {
  if (sonando === valor) return;
  sonando = valor;
  oyentes.forEach((f) => f());
}
function ajustarVolumen() {
  volumen?.gain.setTargetAtTime(hablando ? CON_VOZ : NORMAL, volumen.context.currentTime, 0.25);
}

function actualizar() {
  if (!pista) return;
  if (!encendida || pausas.size) { pista.pause(); return; }
  motorDeAudio();
  // Sin un toque previo el navegador no deja sonar: se intenta otra vez en el siguiente
  pista.play().catch(() => window.addEventListener('pointerup', actualizar, { once: true }));
}

export function ponerMusica(url) {
  if (!url || pista) return;
  const motor = motorDeAudio();
  pista = Object.assign(new Audio(url), { loop: true });
  pista.onplaying = () => avisar(true);
  pista.onpause = () => avisar(false);
  volumen = new GainNode(motor, { gain: hablando ? CON_VOZ : NORMAL });
  new MediaElementAudioSourceNode(motor, { mediaElement: pista }).connect(volumen).connect(motor.destination);
  actualizar();
}

export function quitarMusica() {
  if (!pista) return;
  pista.pause();
  pista.onplaying = null;
  pista.onpause = null;
  pista.removeAttribute('src');
  pista.load();
  volumen.disconnect();
  pista = null;
  volumen = null;
  pausas.clear();
  avisar(false);
}

export function alternarMusica() {
  encendida = !sonando;
  if (encendida) pausas.clear(); // tocar el botón manda sobre cualquier pausa
  try { localStorage.setItem(GUARDADO, encendida ? 'si' : 'no'); } catch { /* solo se pierde la preferencia */ }
  actualizar();
}

export function pausarPor(motivo, pausar) {
  if (pausar) pausas.add(motivo); else pausas.delete(motivo);
  actualizar();
}

export function bajarPorVoz(habla) {
  hablando = habla;
  ajustarVolumen();
}

document.addEventListener('visibilitychange', () => pausarPor('oculta', document.hidden));

export const suscribirse = (f) => { oyentes.add(f); return () => oyentes.delete(f); };
export const estaSonando = () => sonando;
