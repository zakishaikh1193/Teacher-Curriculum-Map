import axios from 'axios';

// Backend API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth tokens, etc.
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common error scenarios
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // Unauthorized - redirect to login
          localStorage.removeItem('authToken');
          window.location.href = '/login';
          break;
        case 403:
          // Forbidden
          console.error('Access forbidden');
          break;
        case 404:
          // Not found
          console.error('Resource not found');
          break;
        case 500:
          // Server error
          console.error('Server error occurred');
          break;
        default:
          console.error(`API Error: ${status}`, data);
      }
    } else if (error.request) {
      // Network error
      console.error('Network error - please check your connection');
    } else {
      // Other error
      console.error('Request error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// API endpoints configuration
export const API_ENDPOINTS = {
  // Health check
  health: '/health',
  
  // Curriculums
  curriculums: {
    getAll: '/curriculums',
    getById: (id) => `/curriculums/${id}`,
    getStats: (id) => `/curriculums/${id}/stats`,
    create: '/curriculums',
    update: (id) => `/curriculums/${id}`,
    delete: (id) => `/curriculums/${id}`,
  },
  
  // Standards
  standards: {
    getAll: '/standards',
    getById: (id) => `/standards/${id}`,
    getMapping: '/standards/mapping',
    create: '/standards',
    update: (id) => `/standards/${id}`,
    delete: (id) => `/standards/${id}`,
    // Standard codes
    addCode: (standardId) => `/standards/${standardId}/codes`,
    updateCode: (standardId, codeId) => `/standards/${standardId}/codes/${codeId}`,
    deleteCode: (standardId, codeId) => `/standards/${standardId}/codes/${codeId}`,
  },
  
  // Activity types
  activityTypes: {
    getAll: '/activity-types',
    getById: (id) => `/activity-types/${id}`,
    create: '/activity-types',
    update: (id) => `/activity-types/${id}`,
    delete: (id) => `/activity-types/${id}`,
  },
  
  // Portal settings
  settings: {
    get: '/settings',
    update: '/settings',
  },
};

// Helper functions for API calls
export const apiHelpers = {
  // Generic GET request
  get: async (endpoint) => {
    const response = await apiClient.get(endpoint);
    return response.data;
  },
  
  // Generic POST request
  post: async (endpoint, data) => {
    const response = await apiClient.post(endpoint, data);
    return response.data;
  },
  
  // Generic PUT request
  put: async (endpoint, data) => {
    const response = await apiClient.put(endpoint, data);
    return response.data;
  },
  
  // Generic DELETE request
  delete: async (endpoint) => {
    const response = await apiClient.delete(endpoint);
    return response.data;
  },
};

export default apiClient;
