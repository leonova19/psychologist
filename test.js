function getLang() {
  return localStorage.getItem('selectedLang') || 'ru';
}

const QUESTIONS = [
  'Я чувствую внутреннее напряжение без понятной причины',
  'Мне трудно расслабиться',
  'Я часто прокручиваю тревожные мысли',
  'Мне сложно заснуть или сон стал поверхностным',
  'Я чувствую усталость даже без сильной нагрузки',
  'Я часто сомневаюсь в себе',
  'Меня легко вывести из равновесия',
  'Я переживаю за будущее сильнее обычного',
  'Мне сложно получать удовольствие от привычных вещей',
  'Я чувствую эмоциональное истощение'
];

const QUESTIONS_ET = [
  'Tunnen sisemist pingeid ilma selge põhjuseta',
  'Mul on raske lõõgastuda',
  'Käitan sageli mures mõtteid peas',
  'Mul on raske uinuda või uni on muutunud pinnaseks',
  'Tunnen väsimust isegi ilma suure koormuseta',
  'Kahtlen endas sageli',
  'Mind on kerge tasakaalust välja viia',
  'Muretsen tuleviku pärast tavalisest rohkem',
  'Mul on raske tunda rõõmu harjumuspärastest asjadest',
  'Tunnen emotsionaalset kurnatust'
];

const SCALE = [
  { value: 0, label: 'Никогда' },
  { value: 1, label: 'Редко' },
  { value: 2, label: 'Иногда' },
  { value: 3, label: 'Часто' },
  { value: 4, label: 'Почти постоянно' }
];

const SCALE_ET = [
  { value: 0, label: 'Mitte kunagi' },
  { value: 1, label: 'Harva' },
  { value: 2, label: 'Mõnikord' },
  { value: 3, label: 'Sageli' },
  { value: 4, label: 'Peaaegu pidevalt' }
];

const RESULTS = [
  {
    min: 0,
    max: 10,
    emoji: '🌿',
    title: 'Состояние в пределах нормы',
    text: 'Ваш уровень тревожности невысокий. Если дискомфорт появляется — вероятно, это реакция на стресс.',
    recommendation: 'Поддерживающие техники, отдых, забота о себе.',
    recommendationLabel: 'Рекомендация:'
  },
  {
    min: 11,
    max: 20,
    emoji: '🌸',
    title: 'Повышенная тревожность',
    text: 'Вы испытываете регулярное напряжение. Стоит обратить внимание на своё эмоциональное состояние.',
    recommendation: 'Консультация поможет быстрее восстановить внутренний баланс.',
    recommendationLabel: 'Рекомендация:'
  },
  {
    min: 21,
    max: 30,
    emoji: '🌥',
    title: 'Высокий уровень тревоги',
    text: 'Тревога уже влияет на качество жизни. Важно не игнорировать сигналы организма.',
    recommendation: 'Работа с психологом может значительно снизить нагрузку и вернуть ощущение устойчивости.',
    recommendationLabel: 'Рекомендация:'
  },
  {
    min: 31,
    max: 40,
    emoji: '🌧',
    title: 'Эмоциональное истощение',
    text: 'Вы находитесь в состоянии сильного напряжения или перегрузки. Очень важно не оставаться с этим в одиночку.',
    recommendation: 'Поддержка специалиста сейчас особенно важна.',
    recommendationLabel: 'Рекомендация:'
  }
];

const RESULTS_ET = [
  {
    min: 0,
    max: 10,
    emoji: '🌿',
    title: 'Seisund normi piires',
    text: 'Teie ärevuse tase on madal. Kui ebamugavus tekkib — on see tõenäoliselt stressile reageerimine.',
    recommendation: 'Toetavad võtted, puhkus, hoolitsus enda eest.',
    recommendationLabel: 'Soovitus:'
  },
  {
    min: 11,
    max: 20,
    emoji: '🌸',
    title: 'Tõusnud ärevus',
    text: 'Kogete regulaarset pinge. Tasub pöörata tähelepanu oma emotsionaalsele seisundile.',
    recommendation: 'Konsultatsioon aitab kiiremini taastada sisemist tasakaalu.',
    recommendationLabel: 'Soovitus:'
  },
  {
    min: 21,
    max: 30,
    emoji: '🌥',
    title: 'Kõrge ärevuse tase',
    text: 'Ärevus mõjutab juba elukvaliteeti. Oluline on mitte ignoreerida organismi signaale.',
    recommendation: 'Töö psühholoogiga võib oluliselt vähendada koormust ja taastada stabiilsuse tunnet.',
    recommendationLabel: 'Soovitus:'
  },
  {
    min: 31,
    max: 40,
    emoji: '🌧',
    title: 'Emotsionaalne kurnatus',
    text: 'Olete tugeva pinge või ülekoormuse seisundis. Väga oluline on sellega üksi mitte jääda.',
    recommendation: 'Spetsialisti tugi on praegu eriti oluline.',
    recommendationLabel: 'Soovitus:'
  }
];

