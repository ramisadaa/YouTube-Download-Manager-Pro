const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "فتح القائمة");
  });
});

const copyButton = document.getElementById("copy-code");
const demoCode = document.getElementById("demo-code");
const copyStatus = document.getElementById("copy-status");

copyButton?.addEventListener("click", async () => {
  const code = demoCode?.textContent.trim();
  if (!code) return;

  try {
    await navigator.clipboard.writeText(code);
    copyStatus.textContent = "تم نسخ كود التجربة.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(demoCode);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "حدّد الكود ثم انسخه.";
  }
  window.setTimeout(() => { copyStatus.textContent = ""; }, 3500);
});

const downloadFeedback = document.getElementById("download-feedback");
document.querySelectorAll(".download-source").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!link.getAttribute("href")?.trim()) {
      event.preventDefault();
      const sourceName = link.querySelector(".source-copy strong")?.textContent.trim();
      downloadFeedback.textContent = `أضف رابط ${sourceName || "مصدر التحميل"} داخل href في ملف index.html.`;
      return;
    }
    downloadFeedback.textContent = "يتم فتح مصدر التحميل في نافذة جديدة.";
  });
});
