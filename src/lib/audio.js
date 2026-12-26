let contexto = null;

/** Un solo motor de sonido para la voz y la música. El navegador lo despierta con el primer toque. */
export function motorDeAudio() {
  contexto ??= new AudioContext();
  if (contexto.state === 'suspended') contexto.resume().catch(() => {});
  return contexto;
}
