// add and remove active in links in scroll and in clicked
let section = document.querySelectorAll(".section");
let navLink = document.querySelectorAll(".nav-link");

navLink.forEach((ele) => {
  ele.onclick = function () {
    navLink.forEach(function (ele) {
      ele.classList.remove("active");
    });
    this.classList.add("active");
  };
});

// start cards
const DEFAULT_SOS_REASON =
  "أنت أقوى من رغبة عابرة مدتها دقايق. حافظ على ثباتك.";

// --- عناصر الواجهة ---
const victoriesCountEl = document.getElementById("victoriesCount");
const relapsesCountEl = document.getElementById("relapsesCount");
const victoryBtn = document.getElementById("victoryBtn");
const relapseBtn = document.getElementById("relapseBtn");
const checkinStatusEl = document.getElementById("checkinStatus");

const counterDisplayEl = document.getElementById("counterDisplay");
const openDateModalBtn = document.getElementById("openDateModalBtn");
const dateModal = document.getElementById("dateModal");
const startDateInput = document.getElementById("startDateInput");
const saveDateBtn = document.getElementById("saveDateBtn");
const cancelDateBtn = document.getElementById("cancelDateBtn");

const reflectionDisplayEl = document.getElementById("reflectionDisplay");
const openReflectionModalBtn = document.getElementById(
  "openReflectionModalBtn",
);
const reflectionModal = document.getElementById("reflectionModal");
const reflectionInput = document.getElementById("reflectionInput");
const saveReflectionBtn = document.getElementById("saveReflectionBtn");
const cancelReflectionBtn = document.getElementById("cancelReflectionBtn");

// --- دوال التخزين المعزولة لكل مستخدم ---
function getMainStore() {
  return getSectionData("main", {
    stats: { victories: 0, relapses: 0, lastCheckInDate: null },
    startDate: null,
    reflection: { date: null, text: "" },
    sosReason: DEFAULT_SOS_REASON,
  });
}

function saveMainStore(store) {
  saveSectionData("main", store);
}

// --- دوال مساعدة ---
function getTodayKey() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split("T")[0];
}

