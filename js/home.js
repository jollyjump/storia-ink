// ============================================================
// storia.ink - home page
// ============================================================

import { STORIES } from "./stories.js";
import {
  t,
  getLang,
  applyTranslations,
  wireLangToggle,
  formatDate,
} from "./i18n.js";

function renderStories() {
  const list = document.getElementById("storyList");
  const lang = getLang();

  const usable = STORIES.filter((s) => s[lang] && s[lang].title && s[lang].body).sort(
    (a, b) => (a.date < b.date ? 1 : -1)
  );

  if (usable.length === 0) {
    list.innerHTML = `<div class="stories-empty">${escapeHtml(t("storiesEmpty"))}</div>`;
    return;
  }

  list.innerHTML = usable
    .map(
      (s) => `
      <article class="story">
        <p class="story-date">${escapeHtml(formatDate(s.date))}</p>
        <h4>${escapeHtml(s[lang].title)}</h4>
        <p class="story-body">${escapeHtml(s[lang].body)}</p>
      </article>`
    )
    .join("");
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function init() {
  applyTranslations();
  wireLangToggle(document.getElementById("langToggle"), renderStories);
  renderStories();
}

document.addEventListener("DOMContentLoaded", init);
