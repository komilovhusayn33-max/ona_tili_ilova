/* ============================================
   ONA TILI ACADEMY — Profile Module
   ============================================ */

const Profile = {
  init() {
    this.updateDisplay();
    this.initTheme();
  },

  initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.add('light-mode');
      const toggle = document.getElementById('setting-dark-mode');
      if (toggle) toggle.checked = false;
    }
  },

  updateDisplay() {
    const user = Auth.getUser();
    if (!user) return;

    // Update name
    const nameEl = document.getElementById('profile-name');
    if (nameEl) nameEl.textContent = user.name || "O'quvchi";

    // Update role
    const roleEl = document.getElementById('profile-role');
    if (roleEl) roleEl.textContent = user.isPremium ? 'Premium obuna' : 'Bepul obuna';

    // Update greeting on home page
    const greetingEl = document.getElementById('greeting-text');
    if (greetingEl) greetingEl.textContent = `${Utils.getGreeting()}, ${user.name || "O'quvchi"}`;

    // Update avatar
    const avatarEls = [
      document.getElementById('user-avatar'),
      document.getElementById('profile-avatar-display'),
      document.getElementById('edit-avatar-preview')
    ];
    
    avatarEls.forEach(el => {
      if (el) {
        if (user.avatar) {
          el.style.backgroundImage = `url('${user.avatar}')`;
          el.textContent = '';
        } else {
          const seed = user.name ? encodeURIComponent(user.name) : 'User';
          const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=c0aede`; 
          el.style.backgroundImage = `url('${avatarUrl}')`;
          el.textContent = ''; 
        }
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.style.border = '2px solid var(--color-primary)';
      }
    });

    // Update stats
    this.updateStats();
  },

  updateStats() {
    // Calculate stats from course data
    const totalLessons = Courses.data.reduce((sum, c) => 
      sum + c.lessons.filter(l => l.completed).length, 0
    );

    const quizResults = Utils.storage.get('quiz_results', []);
    const totalQuizzes = quizResults.length;
    const avgScore = totalQuizzes > 0 
      ? Math.round(quizResults.reduce((sum, r) => sum + r.score, 0) / totalQuizzes) 
      : 0;

    // Update stat elements
    const statMappings = {
      'stat-lessons': totalLessons,
      'stat-quizzes': totalQuizzes,
      'stat-score': avgScore + '%',
      'profile-stat-lessons': totalLessons,
      'profile-stat-tests': totalQuizzes,
      'profile-stat-avg': avgScore + '%'
    };

    Object.entries(statMappings).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    });

    // Streak
    const streak = Utils.storage.get('streak', 0);
    const streakEls = [
      document.getElementById('streak-count'),
      document.getElementById('profile-streak')
    ];
    streakEls.forEach(el => {
      if (el) el.textContent = streak;
    });
  },

  // --- Modal Management ---
  openEditModal() {
    const user = Auth.getUser();
    document.getElementById('edit-name').value = user.name || "";
    document.getElementById('edit-phone').value = user.phone || "";
    this.showModal('modal-edit-profile');
  },

  handleAvatarChange(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result;
      document.getElementById('edit-avatar-preview').style.backgroundImage = `url('${base64}')`;
      this.tempAvatar = base64;
    };
    reader.readAsDataURL(file);
  },

  async saveChanges() {
    const name = document.getElementById('edit-name').value;
    const phone = document.getElementById('edit-phone').value;
    
    if (!name) return Utils.toast('Ismni kiriting', 'error');

    const updateData = { name, phone };
    if (this.tempAvatar) updateData.avatar = this.tempAvatar;

    try {
      Utils.toast('Saqlanmoqda...', 'loading');
      // Update local storage first
      const user = Auth.getUser();
      const updatedUser = { ...user, ...updateData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      this.updateDisplay();
      this.closeModals();
      Utils.toast('Ma\'lumotlar saqlandi! ✅', 'success');
      
      // Sync with backend in background
      API.updateUser(updateData).catch(err => console.error('Sync error:', err));
    } catch (err) {
      Utils.toast('Xatolik yuz berdi', 'error');
    }
  },

  openAchievements() {
    const list = document.getElementById('achievements-list');
    list.innerHTML = `
      <div class="card" style="margin-bottom: 12px; display: flex; align-items: center; gap: 16px;">
        <div style="font-size: 32px;">🥇</div>
        <div>
          <div style="font-weight: 700;">Birinchi qadam</div>
          <div style="font-size: var(--font-xs); color: var(--text-muted);">Kursni boshlaganingiz uchun</div>
        </div>
      </div>
      <div class="card" style="margin-bottom: 12px; display: flex; align-items: center; gap: 16px; opacity: 0.5;">
        <div style="font-size: 32px;">🎓</div>
        <div>
          <div style="font-weight: 700;">Sertifikat</div>
          <div style="font-size: var(--font-xs); color: var(--text-muted);">A1 darajasini tugatgach beriladi</div>
        </div>
      </div>
    `;
    this.showModal('modal-achievements');
  },

  openStats() {
    const details = document.getElementById('stats-details');
    const user = Auth.getUser();
    details.innerHTML = `
      <div class="flex justify-between mb-md">
        <span>Sarflangan vaqt</span>
        <span class="font-bold">24 soat</span>
      </div>
      <div class="flex justify-between mb-md">
        <span>Muvaqqiyatli testlar</span>
        <span class="font-bold">18 ta</span>
      </div>
      <div class="flex justify-between">
        <span>O'rtacha natija</span>
        <span class="font-bold" style="color: var(--color-success);">85%</span>
      </div>
    `;
    this.showModal('modal-stats');
  },

  openEditModal() {
    const user = Auth.getUser();
    document.getElementById('edit-name').value = user.name || '';
    document.getElementById('edit-phone').value = user.phone || '';
    this.showModal('modal-edit-profile');
  },

  openSettings() {
    this.showModal('modal-settings');
  },

  toggleTheme(isDark) {
    if (isDark) {
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    }
  },

  showModal(id) {
    document.getElementById(id).style.display = 'flex';
  },

  closeModals() {
    const modals = [
      'modal-edit-profile', 
      'modal-achievements', 
      'modal-stats', 
      'modal-settings'
    ];
    modals.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
  }
};
