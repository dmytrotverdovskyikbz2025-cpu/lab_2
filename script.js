const VARIANT = 25;
const MODAL_DELAY = 60_000;
const MODAL_KEY = "contactShown";

// ---------- 1. Дані про систему в localStorage ----------

function saveSystemInfo() {
  const info = {
    userAgent: navigator.userAgent,
    platform: navigator.userAgentData?.platform ?? navigator.platform,
    language: navigator.language,
    screen: `${screen.width}×${screen.height}`,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    processorThreads: navigator.hardwareConcurrency,
    cookiesEnabled: navigator.cookieEnabled,
  };
  for (const [key, value] of Object.entries(info)) {
    localStorage.setItem(key, String(value));
  }
}

function showLocalStorage() {
  const list = document.getElementById("system-info");
  list.replaceChildren();
  for (const key of Object.keys(localStorage).sort()) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = key;
    description.textContent = localStorage.getItem(key);
    list.append(term, description);
  }
}

// ---------- 2. Коментарі із сервера ----------

function createReview({ name, email, body }) {
  const item = document.createElement("li");
  const title = document.createElement("h3");
  const author = document.createElement("p");
  const text = document.createElement("p");
  // textContent не виконує HTML, отриманий із чужого сервера.
  title.textContent = name;
  author.textContent = email;
  author.className = "note";
  text.textContent = body;
  item.append(title, author, text);
  return item;
}

async function loadReviews() {
  const status = document.getElementById("reviews-status");
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`,
    );
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const comments = await response.json();
    document
      .getElementById("reviews-list")
      .append(...comments.map(createReview));
    status.textContent = "";
  } catch (error) {
    console.error("Не вдалося отримати коментарі:", error);
    status.textContent = "Не вдалося завантажити відгуки. Оновіть сторінку.";
  }
}

// ---------- 3. Вікно зворотного зв'язку ----------

function setUpContactDialog() {
  const dialog = document.getElementById("contact-dialog");

  function open() {
    if (!dialog.open) {
      dialog.showModal();
      sessionStorage.setItem(MODAL_KEY, "true");
    }
  }

  document.getElementById("open-contact").addEventListener("click", open);
  document
    .getElementById("close-contact")
    .addEventListener("click", () => dialog.close());

  setTimeout(() => {
    // Якщо форму вже бачили в цій вкладці, не показуємо її вдруге.
    if (!sessionStorage.getItem(MODAL_KEY)) {
      open();
    }
  }, MODAL_DELAY);
}

// ---------- 4. Денна та нічна теми ----------

function isNight(date = new Date()) {
  const hours = date.getHours();
  return hours < 7 || hours >= 21;
}

function setUpTheme() {
  const button = document.getElementById("theme-toggle");
  let wasNight = isNight();

  function apply(dark) {
    document.body.classList.toggle("dark-mode", dark);
    button.textContent = dark ? "Денна тема" : "Нічна тема";
  }

  button.addEventListener("click", () => {
    apply(!document.body.classList.contains("dark-mode"));
  });

  // Ручний вибір діє до наступної межі 07:00 або 21:00.
  setInterval(() => {
    if (isNight() !== wasNight) {
      wasNight = isNight();
      apply(wasNight);
    }
  }, 30_000);

  apply(wasNight);
}

setUpTheme();
saveSystemInfo();
showLocalStorage();
setUpContactDialog();
loadReviews();
