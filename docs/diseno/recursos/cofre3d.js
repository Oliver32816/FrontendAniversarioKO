/* Cofre 3D con sombreado de caricatura y contorno de tinta.
   Uso: const c = Cofre3D.crear(canvas, { quieto, alAbrir }); c.pista(n); c.error(); c.abrir(); c.destruir(); */
(function () {
  const TINTA = 0x17110d;
  const suave = (t) => t * t * (3 - 2 * t);
  const rebote = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const tramo = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  function crear(canvas, op) {
    const T = window.THREE;
    if (!T) return null;
    let r;
    try { r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true }); } catch (e) { return null; }
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const escena = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 60);
    const luz = new T.DirectionalLight(0xfff2d6, 2.6); luz.position.set(-4, 6, 6); escena.add(luz);
    escena.add(new T.HemisphereLight(0xbfe3ff, 0x5a3a6a, 1.5));
    const brillo = new T.PointLight(0xffc53a, 0, 9, 1.2); brillo.position.set(0, 1.5, 0.2);

    const grad = new T.DataTexture(new Uint8Array([95, 175, 255]), 3, 1, T.RedFormat);
    grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true;
    const mats = {};
    const mat = (c) => mats[c] || (mats[c] = new T.MeshToonMaterial({ color: c, gradientMap: grad }));
    const tinta = (g) => {
      const m = new T.MeshBasicMaterial({ color: TINTA, side: T.BackSide });
      m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * ' + g.toFixed(3) + ';'); };
      m.customProgramCacheKey = () => 'tinta' + g;
      return m;
    };
    const mt = { fino: tinta(0.022), medio: tinta(0.034) }, negro = new T.MeshBasicMaterial({ color: TINTA });
    const geos = [];
    function pieza(geo, color, padre, x, y, z, g) {
      geos.push(geo);
      const m = new T.Mesh(geo, mat(color)); m.position.set(x || 0, y || 0, z || 0);
      if (g !== 0) {
        const k = g || 0.03; let o;
        if (geo.type === 'BoxGeometry') {
          const p = geo.parameters; o = new T.Mesh(geo, mats.back || (mats.back = new T.MeshBasicMaterial({ color: TINTA, side: T.BackSide })));
          o.scale.set(1 + 2 * k / p.width, 1 + 2 * k / p.height, 1 + 2 * k / p.depth);
        } else o = new T.Mesh(geo, k < 0.03 ? mt.fino : mt.medio);
        m.add(o);
      }
      padre.add(m); return m;
    }
    const caja = (w, h, d) => new T.BoxGeometry(w, h, d);

    const cofre = new T.Group(); escena.add(cofre); cofre.add(brillo);
    const W = 3.3, H = 1.35, D = 2.1, MAD = [0xa8592a, 0x964b20, 0xb5662f], ORO = 0xf6b92c, HIERRO = 0x4a5570;
    // caja: tablas por los cuatro lados, con hueco al centro
    for (let i = 0; i < 3; i++) {
      const y = H / 6 + i * H / 3, h = H / 3 - 0.015;
      pieza(caja(W, h, 0.16), MAD[i], cofre, 0, y, D / 2 - 0.08);
      pieza(caja(W, h, 0.16), MAD[(i + 1) % 3], cofre, 0, y, -D / 2 + 0.08);
      pieza(caja(0.16, h, D - 0.32), MAD[(i + 2) % 3], cofre, -W / 2 + 0.08, y, 0);
      pieza(caja(0.16, h, D - 0.32), MAD[i], cofre, W / 2 - 0.08, y, 0);
    }
    // vetas
    [[-0.45, 0.24, 0.5], [0.35, 1.16, 0.6], [-0.35, 1.02, 0.35], [0.5, 0.2, 0.4], [-0.52, 0.68, 0.3]].forEach((v) => { const g = caja(v[2], 0.022, 0.01); geos.push(g); const m = new T.Mesh(g, negro); m.position.set(v[0], v[1], D / 2 + 0.004); cofre.add(m); });
    // base y flejes
    pieza(caja(W + 0.34, 0.2, D + 0.34), HIERRO, cofre, 0, 0.0, 0);
    [-1.08, 1.08].forEach((x) => { pieza(caja(0.34, H, 0.1), HIERRO, cofre, x, H / 2, D / 2 + 0.05); pieza(caja(0.34, H, 0.1), HIERRO, cofre, x, H / 2, -D / 2 - 0.05); });
    [-1, 1].forEach((s) => { [-1, 1].forEach((f) => pieza(caja(0.26, H, 0.26), ORO, cofre, s * (W / 2 - 0.05), H / 2, f * (D / 2 - 0.05))); });
    pieza(caja(W + 0.1, 0.16, 0.14), ORO, cofre, 0, H - 0.06, D / 2 + 0.05); pieza(caja(W + 0.1, 0.16, 0.14), ORO, cofre, 0, H - 0.06, -D / 2 - 0.05);
    [-1, 1].forEach((s) => pieza(caja(0.14, 0.16, D), ORO, cofre, s * (W / 2 + 0.03), H - 0.06, 0));
    const remache = new T.SphereGeometry(0.065, 12, 8);
    [-1.08, 1.08].forEach((x) => [0.3, 0.72, 1.08].forEach((y) => pieza(remache, ORO, cofre, x, y, D / 2 + 0.11, 0.02)));
    // argollas laterales
    [-1, 1].forEach((s) => { const a = pieza(new T.TorusGeometry(0.27, 0.065, 10, 24), ORO, cofre, s * (W / 2 + 0.12), 0.68, 0, 0.024); a.rotation.y = Math.PI / 2; });

    // tapa: gira sobre la bisagra trasera
    const bisagra = new T.Group(); bisagra.position.set(0, H + 0.03, -D / 2); cofre.add(bisagra);
    const tapa = new T.Group(); tapa.position.set(0, 0, D / 2); bisagra.add(tapa);
    const N = 8, RZ = D / 2, RY = 0.92;
    const arco = (radio, largo, grueso, color, x, g) => {
      for (let i = 0; i < N; i++) {
        const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N, p = (a) => [Math.cos(a) * (RZ + radio), Math.sin(a) * (RY + radio)];
        const [z0, y0] = p(a0), [z1, y1] = p(a1), l = Math.hypot(z1 - z0, y1 - y0);
        const m = pieza(caja(largo, grueso, l + (color === ORO || color === HIERRO ? 0.05 : -0.015)), color || MAD[i % 3], tapa, x, (y0 + y1) / 2, (z0 + z1) / 2, g);
        m.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
      }
    };
    arco(-0.08, W - 0.1, 0.13, 0, 0); arco(0.03, 0.34, 0.1, HIERRO, -1.08); arco(0.03, 0.34, 0.1, HIERRO, 1.08);
    arco(0.03, 0.26, 0.12, ORO, -W / 2 + 0.06); arco(0.03, 0.26, 0.12, ORO, W / 2 - 0.06);
    const media = new T.Shape(); media.absellipse(0, 0, RZ - 0.08, RY - 0.08, 0, Math.PI, false); media.closePath();
    [-1, 1].forEach((s) => { const g = new T.ExtrudeGeometry(media, { depth: 0.1, bevelEnabled: false, curveSegments: 20 }); const m = pieza(g, MAD[0], tapa, s * (W / 2 - 0.1) - 0.05, 0, 0, 0.02); m.rotation.y = Math.PI / 2; });
    pieza(caja(W + 0.1, 0.16, 0.14), ORO, tapa, 0, 0.06, D / 2 + 0.05); [-1, 1].forEach((s) => pieza(caja(0.14, 0.16, D), ORO, tapa, s * (W / 2 + 0.03), 0.06, 0));
    [-1.08, 1.08].forEach((x) => [0.2, 0.42, 0.6].forEach((a) => pieza(remache, ORO, tapa, x, Math.sin(a * Math.PI / 1.9) * (RY + 0.09), Math.cos(a * Math.PI / 1.9) * (RZ + 0.09), 0.02)));
    // corazón de rubí en la tapa
    const cor = new T.Shape(); cor.moveTo(0, -0.42); cor.bezierCurveTo(-0.62, -0.02, -0.5, 0.42, -0.22, 0.42); cor.bezierCurveTo(-0.08, 0.42, 0, 0.32, 0, 0.22); cor.bezierCurveTo(0, 0.32, 0.08, 0.42, 0.22, 0.42); cor.bezierCurveTo(0.5, 0.42, 0.62, -0.02, 0, -0.42);
    const gCor = (e, d) => { const g = new T.ExtrudeGeometry(cor, { depth: d, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 3, curveSegments: 16 }); g.center(); g.scale(e, e, e); return g; };
    const joya = pieza(gCor(0.62, 0.16), 0xe02838, tapa, 0, 0.66, 0.9, 0.034); joya.rotation.x = -0.72;

    // cerradura
    const cerr = new T.Group(); cerr.position.set(0, H - 0.3, D / 2 + 0.16); cofre.add(cerr);
    const placa = new T.Shape(); placa.moveTo(-0.38, 0.46); placa.lineTo(0.38, 0.46); placa.lineTo(0.42, 0); placa.quadraticCurveTo(0.34, -0.4, 0, -0.56); placa.quadraticCurveTo(-0.34, -0.4, -0.42, 0); placa.closePath();
    const gPl = new T.ExtrudeGeometry(placa, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
    pieza(gPl, ORO, cerr, 0, 0, -0.06, 0.034);
    const ojo = new T.Mesh(new T.CircleGeometry(0.12, 24), negro); ojo.position.set(0, 0.06, 0.09); cerr.add(ojo);
    const pie = new T.Mesh(new T.CircleGeometry(0.2, 3, -Math.PI / 2 - 0.35 + Math.PI / 2 + 0.35 + Math.PI / 2), negro); pie.scale.set(0.62, 1.1, 1); pie.position.set(0, -0.12, 0.09); cerr.add(pie);

    // tesoro
    const botin = new T.Group(); cofre.add(botin);
    const gMon = new T.CylinderGeometry(0.2, 0.2, 0.055, 20);
    let sem = 7; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) {
      const x = (az() - 0.5) * 2.7, z = (az() - 0.5) * 1.5, alto = 0.98 + 0.42 * (1 - Math.pow(x / 1.5, 2)) * (1 - Math.pow(z / 1.1, 2));
      const m = pieza(gMon, i % 4 ? 0xffc933 : 0xf0a51e, botin, x, alto + az() * 0.08, z, 0.018); m.rotation.set(az() * 0.9 - 0.2, 0, az() * 0.9 - 0.45);
    }
    const gGema = new T.OctahedronGeometry(0.17);
    [[-1.0, 1.42, 0.4, 0x28c39a], [0.95, 1.42, 0.45, 0x3a8df0], [0.55, 1.55, -0.2, 0xe04fa0], [-0.6, 1.56, 0.05, 0x9a5cf0]].forEach((g) => { const m = pieza(gGema, g[3], botin, g[0], g[1], g[2], 0.03); m.rotation.set(0.4, g[0] * 2, 0.3); });
    botin.visible = false;
    const premio = pieza(gCor(1.25, 0.2), 0xe02838, cofre, 0, 1.2, 0.1, 0.034); premio.visible = false;

    // llave
    const llave = new T.Group(); escena.add(llave); llave.visible = false;
    pieza(new T.TorusGeometry(0.24, 0.075, 12, 28), ORO, llave, 0, 0, 0.98, 0.024).rotation.x = Math.PI / 2;
    const tubo = pieza(new T.CylinderGeometry(0.065, 0.065, 0.8, 14), ORO, llave, 0, 0, 0.36, 0.024); tubo.rotation.x = Math.PI / 2;
    pieza(caja(0.09, 0.26, 0.09), ORO, llave, 0, -0.17, 0.04, 0.022); pieza(caja(0.09, 0.2, 0.09), ORO, llave, 0, -0.14, 0.2, 0.022);

    // monedas que saltan
    const lluvia = [];
    for (let i = 0; i < 34; i++) { const m = pieza(gMon, i % 3 ? 0xffc933 : 0xf0a51e, escena, 0, 0, 0, 0.018); m.visible = false; lluvia.push({ m, a: az() * 6.28, v: 0.6 + az() * 1.7, s: 3.6 + az() * 2.4, d: az() * 0.7, g: 4 + az() * 7 }); }

    const E = { abrir: -1, error: -1, pista: -1, mx: 0, my: 0, gx: 0, gy: 0, hecho: false };
    let vivo = true, id = 0; const reloj = new T.Clock();
    function talla() {
      const w = canvas.clientWidth || 480, h = canvas.clientHeight || 420;
      r.setSize(w, h, false); cam.aspect = w / h; const k = Math.max(1, 1.12 / cam.aspect);
      cam.position.set(0, 2.9 * k, 9.6 * k); cam.lookAt(0, 1.5, 0); cam.updateProjectionMatrix();
    }
    const obs = window.ResizeObserver ? new ResizeObserver(() => { talla(); pintar(); }) : null; if (obs) obs.observe(canvas);
    function mover(e) { const b = canvas.getBoundingClientRect(); E.mx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / (b.width || 1))); E.my = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / (b.height || 1))); }
    if (!op.quieto) window.addEventListener('pointermove', mover);

    function pose(t) {
      E.gx += (E.mx - E.gx) * 0.06; E.gy += (E.my - E.gy) * 0.06;
      const q = op.quieto ? 0 : 1;
      cofre.rotation.set(E.gy * 0.1, -0.42 + E.gx * 0.55 + Math.sin(t * 0.8) * 0.07 * q, 0);
      cofre.position.set(0, Math.sin(t * 1.6) * 0.03 * q, 0); cofre.scale.set(1, 1, 1);
      if (E.error >= 0) { const e = t - E.error; if (e < 0.6) { cofre.position.x = Math.sin(e * 42) * 0.17 * (1 - e / 0.6); cofre.rotation.z = Math.sin(e * 36) * 0.05 * (1 - e / 0.6); bisagra.rotation.x = -Math.abs(Math.sin(e * 26)) * 0.09 * (1 - e / 0.6); } else { E.error = -1; bisagra.rotation.x = 0; } }
      if (E.pista >= 0) { const e = (t - E.pista) / 0.28; if (e < 1) { const k = Math.sin(e * Math.PI) * 0.045; cofre.scale.set(1 + k, 1 - k, 1 + k); } else E.pista = -1; }
      if (E.abrir >= 0) {
        const e = op.quieto ? 9 : t - E.abrir;
        const v = suave(tramo(e, 0, 0.8)), giro = suave(tramo(e, 0.85, 1.25)), ab = rebote(tramo(e, 1.35, 2.1));
        const des = new T.Vector3(0, H - 0.24, D / 2 + 0.2); cofre.updateMatrixWorld(); cofre.localToWorld(des);
        llave.visible = e < 1.55; llave.position.set(2.6 * (1 - v) + des.x * v, 4 * (1 - v) + des.y * v + Math.sin(v * Math.PI) * 0.5, 3.4 * (1 - v) + des.z * v);
        llave.rotation.set(0, cofre.rotation.y, (1 - v) * 7 + giro * Math.PI / 2, 'YXZ');
        if (e > 1.25) { const k = Math.sin(tramo(e, 1.25, 1.6) * Math.PI) * 0.09; cofre.scale.set(1 + k, 1 - k, 1 + k); }
        bisagra.rotation.x = e > 1.35 ? -1.92 * ab : 0; botin.visible = premio.visible = e > 1.35;
        brillo.intensity = 4.5 * tramo(e, 1.35, 1.9) * (1 + Math.sin(t * 5) * 0.08);
        const sube = rebote(tramo(e, 1.6, 2.5)); premio.position.y = 1.1 + 1.25 * sube + Math.sin(t * 2) * 0.05 * q; premio.rotation.y = op.quieto ? 0.42 : t * 1.3; const la = 1 + Math.max(0, Math.sin(t * 5.2)) * 0.07 * q; premio.scale.set(la, la, la);
        lluvia.forEach((c) => { const u = e - 1.45 - c.d; c.m.visible = u > 0 && u < 2 && !op.quieto; if (c.m.visible) { c.m.position.set(Math.cos(c.a) * c.v * u, 1.4 + c.s * u - 4.6 * u * u, Math.sin(c.a) * c.v * u * 0.7 + 0.3); c.m.rotation.set(u * c.g, u * 3, u * c.g * 0.6); } });
        if (!E.hecho && e > 2.25) { E.hecho = true; if (op.alAbrir) op.alAbrir(); }
      }
    }
    function pintar() { r.render(escena, cam); }
    function cuadro() { if (!vivo) return; pose(reloj.getElapsedTime()); pintar(); if (!op.quieto || (E.abrir >= 0 && !E.hecho)) id = requestAnimationFrame(cuadro); }
    talla(); cuadro();
    return {
      pista() { E.pista = reloj.getElapsedTime(); }, error() { E.error = reloj.getElapsedTime(); if (op.quieto) return; },
      abrir() { E.abrir = reloj.getElapsedTime(); E.error = -1; if (op.quieto) cuadro(); },
      cerrar() { E.abrir = E.error = -1; E.hecho = false; bisagra.rotation.x = 0; llave.visible = botin.visible = premio.visible = false; brillo.intensity = 0; lluvia.forEach((c) => { c.m.visible = false; }); pose(reloj.getElapsedTime()); pintar(); },
      destruir() { vivo = false; cancelAnimationFrame(id); window.removeEventListener('pointermove', mover); if (obs) obs.disconnect(); geos.forEach((g) => g.dispose()); Object.values(mats).forEach((m) => m.dispose()); r.dispose(); },
    };
  }
  window.Cofre3D = { crear };
})();
