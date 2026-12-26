/** Error de la API con su código, para decidir qué mostrar. */
export class ErrorApi extends Error {
  constructor(estado, { codigo = 'SIN_CONEXION', mensaje = 'No se pudo conectar con el servidor.', ...extra } = {}) {
    super(mensaje);
    Object.assign(this, { estado, codigo, ...extra });
  }
}

async function pedir(ruta, { metodo = 'GET', datos } = {}) {
  let respuesta;
  try {
    respuesta = await fetch(`/api${ruta}`, {
      method: metodo,
      credentials: 'same-origin',
      headers: datos ? { 'Content-Type': 'application/json' } : undefined,
      body: datos ? JSON.stringify(datos) : undefined,
    });
  } catch {
    throw new ErrorApi(0);
  }
  const cuerpo = respuesta.status === 204 ? null : await respuesta.json().catch(() => null);
  if (!respuesta.ok) throw new ErrorApi(respuesta.status, cuerpo?.error);
  return cuerpo;
}

export const api = {
  salud: () => pedir('/salud'),
  registrar: (datos) => pedir('/auth/registro', { metodo: 'POST', datos }),
  entrar: (datos) => pedir('/auth/entrar', { metodo: 'POST', datos }),
  yo: () => pedir('/auth/yo'),
  salir: () => pedir('/auth/salir', { metodo: 'POST' }),
  abrirCofre: (clave) => pedir('/cofre/abrir', { metodo: 'POST', datos: { clave } }),
  cerrarCofre: () => pedir('/cofre/cerrar', { metodo: 'POST' }),
  contenido: () => pedir('/contenido'),
  accesos: (filtros = {}) => pedir(`/admin/accesos?${new URLSearchParams(filtros)}`),
  resumen: () => pedir('/admin/resumen'),
};
