/* ============================================
   ONA TILI ACADEMY — Utility Functions
   ============================================ */

const Utils = {
  // Show toast notification
  toast(message, type = 'info', duration = 4000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast show ' + type;
    
    // Clear any existing timeout to prevent overlapping hides
    if (this._toastTimer) clearTimeout(this._toastTimer);
    
    this._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  },

  // Format phone number
  formatPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 12) {
      return `+${cleaned.slice(0,3)} ${cleaned.slice(3,5)} ${cleaned.slice(5,8)} ${cleaned.slice(8,10)} ${cleaned.slice(10)}`;
    }
    return phone;
  },

  // Time ago
  timeAgo(date) {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Hozirgina';
    if (minutes < 60) return `${minutes} daqiqa oldin`;
    if (hours < 24) return `${hours} soat oldin`;
    if (days < 7) return `${days} kun oldin`;
    return new Date(date).toLocaleDateString('uz-UZ');
  },

  // Format duration (seconds to mm:ss)
  formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  },

  // Format hours from seconds
  formatHours(seconds) {
    const hours = Math.floor(seconds / 3600);
    if (hours > 0) return `${hours} soat`;
    const mins = Math.floor(seconds / 60);
    return `${mins} daqiqa`;
  },

  // Get greeting based on time
  getGreeting() {
    const hour = new Date().getHours();
    if (hour < 6) return 'Tun yaxshi 🌙';
    if (hour < 12) return 'Xayrli tong ☀️';
    if (hour < 18) return 'Xayrli kun 🌤️';
    return 'Xayrli kech 🌅';
  },

  // Local storage helpers
  storage: {
    get(key, defaultValue = null) {
      try {
        const item = localStorage.getItem(`ona_tili_${key}`);
        return item ? JSON.parse(item) : defaultValue;
      } catch {
        return defaultValue;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(`ona_tili_${key}`, JSON.stringify(value));
      } catch (e) {
        console.error('Storage error:', e);
      }
    },

    remove(key) {
      localStorage.removeItem(`ona_tili_${key}`);
    },

    clear() {
      Object.keys(localStorage)
        .filter(key => key.startsWith('ona_tili_'))
        .forEach(key => localStorage.removeItem(key));
    }
  },

  // Debounce
  debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  // Shuffle array
  shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  // Generate unique ID
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  // Animate counter
  animateCounter(element, target, duration = 1000) {
    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.round(current);
      }
    }, 16);
  },

  // Show confetti
  confetti() {
    const colors = ['#6C63FF', '#00D9FF', '#FFD700', '#00E676', '#FF6B9D'];
    for (let i = 0; i < 50; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = Math.random() * 2 + 's';
      piece.style.animationDuration = (2 + Math.random() * 2) + 's';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  },

  // Haptic feedback (vibrate)
  haptic(pattern = [10]) {
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  },

  // Scroll to element
  scrollTo(element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};
