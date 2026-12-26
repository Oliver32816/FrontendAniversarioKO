/* Voz del Capitán Oli: reproduce una frase y avisa la forma de la boca en cada momento.
   VozOli.decir('saludo', { boca: f => …, fin: () => … }); VozOli.callar(); */
(function () {
  const DATOS = /*DATOS*/;
  let ctx, actual = null, turno = 0;
  const listos = {};
  function preparar(id) {
    if (!listos[id]) {
      const b = atob(DATOS[id]), u = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      listos[id] = ctx.decodeAudioData(u.buffer);
    }
    return listos[id];
  }
  function callar() {
    turno++;
    if (!actual) return;
    const a = actual; actual = null;
    clearInterval(a.reloj); a.fuente.onended = null;
    try { a.fuente.stop(); } catch (e) { /* ya terminó */ }
    a.fin();
  }
  async function decir(id, op) {
    op = op || {};
    const fin = () => { if (op.boca) op.boca(null); if (op.fin) op.fin(); };
    callar();
    const mio = turno;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !DATOS[id]) return fin();
    try {
      ctx = ctx || new AC();
      if (ctx.state === 'suspended') await ctx.resume();
      const audio = await preparar(id);
      if (mio !== turno) return fin();
      const fuente = ctx.createBufferSource(), an = ctx.createAnalyser();
      fuente.buffer = audio; an.fftSize = 1024; an.smoothingTimeConstant = 0.35;
      fuente.connect(an); an.connect(ctx.destination);
      const onda = new Uint8Array(1024), esp = new Uint8Array(512), hz = ctx.sampleRate / 1024;
      let ultima = '';
      const reloj = setInterval(() => {
        an.getByteTimeDomainData(onda); an.getByteFrequencyData(esp);
        let e = 0; for (let i = 0; i < 1024; i++) { const v = (onda[i] - 128) / 128; e += v * v; }
        const vol = Math.sqrt(e / 1024), banda = (a, b) => { let s = 0, n = 0; for (let i = Math.floor(a / hz); i < b / hz; i++) { s += esp[i]; n++; } return s / (n || 1); };
        const baja = banda(200, 550), media = banda(650, 1300), alta = banda(1800, 3200);
        const f = vol < 0.03 ? 'sonrisa' : alta > media * 0.92 ? 'e' : baja > media * 1.22 ? 'o' : 'a';
        if (f !== ultima) { ultima = f; if (op.boca) op.boca(f); }
      }, 75);
      actual = { fuente, reloj, fin };
      fuente.onended = () => { if (actual && actual.fuente === fuente) { clearInterval(reloj); actual = null; fin(); } };
      fuente.start();
    } catch (e) { fin(); }
  }
  window.VozOli = { decir, callar, frases: Object.keys(DATOS) };
})();
