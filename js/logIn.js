const HOME_PAGE_URL = "./html/home.html";

function redirectIfLoggedIn() {
  if (typeof getCurrentUser === "function" && getCurrentUser()) {
    window.location.replace(HOME_PAGE_URL);
  }
}

redirectIfLoggedIn();
window.addEventListener("pageshow", redirectIfLoggedIn);

// --- منطق تسجيل الدخول وإنشاء الحساب ---
const authForm = document.getElementById("authForm");
const toggleBtn = document.getElementById("toggleBtn");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const submitBtn = document.getElementById("submitBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageEl = document.getElementById("message");

let isLoginMode = true;
const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;

function setMessage(text, type = "") {
  if (!messageEl) return;
  messageEl.textContent = text;
  messageEl.className = type ? `msg ${type}` : "msg";
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("users")) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function initUserWorkspace(username) {
  const userKey = `fajr_data_${username}`;
  if (!localStorage.getItem(userKey)) {
    const initialData = {
      main: {
        stats: { victories: 0, relapses: 0, lastCheckInDate: null },
        startDate: null,
        reflection: { date: null, text: "" },
        sosReason: "أنت أقوى من رغبة عابرة مدتها دقايق. حافظ على ثباتك.",
      },
      habits: {
        currentDay: null,
      },
      diary: {
        dailyState: null,
        archive: {},
        commitment: { text: "", updatedAt: "" },
      },
    };
    localStorage.setItem(userKey, JSON.stringify(initialData));
  }
}

function renderMode(keepMessage = false) {
  if (!keepMessage) setMessage("");
  if (authForm) authForm.reset();

  if (isLoginMode) {
    if (formTitle) formTitle.textContent = "تسجيل الدخول";
    if (formSubtitle) formSubtitle.textContent = "أدخل اسم المستخدم وكلمة المرور";
    if (submitBtn) submitBtn.textContent = "دخول";
    if (toggleBtn) toggleBtn.textContent = "إنشاء حساب جديد";
    if (passwordInput) {
      passwordInput.setAttribute("autocomplete", "current-password");
    }
  } else {
    if (formTitle) formTitle.textContent = "إنشاء حساب جديد";
    if (formSubtitle) {
      formSubtitle.textContent =
        "اختر اسم مستخدم بدون مسافات (حروف إنجليزية وأرقام أو _ فقط).";
    }
    if (submitBtn) submitBtn.textContent = "إنشاء الحساب";
    if (toggleBtn) toggleBtn.textContent = "عندي حساب";
    if (passwordInput) {
      passwordInput.setAttribute("autocomplete", "new-password");
    }
  }
}

[usernameInput, passwordInput].forEach((input) => {
  if (!input) return;

  input.addEventListener("keydown", (e) => {
    if (e.key === " ") {
      e.preventDefault();
      setMessage("غير مسموح بالمسافات", "error");
    }
  });

  input.addEventListener("input", () => {
    const cleaned = input.value.replace(/\s+/g, "");
    if (input.value !== cleaned) {
      input.value = cleaned;
      setMessage("تمت إزالة المسافات تلقائيًا", "error");
    }
  });
});

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    isLoginMode = !isLoginMode;
    renderMode();
  });
}

if (authForm) {
  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    setMessage("");

    const username = (usernameInput ? usernameInput.value : "")
      .replace(/\s+/g, "")
      .toLowerCase();
    const password = (passwordInput ? passwordInput.value : "").replace(
      /\s+/g,
      "",
    );

    if (usernameInput) usernameInput.value = username;
    if (passwordInput) passwordInput.value = password;

    if (!username || !password) {
      setMessage("يرجى إدخال اسم المستخدم وكلمة المرور", "error");
      return;
    }

    if (!USERNAME_REGEX.test(username)) {
      setMessage(
        "اسم المستخدم يجب أن يكون من 3 إلى 20 حرفًا إنجليزيًا أو رقمًا أو (_) بدون مسافات",
        "error",
      );
      return;
    }

    const users = getUsers();

    if (isLoginMode) {
      const matchedUser = users.find(
        (u) => u.username === username && u.password === password,
      );

      if (matchedUser) {
        initUserWorkspace(matchedUser.username);
        localStorage.setItem(
          "currentUser",
          JSON.stringify({ username: matchedUser.username }),
        );
        window.location.replace(HOME_PAGE_URL);
      } else {
        setMessage("المستخدم غير موجود أو كلمة المرور غير صحيحة", "error");
      }
    } else {
      if (password.length < 6) {
        setMessage("كلمة المرور يجب ألا تقل عن 6 أحرف بدون مسافات", "error");
        return;
      }

      const exists = users.some((u) => u.username === username);
      if (exists) {
        setMessage("اسم المستخدم مسجل بالفعل، اختر اسمًا آخر", "error");
        return;
      }

      users.push({ username, password });
      saveUsers(users);
      initUserWorkspace(username);

      isLoginMode = true;
      renderMode(true);
      setMessage("تم إنشاء الحساب بنجاح، يمكنك تسجيل الدخول الآن", "success");
    }
  });
}

renderMode();
