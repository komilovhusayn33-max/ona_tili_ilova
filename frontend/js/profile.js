/* ============================================
   ONA TILI ACADEMY — Profile Module
   ============================================ */

const Profile = {
  init() {
    this.updateDisplay();
  },

  updateDisplay() {
    const user = Auth.getUser();
    if (!user) return;

    // Update name
    const nameEl = document.getElementById('profile-name');
    if (nameEl) nameEl.textContent = user.name || "O'quvchi";

    // Update role
    const roleEl = document.getElementById('profile-role');
    if (roleEl) roleEl.textContent = user.isPremium ? '👑 Premium obuna' : '🆓 Bepul obuna';

    // Update greeting on home page
    const greetingEl = document.getElementById('greeting-text');
    if (greetingEl) greetingEl.textContent = `${Utils.getGreeting()}, ${user.name || "O'quvchi"}`;

    // Update avatar
    const avatar = user.name ? user.name.charAt(0).toUpperCase() : '👤';
    const avatarEls = [
      document.getElementById('user-avatar'),
      document.getElementById('profile-avatar-display')
    ];
    avatarEls.forEach(el => {
      if (el) el.textContent = avatar;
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

  editProfile() {
    Utils.toast('Profil tahrirlash tez orada qo\'shiladi ✏️', 'info');
  }
};
