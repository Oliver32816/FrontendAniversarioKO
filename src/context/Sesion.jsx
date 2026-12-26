import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { recordarSalida } from '../lib/google.js';
import { quitarMusica } from '../lib/musica.js';
import { api, SESION_VENCIDA } from '../services/api.js';

const Contexto = createContext(null);

export function ProveedorSesion({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [estado, setEstado] = useState('cargando'); // cargando | lista | error

  const revisar = useCallback(async () => {
    setEstado('cargando');
    try {
      setUsuario((await api.yo()).usuario);
      setEstado('lista');
    } catch (e) {
      setUsuario(null);
      setEstado(e.estado === 401 ? 'lista' : 'error');
    }
  }, []);

  useEffect(() => {
    revisar();
    const vencida = () => { quitarMusica(); setUsuario(null); };
    window.addEventListener(SESION_VENCIDA, vencida);
    return () => window.removeEventListener(SESION_VENCIDA, vencida);
  }, [revisar]);

  const valor = useMemo(() => ({
    usuario,
    estado,
    revisar,
    entrar: async (datos) => setUsuario((await api.entrar(datos)).usuario),
    entrarConGoogle: async (credencial) => {
      const { usuario: quien } = await api.entrarConGoogle(credencial);
      recordarSalida(false);
      setUsuario(quien);
    },
    registrar: async (datos) => setUsuario((await api.registrar(datos)).usuario),
    salir: async () => { await api.salir(); quitarMusica(); recordarSalida(true); setUsuario(null); },
  }), [usuario, estado, revisar]);

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export const useSesion = () => useContext(Contexto);
