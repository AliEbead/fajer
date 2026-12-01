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

const baseHabitsGroups = [
  {
    id: "spiritual",
    title: "الجانب الروحي",
    habits: [
      { id: "sp-1", text: "أداء الصلوات الخمس في أوقاتها قدر الإمكان", points: 10 },
      { id: "sp-2", text: "أذكار الصباح والمساء جميعها", points: 10 },
      { id: "sp-3", text: "حفظ 3 آيات قرآن مع فهم تفسيرها أو قراءة سورة من القرآن ليست من جزء النبأ", points: 2 },
      { id: "sp-4", text: "مشاهدة حلقة دينية تربوية", points: 2 },
      { id: "sp-5", text: "نشر ستوري بإحدى حساباتك كتابة أو صورة أو فيديو به فائدة مثل (آية / حديث / موعظة / معلومة... الخ) بأي حساب مثل [واتس، تليجرام، فيسبوك الخ]", points: 4 },
      { id: "sp-6", text: "جلسة محاسبة نفس بأحداث اليوم مع الدعاء قبل النوم", points: 2 }
    ]
  },
  {
    id: "mental",
    title: "الجانب العقلي",
    habits: [
      { id: "me-1", text: "قراءة كتاب لمدة 10 دقائق", points: 3 },
      { id: "me-2", text: "قراءة وثيقة الالتزام بتفكر", points: 3 },
      { id: "me-3", text: "أداء تمرين التنفس العميق", points: 3 },
      { id: "me-4", text: "أداء تمرين الامتنان بتفكر", points: 3 },
      { id: "me-5", text: "كتابة اليوميات", points: 3 }
    ]
  },
  {
    id: "physical",
    title: "الجانب البدني",
    habits: [
      { id: "ph-1", text: "ترتيب السرير بعد الاستيقاظ مباشرة وعدم الجلوس عليه إلا ليلا عند النوم المؤكد وبدون هاتف ونت", points: 5 },
      { id: "ph-2", text: "ممارسة أي رياضة لمدة 5 دقائق", points: 5 },
      { id: "ph-3", text: "شرب لترين سوائل (ماء، شوربة، عصير، لبن، مشروبات صحية.. الخ)", points: 5 },
      { id: "ph-4", text: "تمشيط الشعر والتعطر قبل النوم", points: 5 }
    ]
  },
  {
    id: "social",
    title: "الجانب الاجتماعي",
    habits: [
      { id: "so-1", text: "المشاركة داخل مجموعة الدعم 15 دقيقة على الأقل بـ (مساعدة آخرين، فضفضة، طلب دعم، نشر فوائد اكتسبتها من السلاسل والكتب، مشاركة أثر العادات عليك... الخ)", points: 5 },
      { id: "so-2", text: "أداء مهمة التحدي اليومي الموجودة بالمجموعات", points: 5 }
    ]
  },
  {
    id: "personal",
    title: "الجانب الشخصي",
    habits: [
      { id: "pe-1", text: "تجنب الدخول العشوائي بدون هدف لأي تطبيق تواصل اجتماعي", points: 5 },
      { id: "pe-2", text: "تجنب المسلسلات / الأفلام / الأنمي والروايات تماما", points: 5 },
      { id: "pe-3", text: "تجنب سماع الموسيقى / الأغاني / الأناشيد", points: 5 },
      { id: "pe-4", text: "تجنب المواقع الإباحية / الاستمناء", points: 5 },
      { id: "pe-5", text: "مكافأة النفس آخر اليوم", points: 5 }
    ]
  }
];

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createFreshDayState(dateKey) {
  return {
    date: dateKey,
    statuses: {}, // { habitId: "done" | "missed" }
    customHabits: {}, // { groupId: [ { id, text, points } ] }
    isCompletedDay: false
  };
}

function getHabitsStore() {
  return getSectionData("habits", {
    currentDay: null
  });
}

function saveDayState(stateObj) {
  const store = getHabitsStore();
  store.currentDay = stateObj;
  saveSectionData("habits", store);
}

function loadDayState() {
  const today = getTodayKey();
  const store = getHabitsStore();
  const parsed = store.currentDay;

  if (!parsed || parsed.date !== today) {
    const fresh = createFreshDayState(today);
    saveDayState(fresh);
    return fresh;
  }

  return {
    date: today,
    statuses: parsed.statuses || {},
    customHabits: parsed.customHabits || {},
    isCompletedDay: Boolean(parsed.isCompletedDay)
  };
}

let dayState = loadDayState();
let openFormGroupId = null;
let confettiAnimationId = null;

function getMergedGroups() {
  return baseHabitsGroups.map((group) => {
    const extras = (dayState.customHabits[group.id] || []).map((item) => ({
      ...item,
      isCustom: true
    }));
    return {
      ...group,
      habits: [...group.habits, ...extras]
    };
  });
}

