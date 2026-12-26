/** Se avisa a la aplicación cuando la sesión venció, para volver a la entrada. */
export const SESION_VENCIDA = 'aniversario:sesion-vencida';

/** Error de la API con su código, para decidir qué mostrar. */
export class ErrorApi extends Error {
  constructor(estado, { codigo = 'SIN_CONEXION', mensaje = 'No se pudo conectar con el servidor. Revisa tu internet.', ...extra } = {}) {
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
  if (!respuesta.ok) {
    const error = new ErrorApi(respuesta.status, cuerpo?.error);
    if (error.codigo === 'SIN_SESION') window.dispatchEvent(new Event(SESION_VENCIDA));
    throw error;
  }
  return cuerpo;
}

export const api = {
  registrar: (datos) => pedir('/auth/registro', { metodo: 'POST', datos }),
  entrar: (datos) => pedir('/auth/entrar', { metodo: 'POST', datos }),
  google: () => pedir('/auth/google'),
  entrarConGoogle: (credencial) => pedir('/auth/google', { metodo: 'POST', datos: { credencial } }),
  yo: () => pedir('/auth/yo'),
  salir: () => pedir('/auth/salir', { metodo: 'POST' }),
  abrirCofre: (clave) => pedir('/cofre/abrir', { metodo: 'POST', datos: { clave } }),
  cerrarCofre: () => pedir('/cofre/cerrar', { metodo: 'POST' }),
  contenido: () => pedir('/contenido'),
  accesos: (filtros = {}) => pedir(`/admin/accesos?${new URLSearchParams(filtros)}`),
  usuarios: () => pedir('/admin/usuarios'),
  editarUsuario: (id, datos) => pedir(`/admin/usuarios/${id}`, { metodo: 'PATCH', datos }),
  cambiarRol: (id, rol) => pedir(`/admin/usuarios/${id}/rol`, { metodo: 'PUT', datos: { rol } }),
  eliminarUsuario: (id) => pedir(`/admin/usuarios/${id}`, { metodo: 'DELETE' }),
  resumen: () => pedir('/admin/resumen'),
};
