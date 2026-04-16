/* ============================================
   ONA TILI ACADEMY — Admin Module
   ============================================ */

const Admin = {
  activeTab: 'dashboard',
  currentModalType: null,

  init() {
    try {
      this.checkAdminStatus();
    } catch (e) {
      console.error("Admin init error", e);
    }
  },

  // Check if current user is admin
  checkAdminStatus() {
    const user = Auth.currentUser;
    const adminBtn = document.getElementById('admin-panel-item');
    const loginBtn = document.getElementById('admin-login-item');
    
    if (user && user.is_admin) {
      if (adminBtn) adminBtn.style.display = 'flex';
      if (loginBtn) loginBtn.style.display = 'none';
    } else {
      if (adminBtn) adminBtn.style.display = 'none';
      if (loginBtn) loginBtn.style.display = 'flex';
    }
  },

  // Request admin access via modal
  requestAccess() {
    const modal = document.getElementById('modal-admin-access');
    if (modal) {
      modal.classList.add('active');
      const input = document.getElementById('admin-access-code');
      if (input) {
         input.value = '';
         input.focus();
      }
    }
  },

  closeAccessModal() {
    const modal = document.getElementById('modal-admin-access');
    if (modal) modal.classList.remove('active');
  },

  async submitAccessCode() {
    const input = document.getElementById('admin-access-code');
    const code = input ? input.value.trim() : '';
    
    if (!code) {
      Utils.toast("Kodni kiriting", "error");
      return;
    }

    try {
      const resp = await API.request('/auth/verify-admin-code', 'POST', { code });
      if (resp.is_admin) {
        Utils.toast("Tabriklaymiz! Endi siz adminsiz. ✨", "success");
        if (Auth.currentUser) {
          Auth.currentUser.is_admin = true;
          Utils.storage.set('user', Auth.currentUser);
        }
        this.closeAccessModal();
        this.checkAdminStatus();
        App.navigate('admin');
        this.loadTabData();
      }
    } catch (e) {
      Utils.toast("Kod noto'g'ri! ❌", "error");
    }
  },

  // Switch between admin tabs
  switchTab(tab, element) {
    this.activeTab = tab;
    
    // Update active UI elements
    document.querySelectorAll('.admin-nav-item').forEach(c => c.classList.remove('active'));
    if (element) element.classList.add('active');

    // Toggle content
    document.querySelectorAll('.admin-tab').forEach(t => t.style.display = 'none');
    const target = document.getElementById("admin-tab-" + tab);
    if (target) target.style.display = 'block';

    this.loadTabData();
  },

  async loadTabData() {
    const tabHandlers = {
      dashboard: () => this.updateStats(),
      users: () => this.fetchUsers(),
      courses: () => this.fetchCourses(),
      lessons: () => this.fetchLessons(),
      resources: () => this.fetchResources()
    };
    if (tabHandlers[this.activeTab]) {
       await tabHandlers[this.activeTab]();
    }
  },

  async updateStats() {
    try {
      const users = await API.request('/admin/users');
      const courses = await API.request('/courses');
      
      const updateText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerText = text;
      };

      updateText('admin-stat-users', users.length || 0);
      updateText('admin-stat-courses', courses.length || 0);

    } catch (e) {
      console.error('Stats load error', e);
    }
  },

  async fetchUsers() {
    const container = document.getElementById('admin-user-list-new');
    if (!container) return;
    container.innerHTML = '<div class="text-center">Yuklanmoqda...</div>';
    
    try {
      const users = await API.request('/admin/users');
      container.innerHTML = users.map(u => `
        <div class="admin-user-card">
          <div class="user-info">
            <div class="user-name">${u.name}</div>
            <div class="user-phone">${u.phone}</div>
          </div>
          <div class="user-status">
            ${u.is_admin ? '<span class="admin-badge" style="background:rgba(99,102,241,0.2); color:var(--color-primary);">Admin</span>' : 
              (u.is_premium ? '<span class="admin-badge" style="background:rgba(212,175,55,0.2); color:#D4AF37;">👑 Premium</span>' : 
              '<span class="admin-badge" style="background:rgba(255,255,255,0.05); color:var(--text-muted);">Bepul</span>')}
          </div>
        </div>
      `).join('');
    } catch (e) {
      container.innerHTML = '<div class="text-error text-center">Xatolik: Yuklab bo\'lmadi ⚠️</div>';
    }
  },

  async fetchCourses() {
    const container = document.getElementById('admin-course-list');
    if (!container) return;
    container.innerHTML = '<div class="text-center">Yuklanmoqda...</div>';
    
    try {
      const list = await API.request('/courses');
      container.innerHTML = list.map(c => `
        <div class="admin-user-card">
           <div class="flex items-center gap-md">
             <div style="font-size:24px;">${c.emoji}</div>
             <div class="user-info">
               <div class="user-name">${c.title}</div>
               <div class="user-phone">${c.category}</div>
             </div>
           </div>
           <button class="btn btn-sm" style="color:#ef4444; background:rgba(239,68,68,0.1); border:none;" onclick="App.admin.deleteCourse(${c.id})">🗑️</button>
        </div>
      `).join('');
    } catch (e) {
      container.innerHTML = '<div class="text-error text-center">Xatolik</div>';
    }
  },

  async fetchLessons() {
    const container = document.getElementById('admin-lesson-list');
    if (!container) return;
    container.innerHTML = '<div class="text-center">Yuklanmoqda...</div>';
    
    try {
      const courses = await API.request('/courses');
      let lessons = [];
      for (const crs of courses) {
         try {
           const d = await API.request('/courses/' + crs.id);
           if (d.lessons) {
             d.lessons.forEach(l => {
                l.courseName = crs.title;
                lessons.push(l);
             });
           }
         } catch(e) {}
      }

      container.innerHTML = lessons.map(l => `
        <div class="admin-user-card">
           <div class="user-info">
             <div class="user-name">${l.title}</div>
             <div class="user-phone">${l.courseName} • ${l.duration}</div>
           </div>
           <button class="btn btn-sm" style="color:#ef4444; background:rgba(239,68,68,0.1); border:none;" onclick="alert('Tez orada...')">🗑️</button>
        </div>
      `).join('');
    } catch (e) {
      container.innerHTML = '<div class="text-error text-center">Xatolik</div>';
    }
  },

  async fetchResources() {
    const container = document.getElementById('admin-resource-list');
    if (!container) return;
    container.innerHTML = '<div class="text-center">Yuklanmoqda...</div>';
    
    try {
      const res = await API.request('/resources');
      container.innerHTML = res.map(r => `
        <div class="admin-user-card">
          <div class="flex items-center gap-md">
            <div style="font-size:24px;">${r.emoji}</div>
            <div class="user-info">
              <div class="user-name">${r.title}</div>
              <div class="user-phone">${r.size} • PDF</div>
            </div>
          </div>
          <button class="btn btn-sm" style="color:#ef4444; background:rgba(239,68,68,0.1); border:none;" onclick="App.admin.deleteResource(${r.id})">🗑️</button>
        </div>
      `).join('');
    } catch (e) {
      container.innerHTML = '<div class="text-error text-center">Xatolik</div>';
    }
  },

  async showModal(type) {
    this.currentModalType = type;
    const modal = document.getElementById('admin-modal');
    const title = document.getElementById('admin-modal-title');
    const fields = document.getElementById('admin-form-fields');
    
    if (!modal) return;
    modal.classList.add('active');
    
    const fileUploadHtml = `
      <div class="input-group">
        <label>Fayl yuklash (Muqobil)</label>
        <div class="file-upload-trigger" onclick="this.nextElementSibling.click()" style="background: rgba(255,255,255,0.05); border: 2px dashed rgba(255,255,255,0.1); padding: 15px; border-radius: 12px; text-align: center; cursor: pointer;">
          <span style="opacity: 0.7;">📁 Faylni tanlang...</span>
        </div>
        <input type="file" style="display:none" onchange="this.previousElementSibling.innerText = '✅ ' + this.files[0].name; Utils.toast('Fayl tayyor! ✨')">
      </div>
    `;

    if (type === 'course') {
      title.innerText = "Yangi kurs qo'shish";
      fields.innerHTML = `
        <div class="input-group">
          <label>Kurs nomi</label>
          <input type="text" name="title" class="input-field" required>
        </div>
        <div class="flex gap-md">
          <div class="input-group" style="flex:1;">
            <label>Yo'nalish</label>
            <select name="category" class="input-field">
              <option value="Grammatika">Grammatika</option>
              <option value="Adabiyot">Adabiyot</option>
              <option value="Ese">Ese</option>
            </select>
          </div>
          <div class="input-group" style="flex:1;">
            <label>Emoji</label>
            <input type="text" name="emoji" class="input-field" placeholder="📖" required>
          </div>
        </div>
        <div class="input-group">
          <label>Tavsif</label>
          <textarea name="description" class="input-field" style="height:60px;" required></textarea>
        </div>
        <div class="flex items-center gap-sm">
          <input type="checkbox" name="is_premium" id="p_chk">
          <label for="p_chk">Premium kurs</label>
        </div>
      `;
    } else if (type === 'lesson') {
      title.innerText = "Yangi video dars";
      fields.innerHTML = '<div class="text-center">Kurslar yuklanmoqda...</div>';
      try {
        const courses = await API.request('/courses');
        let options = courses.map(c => `<option value="${c.id}">${c.emoji} ${c.title}</option>`).join('');
        fields.innerHTML = `
          <div class="input-group">
            <label>Kursni tanlang</label>
            <select name="course_id" class="input-field" required>${options}</select>
          </div>
          <div class="input-group">
            <label>Dars nomi</label>
            <input type="text" name="title" class="input-field" required>
          </div>
          <div class="input-group">
            <label>Video URL (YouTube/MP4)</label>
            <input type="text" name="video_url" class="input-field" placeholder="https://..." required>
          </div>
          ${fileUploadHtml}
          <div class="flex gap-md">
            <div class="input-group" style="flex:1;">
              <label>Davomiyligi</label>
              <input type="text" name="duration" class="input-field" placeholder="10:00" required>
            </div>
            <div class="input-group" style="flex:1;">
              <label>Tartib raqami</label>
              <input type="number" name="order" class="input-field" value="1" required>
            </div>
          </div>
        `;
      } catch (err) { fields.innerHTML = "Xatolik!"; }
    } else if (type === 'resource') {
      title.innerText = "Yangi PDF qo'shish";
      fields.innerHTML = `
        <div class="input-group">
          <label>Fayl nomi</label>
          <input type="text" name="title" class="input-field" required>
        </div>
        <div class="input-group">
          <label>PDF URL Manzili</label>
          <input type="text" name="url" class="input-field" placeholder="https://..." required>
        </div>
        ${fileUploadHtml}
        <div class="flex gap-md">
          <div class="input-group" style="flex:1;">
            <label>Hajmi (MB)</label>
            <input type="text" name="size" class="input-field" placeholder="1.2 MB">
          </div>
          <div class="input-group" style="flex:1;">
            <label>Emoji</label>
            <input type="text" name="emoji" class="input-field" value="📘">
          </div>
        </div>
      `;
    }
  },

  closeModal() {
    const modal = document.getElementById('admin-modal');
    if (modal) modal.classList.remove('active');
  },

  async handleFormSubmit(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const data = Object.fromEntries(fd.entries());
    
    if (this.currentModalType === 'course') data.is_premium = !!fd.get('is_premium');
    if (this.currentModalType === 'lesson') {
       data.course_id = parseInt(data.course_id);
       data.order = parseInt(data.order);
    }

    try {
      const endpoints = { course: '/admin/courses', lesson: '/admin/lessons', resource: '/admin/resources' };
      await API.request(endpoints[this.currentModalType], 'POST', data);
      Utils.toast('Saqlandi! ✨', 'success');
      this.closeModal();
      this.loadTabData();
    } catch (e) {
      Utils.toast('Xatolik! ❌', 'error');
    }
  },

  async deleteCourse(id) {
    if (!confirm("O'chirilsinmi?")) return;
    try {
      await API.request('/admin/courses/' + id, 'DELETE');
      Utils.toast("O'chirildi", "success");
      this.loadTabData();
    } catch (e) { Utils.toast("Xato", "error"); }
  },

  async deleteResource(id) {
    if (!confirm("O'chirilsinmi?")) return;
    try {
      await API.request('/admin/resources/' + id, 'DELETE');
      Utils.toast("O'chirildi", "success");
      this.loadTabData();
    } catch (e) { Utils.toast("Xato", "error"); }
  }
};
