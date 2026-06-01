import { Modal } from '@nextui-org/react';
import axios from 'axios';
import CryptoJS from 'crypto-js'; // Cambia require a import

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, 
});

apiClient.interceptors.request.use((request) => {
  const accessToken = localStorage.getItem('accessToken');
  if (accessToken) {
    request.headers.Authorization = `Bearer ${accessToken}`;
  }

  let readableString = '';
  if (request.method === 'post' || request.method === 'put') {
    readableString = JSON.stringify(request.data);
  } else if (request.method === 'get') {
    readableString = JSON.stringify(request.params);
  }

  return request;
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;

    if (!response) {
      console.log('Hubo un error! Intente nuevamente');
      return Promise.reject(error);
    }

    const { status, data } = response;
    if (status === 401) {
      // Manejar 401 Unauthorized
      console.log('No autorizado');
    } else if (status === 404) {
      // Manejar 404 Not Found
      console.log('No encontrado');
    } else if (status === 500) {
      // Manejar 500 Internal Server Error
      console.log('Error en el servidor');
    }

    if (!data) {
      console.log('Hubo un error! Intente nuevamente');
    } else if (data.messageDetail) {
      console.log(data.messageDetail);
    } else if (data.message) {
      console.log(data.message);
    }

    return Promise.reject(error); // Rechaza el error para ser manejado en otro lugar
  }
);


export default apiClient;
