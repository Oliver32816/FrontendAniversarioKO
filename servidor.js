// Entrega la página compilada (dist/). No toca la base ni conoce al backend: el navegador consume /api.
import { existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import sirv from 'sirv';

const HOST = process.env.HOST ?? '127.0.0.1';
const PUERTO = Number(process.env.PUERTO ?? 3200);
const dist = fileURLToPath(new URL('./dist', import.meta.url));

if (!existsSync(dist)) {
  console.error('Falta la carpeta dist/. Ejecuta primero: npm run build');
  process.exit(1);
}

// Google aparece solo por su botón oficial; ningún otro sitio puede ejecutar código aquí
const GOOGLE = 'https://accounts.google.com/gsi/';
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${GOOGLE}client`,
  `style-src 'self' 'unsafe-inline' ${GOOGLE}style`, // el botón de Google trae estilos dentro de la página
  `connect-src 'self' ${GOOGLE}`,
  `frame-src 'self' ${GOOGLE} https://www.youtube-nocookie.com`,
  "img-src 'self' data: blob:",
  "object-src 'none'", "base-uri 'none'", "form-action 'self'", "frame-ancestors 'none'",
].join('; ');

const CABECERAS = {
  'Content-Security-Policy': CSP,
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups', // deja que la ventana de Google responda
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000',
};

const pagina = sirv(dist, {
  single: true,
  setHeaders: (res, ruta) => res.setHeader('Cache-Control', ruta.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache'),
});

const servidor = createServer((req, res) => {
  for (const [nombre, valor] of Object.entries(CABECERAS)) res.setHeader(nombre, valor);
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  const noExiste = () => { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('No encontrado'); };
  // Si /api llega hasta aquí, falta la regla que la envía al backend
  if (/^\/api(\/|\?|$)/.test(req.url)) return noExiste();
  pagina(req, res, noExiste);
});

servidor.listen(PUERTO, HOST, () => console.log(`Frontend listo en http://${HOST}:${PUERTO}`));
for (const senal of ['SIGTERM', 'SIGINT']) process.once(senal, () => { servidor.close(() => process.exit(0)); servidor.closeIdleConnections(); });