function formatArabicDate() {
  return new Date().toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function triggerCelebration(earned, total) {
  const overlay = document.getElementById("celebration-overlay");
  const summary = document.getElementById("celebration-summary");
  if (summary) {
    summary.textContent = `تم المهمة بنجاح! جمعت ${earned} من أصل ${total} نقطة اليوم.`;
  }
  if (overlay) overlay.classList.remove("hidden");

  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#34d399", "#38bdf8", "#fbbf24", "#f472b6", "#a78bfa"];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: 7 + Math.random() * 7,
    h: 4 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: 2.5 + Math.random() * 4,
    vx: -1.5 + Math.random() * 3,
    rot: Math.random() * 360,
    vRot: -5 + Math.random() * 10
  }));

  if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);

  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vRot;

      if (p.y > canvas.height) {
        p.y = -15;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    confettiAnimationId = requestAnimationFrame(drawConfetti);
  }

  drawConfetti();
}

function stopCelebration() {
  const overlay = document.getElementById("celebration-overlay");
  if (overlay) overlay.classList.add("hidden");
  if (confettiAnimationId) {
    cancelAnimationFrame(confettiAnimationId);
    confettiAnimationId = null;
  }
}

function renderApp() {
  const groups = getMergedGroups();
  const container = document.getElementById("groups-container");
  const dateEl = document.getElementById("today-date");
  if (dateEl) dateEl.textContent = formatArabicDate();
  if (!container) return;

  let grandTotalPoints = 0;
  let grandEarnedPoints = 0;
  let totalHabitsCount = 0;
  let doneCount = 0;
  let missedCount = 0;

  container.innerHTML = "";

  groups.forEach((group) => {
    let groupTotal = 0;
    let groupEarned = 0;

    group.habits.forEach((h) => {
      groupTotal += h.points;
      totalHabitsCount++;

      const status = dayState.statuses[h.id];
      if (status === "done") {
        groupEarned += h.points;
        doneCount++;
      } else if (status === "missed") {
        missedCount++;
      }
    });

    grandTotalPoints += groupTotal;
    grandEarnedPoints += groupEarned;

    const groupEl = document.createElement("div");
    groupEl.className = "habit-group";

    groupEl.innerHTML = `
      <div class="group-header">
        <h2 class="group-title">${group.title}</h2>
        <span class="group-points ${groupEarned === groupTotal && groupTotal > 0 ? "completed" : ""}">
          ${groupEarned} / ${groupTotal} نقطة
        </span>
      </div>
      <div class="habits-list"></div>
      <div class="add-habit-box"></div>
    `;

    const listEl = groupEl.querySelector(".habits-list");
    const addBoxEl = groupEl.querySelector(".add-habit-box");

    group.habits.forEach((habit) => {
      const status = dayState.statuses[habit.id] || null;
      const itemEl = document.createElement("div");
      itemEl.className = `habit-item ${status === "done" ? "done" : status === "missed" ? "missed" : ""}`;

      itemEl.innerHTML = `
        <div class="habit-right">
          <span class="habit-text">${habit.text}</span>
          ${habit.isCustom ? `<span class="custom-tag">مضافة اليوم</span>` : ""}
        </div>
        <div class="habit-actions">
          <button type="button" class="status-btn btn-done ${status === "done" ? "active-done" : ""}" ${dayState.isCompletedDay ? "disabled" : ""}>
            تم
          </button>
          <button type="button" class="status-btn btn-missed ${status === "missed" ? "active-missed" : ""}" ${dayState.isCompletedDay ? "disabled" : ""}>
            معملتش
          </button>
          <span class="habit-points">${habit.points} ${habit.points >= 3 && habit.points <= 10 ? "نقاط" : "نقطة"}</span>
        </div>
      `;

      const doneBtn = itemEl.querySelector(".btn-done");
      const missedBtn = itemEl.querySelector(".btn-missed");

      doneBtn.addEventListener("click", () => {
        if (dayState.isCompletedDay) return;
        dayState.statuses[habit.id] = status === "done" ? null : "done";
        if (!dayState.statuses[habit.id]) delete dayState.statuses[habit.id];

        saveDayState(dayState);
        renderApp();
      });

      missedBtn.addEventListener("click", () => {
        if (dayState.isCompletedDay) return;
        dayState.statuses[habit.id] = status === "missed" ? null : "missed";
        if (!dayState.statuses[habit.id]) delete dayState.statuses[habit.id];
        saveDayState(dayState);
        renderApp();
      });

      listEl.appendChild(itemEl);
    });

    if (!dayState.isCompletedDay && openFormGroupId === group.id) {
      addBoxEl.innerHTML = `
        <form class="add-habit-form">
          <input type="text" class="add-habit-input" placeholder="اكتب المهمة الجديدة..." required />
          <input type="number" class="add-habit-points" min="1" max="100" value="5" required />
          <button type="submit" class="save-habit-btn">إضافة</button>
          <button type="button" class="cancel-habit-btn">إلغاء</button>
        </form>
      `;

      const form = addBoxEl.querySelector(".add-habit-form");
      const textInput = addBoxEl.querySelector(".add-habit-input");
      const ptsInput = addBoxEl.querySelector(".add-habit-points");
      const cancelBtn = addBoxEl.querySelector(".cancel-habit-btn");

      textInput.focus();

      cancelBtn.addEventListener("click", () => {
        openFormGroupId = null;
        renderApp();
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const cleanText = textInput.value.trim();
        const ptsValue = parseInt(ptsInput.value, 10);
        if (!cleanText || isNaN(ptsValue) || ptsValue <= 0) return;

        if (!dayState.customHabits[group.id]) {
          dayState.customHabits[group.id] = [];
        }

        dayState.customHabits[group.id].push({
          id: `custom-${group.id}-${Date.now()}`,
          text: cleanText,
          points: ptsValue
        });

        openFormGroupId = null;
        saveDayState(dayState);
        renderApp();
      });
    } else {
      addBoxEl.innerHTML = `
        <button type="button" class="open-add-btn" ${dayState.isCompletedDay ? "disabled" : ""}>
          + إضافة مهمة جديدة في ${group.title}
        </button>
      `;
      const openBtn = addBoxEl.querySelector(".open-add-btn");
      openBtn.addEventListener("click", () => {
        if (dayState.isCompletedDay) return;
        openFormGroupId = group.id;
        renderApp();
      });
    }

    container.appendChild(groupEl);
  });

  const pendingCount = totalHabitsCount - doneCount - missedCount;

  const currentScoreEl = document.getElementById("current-score");
  const totalScoreEl = document.getElementById("total-score");
  const statDoneEl = document.getElementById("stat-done");
  const statMissedEl = document.getElementById("stat-missed");
  const statPendingEl = document.getElementById("stat-pending");
  const completedCountEl = document.getElementById("completed-count");
  const progressFillEl = document.getElementById("progress-fill");

  if (currentScoreEl) currentScoreEl.textContent = grandEarnedPoints;
  if (totalScoreEl) totalScoreEl.textContent = grandTotalPoints;
  if (statDoneEl) statDoneEl.textContent = `تم: ${doneCount}`;
  if (statMissedEl) statMissedEl.textContent = `معملتش: ${missedCount}`;
  if (statPendingEl) statPendingEl.textContent = `متبقي: ${pendingCount}`;
  if (completedCountEl) completedCountEl.textContent = `إجمالي المهام: ${totalHabitsCount}`;

  const percentage = grandTotalPoints > 0 ? (grandEarnedPoints / grandTotalPoints) * 100 : 0;
  if (progressFillEl) progressFillEl.style.width = `${percentage}%`;

  const completeDayBtn = document.getElementById("complete-day-btn");
  const lockedBanner = document.getElementById("day-locked-banner");
  const finalScorePill = document.getElementById("final-day-score");
  const validationMsg = document.getElementById("validation-msg");

  if (dayState.isCompletedDay) {
    if (completeDayBtn) {
      completeDayBtn.textContent = "تم المهمة ✓";
      completeDayBtn.disabled = true;
    }
    if (lockedBanner) lockedBanner.classList.remove("hidden");
    if (finalScorePill) {
      finalScorePill.textContent = `النتيجة النهائية: ${grandEarnedPoints} / ${grandTotalPoints}`;
    }
    if (validationMsg) validationMsg.classList.add("hidden");
  } else {
    if (completeDayBtn) {
      completeDayBtn.textContent = "تم";
      completeDayBtn.disabled = false;
    }
    if (lockedBanner) lockedBanner.classList.add("hidden");
    if (validationMsg && pendingCount === 0 && totalHabitsCount > 0) {
      validationMsg.classList.add("hidden");
    }
  }
}

