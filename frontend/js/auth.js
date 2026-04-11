/* ============================================
   ONA TILI ACADEMY — Auth Module
   ============================================ */

const Auth = {
  currentUser: null,

  init() {
    this.currentUser = Utils.storage.get('user');
    return !!this.currentUser;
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