let currentQuestion = 0;
let answers = [];

const modal = document.getElementById('testModal');
const screenInstruction = document.getElementById('screenInstruction');
const screenQuestion = document.getElementById('screenQuestion');
const screenResults = document.getElementById('screenResults');
const questionText = document.getElementById('questionText');
const questionOptions = document.getElementById('questionOptions');
const questionProgress = document.getElementById('questionProgress');
const btnNext = document.getElementById('btnNext');
const totalScoreEl = document.getElementById('totalScore');
const resultsBlock = document.getElementById('resultsBlock');

document.querySelector('.btn-start-test').addEventListener('click', openModal);
document.querySelector('.btn-modal-start').addEventListener('click', startQuestions);
document.querySelector('.test-modal-backdrop').addEventListener('click', closeModal);
document.querySelector('.btn-close-results').addEventListener('click', closeModal);
document.querySelector('.btn-next').addEventListener('click', goNext);

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  screenInstruction.classList.remove('hidden');
  screenQuestion.classList.add('hidden');
  screenResults.classList.add('hidden');
  currentQuestion = 0;
  answers = [];
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function startQuestions() {
  screenInstruction.classList.add('hidden');
  screenQuestion.classList.remove('hidden');
  showQuestion(0);
}

function showQuestion(index) {
  const lang = getLang();
  const questions = lang === 'et' ? QUESTIONS_ET : QUESTIONS;
  const scale = lang === 'et' ? SCALE_ET : SCALE;
  const progressText = lang === 'et' ? `Küsimus ${index + 1} 10-st` : `Вопрос ${index + 1} из 10`;

  currentQuestion = index;
  questionProgress.textContent = progressText;
  questionText.textContent = questions[index];
  questionOptions.innerHTML = '';

  scale.forEach(({ value, label }) => {
    const labelEl = document.createElement('label');
    labelEl.className = 'test-option';
    if (answers[index] === value) labelEl.classList.add('selected');
    labelEl.innerHTML = `
      <input type="radio" name="q" value="${value}" ${answers[index] === value ? 'checked' : ''} />
      <span class="test-option-value">${value}</span>
      <span class="test-option-label">${label}</span>
    `;
    labelEl.querySelector('input').addEventListener('change', function() {
      answers[index] = parseInt(this.value, 10);
      questionOptions.querySelectorAll('.test-option').forEach(o => o.classList.remove('selected'));
      labelEl.classList.add('selected');
      
      // Если это последний вопрос, автоматически показываем результаты
      if (index === QUESTIONS.length - 1) {
        setTimeout(() => showResults(), 300);
      } else {
        btnNext.classList.remove('hidden');
      }
    });
    questionOptions.appendChild(labelEl);
  });

  const isLast = index === QUESTIONS.length - 1;
  btnNext.classList.add('hidden');
  
  // Если это последний вопрос и уже есть ответ, автоматически показываем результаты
  if (isLast && answers[index] !== undefined) {
    setTimeout(() => showResults(), 300);
  } else if (answers[index] !== undefined && !isLast) {
    btnNext.classList.remove('hidden');
  }
}

function goNext() {
  if (currentQuestion < QUESTIONS.length - 1) {
    showQuestion(currentQuestion + 1);
  }
}

function showResults() {
  const lang = getLang();
  const results = lang === 'et' ? RESULTS_ET : RESULTS;
  const total = answers.reduce((sum, a) => sum + a, 0);
  totalScoreEl.textContent = total;

  const result = results.find(r => total >= r.min && total <= r.max) || results[0];
  const ballsWord = lang === 'et' ? 'punkti' : 'баллов';
  resultsBlock.innerHTML = `
    <p class="test-results-emoji">${result.emoji}</p>
    <h3 class="test-results-range">${result.min}–${result.max} ${ballsWord}</h3>
    <h3 class="test-results-title-inner">${result.title}</h3>
    <p class="test-results-text">${result.text}</p>
    <p class="test-results-recommendation"><strong>${result.recommendationLabel}</strong><br>${result.recommendation}</p>
  `;

  screenQuestion.classList.add('hidden');
  screenResults.classList.remove('hidden');
}
