const MORNING_ADHKAR = [
  { id: "m1", text: "أعوذ بالله من الشيطان الرجيم: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾ (آية الكرسي)", target: 1 },
  { id: "m2", text: "قراءة سورة الإخلاص", target: 3 },
  { id: "m3", text: "قراءة سورة الفلق", target: 3 },
  { id: "m4", text: "قراءة سورة الناس", target: 3 },
  { id: "m5", text: "أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", target: 1 },
  { id: "m6", text: "اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور", target: 1 },
  { id: "m7", text: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت", target: 1 },
  { id: "m8", text: "اللهم إني أصبحت أشهدك، وأشهد حملة عرشك، وملائكتك، وجميع خلقك، أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمدًا عبدك ورسولك", target: 4 },
  { id: "m9", text: "اللهم ما أصبح بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر", target: 1 },
  { id: "m10", text: "اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت", target: 3 },
  { id: "m11", text: "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم", target: 7 },
  { id: "m12", text: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة", target: 1 },
  { id: "m13", text: "اللهم إني أعوذ بك من الكفر، والفقر، وأعوذ بك من عذاب القبر، لا إله إلا أنت", target: 3 },
  { id: "m14", text: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم", target: 3 },
  { id: "m15", text: "رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا", target: 3 },
  { id: "m16", text: "يا حي يا قيوم برحمتك أستغيث أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين", target: 1 },
  { id: "m17", text: "سبحان الله وبحمده: عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته", target: 3 },
  { id: "m18", text: "اللهم إني أسألك علمًا نافعًا، ورزقًا طيبًا، وعملًا متقبلًا", target: 1 },
  { id: "m19", text: "أستغفر الله وأتوب إليه", target: 100 },
  { id: "m20", text: "اللهم صل وسلم على نبينا محمد", target: 10 }
];

const EVENING_ADHKAR = [
  { id: "e1", text: "أعوذ بالله من الشيطان الرجيم: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...﴾ (آية الكرسي)", target: 1 },
  { id: "e2", text: "قراءة سورة الإخلاص", target: 3 },
  { id: "e3", text: "قراءة سورة الفلق", target: 3 },
  { id: "e4", text: "قراءة سورة الناس", target: 3 },
  { id: "e5", text: "أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", target: 1 },
  { id: "e6", text: "اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير", target: 1 },
  { id: "e7", text: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت", target: 1 },
  { id: "e8", text: "اللهم إني أمسيت أشهدك، وأشهد حملة عرشك، وملائكتك، وجميع خلقك، أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمدًا عبدك ورسولك", target: 4 },
  { id: "e9", text: "اللهم ما أمسى بي من نعمة أو بأحد من خلقك فمنك وحدك لا شريك لك، فلك الحمد ولك الشكر", target: 1 },
  { id: "e10", text: "اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت", target: 3 },
  { id: "e11", text: "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم", target: 7 },
  { id: "e12", text: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة", target: 1 },
  { id: "e13", text: "اللهم إني أعوذ بك من الكفر، والفقر، وأعوذ بك من عذاب القبر، لا إله إلا أنت", target: 3 },
  { id: "e14", text: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم", target: 3 },
  { id: "e15", text: "رضيت بالله ربًا، وبالإسلام دينًا، وبمحمد ﷺ نبيًا", target: 3 },
  { id: "e16", text: "يا حي يا قيوم برحمتك أستغيث أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين", target: 1 },
  { id: "e17", text: "سبحان الله وبحمده: عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته", target: 3 },
  { id: "e18", text: "أعوذ بكلمات الله التامات من شر ما خلق", target: 3 },
  { id: "e19", text: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه", target: 3 },
  { id: "e20", text: "اللهم صل وسلم على نبينا محمد", target: 10 }
];

const FIXED_GRATITUDE_TEXT = "سبحان الله وبحمده";

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatArabicDate(dateObj = new Date()) {
  return dateObj.toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function formatTimeNow(dateObj = new Date()) {
  return dateObj.toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function createInitialCounts(list) {
  const obj = {};
  list.forEach((item) => {
    obj[item.id] = 0;
  });
  return obj;
}

function createFreshDailyState(dateKey) {
  return {
    dateKey,
    dateLabel: formatArabicDate(new Date()),
    entries: [],
    morningCounts: createInitialCounts(MORNING_ADHKAR),
    eveningCounts: createInitialCounts(EVENING_ADHKAR),
    gratitudeItems: []
  };
}

function safeGetDiaryStore() {
  try {
    if (typeof getSectionData === "function") {
      const data = getSectionData("diary", {
        dailyState: null,
        archive: {},
        commitment: { text: "", updatedAt: "" }
      });
      if (data && typeof data === "object") {
        return {
          dailyState: data.dailyState || null,
          archive: data.archive && typeof data.archive === "object" ? data.archive : {},
          commitment:
            data.commitment && typeof data.commitment === "object"
              ? data.commitment
              : { text: "", updatedAt: "" }
        };
      }
    }
  } catch (err) {
    console.warn("Diary storage fallback:", err);
  }

  return {
    dailyState: null,
    archive: {},
    commitment: { text: "", updatedAt: "" }
  };
}

function safeSaveDiaryStore(diaryStore) {
  try {
    if (typeof saveSectionData === "function") {
      saveSectionData("diary", diaryStore);
    }
  } catch (err) {
    console.warn("Diary save fallback:", err);
  }
}

function archivePreviousDayIfNeeded(oldState, store) {
  if (oldState && Array.isArray(oldState.entries) && oldState.entries.length > 0) {
    store.archive = store.archive || {};
    store.archive[oldState.dateKey] = {
      dateLabel: oldState.dateLabel || oldState.dateKey,
      entries: oldState.entries
    };
  }
}

function loadDailyState() {
  const today = getTodayKey();
  const store = safeGetDiaryStore();
  const saved = store.dailyState;

  if (!saved) {
    const fresh = createFreshDailyState(today);
    store.dailyState = fresh;
    safeSaveDiaryStore(store);
    return fresh;
  }

  if (saved.dateKey !== today) {
    archivePreviousDayIfNeeded(saved, store);
    const fresh = createFreshDailyState(today);
    store.dailyState = fresh;
    safeSaveDiaryStore(store);
    return fresh;
  }

  return {
    dateKey: today,
    dateLabel: saved.dateLabel || formatArabicDate(new Date()),
    entries: Array.isArray(saved.entries) ? saved.entries : [],
    morningCounts: {
      ...createInitialCounts(MORNING_ADHKAR),
      ...(saved.morningCounts || {})
    },
    eveningCounts: {
      ...createInitialCounts(EVENING_ADHKAR),
      ...(saved.eveningCounts || {})
    },
    gratitudeItems: Array.isArray(saved.gratitudeItems) ? saved.gratitudeItems : []
  };
}

const initialStore = safeGetDiaryStore();
let dailyState = loadDailyState();
let archiveData = { ...initialStore.archive };
let commitmentData = { ...initialStore.commitment };

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function pulseAutosaveBadge() {
  const badge = document.getElementById("autosaveBadge");
  if (!badge) return;
  badge.textContent = "تم الحفظ ✓";
  badge.classList.add("pulse");
  clearTimeout(pulseAutosaveBadge._timer);
  pulseAutosaveBadge._timer = setTimeout(() => {
    badge.textContent = "محفوظ تلقائيًا";
    badge.classList.remove("pulse");
  }, 1500);
}

function saveDailyState() {
  const store = safeGetDiaryStore();
  store.dailyState = dailyState;
  store.archive = store.archive || {};

  if (dailyState.entries.length > 0) {
    store.archive[dailyState.dateKey] = {
      dateLabel: dailyState.dateLabel,
      entries: dailyState.entries
    };
  } else {
    delete store.archive[dailyState.dateKey];
  }

  archiveData = { ...store.archive };
  safeSaveDiaryStore(store);
  pulseAutosaveBadge();
}

function saveCommitmentToStore() {
  const store = safeGetDiaryStore();
  store.commitment = commitmentData;
  safeSaveDiaryStore(store);
  pulseAutosaveBadge();
}

function getAdhkarCompletionRatio(list, counts) {
  if (!list.length) return 0;
  let sum = 0;
  list.forEach((item) => {
    const current = Math.min(counts[item.id] || 0, item.target);
    sum += current / item.target;
  });
  return sum / list.length;
}

function isAdhkarListDone(list, counts) {
  return list.every((item) => (counts[item.id] || 0) >= item.target);
}

function getCompletedAdhkarCount(list, counts) {
  return list.filter((item) => (counts[item.id] || 0) >= item.target).length;
}

function renderHeaderAndPulse() {
  const todayDateEl = document.getElementById("todayDateDisplay");
  const todayCountEl = document.getElementById("todayEntriesCount");
  const pulseMorningEl = document.getElementById("pulseMorningCount");
  const ritualProgEl = document.getElementById("dailyRitualProgress");
  const footerEntriesEl = document.getElementById("footerEntriesCount");
  const footerRitualEl = document.getElementById("footerRitualPercent");

  if (todayDateEl) todayDateEl.textContent = dailyState.dateLabel;
  if (todayCountEl) todayCountEl.textContent = dailyState.entries.length;

  const morningDoneItems = getCompletedAdhkarCount(MORNING_ADHKAR, dailyState.morningCounts);
  const eveningDoneItems = getCompletedAdhkarCount(EVENING_ADHKAR, dailyState.eveningCounts);
  if (pulseMorningEl) {
    pulseMorningEl.textContent = `ص ${morningDoneItems}/${MORNING_ADHKAR.length} • م ${eveningDoneItems}/${EVENING_ADHKAR.length}`;
  }

  const mRatio = getAdhkarCompletionRatio(MORNING_ADHKAR, dailyState.morningCounts);
  const eRatio = getAdhkarCompletionRatio(EVENING_ADHKAR, dailyState.eveningCounts);
  const gRatio = dailyState.gratitudeItems.length > 0 ? 1 : 0;
  const totalPercent = Math.round(((mRatio + eRatio + gRatio) / 3) * 100);

  if (ritualProgEl) ritualProgEl.textContent = `${totalPercent}%`;
  if (footerEntriesEl) footerEntriesEl.textContent = dailyState.entries.length;
  if (footerRitualEl) footerRitualEl.textContent = `${totalPercent}%`;

  const yesterdayKey = getYesterdayKey();
  const yesterdayBox = document.getElementById("yesterdayCarryover");
  const yesterdayText = document.getElementById("yesterdayNoteText");
  const yDay = archiveData[yesterdayKey];

  if (yesterdayBox && yesterdayText) {
    if (yDay && Array.isArray(yDay.entries) && yDay.entries.length > 0) {
      const lastYesterday = yDay.entries[yDay.entries.length - 1];
      yesterdayText.textContent = `${lastYesterday.text} (${lastYesterday.time})`;
      yesterdayBox.classList.remove("hidden");
    } else {
      yesterdayBox.classList.add("hidden");
    }
  }
}

function renderRitualCardsSummary() {
  const mDoneCount = getCompletedAdhkarCount(MORNING_ADHKAR, dailyState.morningCounts);
  const mAllDone = isAdhkarListDone(MORNING_ADHKAR, dailyState.morningCounts);
  const morningSub = document.getElementById("morningSubCount");
  const morningBtn = document.getElementById("morningDoneBtn");
  const morningCard = document.getElementById("morningCard");

  if (morningSub) morningSub.textContent = `${mDoneCount} / ${MORNING_ADHKAR.length} مكتمل`;
  if (morningBtn) {
    morningBtn.textContent = mAllDone ? "مكتمل ✓" : "تم";
    morningBtn.classList.toggle("is-done", mAllDone);
  }
  if (morningCard) morningCard.classList.toggle("completed-card", mAllDone);

  const eDoneCount = getCompletedAdhkarCount(EVENING_ADHKAR, dailyState.eveningCounts);
  const eAllDone = isAdhkarListDone(EVENING_ADHKAR, dailyState.eveningCounts);
  const eveningSub = document.getElementById("eveningSubCount");
  const eveningBtn = document.getElementById("eveningDoneBtn");
  const eveningCard = document.getElementById("eveningCard");

  if (eveningSub) eveningSub.textContent = `${eDoneCount} / ${EVENING_ADHKAR.length} مكتمل`;
  if (eveningBtn) {
    eveningBtn.textContent = eAllDone ? "مكتمل ✓" : "تم";
    eveningBtn.classList.toggle("is-done", eAllDone);
  }
  if (eveningCard) eveningCard.classList.toggle("completed-card", eAllDone);

  const gSub = document.getElementById("gratitudeSubCount");
  if (gSub) {
    gSub.textContent =
      dailyState.gratitudeItems.length > 0
        ? `${dailyState.gratitudeItems.length} امتنان اليوم`
        : FIXED_GRATITUDE_TEXT;
  }

  const cSub = document.getElementById("commitmentSubStatus");
  if (cSub) {
    cSub.textContent =
      commitmentData.text && commitmentData.text.trim()
        ? "موقّع ومحفوظ"
        : "عهد مستمر";
  }
}

function renderAdhkarOverlay(list, counts, listContainerId, progressTextId, progressBarId) {
  const listEl = document.getElementById(listContainerId);
  const progTextEl = document.getElementById(progressTextId);
  const progBarEl = document.getElementById(progressBarId);
  if (!listEl) return;

  const doneCount = getCompletedAdhkarCount(list, counts);
  if (progTextEl) progTextEl.textContent = `${doneCount} من ${list.length}`;

  const ratio = getAdhkarCompletionRatio(list, counts);
  if (progBarEl) progBarEl.style.width = `${Math.round(ratio * 100)}%`;

  listEl.innerHTML = "";
  list.forEach((item) => {
    const current = counts[item.id] || 0;
    const isDone = current >= item.target;

    const row = document.createElement("div");
    row.className = `dhikr-row ${isDone ? "done" : ""}`;
    row.innerHTML = `
      <p class="dhikr-text">${escapeHtml(item.text)}</p>
      <div class="dhikr-controls">
        <span class="dhikr-counter">${current} / ${item.target}</span>
        <button type="button" class="dhikr-inc-btn" data-id="${item.id}" ${isDone ? "disabled" : ""}>
          ${isDone ? "تم ✓" : "+1"}
        </button>
      </div>
    `;
    listEl.appendChild(row);
  });
}

function renderAllAdhkar() {
  renderAdhkarOverlay(
    MORNING_ADHKAR,
    dailyState.morningCounts,
    "morningAdhkarList",
    "morningProgressText",
    "morningProgressBar"
  );
  renderAdhkarOverlay(
    EVENING_ADHKAR,
    dailyState.eveningCounts,
    "eveningAdhkarList",
    "eveningProgressText",
    "eveningProgressBar"
  );
  renderRitualCardsSummary();
  renderHeaderAndPulse();
}

function renderGratitude() {
  const listEl = document.getElementById("gratitudeList");
  if (!listEl) return;

  if (dailyState.gratitudeItems.length === 0) {
    listEl.innerHTML = `<li class="empty-hint">أضف ما تشعر بالامتنان له اليوم بجانب الذكر الثابت.</li>`;
    return;
  }

  listEl.innerHTML = dailyState.gratitudeItems
    .map(
      (item) => `
      <li class="gratitude-item">
        <span>${escapeHtml(item.text)}</span>
        <button type="button" class="delete-mini-btn" data-del-gratitude="${item.id}" title="حذف">&times;</button>
      </li>
    `
    )
    .join("");
}

function renderCommitment() {
  const textarea = document.getElementById("commitmentTextarea");
  const dateLabel = document.getElementById("commitmentDateLabel");
  if (textarea) textarea.value = commitmentData.text || "";
  if (dateLabel) {
    dateLabel.textContent = commitmentData.updatedAt
      ? `آخر تحديث: ${commitmentData.updatedAt}`
      : "عهد مستمر محفوظ دائمًا";
  }
}

function renderEntries() {
  const lastBox = document.getElementById("lastEntryBox");
  const lastTime = document.getElementById("lastEntryTime");
  const lastContent = document.getElementById("lastEntryContent");
  const listEl = document.getElementById("todayEntriesList");

  if (dailyState.entries.length > 0) {
    const latest = dailyState.entries[dailyState.entries.length - 1];
    if (lastBox && lastTime && lastContent) {
      lastTime.textContent = latest.time;
      lastContent.textContent = latest.text;
      lastBox.classList.remove("hidden");
    }
  } else if (lastBox) {
    lastBox.classList.add("hidden");
  }

  if (!listEl) return;

  if (dailyState.entries.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        لا توجد تدوينات مكتوبة اليوم بعد. ابدأ بكتابة أول سطر ليومك بالأعلى.
      </div>
    `;
    return;
  }

  const reversed = [...dailyState.entries].reverse();
  listEl.innerHTML = reversed
    .map(
      (entry) => `
      <article class="entry-card">
        <div class="entry-meta">
          <span class="entry-time">${escapeHtml(entry.time)}</span>
          <button type="button" class="entry-delete-btn" data-del-entry="${entry.id}">حذف</button>
        </div>
        <p class="entry-text">${escapeHtml(entry.text)}</p>
      </article>
    `
    )
    .join("");
}

function renderArchive(filterQuery = "") {
  const container = document.getElementById("archiveGroupsContainer");
  if (!container) return;

  const q = filterQuery.trim().toLowerCase();
  const keys = Object.keys(archiveData).sort((a, b) => b.localeCompare(a));

  if (keys.length === 0) {
    container.innerHTML = `<div class="empty-state">الأرشيف فارغ حاليًا. ستظهر هنا أيامك وتدويناتك تلقائيًا.</div>`;
    return;
  }

  let html = "";
  keys.forEach((dateKey) => {
    const dayObj = archiveData[dateKey];
    if (!dayObj || !Array.isArray(dayObj.entries)) return;

    const matchingEntries = dayObj.entries.filter((entry) => {
      if (!q) return true;
      return (
        String(entry.text || "").toLowerCase().includes(q) ||
        dateKey.toLowerCase().includes(q) ||
        (dayObj.dateLabel && dayObj.dateLabel.toLowerCase().includes(q))
      );
    });

    if (matchingEntries.length === 0) return;

    html += `
      <div class="archive-day-group">
        <div class="archive-day-header">
          <strong>${escapeHtml(dayObj.dateLabel || dateKey)}</strong>
          <span>${matchingEntries.length} تدوينة</span>
        </div>
        <div class="archive-day-entries">
          ${matchingEntries
            .map(
              (en) => `
              <div class="archive-entry-item">
                <span class="archive-entry-time">${escapeHtml(en.time)}</span>
                <p>${escapeHtml(en.text)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  });

  container.innerHTML =
    html || `<div class="empty-state">لا توجد نتائج مطابقة لبحثك.</div>`;
}

function addDiaryEntry() {
  const input = document.getElementById("diaryInput");
  if (!input) return;
  const text = input.value.trim();
  if (!text) {
    showToast("اكتب شيئًا أولًا قبل الإضافة");
    input.focus();
    return;
  }

  const now = new Date();
  dailyState.entries.push({
    id: `entry-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    text,
    time: formatTimeNow(now),
    timestamp: now.toISOString()
  });

  input.value = "";
  saveDailyState();
  renderEntries();
  renderHeaderAndPulse();
  renderArchive(document.getElementById("archiveSearchInput")?.value || "");
  showToast("تمت إضافة التدوينة ليوميات النهاردة");
}

function openOverlay(overlayId) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.removeAttribute("hidden");
  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");

  if (overlayId === "archiveOverlay") {
    const searchInput = document.getElementById("archiveSearchInput");
    renderArchive(searchInput ? searchInput.value : "");
  }
  if (overlayId === "commitmentOverlay") {
    renderCommitment();
  }
}

function closeOverlay(overlay) {
  if (!overlay) return;
  overlay.classList.remove("active");
  overlay.setAttribute("aria-hidden", "true");
}

function exportBackupJson() {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  const payload = {
    app: "Fajr",
    username: user ? user.username : "unknown",
    exportedAt: new Date().toISOString(),
    currentDay: dailyState,
    archive: archiveData,
    commitment: commitmentData
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fajr-diary-backup-${getTodayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("تم تصدير النسخة الاحتياطية");
}

let diaryEventsBound = false;

function bindEvents() {
  if (diaryEventsBound) return;
  diaryEventsBound = true;

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-overlay]");
    if (openBtn) {
      const targetId = openBtn.getAttribute("data-open-overlay");
      openOverlay(targetId);
      return;
    }

    const closeBtn = e.target.closest("[data-close-overlay]");
    if (closeBtn) {
      closeOverlay(closeBtn.closest(".overlay"));
      return;
    }

    if (e.target.classList && e.target.classList.contains("overlay")) {
      closeOverlay(e.target);
      return;
    }

    const morningIncBtn = e.target.closest("#morningAdhkarList .dhikr-inc-btn");
    if (morningIncBtn) {
      const id = morningIncBtn.getAttribute("data-id");
      const item = MORNING_ADHKAR.find((d) => d.id === id);
      if (!item) return;
      const current = dailyState.morningCounts[id] || 0;
      if (current < item.target) {
        dailyState.morningCounts[id] = current + 1;
        saveDailyState();
        renderAllAdhkar();
      }
      return;
    }

    const eveningIncBtn = e.target.closest("#eveningAdhkarList .dhikr-inc-btn");
    if (eveningIncBtn) {
      const id = eveningIncBtn.getAttribute("data-id");
      const item = EVENING_ADHKAR.find((d) => d.id === id);
      if (!item) return;
      const current = dailyState.eveningCounts[id] || 0;
      if (current < item.target) {
        dailyState.eveningCounts[id] = current + 1;
        saveDailyState();
        renderAllAdhkar();
      }
      return;
    }

    if (e.target.closest("#resetMorningBtn")) {
      dailyState.morningCounts = createInitialCounts(MORNING_ADHKAR);
      saveDailyState();
      renderAllAdhkar();
      showToast("تمت إعادة ضبط أذكار الصباح");
      return;
    }

    if (e.target.closest("#resetEveningBtn")) {
      dailyState.eveningCounts = createInitialCounts(EVENING_ADHKAR);
      saveDailyState();
      renderAllAdhkar();
      showToast("تمت إعادة ضبط أذكار المساء");
      return;
    }

    if (e.target.closest("#addGratitudeBtn")) {
      const gratitudeInput = document.getElementById("gratitudeInput");
      if (!gratitudeInput) return;
      const text = gratitudeInput.value.trim();
      if (!text) return;
      dailyState.gratitudeItems.push({ id: `grat-${Date.now()}`, text });
      gratitudeInput.value = "";
      saveDailyState();
      renderGratitude();
      renderRitualCardsSummary();
      renderHeaderAndPulse();
      return;
    }

    const delGratBtn = e.target.closest("[data-del-gratitude]");
    if (delGratBtn) {
      const id = delGratBtn.getAttribute("data-del-gratitude");
      dailyState.gratitudeItems = dailyState.gratitudeItems.filter((g) => g.id !== id);
      saveDailyState();
      renderGratitude();
      renderRitualCardsSummary();
      renderHeaderAndPulse();
      return;
    }

    if (e.target.closest("#saveCommitmentBtn")) {
      const textarea = document.getElementById("commitmentTextarea");
      commitmentData = {
        text: textarea ? textarea.value : "",
        updatedAt: `${formatArabicDate(new Date())} - ${formatTimeNow(new Date())}`
      };
      saveCommitmentToStore();
      renderCommitment();
      renderRitualCardsSummary();
      showToast("تم حفظ وتوقيع وثيقة الالتزام");
      return;
    }

    if (e.target.closest("#addDiaryBtn")) {
      addDiaryEntry();
      return;
    }

    const delEntryBtn = e.target.closest("[data-del-entry]");
    if (delEntryBtn) {
      const entryId = delEntryBtn.getAttribute("data-del-entry");
      dailyState.entries = dailyState.entries.filter((item) => item.id !== entryId);
      saveDailyState();
      renderEntries();
      renderHeaderAndPulse();
      renderArchive(document.getElementById("archiveSearchInput")?.value || "");
      showToast("تم حذف التدوينة");
      return;
    }

    if (e.target.closest("#exportBackupBtn")) {
      exportBackupJson();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".overlay.active").forEach((ov) => closeOverlay(ov));
    }

    if (
      e.target &&
      e.target.id === "diaryInput" &&
      (e.ctrlKey || e.metaKey) &&
      e.key === "Enter"
    ) {
      e.preventDefault();
      addDiaryEntry();
    }

    if (e.target && e.target.id === "gratitudeInput" && e.key === "Enter") {
      e.preventDefault();
      const text = e.target.value.trim();
      if (!text) return;
      dailyState.gratitudeItems.push({ id: `grat-${Date.now()}`, text });
      e.target.value = "";
      saveDailyState();
      renderGratitude();
      renderRitualCardsSummary();
      renderHeaderAndPulse();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "archiveSearchInput") {
      renderArchive(e.target.value);
    }
  });
}

function initDiaryPage() {
  bindEvents();
  renderAllAdhkar();
  renderGratitude();
  renderCommitment();
  renderEntries();
  renderArchive();
}

function startMidnightWatcher() {
  setInterval(() => {
    const currentKey = getTodayKey();
    if (currentKey !== dailyState.dateKey) {
      dailyState = loadDailyState();
      archiveData = { ...(safeGetDiaryStore().archive || {}) };
      renderAllAdhkar();
      renderGratitude();
      renderEntries();
      renderArchive(document.getElementById("archiveSearchInput")?.value || "");
      showToast("تم تجديد اليوم تلقائيًا الساعة 12:00 ص");
    }
  }, 30000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initDiaryPage();
    startMidnightWatcher();
  });
} else {
  initDiaryPage();
  startMidnightWatcher();
}
