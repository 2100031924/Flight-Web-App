const API_BASE_URL = '/api';

// Helper function for making API requests
const fetchAPI = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  // Get token from localStorage
  const token = localStorage.getItem('token');

  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Auth API
export const authAPI = {
  register: (userData) => fetchAPI('/auth/register', { method: 'POST', body: userData }),
  login: (credentials) => fetchAPI('/auth/login', { method: 'POST', body: credentials }),
  googleLogin: (googleData) => fetchAPI('/auth/google', { method: 'POST', body: googleData }),
  logout: () => {
    localStorage.removeItem('token');
    return Promise.resolve();
  },
  getProfile: () => fetchAPI('/auth/profile'),
  updateProfile: (data) => fetchAPI('/auth/profile', { method: 'PUT', body: data }),
};

// Flights API
export const flightsAPI = {
  search: (searchParams) => {
    const queryParams = {
      source: searchParams.from,
      destination: searchParams.to,
      date: searchParams.date,
    };
    const queryString = new URLSearchParams(queryParams).toString();
    return fetchAPI(`/flights/search?${queryString}`);
  },
  getFlight: (id) => fetchAPI(`/flights/${id}`),
  getAllFlights: () => fetchAPI('/flights'),
};

// Bookings API
export const bookingsAPI = {
  create: (bookingData) => fetchAPI('/bookings', { method: 'POST', body: bookingData }),
  getUserBookings: () => fetchAPI('/bookings/my-bookings'),
  getBooking: (id) => fetchAPI(`/bookings/${id}`),
  cancelBooking: (id) => fetchAPI(`/bookings/cancel/${id}`, { method: 'DELETE' }),
};

// Hotels API
export const hotelsAPI = {
  getAll: () => fetchAPI('/hotels'),
  search: (location) => {
    const queryString = location ? `?location=${encodeURIComponent(location)}` : '';
    return fetchAPI(`/hotels/search${queryString}`);
  },
  getHotel: (id) => fetchAPI(`/hotels/${id}`),
};

// Cars API
export const carsAPI = {
  getAll: () => fetchAPI('/cars'),
  search: (params) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/cars/search?${queryString}`);
  },
  getCar: (id) => fetchAPI(`/cars/${id}`),
};

// Deals API
export const dealsAPI = {
  getAll: () => fetchAPI('/deals'),
  getDeal: (id) => fetchAPI(`/deals/${id}`),
};

// Destinations API
export const destinationsAPI = {
  getAll: () => fetchAPI('/destinations'),
  getDestination: (id) => fetchAPI(`/destinations/${id}`),
};

export default fetchAPI;
