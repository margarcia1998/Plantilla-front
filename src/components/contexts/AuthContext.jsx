import React, { createContext, useReducer } from "react";
import apiClient from "../../services/axiosInstance";

// Estado inicial
const initialState = {
  accessToken: localStorage.getItem("accessToken") || null,
  username: localStorage.getItem("usdata") || "",
  loading: false,
  authorized: false,
  authorizedtwofactor: false,
};

// Reductor para manejar las acciones
const authReducer = (state, action) => {
  switch (action.type) {
    case "TOKEN_REQUEST":
      return { ...state, loading: true };
    case "TOKEN_SUCCESS":
      return {
        ...state,
        accessToken: action.payload.accessToken,
        loading: false,
      };
    case "TOKEN_FAILURE":
      return { ...state, loading: false };
    case "LOGIN_REQUEST":
      return { ...state, loading: true };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        accessToken: action.payload.accessToken,
        username: action.payload.username,
        loading: false,
        authorized: true,
      };
    case "LOGIN_FAILURE":
      return { ...state, loading: false };
    case "SET_STATE":
      return { ...state, ...action.payload };
    case "LOGOUT":
      localStorage.removeItem("accessToken");
      localStorage.removeItem("usdata");
      return { ...initialState, authorized: false };
    default:
      return state;
  }
};

// Creación del contexto
const AuthContext = createContext();

// Proveedor de contexto
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const obtenerToken = async () => {
    dispatch({ type: "TOKEN_REQUEST" })
    localStorage.removeItem("accessToken")
    try {
      let logindata = `grant_type=client_credentials&client_id=${
        import.meta.env.VITE_API_CLIENT_ID
      }&client_secret=${import.meta.env.VITE_API_CLIENT_SECRET}`;

      const response = await apiClient.post("/Token", logindata, 
    )

      if (response && response.data) {
        const accessToken = response.data.access_token;
        console.log("access token: ", accessToken)
        localStorage.setItem("accessToken", accessToken)

        dispatch({
          type: "TOKEN_SUCCESS",
          payload: {
            accessToken,
          },
        });

        return response.data;
      } else {
        dispatch({ type: "TOKEN_FAILURE" });
        return false;
      }
    } catch (err) {
      console.log(err);
      dispatch({ type: "TOKEN_FAILURE" });
      return false;
    }
  };
  const loginBO = async (email, password) => {
    dispatch({ type: "LOGIN_REQUEST" });
    localStorage.removeItem("accessToken");

    try {
      // Utiliza btoa para codificar en base64
      let user64 = btoa(`${email}:${password}`);
      let logindata = `grant_type=client_credentials&client_id=${
        import.meta.env.VITE_API_CLIENT_ID
      }&client_secret=${import.meta.env.VITE_API_CLIENT_SECRET}`;

      const response = await apiClient.post("/Token", logindata, {
        headers: { Authorization: "Basic " + user64 },
      });

      if (response.status===200) {
        const accessToken = response.data.access_token
        localStorage.setItem("usdata", user64)
        localStorage.setItem("accessToken", accessToken)
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: {
            accessToken,
            username: user64,
          },
        });

        return response;
      } else {
        dispatch({ type: "LOGIN_FAILURE" });
        return false;
      }
    } catch (err) {
      console.log(err);
      dispatch({ type: "LOGIN_FAILURE" });
      return false;
    }
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider value={{ state, dispatch, loginBO, obtenerToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
