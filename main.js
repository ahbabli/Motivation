const valTex = document.querySelector(".val");
const injazList = document.querySelector(".Injaz");
const summaryList = document.querySelector(".ListInjaz");
const warning = document.querySelector(".warning");
const counterLabel = document.getElementById("counterLabel");
const summaryCount = document.getElementById("summaryCount");
const dateToday = document.querySelector(".dateToday");
const msgForu = document.querySelector(".msgForu");
const summarySection = document.querySelector(".sPage");
const saveImageBtn = document.querySelector(".btnSaveImage");
const clearAllBtn = document.getElementById("clearAll");
const motivateButton = document.getElementById("btnMotivate");
const backButton = document.getElementById("btnBack2");
const languageToggle = document.getElementById("languageToggle");
const videoSection = document.getElementById("videoSection");
const closeVideo = document.getElementById("closeVideo");
const motivationVideo = document.getElementById("motivationVideo");
const headerTitle = document.getElementById("headerTitle");
const headerDescription = document.getElementById("headerDescription");
const sectionTitle = document.getElementById("sectionTitle");
const sectionSubtitle = document.getElementById("sectionSubtitle");
const inputAchievement = document.getElementById("inputAchievement");
const warningText = document.getElementById("warningText");
const btnAdd = document.getElementById("btnAdd");
const listTitle = document.getElementById("listTitle");
const videoTitle = document.getElementById("videoTitle");
const videoNote = document.getElementById("videoNote");
const summaryTitle = document.getElementById("summaryTitle");
const summaryDate = document.getElementById("summaryDate");
const summaryCountLabel = document.getElementById("summaryCountLabel");
const todayDate = new Date();

let achievements = JSON.parse(localStorage.getItem("achievements") || "[]");
let currentLang = localStorage.getItem("motivationLang") || "ar";

const translations = {
    ar: {
        headerTitle: "دوّن إنجازك اليوم",
        headerDescription: "سجل إنجازاتك اليومية بسرعة.",
        sectionTitle: "أضف إنجازك",
        sectionSubtitle: "اكتب إنجازك ثم اضغط حفزني.",
        inputPlaceholder: "اكتُب إنجازك",
        warningDefault: "يرجى إدخال إنجاز صالح.",
        listTitle: "قائمة الإنجازات",
        motivateButton: "حفزني",
        clearAll: "مسح الكل",
        videoTitle: "فيديو تحفيزي",
        videoNote: "بمجرد انتهاء الفيديو، سيظهر لك ملخص الإنجازات.",
        summaryTitle: "ملخص اليوم",
        summaryCountLabel: "عدد الإنجازات",
        saveButton: "حفظ",
        backButton: "رجوع",
        languageToggle: "English",
        emptyListText: "لم تُسجل أي إنجاز بعد.",
        emptySummaryText: "لم تُسجل أي إنجاز بعد.",
        confirmClear: "هل تريد مسح جميع الإنجازات؟",
        warningEmpty: "اكتب إنجازاً صالحاً قبل الإضافة.",
        warningDuplicate: "هذا الإنجاز موجود بالفعل.",
        warningNoSummary: "أضف إنجازاً واحداً على الأقل.",
        warningNoSave: "لا توجد إنجازات للحفظ.",
        removeLabel: "حذف",
    },
    en: {
        headerTitle: "Log your achievement",
        headerDescription: "Save your daily wins quickly.",
        sectionTitle: "Add achievement",
        sectionSubtitle: "Write it and press Motivate.",
        inputPlaceholder: "Write achievement",
        warningDefault: "Please provide a valid achievement.",
        listTitle: "Achievements",
        motivateButton: "Motivate",
        clearAll: "Clear all",
        videoTitle: "Motivational video",
        videoNote: "After the video ends, your summary appears.",
        summaryTitle: "Today summary",
        summaryCountLabel: "Count",
        saveButton: "Save",
        backButton: "Back",
        languageToggle: "العربية",
        emptyListText: "No achievements yet.",
        emptySummaryText: "No achievements yet.",
        confirmClear: "Clear all achievements?",
        warningEmpty: "Write a valid achievement before adding.",
        warningDuplicate: "This achievement already exists.",
        warningNoSummary: "Add at least one achievement.",
        warningNoSave: "No achievements to save.",
        removeLabel: "Remove",
    },
};

