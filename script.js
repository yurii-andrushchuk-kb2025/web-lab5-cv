/* =========================================================
   Лабораторна робота №4 — Частина 1: Робота з JavaScript
   Варіант №1 (JSONPlaceholder postId = 1)
   ========================================================= */

const VARIANT_NUMBER = 1;
const COMMENTS_API_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`;
const MODAL_DELAY_MS = 60000; // 1 хвилина

// ---------------------------------------------------------
// 1. Зберігання даних про ОС та браузер у localStorage і вивід у футер
// ---------------------------------------------------------
function saveSystemInfoToLocalStorage() {
  const systemInfo = {
    userAgent: navigator.userAgent,
    platform: navigator.userAgentData?.platform || navigator.platform || 'Невідомо',
    language: navigator.language,
    languages: Array.isArray(navigator.languages) ? navigator.languages.join(', ') : navigator.language,
    cookiesEnabled: navigator.cookieEnabled ? 'Так' : 'Ні',
    onlineStatus: navigator.onLine ? 'Онлайн' : 'Офлайн',
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    viewportSize: `${window.innerWidth}x${window.innerHeight}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    savedAt: new Date().toLocaleString('uk-UA')
  };

  Object.entries(systemInfo).forEach(([key, value]) => {
    localStorage.setItem(key, String(value));
  });
}

function renderLocalStorageInFooter() {
  const container = document.getElementById('storage-info');
  if (!container) return;

  container.innerHTML = '';

  const keys = Object.keys(localStorage);
  if (keys.length === 0) {
    container.textContent = 'localStorage порожній.';
    return;
  }

  keys.forEach((key) => {
    const item = document.createElement('div');
    item.className = 'storage-item';

    const dt = document.createElement('dt');
    dt.textContent = key;

    const dd = document.createElement('dd');
    dd.textContent = localStorage.getItem(key) ?? '';

    item.append(dt, dd);
    container.appendChild(item);
  });
}

// ---------------------------------------------------------
// 2. Завантаження коментарів попередніх роботодавців (Fetch API)
// ---------------------------------------------------------
async function loadEmployerReviews() {
  const container = document.getElementById('reviews-container');
  if (!container) return;

  try {
    const response = await fetch(COMMENTS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP помилка: ${response.status}`);
    }

    const comments = await response.json();
    container.innerHTML = '';

    comments.forEach((comment) => {
      const card = document.createElement('article');
      card.className = 'review-card';

      const header = document.createElement('div');
      header.className = 'review-header';

      const author = document.createElement('h3');
      author.className = 'review-author';
      author.textContent = comment.name;

      const email = document.createElement('span');
      email.className = 'review-email';
      email.textContent = comment.email;

      const body = document.createElement('p');
      body.className = 'review-body';
      body.textContent = comment.body;

      header.append(author, email);
      card.append(header, body);
      container.appendChild(card);
    });
  } catch (error) {
    console.error('Помилка завантаження відгуків:', error);
    container.innerHTML = '<p class="reviews-status">Не вдалося завантажити відгуки із сервера.</p>';
  }
}

// ---------------------------------------------------------
// 3. Модальне вікно форми зворотного зв'язку (через 1 хвилину)
// ---------------------------------------------------------
function initFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  const openBtn = document.getElementById('open-feedback-btn');
  const closeBtn = document.getElementById('close-feedback-btn');
  const cancelBtn = document.getElementById('cancel-feedback-btn');

  if (!modal) return;

  let dismissedInSession = false;

  const openModal = () => {
    modal.hidden = false;
  };

  const closeModal = () => {
    modal.hidden = true;
    dismissedInSession = true;
  };

  // Автоматичне відкриття через 1 хвилину перебування на сайті
  const timerId = window.setTimeout(() => {
    if (!dismissedInSession && modal.hidden) {
      openModal();
    }
  }, MODAL_DELAY_MS);

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      window.clearTimeout(timerId);
      openModal();
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

// ---------------------------------------------------------
// 4. Автоматичний та ручний перемикач денної/нічної теми
// ---------------------------------------------------------
function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);

  const iconEl = document.getElementById('theme-toggle-icon');
  const labelEl = document.getElementById('theme-toggle-label');
  if (iconEl) iconEl.textContent = isDark ? '☀️' : '🌙';
  if (labelEl) labelEl.textContent = isDark ? 'Денна тема' : 'Нічна тема';
}

function initThemeSwitcher() {
  let currentTheme = getThemeByTime();
  applyTheme(currentTheme);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(currentTheme);
    });
  }
}

// Ініціалізація після завантаження DOM
document.addEventListener('DOMContentLoaded', () => {
  saveSystemInfoToLocalStorage();
  renderLocalStorageInFooter();
  loadEmployerReviews();
  initFeedbackModal();
  initThemeSwitcher();
});