function toLocalInputFormat(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

// --- 1 & 4. منطق الإنجازات والزلات + كيف كان يومك ---
function loadStats() {
  const store = getMainStore();
  return store.stats || { victories: 0, relapses: 0, lastCheckInDate: null };
}

function saveStats(stats) {
  const store = getMainStore();
  store.stats = stats;
  saveMainStore(store);
}

function renderStats() {
  const stats = loadStats();
  const today = getTodayKey();

  if (victoriesCountEl) victoriesCountEl.textContent = stats.victories;
  if (relapsesCountEl) relapsesCountEl.textContent = stats.relapses;

  if (!victoryBtn || !relapseBtn || !checkinStatusEl) return;

  if (stats.lastCheckInDate === today) {
    victoryBtn.disabled = true;
    relapseBtn.disabled = true;
    checkinStatusEl.textContent = "تم تسجيل تقييم اليوم.";
  } else {
    victoryBtn.disabled = false;
    relapseBtn.disabled = false;
    checkinStatusEl.textContent = "";
  }
}

if (victoryBtn) {
  victoryBtn.addEventListener("click", () => {
    const stats = loadStats();
    const today = getTodayKey();
    if (stats.lastCheckInDate === today) return;

    stats.victories += 1;
    stats.lastCheckInDate = today;
    saveStats(stats);
    renderStats();
  });
}

if (relapseBtn) {
  relapseBtn.addEventListener("click", () => {
    const stats = loadStats();
    const today = getTodayKey();
    if (stats.lastCheckInDate === today) return;

    stats.relapses += 1;
    stats.lastCheckInDate = today;
    saveStats(stats);
    renderStats();
  });
}

// --- 2. منطق عداد البداية ---
function getStartDate() {
  const store = getMainStore();
  if (store.startDate) return new Date(store.startDate);

  const now = new Date();
  store.startDate = now.toISOString();
  saveMainStore(store);
  return now;
}

function setStartDate(dateObj) {
  const store = getMainStore();
  store.startDate = dateObj.toISOString();
  saveMainStore(store);
}

function renderCounter() {
  if (!counterDisplayEl) return;
  const start = getStartDate();
  const now = new Date();
  const diffMs = Math.max(0, now - start);

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  counterDisplayEl.textContent = `صامد منذ: ${days} يوم، ${hours} ساعة، ${minutes} دقيقة`;
}

if (openDateModalBtn && startDateInput && dateModal) {
  openDateModalBtn.addEventListener("click", () => {
    startDateInput.value = toLocalInputFormat(getStartDate());
    startDateInput.max = toLocalInputFormat(new Date());
    dateModal.hidden = false;
  });
}

if (cancelDateBtn && dateModal) {
  cancelDateBtn.addEventListener("click", () => {
    dateModal.hidden = true;
  });
}

if (dateModal) {
  dateModal.addEventListener("click", (e) => {
    if (e.target === dateModal) dateModal.hidden = true;
  });
}

if (saveDateBtn && startDateInput && dateModal) {
  saveDateBtn.addEventListener("click", () => {
    if (!startDateInput.value) return;
    const chosenDate = new Date(startDateInput.value);
    if (chosenDate > new Date()) return;

    setStartDate(chosenDate);
    renderCounter();
    dateModal.hidden = true;
  });
}

// --- 3. منطق تأمل اليوم ---
function loadReflection() {
  const store = getMainStore();
  return store.reflection || { date: null, text: "" };
}

function saveReflectionData(reflectionObj) {
  const store = getMainStore();
  store.reflection = reflectionObj;
  saveMainStore(store);
}

function renderReflection() {
  if (!reflectionDisplayEl || !openReflectionModalBtn) return;
  const reflection = loadReflection();
  const today = getTodayKey();

  if (reflection.date === today && reflection.text.trim() !== "") {
    reflectionDisplayEl.textContent = reflection.text;
    reflectionDisplayEl.classList.add("has-note");
    openReflectionModalBtn.textContent = "تعديل التدوينة";
  } else {
    reflectionDisplayEl.textContent = "ما الذي ساعدك على الثبات اليوم؟";
    reflectionDisplayEl.classList.remove("has-note");
    openReflectionModalBtn.textContent = "إضافة تدوينة";
  }
}

if (openReflectionModalBtn && reflectionModal && reflectionInput) {
  openReflectionModalBtn.addEventListener("click", () => {
    const reflection = loadReflection();
    const today = getTodayKey();
    reflectionInput.value = reflection.date === today ? reflection.text : "";
    reflectionModal.hidden = false;
    reflectionInput.focus();
  });
}

if (cancelReflectionBtn && reflectionModal) {
  cancelReflectionBtn.addEventListener("click", () => {
    reflectionModal.hidden = true;
  });
}

if (reflectionModal) {
  reflectionModal.addEventListener("click", (e) => {
    if (e.target === reflectionModal) reflectionModal.hidden = true;
  });
}

if (saveReflectionBtn && reflectionInput && reflectionModal) {
  saveReflectionBtn.addEventListener("click", () => {
    const text = reflectionInput.value.trim();
    const today = getTodayKey();

    saveReflectionData({ date: today, text });
    renderReflection();
    reflectionModal.hidden = true;
  });
}

// --- التشغيل الابتدائي ---
renderStats();
renderCounter();
renderReflection();
setInterval(renderCounter, 60000);

// end cards
const openSosBtn = document.getElementById("openSosBtn");
const closeSosBtn = document.getElementById("closeSosBtn");
const sosOverlay = document.getElementById("sosOverlay");

const breathCircle = document.getElementById("breathCircle");
const breathInstruction = document.getElementById("breathInstruction");
const breathTimer = document.getElementById("breathTimer");
const restartBreathBtn = document.getElementById("restartBreathBtn");

const reasonDisplay = document.getElementById("reasonDisplay");
const editReasonBtn = document.getElementById("editReasonBtn");
const reasonEditArea = document.getElementById("reasonEditArea");
const reasonInput = document.getElementById("reasonInput");
const saveReasonBtn = document.getElementById("saveReasonBtn");

let sosInterval = null;
let secondsRemaining = 60;

function loadReason() {
  const store = getMainStore();
  return store.sosReason || DEFAULT_SOS_REASON;
}

function saveReasonData(reasonText) {
  const store = getMainStore();
  store.sosReason = reasonText;
  saveMainStore(store);
}

function renderReason() {
  if (reasonDisplay) {
    reasonDisplay.textContent = loadReason();
  }
}

if (editReasonBtn && reasonEditArea && reasonInput) {
  editReasonBtn.addEventListener("click", () => {
    reasonInput.value = loadReason();
    reasonEditArea.hidden = false;
    reasonInput.focus();
  });
}

if (saveReasonBtn && reasonInput && reasonEditArea) {
  saveReasonBtn.addEventListener("click", () => {
    const value = reasonInput.value.trim();
    if (value) {
      saveReasonData(value);
    }
    renderReason();
    reasonEditArea.hidden = true;
  });
}

function updateBreathingPhase(elapsedSeconds) {
  if (!breathInstruction || !breathCircle) return;
  const cycleSecond = elapsedSeconds % 12;

  if (cycleSecond < 4) {
    breathInstruction.textContent = "شهيق عميق...";
    breathCircle.className = "breath-circle inhale";
  } else if (cycleSecond < 8) {
    breathInstruction.textContent = "احبس نفسك...";
    breathCircle.className = "breath-circle inhale";
  } else {
    breathInstruction.textContent = "زفير ببطء...";
    breathCircle.className = "breath-circle exhale";
  }
}

function startBreathingSession() {
  clearInterval(sosInterval);
  secondsRemaining = 60;
  if (breathTimer) breathTimer.textContent = secondsRemaining;
  updateBreathingPhase(0);

  sosInterval = setInterval(() => {
    secondsRemaining -= 1;

    if (secondsRemaining <= 0) {
      clearInterval(sosInterval);
      if (breathTimer) breathTimer.textContent = "0";
      if (breathInstruction) breathInstruction.textContent = "أحسنت، هدأت العاصفة";
      if (breathCircle) breathCircle.className = "breath-circle";
      return;
    }

    if (breathTimer) breathTimer.textContent = secondsRemaining;
    updateBreathingPhase(60 - secondsRemaining);
  }, 1000);
}

if (openSosBtn && reasonEditArea && sosOverlay) {
  openSosBtn.addEventListener("click", () => {
    renderReason();
    reasonEditArea.hidden = true;
    sosOverlay.hidden = false;
    startBreathingSession();
  });
}

function closeSos() {
  if (sosOverlay) sosOverlay.hidden = true;
  clearInterval(sosInterval);
}

if (closeSosBtn) closeSosBtn.addEventListener("click", closeSos);
if (restartBreathBtn) restartBreathBtn.addEventListener("click", startBreathingSession);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sosOverlay && !sosOverlay.hidden) {
    closeSos();
  }
});

// تسجيل الخروج
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.replace(LOGIN_PAGE_URL);
  });
}
