/* ============================================
   ONA TILI ACADEMY — Courses Module
   ============================================ */

const Courses = {
  // Demo course data
  data: [
    {
      id: 1,
      title: 'Grammatika asoslari',
      description: "O'zbek tili grammatikasining barcha asosiy qoidalarini o'rganasiz. Fe'l, sifat, ravish, ot, olmosh va boshqa so'z turkumlari haqida batafsil.",
      category: 'grammar',
      emoji: '',
      isPremium: false,
      lessonsCount: 15,
      progress: 65,
      lessons: [
        { id: 1, title: "Ot so'z turkumi", duration: '12:30', completed: true },
        { id: 2, title: "Sifat so'z turkumi", duration: '15:20', completed: true },
        { id: 3, title: "Fe'l so'z turkumi", duration: '18:45', completed: true },
        { id: 4, title: "Ravish haqida", duration: '14:10', completed: true },
        { id: 5, title: "Olmosh turlari", duration: '16:30', completed: false },
        { id: 6, title: "Son so'z turkumi", duration: '11:15', completed: false },
        { id: 7, title: "Undov so'zlar", duration: '09:50', completed: false },
        { id: 8, title: "Ko'makchi so'zlar", duration: '13:25', completed: false },
        { id: 9, title: "Bog'lovchilar", duration: '10:40', completed: false },
        { id: 10, title: "Yuklamalar", duration: '12:00', completed: false },
        { id: 11, title: "So'z yasalishi", duration: '17:35', completed: false },
        { id: 12, title: "Qo'shimchalar tizimi", duration: '20:10', completed: false },
        { id: 13, title: "Gap bo'laklari", duration: '22:00', completed: false },
        { id: 14, title: "Qo'shma gaplar", duration: '19:30', completed: false },
        { id: 15, title: "Grammatika yakun testi", duration: '30:00', completed: false }
      ],
      lessonContents: {
        1: {
          text: `<h3>Ot so'z turkumi</h3>
<p>Ot — narsa-buyum, shaxs, hodisa, joy, mavhum tushunchalarning nomini bildiradigan so'z turkumi.</p>

<h4>Otning turlari:</h4>
<ul>
  <li><strong>Turdosh otlar:</strong> kitob, daftar, qalam, o'qituvchi</li>
  <li><strong>Atoqli otlar:</strong> Toshkent, Navoiy, O'zbekiston</li>
</ul>

<h4>Otning grammatik belgilari:</h4>
<ul>
  <li><strong>Egalik qo'shimchalari:</strong> -im, -ing, -i (kitob<em>im</em>, kitob<em>ing</em>, kitob<em>i</em>)</li>
  <li><strong>Kelishik qo'shimchalari:</strong> -ning, -ga, -ni, -da, -dan</li>
  <li><strong>Son kategoriyasi:</strong> -lar (kitob<em>lar</em>)</li>
</ul>

<div style="background: rgba(108,99,255,0.1); padding: 16px; border-radius: 12px; margin-top: 16px; border-left: 3px solid var(--color-primary);">
  <strong>Eslatma:</strong> Atoqli otlar katta harf bilan yoziladi!
</div>`,
          examples: [
            { sentence: "Kitob — bilim manbai.", highlight: "Kitob", type: "Turdosh ot" },
            { sentence: "Toshkent — O'zbekiston poytaxti.", highlight: "Toshkent, O'zbekiston", type: "Atoqli ot" },
            { sentence: "O'qituvchimiz yangi dars boshladi.", highlight: "O'qituvchimiz", type: "Egalik qo'shimchasi" }
          ]
        },
        2: {
          text: `<h3>Sifat so'z turkumi</h3>
<p>Sifat — narsa-buyumning belgisini, xususiyatini, sifatini bildiradigan so'z turkumi.</p>

<h4>Sifatning turlari:</h4>
<ul>
  <li><strong>Oddiy sifat:</strong> katta, kichik, yaxshi, chiroyli</li>
  <li><strong>Nisbiy sifat:</strong> yog'ochdan — yog'och (eshik), temirdan — temir (qopqoq)</li>
</ul>

<h4>Sifat darajalari:</h4>
<ul>
  <li><strong>Oddiy daraja:</strong> katta</li>
  <li><strong>Qiyosiy daraja:</strong> katta<em>roq</em></li>
  <li><strong>Orttirma daraja:</strong> <em>juda</em> katta, <em>eng</em> katta</li>
</ul>`,
          examples: [
            { sentence: "Bu chiroyli gullar.", highlight: "chiroyli", type: "Oddiy sifat" },
            { sentence: "Bu uy kattaroq.", highlight: "kattaroq", type: "Qiyosiy daraja" },
            { sentence: "Eng yaxshi o'quvchi.", highlight: "Eng yaxshi", type: "Orttirma daraja" }
          ]
        },
        3: {
          text: `<h3>Fe'l so'z turkumi</h3>
<p>Fe'l — harakat, holat yoki jarayonni bildiradigan so'z turkumi. Gapda odatda kesim vazifasida keladi.</p>

<h4>Fe'lning asosiy shakllari:</h4>
<ul>
  <li><strong>Fe'lning noaniq shakli (mastar):</strong> -moq (o'qi<em>moq</em>, yoz<em>moq</em>)</li>
  <li><strong>Sifatdosh:</strong> -gan, -yotgan, -adigan</li>
  <li><strong>Ravishdosh:</strong> -ib, -gach, -guncha</li>
  <li><strong>Harakat nomi:</strong> -ish (o'qi<em>sh</em>, yoz<em>ish</em>)</li>
</ul>

<h4>Fe'l zamonlari:</h4>
<ul>
  <li><strong>O'tgan zamon:</strong> Men yoz<em>dim</em></li>
  <li><strong>Hozirgi zamon:</strong> Men yoz<em>yapman</em></li>
  <li><strong>Kelasi zamon:</strong> Men yoz<em>aman</em></li>
</ul>

<div style="background: rgba(0,217,255,0.1); padding: 16px; border-radius: 12px; margin-top: 16px; border-left: 3px solid var(--color-secondary);">
  <strong>💡 Muhim:</strong> Fe'l sertifikat imtihonida eng ko'p uchraydigan mavzulardan biri!
</div>`,
          examples: [
            { sentence: "Men kitob o'qidim.", highlight: "o'qidim", type: "O'tgan zamon" },
            { sentence: "U hozir yozayapti.", highlight: "yozayapti", type: "Hozirgi zamon" },
            { sentence: "Biz ertaga boramiz.", highlight: "boramiz", type: "Kelasi zamon" }
          ]
        }
      }
    },
    {
      id: 2,
      title: "O'zbek adabiyoti durdonalari",
      description: "Mumtoz va zamonaviy adabiyot, buyuk shoirlar va yozuvchilar asarlari tahlili. Sertifikat imtihonidagi adabiyot bo'limi uchun.",
      category: 'literature',
      emoji: '',
      isPremium: false,
      lessonsCount: 12,
      progress: 30,
      lessons: [
        { id: 1, title: "Alisher Navoiy hayoti va ijodi", duration: '25:00', completed: true },
        { id: 2, title: "Bobur va Boburnoma", duration: '20:15', completed: true },
        { id: 3, title: "Abdulla Qodiriy — O'tkan kunlar", duration: '22:30', completed: false },
        { id: 4, title: "Cho'lpon ijodi", duration: '18:40', completed: false },
        { id: 5, title: "Oybek — Navoi romani", duration: '20:00', completed: false },
        { id: 6, title: "Abdulla Avloniy", duration: '15:20', completed: false },
        { id: 7, title: "Hamza Hakimzoda Niyoziy", duration: '17:45', completed: false },
        { id: 8, title: "Erkin Vohidov she'rlari", duration: '16:30', completed: false },
        { id: 9, title: "Abdulla Oripov ijodi", duration: '19:00', completed: false },
        { id: 10, title: "Zamonaviy o'zbek adabiyoti", duration: '21:15', completed: false },
        { id: 11, title: "Badiiy tahlil usullari", duration: '23:00', completed: false },
        { id: 12, title: "Adabiyot yakun testi", duration: '30:00', completed: false }
      ],
      lessonContents: {
        1: {
          text: `<h3>Alisher Navoiy — o'zbek adabiyotining asoschisi</h3>
<p>Alisher Navoiy (1441-1501) — buyuk o'zbek shoiri, mutafakkir, davlat arbobi. U turkiy tilda "Xamsa" yaratgan birinchi shoir.</p>

<h4>Asosiy asarlari:</h4>
<ul>
  <li><strong>"Xamsa"</strong> — besh doston: Hayrat ul-abror, Farhod va Shirin, Layli va Majnun, Sab'ai sayyor, Saddi Iskandariy</li>
  <li><strong>"Xazoyin ul-maoniy"</strong> — to'rt devon</li>
  <li><strong>"Muhokamat ul-lug'atayn"</strong> — turkiy va forsiy tillarni qiyoslash</li>
  <li><strong>"Majolis un-nafois"</strong> — shoirlar haqida tazkirа</li>
</ul>

<div style="background: rgba(255,215,0,0.1); padding: 16px; border-radius: 12px; margin-top: 16px; border-left: 3px solid var(--color-premium);">
  <strong>Sertifikat uchun:</strong> Navoiy asarlari nomi, janri va qisqacha mazmunini yod oling!
</div>`,
          examples: [
            { sentence: '"Xamsa" — Navoiyning eng mashhur asari', highlight: "Xamsa", type: "Besh doston" },
            { sentence: '"Muhokamat ul-lug\'atayn" — tilshunoslik asari', highlight: "Muhokamat ul-lug'atayn", type: "Ilmiy asar" }
          ]
        }
      }
    },
    {
      id: 3,
      title: "Sifatdosh va Ravishdosh",
      description: "Fe'lning sifatdosh va ravishdosh shakllarini to'liq o'rganamiz. Bu mavzu sertifikat imtihonida doimo uchraydi!",
      category: 'grammar',
      emoji: '',
      isPremium: false,
      lessonsCount: 8,
      progress: 0,
      lessons: [
        { id: 1, title: "Sifatdosh haqida umumiy ma'lumot", duration: '14:00', completed: false },
        { id: 2, title: "O'tgan zamon sifatdoshi (-gan)", duration: '16:30', completed: false },
        { id: 3, title: "Hozirgi zamon sifatdoshi (-yotgan)", duration: '15:20', completed: false },
        { id: 4, title: "Kelasi zamon sifatdoshi (-adigan)", duration: '13:45', completed: false },
        { id: 5, title: "Ravishdosh haqida umumiy ma'lumot", duration: '14:30', completed: false },
        { id: 6, title: "Ravishdosh turlari", duration: '18:00', completed: false },
        { id: 7, title: "Sifatdosh va Ravishdosh farqlari", duration: '12:15', completed: false },
        { id: 8, title: "Amaliy mashqlar", duration: '20:00', completed: false }
      ],
      lessonContents: {}
    },
    {
      id: 4,
      title: "Bo'lishsiz fe'llar",
      description: "O'zbek tilida to'g'ri yozish qoidalari. Bosh harf, qo'shib va ajratib yozish, tinish belgilari.",
      category: 'grammar',
      emoji: '',
      isPremium: true,
      lessonsCount: 10,
      progress: 0,
      lessons: [
        { id: 1, title: "Bosh harf qoidalari", duration: '12:00', completed: false },
        { id: 2, title: "Qo'shib yozish", duration: '14:30', completed: false },
        { id: 3, title: "Ajratib yozish", duration: '13:15', completed: false },
        { id: 4, title: "Chiziqcha va tire", duration: '11:00', completed: false },
        { id: 5, title: "Vergul qo'yish", duration: '15:40', completed: false },
        { id: 6, title: "Nuqta va nuqtali vergul", duration: '10:30', completed: false },
        { id: 7, title: "Qo'shtirnoq va qavslar", duration: '12:20', completed: false },
        { id: 8, title: "Undalmali gaplar", duration: '13:00', completed: false },
        { id: 9, title: "Kiritmali gaplar", duration: '14:15', completed: false },
        { id: 10, title: "Imlo yakun testi", duration: '25:00', completed: false }
      ],
      lessonContents: {}
    },
    {
      id: 5,
      title: "Esse yozish texnikasi",
      description: "Sertifikat imtihonida esse yozish bo'yicha to'liq tayyorgarlik. Esse tuzilishi, dalillar keltirish, xulosa chiqarish.",
      category: 'essay',
      emoji: '',
      isPremium: true,
      lessonsCount: 8,
      progress: 0,
      lessons: [
        { id: 1, title: "Esse nima va uning tuzilishi", duration: '20:00', completed: false },
        { id: 2, title: "Kirish qismi yozish", duration: '18:30', completed: false },
        { id: 3, title: "Asosiy qism — dalillar", duration: '22:00', completed: false },
        { id: 4, title: "Xulosa yozish usullari", duration: '15:40', completed: false },
        { id: 5, title: "Namunaviy esse #1", duration: '25:00', completed: false },
        { id: 6, title: "Namunaviy esse #2", duration: '25:00', completed: false },
        { id: 7, title: "Eng ko'p uchraydigan xatolar", duration: '16:30', completed: false },
        { id: 8, title: "Amaliy esse yozish", duration: '30:00', completed: false }
      ],
      lessonContents: {}
    },
    {
      id: 6,
      title: "Sertifikat test mashqi",
      description: "BBA sertifikat imtihoni formatidagi to'liq test mashqlari. Vaqt chegarasi bilan ishlang.",
      category: 'test',
      emoji: '🎯',
      isPremium: true,
      lessonsCount: 6,
      progress: 0,
      lessons: [
        { id: 1, title: "Test mashqi #1 — Grammatika", duration: '45:00', completed: false },
        { id: 2, title: "Test mashqi #2 — Adabiyot", duration: '45:00', completed: false },
        { id: 3, title: "Test mashqi #3 — Imlo", duration: '30:00', completed: false },
        { id: 4, title: "Test mashqi #4 — Aralash", duration: '60:00', completed: false },
        { id: 5, title: "Sinov imtihon #1", duration: '180:00', completed: false },
        { id: 6, title: "Sinov imtihon #2", duration: '180:00', completed: false }
      ],
      lessonContents: {}
    }
  ],

  // Useful Resources (PDF files)
  resources: [
    { id: 1, title: 'Grammatika asoslari (PDF)', type: 'PDF', size: '2.4 MB', emoji: '📕', url: '#' },
    { id: 2, title: "O'zbek tili lug'ati", type: 'PDF', size: '5.1 MB', emoji: '📙', url: '#' },
    { id: 3, title: 'Esse yozish qoidalari', type: 'PDF', size: '1.8 MB', emoji: '✍️', url: '#' },
    { id: 4, title: 'Adabiyot testlar toplami', type: 'PDF', size: '3.2 MB', emoji: '📝', url: '#' },
    { id: 5, title: 'Morfologiya qo\'llanma', type: 'PDF', size: '2.1 MB', emoji: '📗', url: '#' },
    { id: 6, title: 'Sintaksis darslik', type: 'PDF', size: '4.5 MB', emoji: '📘', url: '#' }
  ],

  currentFilter: 'all',
  searchQuery: '',
  resourceSearchQuery: '',

  init() {
    this.fetchCourses();
  },

  async fetchCourses() {
    try {
      const courses = await API.request('/courses');
      // Normalize data from backend to match frontend expectations
      this.data = courses.map(c => ({
        ...c,
        lessonsCount: c.lessons.length,
        progress: 0, // In a real app, this would come from another endpoint or user meta
        lessons: c.lessons.map(l => ({
          ...l,
          completed: false
        }))
      }));
      this.renderFeaturedResources();
      this.renderCoursesGrid();
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      Utils.toast('Kurslarni yuklashda xato', 'error');
    }
  },

  // Render featured resources on home page
  async renderFeaturedResources() {
    const container = document.getElementById('featured-resources');
    if (!container) return;

    try {
      const resources = await API.request('/resources');
      container.innerHTML = resources.slice(0, 4).map(res => `
        <div class="resource-card scroll-card" onclick="Utils.toast('PDF yuklanmoqda...', 'info')">
          <div class="resource-thumb">
            ${res.emoji}
          </div>
          <div class="resource-info">
            <div class="resource-title">${res.title}</div>
            <div class="resource-meta">
              <span class="res-type">${res.type}</span>
              <span class="res-size">${res.size}</span>
            </div>
          </div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Featured resources load error', e);
    }
  },

  // Render all resources in the library
  async renderResourcesGrid() {
    const container = document.getElementById('resources-grid');
    if (!container) return;

    container.innerHTML = '<div class="text-center">Yuklanmoqda...</div>';

    try {
      const resources = await API.request('/resources');
      let filtered = resources;
      if (this.resourceSearchQuery) {
        const q = this.resourceSearchQuery.toLowerCase();
        filtered = filtered.filter(r => r.title.toLowerCase().includes(q));
      }

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="empty-state" style="grid-column: 1/-1;">
            <div class="empty-icon">📂</div>
            <h3>Manbalar topilmadi</h3>
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(res => `
        <div class="pdf-item animate-in" onclick="Utils.toast('Yuklanmoqda...', 'success')">
          <div class="pdf-icon">📄</div>
          <div class="pdf-info">
            <div class="pdf-title">${res.title}</div>
            <div class="pdf-meta">${res.type} • ${res.size}</div>
          </div>
          <div class="pdf-download">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </div>
        </div>
      `).join('');
    } catch (e) {
      container.innerHTML = '<div class="text-error">Xatolik yuz berdi</div>';
    }
  },

  // Search in resources
  searchResources(query) {
    this.resourceSearchQuery = query;
    this.renderResourcesGrid();
  },

  // Render courses grid on courses page
  renderCoursesGrid() {
    const container = document.getElementById('courses-grid');
    if (!container) return;

    let filtered = this.data;

    // Apply category filter
    if (this.currentFilter !== 'all') {
      if (this.currentFilter === 'free') {
        filtered = filtered.filter(c => !c.isPremium);
      } else if (this.currentFilter === 'premium') {
        filtered = filtered.filter(c => c.isPremium);
      } else {
        filtered = filtered.filter(c => c.category === this.currentFilter);
      }
    }

    // Apply search
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(q) || 
        c.description.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <div class="empty-icon">🔍</div>
          <h3>Topilmadi</h3>
          <p>Boshqa filterni tanlang yoki qidiruv so'zini o'zgartiring</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(course => `
      <div class="course-card animate-in" onclick="App.openCourse(${course.id})">
        <div class="course-thumb" style="background: ${this.getCourseGradient(course.category)};">
          ${course.emoji || `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity: 0.5;"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`}
        </div>
        <div class="course-info">
          <div class="course-title">${course.title}</div>
          <div class="course-meta">
            <span class="course-lessons-count">${course.lessonsCount} dars</span>
            <span class="course-badge ${course.isPremium ? 'badge-premium' : 'badge-free'}">
              ${course.isPremium ? 'Premium' : 'Bepul'}
            </span>
          </div>
          ${course.progress > 0 ? `
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${course.progress}%;"></div>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');
  },

  // Filter courses
  filter(category, chipEl) {
    this.currentFilter = category;
    // Update active chip
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chipEl.classList.add('active');
    this.renderCoursesGrid();
  },

  // Search courses
  search: Utils.debounce(function(query) {
    Courses.searchQuery = query;
    Courses.renderCoursesGrid();
  }, 300),

  // Get course by ID
  getCourse(id) {
    return this.data.find(c => c.id === id);
  },

  // Get gradient based on category
  getCourseGradient(category) {
    const gradients = {
      grammar: 'linear-gradient(145deg, rgba(108,99,255,0.3), rgba(108,99,255,0.1))',
      literature: 'linear-gradient(145deg, rgba(255,107,157,0.3), rgba(255,107,157,0.1))',
      essay: 'linear-gradient(145deg, rgba(0,217,255,0.3), rgba(0,217,255,0.1))',
      test: 'linear-gradient(145deg, rgba(0,230,118,0.3), rgba(0,230,118,0.1))'
    };
    return gradients[category] || gradients.grammar;
  }
};
