import axios from 'axios';
import CryptoJS from 'crypto-js'; // eslint-disable-line no-unused-vars

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

apiClient.interceptors.request.use((request) => {
  const accessToken = localStorage.getItem('accessToken');
  if (accessToken) {
    request.headers.Authorization = `Bearer ${accessToken}`;
  }
  return request;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;
    if (!response) {
      console.log('Hubo un error! Intente nuevamente');
      return Promise.reject(error);
    }
    const { status, data } = response;
    if (status === 401) {
      console.log('No autorizado');
    } else if (status === 404) {
      console.log('No encontrado');
    } else if (status === 500) {
      console.log('Error en el servidor');
    }
    if (!data) {
      console.log('Hubo un error! Intente nuevamente');
    } else if (data.messageDetail) {
      console.log(data.messageDetail);
    } else if (data.message) {
      console.log(data.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
