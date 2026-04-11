/* ============================================
   ONA TILI ACADEMY — Lesson Module
   ============================================ */

const Lesson = {
  currentCourseId: null,
  currentLessonIndex: 0,
  currentCourse: null,
  currentLesson: null,

  // Open a specific course's detail page
  openCourse(courseId) {
    this.currentCourseId = courseId;
    this.currentCourse = Courses.getCourse(courseId);
    
    if (!this.currentCourse) {
      Utils.toast('Kurs topilmadi', 'error');
      return;
    }

    // Update detail page
    const titleEl = document.getElementById('course-detail-title');
    const nameEl = document.getElementById('course-detail-name');
    const descEl = document.getElementById('course-detail-desc');
    const badgeEl = document.getElementById('course-detail-badge');
    const countEl = document.getElementById('course-detail-lesson-count');
    const progressEl = document.getElementById('course-detail-progress');
    const bannerEl = document.getElementById('course-detail-banner');

    titleEl.textContent = this.currentCourse.title;
    nameEl.textContent = this.currentCourse.title;
    descEl.textContent = this.currentCourse.description;
    countEl.textContent = `${this.currentCourse.lessonsCount} ta dars`;
    progressEl.style.width = this.currentCourse.progress + '%';
    bannerEl.style.background = Courses.getCourseGradient(this.currentCourse.category);
    bannerEl.innerHTML = this.currentCourse.emoji;

    if (this.currentCourse.isPremium) {
      badgeEl.className = 'course-badge badge-premium';
      badgeEl.textContent = '💎 Premium';
    } else {
      badgeEl.className = 'course-badge badge-free';
      badgeEl.textContent = '🆓 Bepul';
    }

    // Render lessons list
    this.renderLessonsList();

    App.navigate('course-detail');
  },

  // Render the lessons list
  renderLessonsList() {
    const container = document.getElementById('lesson-list');
    if (!container || !this.currentCourse) return;

    container.innerHTML = this.currentCourse.lessons.map((lesson, index) => {
      const isLocked = this.currentCourse.isPremium && !Auth.isPremium();
      const statusIcon = lesson.completed ? '✅' : (isLocked ? '🔒' : '▶️');
      const statusClass = lesson.completed ? 'completed' : (isLocked ? 'locked' : '');

      return `
        <div class="lesson-item ${statusClass} animate-in" onclick="App.lesson.openLesson(${this.currentCourse.id}, ${index})">
          <div class="lesson-number">${index + 1}</div>
          <div class="lesson-content">
            <div class="lesson-title">${lesson.title}</div>
            <div class="lesson-duration">⏱️ ${lesson.duration}</div>
          </div>
          <div class="lesson-status">${statusIcon}</div>
        </div>
      `;
    }).join('');
  },

  // Open a specific lesson
  openLesson(courseId, lessonIndex) {
    this.currentCourseId = courseId;
    this.currentCourse = Courses.getCourse(courseId);
    this.currentLessonIndex = lessonIndex;
    this.currentLesson = this.currentCourse.lessons[lessonIndex];

    // Check premium lock
    if (this.currentCourse.isPremium && !Auth.isPremium()) {
      Utils.toast('Bu dars faqat Premium obuna uchun 💎', 'error');
      App.navigate('premium');
      return;
    }

    // Update lesson page
    document.getElementById('lesson-page-title').textContent = this.currentLesson.title;
    document.getElementById('lesson-title').textContent = this.currentLesson.title;

    // Get lesson content
    const content = this.currentCourse.lessonContents && this.currentCourse.lessonContents[this.currentLesson.id];
    
    if (content) {
      document.getElementById('lesson-text').innerHTML = content.text;
      
      // Render examples
      if (content.examples && content.examples.length > 0) {
        document.getElementById('lesson-examples').innerHTML = `
          <h3 style="margin-bottom: 12px; font-size: var(--font-md);">📋 Misollar</h3>
          ${content.examples.map(ex => `
            <div class="card" style="margin-bottom: 8px;">
              <div style="font-size: var(--font-base); margin-bottom: 8px; line-height: 1.5;">
                "${ex.sentence}"
              </div>
              <div class="flex items-center gap-sm">
                <span class="course-badge badge-free" style="font-size: 11px;">${ex.type}</span>
                <span style="font-size: var(--font-xs); color: var(--color-primary);">${ex.highlight}</span>
              </div>
            </div>
          `).join('')}
        `;
      } else {
        document.getElementById('lesson-examples').innerHTML = '';
      }
    } else {
      document.getElementById('lesson-text').innerHTML = `
        <div class="empty-state" style="padding: 24px;">
          <div class="empty-icon">📝</div>
          <h3>Dars tayyorlanmoqda</h3>
          <p>Bu dars kontenti tez orada qo'shiladi</p>
        </div>
      `;
      document.getElementById('lesson-examples').innerHTML = '';
    }

    // Update navigation buttons
    document.getElementById('lesson-prev-btn').disabled = lessonIndex === 0;
    document.getElementById('lesson-next-btn').disabled = lessonIndex >= this.currentCourse.lessons.length - 1;

    // Complete button state
    const completeBtn = document.getElementById('lesson-complete-btn');
    if (this.currentLesson.completed) {
      completeBtn.textContent = '✅ Tugatilgan';
      completeBtn.classList.remove('btn-success');
      completeBtn.classList.add('btn-secondary');
    } else {
      completeBtn.textContent = '✅ Darsni tugatdim';
      completeBtn.classList.remove('btn-secondary');
      completeBtn.classList.add('btn-success');
    }

    App.navigate('lesson');
  },

  // Toggle video play (placeholder)
  togglePlay() {
    Utils.toast('Video dars tez orada qo\'shiladi 🎬', 'info');
  },

  // Previous lesson
  prev() {
    if (this.currentLessonIndex > 0) {
      this.openLesson(this.currentCourseId, this.currentLessonIndex - 1);
      Utils.haptic();
    }
  },

  // Next lesson
  next() {
    if (this.currentLessonIndex < this.currentCourse.lessons.length - 1) {
      this.openLesson(this.currentCourseId, this.currentLessonIndex + 1);
      Utils.haptic();
    }
  },

  // Mark lesson as complete
  complete() {
    if (!this.currentLesson) return;

    this.currentLesson.completed = !this.currentLesson.completed;
    
    const completeBtn = document.getElementById('lesson-complete-btn');
    
    if (this.currentLesson.completed) {
      completeBtn.textContent = '✅ Tugatilgan';
      completeBtn.classList.remove('btn-success');
      completeBtn.classList.add('btn-secondary');
      Utils.toast('Tabriklaymiz! Dars tugatildi! 🎉', 'success');
      Utils.haptic([10, 50, 10]);

      // Update progress
      const completedCount = this.currentCourse.lessons.filter(l => l.completed).length;
      this.currentCourse.progress = Math.round((completedCount / this.currentCourse.lessonsCount) * 100);

      // Update stats
      const totalCompleted = Courses.data.reduce((sum, c) => 
        sum + c.lessons.filter(l => l.completed).length, 0
      );
      const statEl = document.getElementById('stat-lessons');
      if (statEl) statEl.textContent = totalCompleted;
    } else {
      completeBtn.textContent = '✅ Darsni tugatdim';
      completeBtn.classList.remove('btn-secondary');
      completeBtn.classList.add('btn-success');
    }

    // Save progress
    Utils.storage.set('course_progress', Courses.data.map(c => ({
      id: c.id,
      progress: c.progress,
      completedLessons: c.lessons.filter(l => l.completed).map(l => l.id)
    })));
  }
};