function normalizeText(text) {
    return text.trim().replace(/\s+/g, " ").replace(/\u200E|\u200F/g, "");
}

function saveState() {
    localStorage.setItem("achievements", JSON.stringify(achievements));
}

function saveLanguage() {
    localStorage.setItem("motivationLang", currentLang);
}

function formatCount(count) {
    if (currentLang === "ar") {
        if (count === 0) return "0 إنجاز";
        if (count === 1) return "1 إنجاز";
        if (count === 2) return "2 إنجازان";
        return `${count} إنجازات`;
    }
    return count === 1 ? "1 achievement" : `${count} achievements`;
}

function formatDate(date) {
    const options = { year: "numeric", month: "long", day: "numeric" };
    const locale = currentLang === "ar" ? "ar-EG" : "en-US";
    return new Intl.DateTimeFormat(locale, options).format(date);
}

function showWarning(message) {
    warning.textContent = message;
    warning.classList.remove("hidden");
    setTimeout(() => warning.classList.add("hidden"), 2800);
}

function updateLanguageText() {
    const t = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.body.dir = currentLang === "ar" ? "rtl" : "ltr";

    headerTitle.textContent = t.headerTitle;
    headerDescription.textContent = t.headerDescription;
    sectionTitle.textContent = t.sectionTitle;
    sectionSubtitle.textContent = t.sectionSubtitle;
    inputAchievement.placeholder = t.inputPlaceholder;
    inputAchievement.style.direction = currentLang === "ar" ? "rtl" : "ltr";
    inputAchievement.style.textAlign = currentLang === "ar" ? "right" : "left";
    warningText.textContent = t.warningDefault;
    listTitle.textContent = t.listTitle;
    document.getElementById("btnMotivate").textContent = t.motivateButton;
    clearAllBtn.textContent = t.clearAll;
    videoTitle.textContent = t.videoTitle;
    videoNote.textContent = t.videoNote;
    summaryTitle.textContent = t.summaryTitle;
    summaryDate.textContent = formatDate(todayDate);
    summaryCountLabel.textContent = t.summaryCountLabel;
    document.getElementById("btnBack2").textContent = t.backButton;
    saveImageBtn.textContent = t.saveButton;
    languageToggle.textContent = t.languageToggle;
    renderLists();
}

function renderLists() {
    const t = translations[currentLang];
    counterLabel.textContent = formatCount(achievements.length);
    summaryCount.textContent = formatCount(achievements.length);

    if (achievements.length === 0) {
        injazList.innerHTML = `<li class="rounded-3xl border border-slate-700/60 bg-slate-950/80 p-4 text-slate-400">${t.emptyListText}</li>`;
        summaryList.innerHTML = `<li class="rounded-3xl border border-slate-700/60 bg-slate-950/80 p-4 text-slate-400">${t.emptySummaryText}</li>`;
        return;
    }

    injazList.innerHTML = achievements
        .map(
            (item, index) => `
                <li class="flex items-center justify-between rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-start text-lg shadow-sm shadow-slate-950/10">
                    <span>${item}</span>
                    <button type="button" class="remove-action text-sm" data-index="${index}">${t.removeLabel}</button>
                </li>
            `
        )
        .join("");

    summaryList.innerHTML = achievements
        .map((item) => `<li class="rounded-3xl border border-slate-700/60 bg-slate-950/80 p-4">${item}</li>`)
        .join("");
}

function randomMsg() {
    const messages = {
        ar: [
            "استمر، كل إنجاز صغير يصل بك إلى بُعد أكبر.",
            "خطوة واحدة يومياً تصنع فارقاً.",
            "أنت تبني نجاحك بتسجيل إنجازاتك.",
        ],
        en: [
            "Keep going, small wins lead to bigger progress.",
            "One step a day makes a real difference.",
            "You build success by tracking your wins.",
        ],
    };
    const items = messages[currentLang] || messages.ar;
    const index = Math.floor(Math.random() * items.length);
    if (msgForu) msgForu.textContent = items[index];
}

