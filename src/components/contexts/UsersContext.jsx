import React, { createContext, useReducer } from "react";
import apiClient from "../../services/axiosInstance";
import qs from "qs";
// Estado inicial
const initialState = {
  loading: false,
  usuarios: [],
  usuariosProyecto: [],
  nuevoUsuario: {},
  CodigoSucursal: 20,
  tipoDocumento: 0,
  numeroDocumento: 0,
  hbClientePassword: "",
  userName: "sample string 2",
  fechaUsuarioAlta: "",
  usuarioFechaModificacion: "",
  descripcion: "",
  idProyecto: 0,
  baseDato: "",
  estado: "",
  IdMensaje: "idMensaje",
};

// Reductor para manejar las acciones
const usersReducer = (state, action) => {
  switch (action.type) {
    case "RECUPERAR_USUARIOS_CONEC":
      return { ...state, loading: true };

    case "RECUPERAR_USUARIOS_CONEC_EXITO":
      return { ...state, loading: false, usuarios: action.payload };

    case "RECUPERAR_USUARIOS_CONEC_ERROR":
      return { ...state, loading: false };

    case "REGISTRAR_USUARIOS_CONEC":
      return { ...state, loading: true };

    case "REGISTRAR_USUARIOS_CONEC_EXITO":
      return { ...state, loading: false, nuevoUsuario: action.payload };

    case "REGISTRAR_USUARIOS_CONEC_ERROR":
      return { ...state, loading: false };

    case "ELIMINAR_USUARIOS_CONEC":
        return { ...state, loading: true };
  
    case "ELIMINAR_USUARIOS_CONEC_EXITO":
        return { ...state, loading: false };
  
    case "ELIMINAR_USUARIOS_CONEC_ERROR":
        return { ...state, loading: false };

    case "MODIFICAR_USUARIOS_CONEC":
        return { ...state, loading: true };
      
    case "MODIFICAR_USUARIOS_CONEC_EXITO":
        return { ...state, loading: false, nuevoUsuario: action.payload };
      
    case "MODIFICAR_USUARIOS_CONEC_ERROR":
        return { ...state, loading: false };
      
    default:
      return state;
  }
};

// Creación del contexto
const UsersContext = createContext();

// Proveedor de contexto
export const UsersProvider = ({ children }) => {
  const [state, dispatch] = useReducer(usersReducer, initialState);

  const RecuperarUsuarios = async (CodigoSucursal, IdMensaje) => {
    dispatch({ type: "RECUPERAR_USUARIOS_CONEC" });

    try {
      const params = { CodigoSucursal, IdMensaje }

      const response = await apiClient.get(
        "/api/UsuariosConec/RecuperarUsuariosConec",
        { params }
      );

      if (response && response.data.output) {
        dispatch({
          type: "RECUPERAR_USUARIOS_CONEC_EXITO",
          payload: response.data.output,
        });
      } else {
        dispatch({ type: "RECUPERAR_USUARIOS_CONEC_ERROR" });
      }
    } catch (error) {
      console.error(error);
      dispatch({ type: "RECUPERAR_USUARIOS_CONEC_ERROR" });
    }
  }

  const RegistrarUsuariosConect = async (
    codigoSucursal,
    tipoDocumento,
    numeroDocumento,
    hbClientePassword,
    userName,
    fechaUsuarioAlta,
    usuarioFechaModificacion,
    descripcion,
    idProyecto,
    baseDato,
    estado,
    idMensaje
  ) => {
    dispatch({ type: "REGISTRAR_USUARIOS_CONEC" });

    try {
      const params = {
        codigoSucursal,
        tipoDocumento,
        numeroDocumento,
        hbClientePassword,
        userName,
        fechaUsuarioAlta,
        usuarioFechaModificacion,
        descripcion,
        idProyecto,
        baseDato,
        estado,
        idMensaje
      };

      const response = await apiClient.post(
        "/api/UsuariosConec/RegistrarUsuariosConec",
        params
      )

      if (response) {
        dispatch({
          type: "REGISTRAR_USUARIOS_CONEC_EXITO",
          payload: response.data.output,
        });
      } else {
        dispatch({ type: "REGISTRAR_USUARIOS_CONEC_ERROR" });
      }
    } catch (error) {
      console.error(error);
      dispatch({ type: "REGISTRAR_USUARIOS_CONEC_ERROR" });
    }
  }

  const ModificarUsuariosConect = async (
    idUsuConec,
    codigoSucursal,
    tipoDocumento,
    numeroDocumento,
    hbClientePassword,
    userName,
    fechaUsuarioAlta,
    usuarioFechaModificacion,
    descripcion,
    idProyecto,
    baseDato,
    estado,
    idMensaje
  ) => {
    dispatch({ type: "MODIFICAR_USUARIOS_CONEC" });
  
    try {
      const params = {
        idUsuConec,
        codigoSucursal,
        tipoDocumento,
        numeroDocumento,
        hbClientePassword,
        userName,
        fechaUsuarioAlta,
        usuarioFechaModificacion,
        descripcion,
        idProyecto,
        baseDato,
        estado,
        idMensaje,
      };
  
      const response = await apiClient.put(
        "/api/UsuariosConec/ModificarUsuariosConec",
        params
      );
  
      if (response) {
        dispatch({
          type: "MODIFICAR_USUARIOS_CONEC_EXITO",
          payload: response.data.output,
        });
      } else {
        dispatch({ type: "MODIFICAR_USUARIOS_CONEC_ERROR" });
      }
    } catch (error) {
      console.error(error);
      dispatch({ type: "MODIFICAR_USUARIOS_CONEC_ERROR" });
    }
  }
  

  const EliminarUsuario = async (CodigoSucursal, IdMensaje, IdUsuConec) => {
    dispatch({ type: "ELIMINAR_USUARIOS_CONEC" });
  
    try {
      const data = { CodigoSucursal, IdMensaje, IdUsuConec };
      const response = await apiClient.delete("/api/UsuariosConec/EliminarUsuariosConec", { data });
  
      if (response && response.status === 200) {
        dispatch({
          type: "ELIMINAR_USUARIOS_CONEC_EXITO",
        });
      } else {
        dispatch({ type: "ELIMINAR_USUARIOS_CONEC_ERROR" });
      }
    } catch (error) {
      console.error(error);
      dispatch({ type: "ELIMINAR_USUARIOS_CONEC_ERROR" });
    }
  };

  
  return (
    <UsersContext.Provider value={{ state, dispatch, RecuperarUsuarios, RegistrarUsuariosConect, ModificarUsuariosConect, EliminarUsuario }}>
      {children}
    </UsersContext.Provider>
  );
};

export default UsersContext;
