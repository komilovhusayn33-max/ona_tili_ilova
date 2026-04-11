/* ============================================
   ONA TILI ACADEMY — Premium Module
   ============================================ */

const Premium = {
  selectedPlan: null,

  init() {
    // Check if user is already premium
    if (Auth.isPremium()) {
      this.showPremiumActive();
    }
  },

  select(months) {
    this.selectedPlan = months;
    
    // Update UI — highlight selected plan
    document.querySelectorAll('.plan-card').forEach(card => {
      card.style.borderColor = 'var(--border-color)';
      card.style.background = 'var(--bg-card)';
    });

    event.currentTarget.style.borderColor = 'var(--color-premium)';
    event.currentTarget.style.background = 'rgba(255, 215, 0, 0.05)';

    Utils.haptic();
  },

  subscribe() {
    if (!this.selectedPlan) {
      Utils.toast('Iltimos, obuna rejasini tanlang', 'error');
      return;
    }

    const prices = {
      1: '49,000 so\'m',
      3: '117,000 so\'m',
      6: '174,000 so\'m'
    };

    Utils.toast(`Premium obuna uchun ${prices[this.selectedPlan]} to\'lov. Admin bilan bog\'laning: @jaloliddin_teacher`, 'info', 5000);
    
    // In a real app, this would redirect to payment gateway
    // For demo, we'll just show a success message
    setTimeout(() => {
      if (confirm(`${this.selectedPlan} oylik Premium obunani faollashtirasizmi?\n\nNarx: ${prices[this.selectedPlan]}`)) {
        this.activatePremium();
      }
    }, 1000);
  },

  activatePremium() {
    const user = Auth.getUser();
    if (user) {
      user.isPremium = true;
      Auth.currentUser = user;
      Utils.storage.set('user', user);

      Utils.toast('Premium obuna faollashtirildi! 👑🎉', 'success');
      Utils.confetti();
      Utils.haptic([10, 50, 10, 50, 10]);

      Profile.updateDisplay();
      this.showPremiumActive();
    }
  },

  showPremiumActive() {
    const premiumHero = document.querySelector('.premium-hero');
    if (premiumHero) {
      premiumHero.innerHTML = `
        <div class="premium-crown float">👑</div>
        <h2 class="premium-title">Siz <span class="text-premium">Premium</span> foydalanuvchisiz!</h2>
        <p class="premium-desc">Barcha darslar va test to'plamlariga cheksiz kirish huquqiga egasiz.</p>
      `;
    }
  },

  deactivate() {
    const user = Auth.getUser();
    if (user) {
      user.isPremium = false;
      Auth.currentUser = user;
      Utils.storage.set('user', user);
      Utils.toast('Premium obuna bekor qilindi', 'info');
      Profile.updateDisplay();
    }
  }
};
