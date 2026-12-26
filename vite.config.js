import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  // Solo para desarrollo: a qué servidor se envía /api cuando trabajas en tu computadora
  const destino = loadEnv(mode, process.cwd(), 'API_').API_DESTINO || 'http://127.0.0.1:3100';
  const remoto = destino.startsWith('https://');

  return {
    plugins: [react()],
    build: { assetsInlineLimit: 0 },
    server: {
      port: 5173,
      strictPort: true,
      proxy: { '/api': { target: destino, changeOrigin: true, headers: remoto ? { origin: new URL(destino).origin } : undefined } },
    },
  };
});
