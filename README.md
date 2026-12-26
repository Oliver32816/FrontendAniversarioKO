# AniversarioKO · Frontend

React 19 + Vite. Repositorio independiente: solo consume la API del backend en `/api`.

```
frontend/
├─ src/
│  ├─ pages/      una por pantalla
│  ├─ components/ piezas reutilizables y escenas dibujadas
│  ├─ context/    sesión del usuario
│  ├─ hooks/      voz, contenido y esperas
│  ├─ lib/        cofre 3D, voz y cálculo del tiempo
│  ├─ assets/     dibujo del cofre para equipos sin 3D
│  ├─ services/   comunicación con la API
│  ├─ styles/     estilos
│  ├─ App.jsx     direcciones
│  └─ main.jsx    entrada
├─ public/        icono
├─ servidor.js    entrega la página compilada
└─ ecosystem.config.cjs   PM2
```

## Cómo se consume la API

El código llama a `/api/...` sin escribir el servidor. El navegador completa la dirección con el DNS desde donde se abrió la página:

```
/api/auth/entrar  →  https://olo.tail0de9ec.ts.net:10000/api/auth/entrar
```

Todas las llamadas están en `src/services/api.js`. Los textos personales, las fotos, los audios y los PDF llegan de la API: no están en este repositorio.

## Desarrollo

```bash
npm ci
cp .env.example .env    # elige a qué servidor se conecta
npm run dev             # http://localhost:5173
```

## Primera instalación en el servidor

```bash
npm ci
npm run build
pm2 start ecosystem.config.cjs
pm2 save
```

Queda en `http://127.0.0.1:3200`. Tailscale envía `/api` al backend y el resto aquí.

## Actualizar el servidor

```bash
git pull --ff-only
npm ci
npm run build
pm2 restart aniversario-web
```

No pongas fotos ni cartas en este repositorio: todo lo que se compila puede descargarse sin iniciar sesión.
