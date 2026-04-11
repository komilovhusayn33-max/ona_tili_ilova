/* ============================================
   ONA TILI ACADEMY — API Layer
   ============================================ */

const API = {
  BASE_URL: null, // Set to null to use Demo Mode mock responses

  
  // For now, we use local demo data
  // When backend is ready, this will make real HTTP requests

  async request(endpoint, options = {}) {
    // If backend is configured, make real requests
    if (this.BASE_URL) {
      try {
        const token = Utils.storage.get('token');
        const headers = {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
          ...options.headers
        };

        const response = await fetch(`${this.BASE_URL}${endpoint}`, {
          ...options,
          headers
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
      } catch (error) {
        console.error('API Error:', error);
        throw error;
      }
    }

    // Demo mode — return mock data
    return this.mockResponse(endpoint, options);
  },

  // Mock responses for demo mode
  async mockResponse(endpoint, options) {
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate network delay

    if (endpoint === '/auth/login') {
      return {
        success: true, 
        access_token: 'demo_token_123',
        user: { id: 1, name: "Demo O'quvchi", phone: '+998901234567', isPremium: false }
      };
    }

    if (endpoint === '/auth/register') {
      const body = options.body ? JSON.parse(options.body) : {};
      return {
        success: true,
        access_token: 'demo_token_123',
        user: { id: 1, name: body.name || "O'quvchi", phone: body.phone || '+998901234567', isPremium: false }
      };
    }

    if (endpoint === '/users/me') {
      return {
        id: 1,
        name: "Demo O'quvchi",
        phone: '+998901234567',
        isPremium: false,
        streak: 7,
        lessonsCompleted: 12,
        testsTaken: 8,
        avgScore: 85
      };
    }

    return { success: true };
  }
};