function addInjaz() {
    const value = normalizeText(valTex.value);
    const t = translations[currentLang];

    if (!value) {
        showWarning(t.warningEmpty);
        valTex.focus();
        return;
    }

    if (achievements.some((item) => item.toLowerCase() === value.toLowerCase())) {
        showWarning(t.warningDuplicate);
        valTex.focus();
        return;
    }

    achievements.push(value);
    saveState();
    renderLists();
    valTex.value = "";
    valTex.focus();
}

function showVideo() {
    const t = translations[currentLang];
    if (achievements.length === 0) {
        showWarning(t.warningNoSummary);
        return;
    }

    randomMsg();
    summarySection.classList.add("hidden");
    videoSection.classList.remove("hidden");
    document.body.classList.add("modal-open");
    motivationVideo.currentTime = 0;
    motivationVideo.play().catch(() => {
        motivationVideo.muted = true;
        motivationVideo.play();
    });
}

motivationVideo.addEventListener("ended", () => {
    videoSection.classList.add("hidden");
    document.body.classList.remove("modal-open");
    summarySection.classList.remove("hidden");
    summarySection.scrollIntoView({ behavior: "smooth", block: "center" });
});

if (closeVideo) {
    closeVideo.addEventListener("click", () => {
        videoSection.classList.add("hidden");
        document.body.classList.remove("modal-open");
        motivationVideo.pause();
    });
}

function clearAll() {
    const t = translations[currentLang];
    if (achievements.length === 0) {
        showWarning(t.warningNoSummary);
        return;
    }

    if (confirm(t.confirmClear)) {
        achievements = [];
        saveState();
        renderLists();
        summarySection.classList.add("hidden");
        videoSection.classList.add("hidden");
    }
}

function removeAchievement(index) {
    achievements.splice(index, 1);
    saveState();
    renderLists();
    if (achievements.length === 0) {
        summarySection.classList.add("hidden");
        videoSection.classList.add("hidden");
    }
}

function downloadSummary() {
    const t = translations[currentLang];
    if (achievements.length === 0) {
        showWarning(t.warningNoSave);
        return;
    }
    const captureElement = document.getElementById("captureCard");
    const originalScrollX = window.scrollX;
    const originalScrollY = window.scrollY;
    window.scrollTo(0, 0);
    html2canvas(captureElement, {
        backgroundColor: "#020617",
        scale: 4,
        useCORS: true,
        scrollX: -window.scrollX,
        scrollY: -window.scrollY,
        ignoreElements: (element) => element.classList.contains("no-capture"),
    })
        .then((canvas) => {
            const link = document.createElement("a");
            link.href = canvas.toDataURL("image/png");
            link.download = "motivation-summary.png";
            link.click();
        })
        .finally(() => {
            window.scrollTo(originalScrollX, originalScrollY);
        });
}

function toggleLanguage() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    saveLanguage();
    updateLanguageText();
}

function init() {
    if (!translations[currentLang]) currentLang = "ar";
    updateLanguageText();
    renderLists();
    if (achievements.length === 0) {
        summarySection.classList.add("hidden");
        videoSection.classList.add("hidden");
    }
}

injazList.addEventListener("click", (event) => {
    if (event.target.matches(".remove-action")) {
        removeAchievement(Number(event.target.dataset.index));
    }
});

valTex.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        addInjaz();
    }
});

if (motivateButton) motivateButton.addEventListener("click", showVideo);
clearAllBtn.addEventListener("click", clearAll);
backButton.addEventListener("click", () => {
    summarySection.classList.add("hidden");
    videoSection.classList.add("hidden");
    motivationVideo.pause();
});

saveImageBtn.addEventListener("click", downloadSummary);
languageToggle.addEventListener("click", toggleLanguage);

window.onload = init;
