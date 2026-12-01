(function initFajrGlobalFooter() {
  const currentYear = new Date().getFullYear();
  const inHtmlFolder = window.location.pathname.includes("/html/");
  const homeHref = inHtmlFolder ? "home.html" : "html/home.html";
  const habitsHref = inHtmlFolder ? "habits.html" : "html/habits.html";
  const diaryHref = inHtmlFolder ? "diary.html" : "html/diary.html";

  const footerHTML = `
    <footer class="fajr-footer">
      <div class="container">
        <div class="footer-inner">
          <div class="footer-brand">
            <div class="section-heading-group">
              <span class="vertical-accent"></span>
              <span class="footer-logo">فَجر</span>
            </div>
            <p class="footer-desc">
              تطبيق لمساعدتك على التوقف عن العادات الخاطئة وبناء الثبات اليومي عبر العادات، الأذكار، وتدوين اليوميات.
            </p>
            <div class="footer-stats-mini" id="footerDiaryStats">
              <span class="footer-stat-chip">تدوينات اليوم: <strong id="footerEntriesCount">0</strong></span>
              <span class="footer-stat-chip">ورد اليوم: <strong id="footerRitualPercent">0%</strong></span>
            </div>
          </div>

          <div class="footer-links-group">
            <span class="footer-title">صفحات الموقع</span>
            <a href="${homeHref}" class="footer-link">الرئيسية</a>
            <a href="${habitsHref}" class="footer-link">العادات اليومية</a>
            <a href="${diaryHref}" class="footer-link">دفتر اليوميات</a>
          </div>

          <div class="footer-links-group">
            <span class="footer-title">تواصل معي</span>
            <a href="https://wa.me/message/PL7FFDCUSSBYO1" target="_blank" rel="noopener noreferrer" class="footer-link">
              واتساب
            </a>
            <a href="https://www.facebook.com/profile.php?id=61588978046322&mibextid=rS40aB7S9Ucbxw6v" target="_blank" rel="noopener noreferrer" class="footer-link">
              فيسبوك
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          <span class="footer-copy">فَجر — التوقف عن العادات الخاطئة <span id="footerYear">${currentYear}</span></span>
          <div class="made-by-box">
            <span class="made-by-prefix">Made by</span>
            <span class="creator-name">Ali Ebead</span>
          </div>
        </div>
      </div>
    </footer>
  `;

  function mountFooter() {
    if (document.querySelector(".fajr-footer")) {
      const yearEl = document.getElementById("footerYear");
      if (yearEl) yearEl.textContent = currentYear;
      return;
    }

    document.body.insertAdjacentHTML("beforeend", footerHTML);

    const isDiaryPage =
      window.location.pathname.includes("diary") ||
      document.getElementById("diaryInput") !== null;

    const statsBox = document.getElementById("footerDiaryStats");
    if (!isDiaryPage && statsBox) {
      statsBox.style.display = "none";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFooter);
  } else {
    mountFooter();
  }
})();
