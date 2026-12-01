const BASE_PATH = window.location.hostname.endsWith("github.io")
  ? "/" + (window.location.pathname.split("/").filter(Boolean)[0] || "")
  : "";
const LOGIN_PAGE_URL = `${BASE_PATH}/index.html`;
const THEME_STORAGE_KEY = "fajr_theme_v1";

function getCurrentUser() {
  try {
    const raw = localStorage.getItem("currentUser");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.username ? parsed : null;
  } catch {
    return null;
  }
}

function isAuthPage() {
  const path = window.location.pathname.toLowerCase();
  return path === "/" || path.endsWith("/index.html") || path.endsWith("index.html");
}

function requireAuth() {
  if (isAuthPage()) return true;
  if (!getCurrentUser()) {
    window.location.replace(LOGIN_PAGE_URL);
    return false;
  }
  return true;
}

requireAuth();

window.addEventListener("pageshow", (event) => {
  if (!isAuthPage() && (event.persisted || !getCurrentUser())) {
    requireAuth();
  }
  applySavedTheme();
});

function getUserDataKey() {
  const user = getCurrentUser();
  return user ? `fajr_data_${user.username}` : null;
}

function getUserData() {
  const key = getUserDataKey();
  if (!key) return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveUserData(data) {
  const key = getUserDataKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(data));
}

function getSectionData(sectionName, defaultValue) {
  const userData = getUserData();
  if (!userData[sectionName] || typeof userData[sectionName] !== "object") {
    userData[sectionName] = defaultValue;
    saveUserData(userData);
    return defaultValue;
  }
  return userData[sectionName];
}

function saveSectionData(sectionName, sectionValue) {
  const userData = getUserData();
  userData[sectionName] = sectionValue;
  saveUserData(userData);
}

function getSavedTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "light" || saved === "dark" ? saved : "dark";
}

function applySavedTheme() {
  const theme = getSavedTheme();
  const btn = document.getElementById("themeToggleBtn");
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    if (btn) btn.textContent = "🌙";
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (btn) btn.textContent = "☀️";
  }
}

function toggleTheme() {
  const nextTheme = getSavedTheme() === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  applySavedTheme();
}

document.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.addEventListener("click", toggleTheme);
  }
});
