/* ============================================
   ONA TILI ACADEMY — Auth Module
   ============================================ */

const Auth = {
  currentUser: null,

  init() {
    this.currentUser = Utils.storage.get('user');
    this.initGoogleAuth();
    return !!this.currentUser;
  },

  // Initialize Google Identity Services
  initGoogleAuth() {
    if (typeof google === 'undefined') {
      setTimeout(() => this.initGoogleAuth(), 500);
      return;
    }

    try {
      const CLIENT_ID = CONFIG.GOOGLE_CLIENT_ID;
      
      google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: (response) => this.handleGoogleResponse(response)
      });
    } catch (e) {
      console.error("Google Auth init error", e);
    }
  },

  handleGoogleClick() {
    if (typeof google !== 'undefined') {
      if (!CONFIG.GOOGLE_CLIENT_ID || CONFIG.GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE')) {
         Utils.toast('Taqdimot rejimi ishga tushirildi... ✨', 'info');
         // Bypass real Google UI and go straight to backend verification with a mock token
         this.handleGoogleResponse({ credential: "PRESENTATION_TOKEN" });
         return;
      }
      Utils.toast('Google orqali kirish oynasi ochilmoqda... 🌐', 'info');
      google.accounts.id.prompt();
    } else {
      Utils.toast('Google xizmati yuklanmoqda, iltimos kuting...', 'info');
    }
  },

  async handleGoogleResponse(googleResp) {
    try {
      Utils.toast('Google orqali kirilmoqda...', 'info');
      
      const result = await API.request('/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: googleResp.credential })
      });

      if (result.access_token) {
        Utils.storage.set('token', result.access_token);
        this.currentUser = result.user;
        Utils.storage.set('user', result.user);
        
        Utils.toast('Xush kelibsiz! 🎉', 'success');
        App.onAuthSuccess();
      }
    } catch (error) {
      console.error("Google Login Error", error);
      Utils.toast('Google orqali kirishda xatolik', 'error');
    }
  },

  async login() {
    const phone = document.getElementById('login-phone').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!phone || !password) {
      Utils.toast('Telefon va parolni kiriting', 'error');
      return;
    }

    if (password.length < 4) {
      Utils.toast('Parol kamida 4 belgi bo\'lishi kerak', 'error');
      return;
    }

    const btn = document.getElementById('login-btn');
    btn.textContent = 'Kirish...';
    btn.disabled = true;

    try {
      const result = await API.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ phone, password, name: '' }) // name empty for login
      });

      if (result.access_token) {
        Utils.storage.set('token', result.access_token);
        
        // Fetch real user info
        const user = await API.request('/users/me');
        this.currentUser = user;
        Utils.storage.set('user', user);
        
        Utils.toast('Xush kelibsiz! 🎉', 'success');
        App.onAuthSuccess();
      }
    } catch (error) {
      Utils.toast('Kirish xatosi. Qaytadan urinib ko\'ring', 'error');
    } finally {
      btn.textContent = 'Kirish';
      btn.disabled = false;
    }
  },

  async register() {
    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value.trim();

    if (!name || !phone || !password) {
      Utils.toast('Barcha maydonlarni to\'ldiring', 'error');
      return;
    }

    if (password.length < 6) {
      Utils.toast('Parol kamida 6 belgi bo\'lishi kerak', 'error');
      return;
    }

    const btn = document.getElementById('register-btn');
    btn.textContent = 'Yuklanmoqda...';
    btn.disabled = true;

    try {
      const result = await API.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, phone, password })
      });

      if (result.access_token) {
        Utils.storage.set('token', result.access_token);
        
        // Fetch real user info
        const user = await API.request('/users/me');
        this.currentUser = user;
        Utils.storage.set('user', user);

        Utils.toast('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! 🎉', 'success');
        App.onAuthSuccess();
      }
    } catch (error) {
      Utils.toast('Xatolik yuz berdi. Qaytadan urinib ko\'ring', 'error');
    } finally {
      btn.textContent = 'Ro\'yxatdan o\'tish';
      btn.disabled = false;
    }
  },

  logout() {
    this.currentUser = null;
    Utils.storage.remove('user');
    Utils.storage.remove('token');
    Utils.toast('Akkauntdan chiqdingiz', 'info');
    App.navigate('login');
    document.getElementById('bottom-nav').style.display = 'none';
  },

  isLoggedIn() {
    return !!this.currentUser;
  },

  isPremium() {
    return this.currentUser && this.currentUser.isPremium;
  },

  getUser() {
    return this.currentUser;
  }
};
