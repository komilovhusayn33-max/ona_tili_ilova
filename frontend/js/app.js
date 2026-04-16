/* ============================================
   ONA TILI ACADEMY — Main App Controller
   ============================================ */

const App = {
  currentPage: 'splash',
  previousPage: null,
  history: [],

  // Module references
  auth: Auth,
  courses: Courses,
  lesson: Lesson,
  quiz: Quiz,
  profile: Profile,
  premium: Premium,
  admin: Admin,

  // Initialize App
  async init() {
    console.log('📚 Ona Tili Academy — Ishga tushirilmoqda...');

    // Register service worker
    this.registerSW();

    // Safety net: force hide splash after 3 seconds even if there are errors
    setTimeout(() => {
      const splash = document.getElementById('splash-screen');
      if (splash) {
        splash.classList.add('hide');
        setTimeout(() => splash.remove(), 500);
      }
    }, 3000);

    try {
      // Check if user is logged in
      const isLoggedIn = Auth.init();

      // Show splash screen for 1.8 seconds (visual only)
      await new Promise(resolve => setTimeout(resolve, 1800));

      // Hide splash screen
      const splash = document.getElementById('splash-screen');
      if (splash) {
        splash.classList.add('hide');
        setTimeout(() => splash.remove(), 500);
      }

      // Navigate to appropriate page
      if (isLoggedIn) {
        this.onAuthSuccess();
      } else {
        this.navigate('login');
      }
    } catch (error) {
      console.error('App Initialization Error:', error);
      // Ensure splash is hidden on error
      const splash = document.getElementById('splash-screen');
      if (splash) splash.remove();
      this.navigate('login');
    }

    // Init daily streak tracking
    this.trackStreak();

    // Handle back button
    window.addEventListener('popstate', () => {
      if (this.history.length > 0) {
        const prevPage = this.history.pop();
        this.navigate(prevPage, false);
      }
    });

    console.log('✅ Ilova tayyor!');
  },

  // Register service worker
  async registerSW() {
    if ('serviceWorker' in navigator) {
      try {
        await navigator.serviceWorker.register('/sw.js');
        console.log('✅ Service Worker ro\'yxatdan o\'tdi');
      } catch (e) {
        console.log('⚠️ Service Worker xatosi:', e);
      }
    }
  },

  // Navigate to page
  navigate(page, addHistory = true) {
    // Hide all pages
    document.querySelectorAll('.page, .auth-page').forEach(p => {
      p.style.display = 'none';
    });

    // Save history
    if (addHistory && this.currentPage && this.currentPage !== page) {
      this.history.push(this.currentPage);
      window.history.pushState({ page }, '', '');
    }

    this.previousPage = this.currentPage;
    this.currentPage = page;

    // Show target page
    const pageEl = document.getElementById(`page-${page}`);
    if (pageEl) {
      pageEl.style.display = pageEl.classList.contains('auth-page') ? 'flex' : 'block';
      
      // Re-trigger animations
      pageEl.querySelectorAll('.animate-in').forEach((el, i) => {
        el.style.animation = 'none';
        el.offsetHeight; // trigger reflow
        el.style.animation = `fadeInUp 0.5s ease ${i * 60}ms both`;
      });
    }

    // Show/hide bottom nav
    const authPages = ['login', 'register', 'splash'];
    const bottomNav = document.getElementById('bottom-nav');
    bottomNav.style.display = authPages.includes(page) ? 'none' : 'flex';

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.dataset.page === page) {
        item.classList.add('active');
      }
    });

    // Page-specific init
    this.onPageEnter(page);
  },

  // Called when entering a page
  onPageEnter(page) {
    switch(page) {
      case 'home':
        Courses.renderFeaturedResources();
        Profile.updateDisplay();
        break;
      case 'courses':
        Courses.renderCoursesGrid();
        break;
      case 'resources':
        Courses.renderResourcesGrid();
        break;
      case 'admin':
        Admin.loadTabData();
        break;
      case 'quiz':
        Quiz.init();
        // Reset to list view
        document.getElementById('quiz-list-view').style.display = 'block';
        document.getElementById('quiz-active-view').style.display = 'none';
        document.getElementById('quiz-result-view').style.display = 'none';
        break;
      case 'premium':
        Premium.init();
        break;
      case 'profile':
        Profile.updateDisplay();
        break;
    }
  },

  // Go back to previous page
  goBack() {
    if (this.history.length > 0) {
      const prevPage = this.history.pop();
      this.navigate(prevPage, false);
    } else {
      this.navigate('home', false);
    }
  },

  // Called after successful auth
  onAuthSuccess() {
    this.navigate('home');
    Courses.init();
    Quiz.init();
    Profile.init();
    Premium.init();
    Admin.init();
  },

  // Home page logic
  home: {
    selectedCategory: null,
    
    selectCategory(type) {
      this.selectedCategory = type;
      
      const mainView = document.getElementById('cat-main-view');
      const subView = document.getElementById('cat-sub-view');
      const subTitle = document.getElementById('sub-view-title');
      
      // Set title
      subTitle.textContent = type === 'free' ? 'BEPUL DARSLAR' : 'PREMIUM DARSLAR';
      subTitle.className = `sub-view-title ${type === 'premium' ? 'text-premium' : ''}`;
      
      // Switch views with animation
      mainView.style.display = 'none';
      subView.style.display = 'block';
      subView.style.animation = 'slideInRight 0.4s ease both';
      
      Utils.haptic();
      console.log(`📂 Tur tanlandi: ${type}`);
    },

    closeSubView() {
      const mainView = document.getElementById('cat-main-view');
      const subView = document.getElementById('cat-sub-view');
      
      subView.style.display = 'none';
      mainView.style.display = 'block';
      mainView.style.animation = 'slideInLeft 0.4s ease both';
      
      this.selectedCategory = null;
      Utils.haptic([5]);
    },

    selectSubject(subject) {
      if (!this.selectedCategory) {
        Utils.toast('Avval bo\'limni tanlang', 'warning');
        return;
      }

      console.log(`🎯 Mavzu tanlandi: ${subject} (${this.selectedCategory})`);
      Utils.haptic();

      switch(subject) {
        case 'grammar':
          App.navigate('courses');
          Courses.filter('grammar', document.querySelector('[data-filter="grammar"]'));
          break;
        case 'mock':
          App.navigate('quiz');
          break;
        case 'essay':
          App.navigate('courses');
          Courses.filter('essay', document.querySelector('[data-filter="essay"]'));
          break;
      }
    }
  },

  // Open a course detail
  openCourse(courseId) {
    Lesson.openCourse(courseId);
  },

  // Track daily streak
  trackStreak() {
    const lastVisit = Utils.storage.get('last_visit');
    const today = new Date().toDateString();
    
    if (lastVisit === today) return; // Already visited today

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    let streak = Utils.storage.get('streak', 0);

    if (lastVisit === yesterday.toDateString()) {
      streak++;
    } else if (lastVisit !== today) {
      streak = 1; // Reset streak
    }

    Utils.storage.set('streak', streak);
    Utils.storage.set('last_visit', today);

    // Update streak displays
    const streakEls = [
      document.getElementById('streak-count'),
      document.getElementById('profile-streak')
    ];
    streakEls.forEach(el => {
      if (el) el.textContent = streak;
    });
  }
};

// ── Start the App ──
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
