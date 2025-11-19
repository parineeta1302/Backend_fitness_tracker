import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

// Create API instances for different services - Use HTTP for local development
const authAPI = axios.create({
  baseURL: 'http://localhost:8081'
});

const workoutAPI = axios.create({
  baseURL: 'http://localhost:8082'
});

const dietAPI = axios.create({
  baseURL: 'http://localhost:8083'
});

// Common request interceptor for all APIs
const requestInterceptor = (config) => {
  const token = localStorage.getItem('token');
  console.log('API Request - Token exists:', !!token);
  if (token) {
    try {
      const decodedToken = jwtDecode(token);
      console.log('Decoded token:', decodedToken);
      config.headers['Authorization'] = `Bearer ${token}`;
      config.headers['X-User-ID'] = decodedToken.id;
      config.headers['X-Username'] = decodedToken.sub;
      console.log('Headers set:', {
        'X-User-ID': decodedToken.id,
        'X-Username': decodedToken.sub
      });
    } catch (error) {
      console.error('Error decoding token:', error);
      localStorage.removeItem('token');
    }
  } else {
    console.log('No token found in localStorage');
  }
  return config;
};

// Common response interceptor for all APIs
const responseInterceptor = (response) => response;
const responseErrorInterceptor = (error) => {
  console.error('API Error:', error.response?.data || error.message);
  return Promise.reject(error);
};

// Apply interceptors to all API instances
[authAPI, workoutAPI, dietAPI].forEach(api => {
  api.interceptors.request.use(requestInterceptor, (error) => Promise.reject(error));
  api.interceptors.response.use(responseInterceptor, responseErrorInterceptor);
});

// Create a unified API object that routes to correct service
const api = {
  // Auth routes
  post: (url, data, config) => {
    if (url.includes('/auth/') || url === '/auth/signup' || url === '/auth/login') {
      return authAPI.post(url, data, config);
    } else if (url.includes('/workouts') || url.startsWith('/workouts')) {
      return workoutAPI.post(url, data, config);
    } else if (url.includes('/diets') || url.startsWith('/diets')) {
      return dietAPI.post(url, data, config);
    } else {
      return authAPI.post(url, data, config); // Default to auth service
    }
  },
  
  get: (url, config) => {
    if (url.includes('/auth/')) {
      return authAPI.get(url, config);
    } else if (url.includes('/workouts') || url.startsWith('/workouts')) {
      return workoutAPI.get(url, config);
    } else if (url.includes('/diets') || url.startsWith('/diets')) {
      return dietAPI.get(url, config);
    } else {
      return authAPI.get(url, config); // Default to auth service
    }
  },
  
  put: (url, data, config) => {
    if (url.includes('/auth/')) {
      return authAPI.put(url, data, config);
    } else if (url.includes('/workouts') || url.startsWith('/workouts')) {
      return workoutAPI.put(url, data, config);
    } else if (url.includes('/diets') || url.startsWith('/diets')) {
      return dietAPI.put(url, data, config);
    } else {
      return authAPI.put(url, data, config); // Default to auth service
    }
  },
  
  delete: (url, config) => {
    if (url.includes('/auth/')) {
      return authAPI.delete(url, config);
    } else if (url.includes('/workouts') || url.startsWith('/workouts')) {
      return workoutAPI.delete(url, config);
    } else if (url.includes('/diets') || url.startsWith('/diets')) {
      return dietAPI.delete(url, config);
    } else {
      return authAPI.delete(url, config); // Default to auth service
    }
  }
};

export default api;
