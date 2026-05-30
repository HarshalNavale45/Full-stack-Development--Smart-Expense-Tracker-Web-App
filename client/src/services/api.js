const API_URL = 'http://localhost:5000/api';

/**
 * Custom fetch-based or axios-like light API client wrapper
 * Binds stored authentication tokens automatically to outbound headers.
 */
class ApiService {
  constructor() {
    this.baseUrl = API_URL;
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      headers['Authorization'] = `Bearer ${user.token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = this.getHeaders();
    const config = {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong with the API call.');
      }
      
      return data;
    } catch (error) {
      console.error(`[API ERROR] ${endpoint}:`, error.message);
      throw error;
    }
  }

  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  post(endpoint, body) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

export default new ApiService();
