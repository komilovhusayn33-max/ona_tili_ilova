/* ============================================
   ONA TILI ACADEMY — API Layer
   ============================================ */

const API = {
  BASE_URL: 'http://localhost:8000', 

  
  // For now, we use local demo data
  // When backend is ready, this will make real HTTP requests

  async request(endpoint, options = {}) {
    // If backend is configured, make real requests
    if (this.BASE_URL) {
      try {
        const CACHE_NAME = 'ona-tili-v11';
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

    if (endpoint === '/auth/verify-admin-code') {
      const body = options.body ? JSON.parse(options.body) : {};
      return { is_admin: body.code === 'ADMIN2026' };
    }

    if (endpoint === '/courses' || endpoint === '/admin/courses') {
      return [
        { id: 1, title: "Grammatika", category: "grammar", emoji: "📖", is_premium: false, description: "O'zbek tili grammatikasi" },
        { id: 2, title: "Adabiyot", category: "literature", emoji: "📕", is_premium: false, description: "O'zbek adabiyoti" }
      ];
    }

    if (endpoint === '/resources' || endpoint === '/admin/resources') {
      return [
        { id: 1, title: "Grammatika qo'llanma", size: "2.4 MB", emoji: "📕", url: "#", type: "PDF" }
      ];
    }

    if (endpoint === '/admin/users') {
      return [
        { id: 1, name: "Demo O'quvchi", phone: "+998901234567", is_premium: false, is_admin: false }
      ];
    }

    return [];
  }
};
