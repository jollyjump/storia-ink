// ============================================================
// Interface strings for the whole site. English + Bulgarian.
//
// The Bulgarian was written carefully but NOT by a native speaker.
// Have someone in Sofia read the `bg` block before going public.
// It is plain text, no coding knowledge needed.
// ============================================================

export const STRINGS = {
  en: {
    langName: "EN",

    // ---- site / home ----
    siteTagline: "Stories, thoughts and visions",
    heroEyebrow: "Sofia",
    // DRAFT - Steffen has to approve or rewrite this. It is his voice, not ours.
    heroTitle: "Small things, done together, change a city.",
    heroLede:
      "I want to strengthen what happens between people, and help each person trust their own responsibility.\n\nNot as an idea. As something you can point at.",
    heroSignature: "Steffen, Sofia",
    sectionsHeading: "What lives here",
    cardMapTitle: "Smash the Trash",
    cardMapDesc:
      "A living map of the city. Mark a spot that needs cleaning, show it cleaned, and let the before-and-after speak for itself.",
    cardProjectsTitle: "Projects looking for hands",
    cardProjectsDesc:
      "A bench, a tree pit, a wall. Post what you want to build and what help you need.",
    cardImpactTitle: "What came of it",
    cardImpactDesc:
      "Numbers and pictures instead of promises. Opens once there is something real to show.",
    soon: "Soon",
    storiesHeading: "Stories",
    storiesEmpty: "The first story is not written yet.",
    openMap: "Open the map",
    footerNote: "Built in Sofia. Anyone can join.",

    // ---- map ----
    tagline: "Together we make Sofia cleaner and better",
    addTrash: "Report a spot",
    addProject: "Propose a project",
    filterAll: "All",
    filterOpen: "Needs cleaning",
    filterDone: "Cleaned",
    filterProject: "Projects",
    pickHint: "Move the map so the pin sits on the right place, then continue.",
    continue: "Continue",
    cancel: "Cancel",
    save: "Save",
    title: "Title",
    titlePlaceholderProject: "e.g. New bench at the playground",
    description: "Description",
    descPlaceholderTrash: "What is lying there? How much?",
    descPlaceholderProject: "What do you want to build or improve?",
    helpNeeded: "What help do you need?",
    helpPlaceholder: "e.g. two people, a drill, some wood",
    photo: "Photo",
    photoBefore: "Photo (before)",
    photoAfter: "Photo (after cleaning)",
    photoRequired: "A photo is required.",
    yourName: "Your name (optional)",
    contact: "Contact (optional)",
    contactPlaceholder: "Phone, email or @handle",
    markDone: "Mark as cleaned",
    reportedOn: "Reported",
    cleanedOn: "Cleaned",
    statusOpen: "Needs cleaning",
    statusDone: "Cleaned",
    kindTrash: "Trash spot",
    kindProject: "Project",
    uploading: "Uploading photo...",
    saving: "Saving...",
    saved: "Saved. Thank you.",
    errorGeneric: "Something went wrong. Please try again.",
    errorConfig:
      "Not connected to the database yet. Add your Supabase URL and anon key in js/config.js.",
    errorLoad: "Could not load the map data.",
    descRequired: "Please write a short description.",
    statSpots: "spots",
    statCleaned: "cleaned",
    locateMe: "My location",
    locateFailed: "Could not find your location.",
    close: "Close",
    before: "Before",
    after: "After",
    noContact: "no contact given",
    confirmDone: "Add an 'after' photo to mark this spot as cleaned.",
  },

  bg: {
    langName: "БГ",

    // ---- site / home ----
    siteTagline: "Истории, мисли и визии",
    heroEyebrow: "София",
    heroTitle: "Малки неща, направени заедно, променят един град.",
    heroLede:
      "Искам да укрепя това, което се случва между хората, и да помогна на всеки да повярва в собствената си отговорност.\n\nНе като идея. А като нещо, което можеш да посочиш.",
    heroSignature: "Стефен, София",
    sectionsHeading: "Какво има тук",
    cardMapTitle: "Smash the Trash",
    cardMapDesc:
      "Жива карта на града. Отбележи замърсено място, покажи го почистено и остави снимките преди и след да говорят.",
    cardProjectsTitle: "Проекти, които търсят ръце",
    cardProjectsDesc:
      "Пейка, дърво, стена. Публикувай какво искаш да направиш и каква помощ ти трябва.",
    cardImpactTitle: "Какво излезе от това",
    cardImpactDesc:
      "Числа и снимки вместо обещания. Отваря се, когато има какво реално да се покаже.",
    soon: "Скоро",
    storiesHeading: "Истории",
    storiesEmpty: "Първата история още не е написана.",
    openMap: "Отвори картата",
    footerNote: "Създадено в София. Всеки може да се включи.",

    // ---- map ----
    tagline: "Заедно правим София по-чиста и по-добра",
    addTrash: "Докладвай място",
    addProject: "Предложи проект",
    filterAll: "Всички",
    filterOpen: "За почистване",
    filterDone: "Почистени",
    filterProject: "Проекти",
    pickHint: "Премести картата, така че маркерът да е на точното място.",
    continue: "Напред",
    cancel: "Отказ",
    save: "Запази",
    title: "Заглавие",
    titlePlaceholderProject: "напр. Нова пейка на детската площадка",
    description: "Описание",
    descPlaceholderTrash: "Какво има там? Колко много?",
    descPlaceholderProject: "Какво искаш да построиш или подобриш?",
    helpNeeded: "Каква помощ ти трябва?",
    helpPlaceholder: "напр. двама души, бормашина, малко дървен материал",
    photo: "Снимка",
    photoBefore: "Снимка (преди)",
    photoAfter: "Снимка (след почистване)",
    photoRequired: "Необходима е снимка.",
    yourName: "Твоето име (по желание)",
    contact: "Контакт (по желание)",
    contactPlaceholder: "Телефон, имейл или @профил",
    markDone: "Отбележи като почистено",
    reportedOn: "Докладвано",
    cleanedOn: "Почистено",
    statusOpen: "За почистване",
    statusDone: "Почистено",
    kindTrash: "Замърсено място",
    kindProject: "Проект",
    uploading: "Качване на снимка...",
    saving: "Записване...",
    saved: "Записано. Благодарим ти.",
    errorGeneric: "Нещо се обърка. Опитай отново.",
    errorConfig:
      "Няма връзка с базата данни. Добави Supabase URL и anon key в js/config.js.",
    errorLoad: "Данните не можаха да се заредят.",
    descRequired: "Моля, напиши кратко описание.",
    statSpots: "места",
    statCleaned: "почистени",
    locateMe: "Моето местоположение",
    locateFailed: "Местоположението не беше открито.",
    close: "Затвори",
    before: "Преди",
    after: "След",
    noContact: "без посочен контакт",
    confirmDone: "Добави снимка след почистването, за да отбележиш мястото.",
  },
};

const LANG_KEY = "storia_lang";

export function getLang() {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved && STRINGS[saved]) return saved;
  return navigator.language && navigator.language.startsWith("bg") ? "bg" : "en";
}

export function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
}

export function otherLang() {
  return getLang() === "bg" ? "en" : "bg";
}

export function t(key) {
  const lang = getLang();
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
}

/** Applies translations to elements carrying data-i18n / -ph / -title. */
export function applyTranslations(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  root.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  root.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const label = t(el.getAttribute("data-i18n-title"));
    el.setAttribute("title", label);
    el.setAttribute("aria-label", label);
  });
  document.documentElement.setAttribute("lang", getLang());
}

/** Wires a language toggle button. onSwitch runs after the language changed. */
export function wireLangToggle(button, onSwitch) {
  const paint = () => (button.textContent = STRINGS[otherLang()].langName);
  paint();
  button.addEventListener("click", () => {
    setLang(otherLang());
    applyTranslations();
    paint();
    if (onSwitch) onSwitch();
  });
}

export function formatDate(iso) {
  if (!iso) return "";
  const locale = getLang() === "bg" ? "bg-BG" : "en-GB";
  return new Date(iso).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
