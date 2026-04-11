/* ============================================
   ONA TILI ACADEMY — Quiz Module
   ============================================ */

const Quiz = {
  questions: [
    // Grammatika
    {
      id: 1,
      topic: 'grammar',
      question: "Qaysi so'z turkumi narsa-buyumning belgisini bildiradi?",
      options: ["Ot", "Sifat", "Fe'l", "Ravish"],
      correct: 1,
      explanation: "Sifat — narsa-buyumning belgisini, xususiyatini bildiradigan so'z turkumi."
    },
    {
      id: 2,
      topic: 'grammar',
      question: '"Kitobimni o\'qidim" gapida egalik qo\'shimchasi qaysi so\'zda bor?',
      options: ["Kitobimni", "O'qidim", "Ikkalasida", "Hech qaysida"],
      correct: 0,
      explanation: "Kitob-im-ni: -im egalik qo'shimchasi, -ni kelishik qo'shimchasi."
    },
    {
      id: 3,
      topic: 'grammar',
      question: "Fe'lning sifatdosh shakli qaysi qo'shimchalar bilan yasaladi?",
      options: ["-ib, -gach", "-gan, -yotgan, -adigan", "-moq, -ish", "-lar, -lar"],
      correct: 1,
      explanation: "Sifatdosh qo'shimchalari: -gan (o'tgan zamon), -yotgan (hozirgi zamon), -adigan (kelasi zamon)."
    },
    {
      id: 4,
      topic: 'grammar',
      question: '"Biz ertaga boramiz" gapida fe\'l qaysi zamonda?',
      options: ["O'tgan zamon", "Hozirgi zamon", "Kelasi zamon", "Buyruq mayl"],
      correct: 2,
      explanation: "boramiz — kelasi zamon fe'li (-a/-y + shaxs-son qo'shimchasi)."
    },
    {
      id: 5,
      topic: 'grammar',
      question: "Qaysi qatorda faqat atoqli otlar berilgan?",
      options: [
        "kitob, daftar, qalam",
        "Toshkent, Navoiy, Amudaryo",
        "o'qituvchi, shifokor, muhandis",
        "katta, kichik, chiroyli"
      ],
      correct: 1,
      explanation: "Atoqli otlar — joy, shaxs, asar nomlari bo'lib, katta harf bilan yoziladi."
    },
    {
      id: 6,
      topic: 'grammar',
      question: "Sifatning qiyosiy darajasi qanday yasaladi?",
      options: ["-roq qo'shimchasi bilan", "eng so'zi bilan", "juda so'zi bilan", "-lik qo'shimchasi bilan"],
      correct: 0,
      explanation: "Qiyosiy daraja -roq qo'shimchasi bilan yasaladi: katta → kattaroq."
    },
    {
      id: 7,
      topic: 'grammar',
      question: '"O\'qib chiqdim" birikmasida "o\'qib" qaysi shakl?',
      options: ["Sifatdosh", "Ravishdosh", "Harakat nomi", "Mastar"],
      correct: 1,
      explanation: "O'qi-b: -ib/-b ravishdosh qo'shimchasi. Ravishdosh asosiy fe'lga bog'lanib keladi."
    },
    {
      id: 8,
      topic: 'grammar',
      question: "Gapda kesim vazifasini qaysi so'z turkumi bajaradi?",
      options: ["Ot", "Sifat", "Fe'l", "Son"],
      correct: 2,
      explanation: "Fe'l gapda odatda kesim vazifasini bajaradi."
    },
    // Adabiyot
    {
      id: 9,
      topic: 'literature',
      question: '"Xamsa"ni turkiy tilda birinchi bo\'lib kim yaratgan?',
      options: ["Bobur", "Alisher Navoiy", "Cho'lpon", "Abdulla Qodiriy"],
      correct: 1,
      explanation: "Alisher Navoiy (1441-1501) turkiy tilda 'Xamsa' yaratgan birinchi shoir."
    },
    {
      id: 10,
      topic: 'literature',
      question: '"O\'tkan kunlar" romani muallifi kim?',
      options: ["Oybek", "Cho'lpon", "Abdulla Qodiriy", "Hamza"],
      correct: 2,
      explanation: "'O'tkan kunlar' — Abdulla Qodiriyning mashhur tarixiy romani (1926)."
    },
    {
      id: 11,
      topic: 'literature',
      question: '"Boburnoma" qaysi janrga kiradi?',
      options: ["Roman", "Doston", "Memoir (xotiranoma)", "Drama"],
      correct: 2,
      explanation: "'Boburnoma' — Zahiriddin Muhammad Boburning avtobiografik xotiranomasi."
    },
    {
      id: 12,
      topic: 'literature',
      question: "Navoiyning tilshunoslikka bag'ishlangan asari qaysi?",
      options: ["Xamsa", "Muhokamat ul-lug'atayn", "Xazoyin ul-maoniy", "Majolis un-nafois"],
      correct: 1,
      explanation: "'Muhokamat ul-lug'atayn' — turkiy va forsiy tillarni qiyoslagan asar."
    },
    // Imlo
    {
      id: 13,
      topic: 'spelling',
      question: "Qaysi qatorda to'g'ri yozilgan?",
      options: [
        "O'zbekiston Respublikasi",
        "o'zbekiston respublikasi",
        "O'zbekiston respublikasi",
        "o'zbekiston Respublikasi"
      ],
      correct: 0,
      explanation: "Davlat nomi — atoqli ot sifatida barcha so'zlari bosh harf bilan yoziladi."
    },
    {
      id: 14,
      topic: 'spelling',
      question: '"Keldi-yu ketdi" gapida chiziqcha to\'g\'ri qo\'yilganmi?',
      options: [
        "Ha, to'g'ri",
        "Yo'q, chiziqcha kerak emas",
        "Yo'q, tire qo'yilishi kerak",
        "Yo'q, vergul qo'yilishi kerak"
      ],
      correct: 0,
      explanation: "-yu, -yu bog'lovchisi chiziqcha bilan yoziladi."
    },
    {
      id: 15,
      topic: 'spelling',
      question: 'Quyidagilardan qaysi biri qo\'shib yoziladi?',
      options: ["shu + ning", "hech + kim", "bir + oz", "har + kim"],
      correct: 1,
      explanation: "'Hechkim' — olmosh sifatida qo'shib yoziladi."
    }
  ],

  quizTopics: [
    { id: 'grammar', name: 'Grammatika', icon: '📖', count: 8 },
    { id: 'literature', name: 'Adabiyot', icon: '📕', count: 4 },
    { id: 'spelling', name: 'Imlo', icon: '✏️', count: 3 },
    { id: 'all', name: 'Aralash test', icon: '🎯', count: 15 }
  ],

  currentQuiz: [],
  currentIndex: 0,
  score: 0,
  answers: [],
  timer: null,
  timeLeft: 0,
  selectedPlan: null,

  init() {
    this.renderTopicsList();
  },

  // Render quiz topics list
  renderTopicsList() {
    const container = document.getElementById('quiz-topics-list');
    if (!container) return;

    container.innerHTML = this.quizTopics.map(topic => `
      <div class="lesson-item animate-in" onclick="App.quiz.startTopic('${topic.id}')">
        <div class="lesson-number" style="font-size: 20px;">${topic.icon}</div>
        <div class="lesson-content">
          <div class="lesson-title">${topic.name}</div>
          <div class="lesson-duration">${topic.count} ta savol</div>
        </div>
        <div class="lesson-status">▶️</div>
      </div>
    `).join('');
  },

  // Start daily quiz
  startDaily() {
    this.startTopic('all');
  },

  // Start quiz by topic
  startTopic(topicId) {
    if (topicId === 'all') {
      this.currentQuiz = Utils.shuffle([...this.questions]).slice(0, 10);
    } else {
      this.currentQuiz = Utils.shuffle(
        this.questions.filter(q => q.topic === topicId)
      );
    }

    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
    this.timeLeft = this.currentQuiz.length * 60; // 1 minute per question

    // Show active view
    document.getElementById('quiz-list-view').style.display = 'none';
    document.getElementById('quiz-active-view').style.display = 'block';
    document.getElementById('quiz-result-view').style.display = 'none';

    // Generate progress dots
    const progressBar = document.getElementById('quiz-progress-bar');
    progressBar.innerHTML = this.currentQuiz.map((_, i) => 
      `<div class="quiz-progress-dot" id="quiz-dot-${i}"></div>`
    ).join('');

    this.renderQuestion();
    this.startTimer();
  },

  // Render current question
  renderQuestion() {
    const q = this.currentQuiz[this.currentIndex];
    
    document.getElementById('quiz-q-number').textContent = 
      `Savol ${this.currentIndex + 1} / ${this.currentQuiz.length}`;
    document.getElementById('quiz-q-text').textContent = q.question;

    const letters = ['A', 'B', 'C', 'D'];
    document.getElementById('quiz-options').innerHTML = q.options.map((opt, i) => `
      <div class="quiz-option ripple" id="quiz-opt-${i}" onclick="App.quiz.selectOption(${i})">
        <div class="quiz-option-letter">${letters[i]}</div>
        <div class="quiz-option-text">${opt}</div>
      </div>
    `).join('');

    // Reset next button
    const nextBtn = document.getElementById('quiz-next-btn');
    nextBtn.disabled = true;
    nextBtn.textContent = this.currentIndex === this.currentQuiz.length - 1 
      ? 'Natijani ko\'rish' 
      : 'Keyingi savol →';
  },

  // Select an option
  selectOption(optionIndex) {
    const q = this.currentQuiz[this.currentIndex];
    
    // Prevent re-selection
    if (this.answers[this.currentIndex] !== undefined) return;

    this.answers[this.currentIndex] = optionIndex;
    const isCorrect = optionIndex === q.correct;

    if (isCorrect) {
      this.score++;
      Utils.haptic([10]);
    } else {
      Utils.haptic([10, 30, 10, 30, 10]);
    }

    // Update UI
    const selectedEl = document.getElementById(`quiz-opt-${optionIndex}`);
    const correctEl = document.getElementById(`quiz-opt-${q.correct}`);
    const dotEl = document.getElementById(`quiz-dot-${this.currentIndex}`);

    // Disable all options
    document.querySelectorAll('.quiz-option').forEach(opt => {
      opt.style.pointerEvents = 'none';
    });

    if (isCorrect) {
      selectedEl.classList.add('correct');
      selectedEl.classList.add('celebrate');
      dotEl.classList.add('correct');
    } else {
      selectedEl.classList.add('wrong');
      selectedEl.classList.add('shake');
      correctEl.classList.add('correct');
      dotEl.classList.add('wrong');
    }

    // Enable next button
    document.getElementById('quiz-next-btn').disabled = false;
  },

  // Next question
  nextQuestion() {
    if (this.answers[this.currentIndex] === undefined) return;

    document.getElementById(`quiz-dot-${this.currentIndex}`).classList.add('active');

    if (this.currentIndex < this.currentQuiz.length - 1) {
      this.currentIndex++;
      this.renderQuestion();
    } else {
      this.showResults();
    }
  },

  // Start timer
  startTimer() {
    if (this.timer) clearInterval(this.timer);

    this.timer = setInterval(() => {
      this.timeLeft--;
      const mins = Math.floor(this.timeLeft / 60);
      const secs = this.timeLeft % 60;
      document.getElementById('quiz-time').textContent = 
        `${mins}:${secs.toString().padStart(2, '0')}`;

      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.showResults();
      }
    }, 1000);
  },

  // Show results
  showResults() {
    if (this.timer) clearInterval(this.timer);

    document.getElementById('quiz-active-view').style.display = 'none';
    document.getElementById('quiz-result-view').style.display = 'block';

    const percentage = Math.round((this.score / this.currentQuiz.length) * 100);
    const scoreEl = document.getElementById('result-score');
    const labelEl = document.getElementById('result-label');
    const messageEl = document.getElementById('result-message');
    const emojiEl = document.getElementById('result-emoji');

    scoreEl.textContent = percentage + '%';
    document.getElementById('result-correct').textContent = this.score;
    document.getElementById('result-wrong').textContent = this.currentQuiz.length - this.score;

    if (percentage >= 80) {
      scoreEl.className = 'result-score number-pop good';
      labelEl.textContent = 'Ajoyib natija! 🌟';
      messageEl.textContent = `Siz ${this.currentQuiz.length} ta savoldan ${this.score} tasiga to'g'ri javob berdingiz. Zo'r davom eting!`;
      emojiEl.textContent = '🎉';
      Utils.confetti();
    } else if (percentage >= 60) {
      scoreEl.className = 'result-score number-pop average';
      labelEl.textContent = 'Yaxshi natija!';
      messageEl.textContent = `Siz ${this.currentQuiz.length} ta savoldan ${this.score} tasiga to'g'ri javob berdingiz. Biroz mashq qiling!`;
      emojiEl.textContent = '👍';
    } else {
      scoreEl.className = 'result-score number-pop poor';
      labelEl.textContent = 'Ko\'proq mashq kerak';
      messageEl.textContent = `Siz ${this.currentQuiz.length} ta savoldan ${this.score} tasiga to'g'ri javob berdingiz. Darslarni qayta ko'ring.`;
      emojiEl.textContent = '📖';
    }

    // Save quiz result
    const results = Utils.storage.get('quiz_results', []);
    results.push({
      date: new Date().toISOString(),
      score: percentage,
      correct: this.score,
      total: this.currentQuiz.length
    });
    Utils.storage.set('quiz_results', results);
  },

  // Restart quiz
  restart() {
    this.currentIndex = 0;
    this.score = 0;
    this.answers = [];
    this.timeLeft = this.currentQuiz.length * 60;

    document.getElementById('quiz-result-view').style.display = 'none';
    document.getElementById('quiz-active-view').style.display = 'block';

    const progressBar = document.getElementById('quiz-progress-bar');
    progressBar.innerHTML = this.currentQuiz.map((_, i) => 
      `<div class="quiz-progress-dot" id="quiz-dot-${i}"></div>`
    ).join('');

    this.renderQuestion();
    this.startTimer();
  },

  // Show quiz list
  showList() {
    document.getElementById('quiz-result-view').style.display = 'none';
    document.getElementById('quiz-active-view').style.display = 'none';
    document.getElementById('quiz-list-view').style.display = 'block';
  },

  // Exit quiz
  exit() {
    if (this.timer) clearInterval(this.timer);
    
    if (this.answers.length > 0 && this.currentIndex < this.currentQuiz.length - 1) {
      // Confirm exit
      if (confirm("Testni tark etmoqchimisiz? Javoblaringiz saqlanmaydi.")) {
        this.showList();
      }
    } else {
      this.showList();
    }
  }
};
