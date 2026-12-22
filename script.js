/* ==========================================================
   Лабораторна робота №4
   1. Дані в localStorage   2. Відгуки із сервера
   3. Модальне вікно        4. Денна та нічна тема
   ========================================================== */

const VARIANT = 19; // номер у журналі групи
const FEEDBACK_DELAY = 60000; // 1 хвилина

/* 1. Дані про систему та браузер ---------------------------- */
function saveSystemInfo() {
  const info = {
    'Браузер (userAgent)': navigator.userAgent,
    'Платформа': navigator.platform,
    'Мова': navigator.language,
    'Часовий пояс': Intl.DateTimeFormat().resolvedOptions().timeZone,
    'Екран': `${screen.width} × ${screen.height}`,
    'Ядра процесора': navigator.hardwareConcurrency,
    'Cookies увімкнено': navigator.cookieEnabled ? 'так' : 'ні',
  };

  for (const [key, value] of Object.entries(info)) {
    localStorage.setItem(key, value);
  }
}

function showStorage() {
  const list = document.getElementById('system-info');

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const term = document.createElement('dt');
    const description = document.createElement('dd');

    term.textContent = key;
    description.textContent = localStorage.getItem(key);
    list.append(term, description);
  }
}

/* 2. Відгуки із сервера ------------------------------------- */
function createReview({ name, email, body }) {
  const card = document.createElement('article');
  const title = document.createElement('h3');
  const text = document.createElement('p');
  const author = document.createElement('p');

  card.className = 'review';
  author.className = 'review-author';
  // textContent, а не innerHTML: дані із сервера не виконуються як код
  title.textContent = name;
  text.textContent = body;
  author.textContent = email;
  card.append(title, text, author);

  return card;
}

async function loadReviews() {
  const container = document.getElementById('reviews-list');
  const status = document.getElementById('reviews-status');

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
    );

    if (!response.ok) {
      throw new Error(`Сервер відповів кодом ${response.status}`);
    }

    const comments = await response.json();
    container.append(...comments.map(createReview));
    status.remove();
  } catch (error) {
    console.error(error);
    status.textContent = 'Не вдалося завантажити відгуки. Перевірте інтернет і оновіть сторінку.';
  }
}

/* 3. Модальне вікно ------------------------------------------ */
function setupFeedback() {
  const dialog = document.getElementById('feedback');
  const closeButton = document.getElementById('feedback-close');
  const form = dialog.querySelector('form');
  const markAsSeen = () => sessionStorage.setItem('feedbackSeen', 'yes');

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', markAsSeen); // кнопка або клавіша Esc
  form.addEventListener('submit', markAsSeen);

  // Не показуємо вікно вдруге протягом однієї сесії
  if (sessionStorage.getItem('feedbackSeen') === null) {
    setTimeout(() => dialog.showModal(), FEEDBACK_DELAY);
  }
}

/* 4. Денна та нічна тема -------------------------------------- */
function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  document.getElementById('theme-toggle').textContent = isDark
    ? 'Увімкнути денну тему'
    : 'Увімкнути нічну тему';
}

function setupTheme() {
  let themeByTime = getThemeByTime();
  setTheme(themeByTime);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    setTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
  });

  // Раз на секунду перевіряємо, чи настала 07:00 або 21:00.
  // Ручний вибір діє до наступної такої зміни.
  setInterval(() => {
    const current = getThemeByTime();
    if (current !== themeByTime) {
      themeByTime = current;
      setTheme(current);
    }
  }, 1000);
}

setupTheme();
saveSystemInfo();
showStorage();
loadReviews();
setupFeedback();
