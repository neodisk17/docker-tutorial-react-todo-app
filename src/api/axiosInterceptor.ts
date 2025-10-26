import axios from 'axios';
import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Request interceptor
const onRequest = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  const { method, url } = config;

  // Log request details in development
  if (import.meta.env.DEV) {
    console.log(`[API Request] ${method?.toUpperCase()} ${url}`);
  }

  // Add timestamp to request
  config.headers.set('X-Request-Time', new Date().toISOString());

  // You can add auth token here when authentication is implemented
  // const token = localStorage.getItem('token');
  // if (token) {
  //   config.headers.Authorization = `Bearer ${token}`;
  // }

  return config;
};

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
  if (import.meta.env.DEV) {
    console.error('[API Request Error]', error);
  }
  return Promise.reject(error);
};

// Response interceptor
const onResponse = (response: AxiosResponse): AxiosResponse => {
  const { method, url } = response.config;
  const { status } = response;

  // Log response details in development
  if (import.meta.env.DEV) {
    console.log(`[API Response] ${method?.toUpperCase()} ${url} - Status: ${status}`);
  }

  return response;
};

const onResponseError = (error: AxiosError): Promise<AxiosError> => {
  if (import.meta.env.DEV) {
    console.error('[API Response Error]', error);
  }

  // Handle different error status codes
  if (error.response) {
    const { status, data } = error.response;

    switch (status) {
      case 400:
        console.error('Bad Request:', data);
        break;
      case 401:
        console.error('Unauthorized - Please login');
        // You can redirect to login page here
        // window.location.href = '/login';
        break;
      case 403:
        console.error('Forbidden - You do not have permission');
        break;
      case 404:
        console.error('Resource not found:', data);
        break;
      case 500:
        console.error('Internal Server Error:', data);
        break;
      default:
        console.error(`Error ${status}:`, data);
    }
  } else if (error.request) {
    // Request was made but no response received
    console.error('Network Error - No response received:', error.request);
  } else {
    // Something happened in setting up the request
    console.error('Request Setup Error:', error.message);
  }

  return Promise.reject(error);
};

// Setup function to apply interceptors to an axios instance
export const setupInterceptors = (axiosInstance: AxiosInstance): AxiosInstance => {
  // Request interceptors
  axiosInstance.interceptors.request.use(onRequest, onRequestError);

  // Response interceptors
  axiosInstance.interceptors.response.use(onResponse, onResponseError);

  return axiosInstance;
};

// Create and configure axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Apply interceptors to the instance
setupInterceptors(apiClient);

// Export the configured axios instance
export default apiClient;
