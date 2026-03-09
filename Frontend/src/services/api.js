/**
 * API Service
 * Handles all HTTP requests to the backend
 */

const API_URL = import.meta.env.VITE_API_URL || '/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  login: async (credentials) => {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getProfile: async () => {
    return await apiCall('/auth/profile');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!getToken();
  },
};

// Flights API
export const flightsAPI = {
  getAll: async () => {
    return await apiCall('/flights');
  },

  search: async (searchParams) => {
    const query = new URLSearchParams(searchParams).toString();
    return await apiCall(`/flights/search?${query}`);
  },

  getById: async (id) => {
    return await apiCall(`/flights/${id}`);
  },

  getAvailable: async () => {
    return await apiCall('/flights/available');
  },
};

// Bookings API
export const bookingsAPI = {
  create: async (bookingData) => {
    return await apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  getMyBookings: async () => {
    return await apiCall('/bookings/my-bookings');
  },

  getById: async (id) => {
    return await apiCall(`/bookings/${id}`);
  },

  cancel: async (id) => {
    return await apiCall(`/bookings/cancel/${id}`, {
      method: 'DELETE',
    });
  },
};

export default {
  auth: authAPI,
  flights: flightsAPI,
  bookings: bookingsAPI,
};
