import axios from 'axios';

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
      console.error('Hubo un error! Intente nuevamente');
      return Promise.reject(error);
    }
    const { status, data } = response;
    if (status === 401) {
      console.error('No autorizado');
    } else if (status === 404) {
      console.error('No encontrado');
    } else if (status === 500) {
      console.error('Error en el servidor');
    }
    if (!data) {
      console.error('Hubo un error! Intente nuevamente');
    } else if (data.messageDetail) {
      console.error(data.messageDetail);
    } else if (data.message) {
      console.error(data.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