const completeDayBtnEl = document.getElementById("complete-day-btn");
if (completeDayBtnEl) {
  completeDayBtnEl.addEventListener("click", () => {
    if (dayState.isCompletedDay) return;

    const groups = getMergedGroups();
    let totalCount = 0;
    let decidedCount = 0;

    groups.forEach((group) => {
      group.habits.forEach((habit) => {
        totalCount++;
        const st = dayState.statuses[habit.id];
        if (st === "done" || st === "missed") {
          decidedCount++;
        }
      });
    });

    const remaining = totalCount - decidedCount;
    const validationMsg = document.getElementById("validation-msg");

    if (remaining > 0) {
      if (validationMsg) {
        validationMsg.textContent = `لازم تحدد الأول حالة كل المهام تحت ("تم" أو "معملتش"). فاضل ${remaining} مهمة.`;
        validationMsg.classList.remove("hidden");
      }
      return;
    }

    if (validationMsg) validationMsg.classList.add("hidden");
    dayState.isCompletedDay = true;
    openFormGroupId = null;
    saveDayState(dayState);
    renderApp();

    const earned = parseInt(document.getElementById("current-score")?.textContent || "0", 10) || 0;
    const total = parseInt(document.getElementById("total-score")?.textContent || "0", 10) || 0;
    triggerCelebration(earned, total);
  });
}

const closeCelebrationBtnEl = document.getElementById("close-celebration-btn");
if (closeCelebrationBtnEl) {
  closeCelebrationBtnEl.addEventListener("click", stopCelebration);
}

setInterval(() => {
  const currentDay = getTodayKey();
  if (currentDay !== dayState.date) {
    dayState = createFreshDayState(currentDay);
    openFormGroupId = null;
    saveDayState(dayState);
    renderApp();
  }
}, 30000);

renderApp();
