

const THEME_KEY = "pratikosmos_theme";
const USER_KEY = "pratikosmos_user";
const SAVED_BOOKS_KEY = "pratikosmos_saved_books";



function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  
  const darkBtn = document.getElementById("themeDarkBtn");
  const lightBtn = document.getElementById("themeLightBtn");
  if (darkBtn && lightBtn) {
    darkBtn.classList.toggle("is-active", theme === "dark");
    lightBtn.classList.toggle("is-active", theme === "light");
  }
}

function initTheme() {

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);

  const darkBtn = document.getElementById("themeDarkBtn");
  const lightBtn = document.getElementById("themeLightBtn");

  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      localStorage.setItem(THEME_KEY, "dark");
      applyTheme("dark");
    });
  }

  if (lightBtn) {
    lightBtn.addEventListener("click", () => {
      localStorage.setItem(THEME_KEY, "light");
      applyTheme("light");
    });
  }
}



function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

function logoutUser() {
  localStorage.removeItem(USER_KEY);
  window.location.href = "index.html";
}

function renderNavLoginStatus() {
  const el = document.getElementById("navLoginStatus");
  if (!el) return; 

  const user = getCurrentUser();

  if (user) {
    el.innerHTML = `
      <span class="user-pill">Hi, ${user.name}</span>
      <button id="navLogoutBtn">Log out</button>
    `;
    document.getElementById("navLogoutBtn").addEventListener("click", logoutUser);
  } else {
    el.innerHTML = `<a href="login.html" class="btn btn-outline">Log in</a>`;
  }
}


function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}


document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderNavLoginStatus();
});
