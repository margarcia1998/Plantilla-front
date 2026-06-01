// TODO: Reemplazar '[ENTIDAD]' en las URLs por el recurso del dominio del proyecto.
// Ejemplo: '/api/[ENTIDAD]/Recuperar' → '/api/Clientes/Recuperar'
// Adaptar las firmas de funciones y el estado inicial según las necesidades del proyecto.

import { useReducer, createContext } from 'react';
import apiClient from '../../services/axiosInstance';
import qs from 'qs';

export const UsersContext = createContext(); // eslint-disable-line react-refresh/only-export-components

const initialState = {
  loading: false,
  entidades: [],
  entidadesRelacionadas: [],
  entidadActual: {},
};

const usersReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_ENTIDADES':
      return { ...state, loading: true };
    case 'FETCH_ENTIDADES_EXITO':
      return { ...state, loading: false, entidades: action.payload };
    case 'FETCH_ENTIDADES_ERROR':
      return { ...state, loading: false };

    case 'CREAR_ENTIDAD':
      return { ...state, loading: true };
    case 'CREAR_ENTIDAD_EXITO':
      return { ...state, loading: false };
    case 'CREAR_ENTIDAD_ERROR':
      return { ...state, loading: false };

    case 'ACTUALIZAR_ENTIDAD':
      return { ...state, loading: true };
    case 'ACTUALIZAR_ENTIDAD_EXITO':
      return { ...state, loading: false };
    case 'ACTUALIZAR_ENTIDAD_ERROR':
      return { ...state, loading: false };

    case 'ELIMINAR_ENTIDAD':
      return { ...state, loading: true };
    case 'ELIMINAR_ENTIDAD_EXITO':
      return { ...state, loading: false };
    case 'ELIMINAR_ENTIDAD_ERROR':
      return { ...state, loading: false };

    default:
      return state;
  }
};

export const UsersProvider = ({ children }) => { // eslint-disable-line react/prop-types
  const [state, dispatch] = useReducer(usersReducer, initialState);

  // TODO: Reemplazar '[ENTIDAD]' por el recurso real del proyecto
  const fetchEntidades = async (params) => {
    dispatch({ type: 'FETCH_ENTIDADES' });
    try {
      const response = await apiClient.get('/api/[ENTIDAD]/Recuperar', {
        params,
        paramsSerializer: (p) => qs.stringify(p),
      });
      dispatch({ type: 'FETCH_ENTIDADES_EXITO', payload: response.data });
    } catch (err) {
      console.error(err);
      dispatch({ type: 'FETCH_ENTIDADES_ERROR' });
    }
  };

  const crearEntidad = async (params) => {
    dispatch({ type: 'CREAR_ENTIDAD' });
    try {
      await apiClient.post('/api/[ENTIDAD]/Registrar', params);
      dispatch({ type: 'CREAR_ENTIDAD_EXITO' });
    } catch (err) {
      console.error(err);
      dispatch({ type: 'CREAR_ENTIDAD_ERROR' });
    }
  };

  const actualizarEntidad = async (params) => {
    dispatch({ type: 'ACTUALIZAR_ENTIDAD' });
    try {
      await apiClient.put('/api/[ENTIDAD]/Modificar', params);
      dispatch({ type: 'ACTUALIZAR_ENTIDAD_EXITO' });
    } catch (err) {
      console.error(err);
      dispatch({ type: 'ACTUALIZAR_ENTIDAD_ERROR' });
    }
  };

  const eliminarEntidad = async (params) => {
    dispatch({ type: 'ELIMINAR_ENTIDAD' });
    try {
      await apiClient.delete('/api/[ENTIDAD]/Eliminar', { data: params });
      dispatch({ type: 'ELIMINAR_ENTIDAD_EXITO' });
    } catch (err) {
      console.error(err);
      dispatch({ type: 'ELIMINAR_ENTIDAD_ERROR' });
    }
  };

  return (
    <UsersContext.Provider value={{ state, dispatch, fetchEntidades, crearEntidad, actualizarEntidad, eliminarEntidad }}>
      {children}
    </UsersContext.Provider>
  );
};
