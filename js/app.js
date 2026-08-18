// ============================================================
// Smash the Trash - app logic
// ============================================================

import { MAP_CENTER, MAP_ZOOM } from "./config.js";
import {
  isConfigured,
  fetchSpots,
  createSpot,
  markDone,
  uploadPhoto,
} from "./api.js";
import {
  t,
  applyTranslations,
  wireLangToggle,
  formatDate,
} from "./i18n.js";

let map;
let spots = [];
let markers = new Map(); // spot id -> leaflet marker
let activeFilter = "all";
let pendingKind = null; // 'trash' | 'project' while the picker is open

const el = (id) => document.getElementById(id);

// ------------------------------------------------------------
// Boot
// ------------------------------------------------------------

function init() {
  applyTranslations();
  applyInitialFilter();
  initMap();
  wireUI();

  if (!isConfigured) {
    el("setupWarning").hidden = false;
    return;
  }
  loadSpots();
}

/** Lets the home page deep-link straight into a filter, e.g. map/?filter=project */
function applyInitialFilter() {
  const wanted = new URLSearchParams(location.search).get("filter");
  const chip = wanted && document.querySelector(`.chip[data-filter="${CSS.escape(wanted)}"]`);
  if (!chip) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  activeFilter = wanted;
}

function initMap() {
  map = L.map("map", { zoomControl: false }).setView(MAP_CENTER, MAP_ZOOM);
  L.control.zoom({ position: "bottomleft" }).addTo(map);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
}

// ------------------------------------------------------------
// Data
// ------------------------------------------------------------

async function loadSpots() {
  try {
    spots = await fetchSpots();
    renderMarkers();
    renderStats();
  } catch (err) {
    console.error(err);
    toast(t("errorLoad"));
  }
}

function visible(spot) {
  if (activeFilter === "all") return true;
  if (activeFilter === "project") return spot.kind === "project";
  if (activeFilter === "open") return spot.kind === "trash" && spot.status === "open";
  if (activeFilter === "done") return spot.kind === "trash" && spot.status === "done";
  return true;
}

function pinClass(spot) {
  if (spot.kind === "project") return "pin pin-project";
  return spot.status === "done" ? "pin pin-done" : "pin pin-open";
}

function renderMarkers() {
  markers.forEach((m) => map.removeLayer(m));
  markers.clear();

  spots.filter(visible).forEach((spot) => {
    const icon = L.divIcon({
      className: "",
      html: `<div class="${pinClass(spot)}"></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 26],
    });
    const marker = L.marker([spot.lat, spot.lng], { icon }).addTo(map);
    marker.on("click", () => openDetail(spot.id));
    markers.set(spot.id, marker);
  });
}

function renderStats() {
  const trash = spots.filter((s) => s.kind === "trash");
  const done = trash.filter((s) => s.status === "done").length;
  el("stats").innerHTML =
    `<b>${spots.length}</b> ${t("statSpots")}<br><b>${done}</b> ${t("statCleaned")}`;
}

// ------------------------------------------------------------
// UI wiring
// ------------------------------------------------------------

function wireUI() {
  wireLangToggle(el("langToggle"), () => {
    renderStats();
    closeSheet();
  });

  el("filterbar").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderMarkers();
  });

  el("addTrashBtn").addEventListener("click", () => openPicker("trash"));
  el("addProjectBtn").addEventListener("click", () => openPicker("project"));
  el("pickerCancel").addEventListener("click", closePicker);
  el("pickerConfirm").addEventListener("click", confirmPicker);

  el("locateBtn").addEventListener("click", locateMe);
  el("sheetClose").addEventListener("click", closeSheet);
  el("sheetBackdrop").addEventListener("click", closeSheet);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!el("picker").hidden) closePicker();
    else closeSheet();
  });
}

function locateMe() {
  if (!navigator.geolocation) return toast(t("locateFailed"));
  navigator.geolocation.getCurrentPosition(
    (pos) => map.setView([pos.coords.latitude, pos.coords.longitude], 17),
    () => toast(t("locateFailed")),
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

// ------------------------------------------------------------
// Location picker
// ------------------------------------------------------------

function openPicker(kind) {
  pendingKind = kind;
  document.documentElement.style.setProperty(
    "--pin-color",
    kind === "project" ? "#2f5d8c" : "#c0392b"
  );
  el("picker").hidden = false;
  document.querySelector(".fab-group").style.display = "none";
}

function closePicker() {
  pendingKind = null;
  el("picker").hidden = true;
  document.querySelector(".fab-group").style.display = "";
}

function confirmPicker() {
  const center = map.getCenter();
  const kind = pendingKind;
  closePicker();
  openForm(kind, center.lat, center.lng);
}

// ------------------------------------------------------------
// Sheet: add form
// ------------------------------------------------------------

function openSheet(html) {
  el("sheetBody").innerHTML = html;
  el("sheet").hidden = false;
  el("sheetBackdrop").hidden = false;
  applyTranslations(el("sheetBody"));
}

function closeSheet() {
  el("sheet").hidden = true;
  el("sheetBackdrop").hidden = true;
  el("sheetBody").innerHTML = "";
}

function openForm(kind, lat, lng) {
  const isProject = kind === "project";

  openSheet(`
    <p class="sheet-kind ${isProject ? "kind-project" : "kind-trash"}"
       data-i18n="${isProject ? "kindProject" : "kindTrash"}"></p>
    <h2 data-i18n="${isProject ? "addProject" : "addTrash"}"></h2>

    <form id="spotForm" style="margin-top:16px">
      ${
        isProject
          ? `<div class="field">
               <label data-i18n="title"></label>
               <input type="text" id="fTitle" data-i18n-ph="titlePlaceholderProject" required>
             </div>`
          : ""
      }

      <div class="field">
        <label data-i18n="description"></label>
        <textarea id="fDesc" data-i18n-ph="${
          isProject ? "descPlaceholderProject" : "descPlaceholderTrash"
        }" required></textarea>
      </div>

      ${
        isProject
          ? `<div class="field">
               <label data-i18n="helpNeeded"></label>
               <textarea id="fHelp" data-i18n-ph="helpPlaceholder"></textarea>
             </div>`
          : ""
      }

      <div class="field">
        <label data-i18n="${isProject ? "photo" : "photoBefore"}"></label>
        <div class="photo-input">
          <div class="photo-drop" id="fPhotoDrop">
            <span data-i18n="photo"></span>
          </div>
          <input type="file" id="fPhoto" accept="image/*" capture="environment">
        </div>
      </div>

      <div class="field">
        <label data-i18n="yourName"></label>
        <input type="text" id="fName" maxlength="60">
      </div>

      ${
        isProject
          ? `<div class="field">
               <label data-i18n="contact"></label>
               <input type="text" id="fContact" data-i18n-ph="contactPlaceholder" maxlength="120">
             </div>`
          : ""
      }

      <p class="error-text" id="fError" hidden></p>

      <div class="form-actions">
        <button type="button" class="btn ghost" id="fCancel" data-i18n="cancel"></button>
        <button type="submit" class="btn primary" id="fSubmit" data-i18n="save"></button>
      </div>
    </form>
  `);

  let photoFile = null;

  el("fPhoto").addEventListener("change", (e) => {
    photoFile = e.target.files[0] || null;
    if (!photoFile) return;
    const drop = el("fPhotoDrop");
    drop.classList.add("has-file");
    drop.innerHTML = `<img alt="">`;
    drop.querySelector("img").src = URL.createObjectURL(photoFile);
  });

  el("fCancel").addEventListener("click", closeSheet);

  el("spotForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = el("fError");
    err.hidden = true;

    const desc = el("fDesc").value.trim();
    if (!desc) {
      err.textContent = t("descRequired");
      err.hidden = false;
      return;
    }
    if (!isProject && !photoFile) {
      err.textContent = t("photoRequired");
      err.hidden = false;
      return;
    }

    const submit = el("fSubmit");
    submit.disabled = true;

    try {
      let photoUrl = null;
      if (photoFile) {
        submit.textContent = t("uploading");
        photoUrl = await uploadPhoto(photoFile);
      }
      submit.textContent = t("saving");

      const payload = {
        kind,
        lat,
        lng,
        description: desc,
        photo_before: photoUrl,
        author_name: el("fName").value.trim() || null,
        title: isProject ? el("fTitle").value.trim() : null,
        contact: isProject ? el("fContact").value.trim() || null : null,
      };
      if (isProject && el("fHelp").value.trim()) {
        payload.description = `${desc}\n\n${t("helpNeeded")} ${el("fHelp").value.trim()}`;
      }

      const created = await createSpot(payload);
      spots.unshift(created);
      renderMarkers();
      renderStats();
      closeSheet();
      map.setView([lat, lng], Math.max(map.getZoom(), 16));
      toast(t("saved"));
    } catch (error) {
      console.error(error);
      err.textContent = t("errorGeneric");
      err.hidden = false;
      submit.disabled = false;
      submit.textContent = t("save");
    }
  });
}

// ------------------------------------------------------------
// Sheet: detail view
// ------------------------------------------------------------

function openDetail(id) {
  const spot = spots.find((s) => s.id === id);
  if (!spot) return;

  const isProject = spot.kind === "project";
  const isDone = spot.status === "done";

  const photos = [];
  if (spot.photo_before) {
    photos.push(`
      <div class="detail-photo">
        <span>${isProject ? t("photo") : t("before")}</span>
        <img src="${escapeAttr(spot.photo_before)}" alt="" loading="lazy">
      </div>`);
  }
  if (spot.photo_after) {
    photos.push(`
      <div class="detail-photo">
        <span>${t("after")}</span>
        <img src="${escapeAttr(spot.photo_after)}" alt="" loading="lazy">
      </div>`);
  }

  openSheet(`
    <p class="sheet-kind ${isProject ? "kind-project" : isDone ? "kind-done" : "kind-trash"}">
      ${isProject ? t("kindProject") : t("kindTrash")}
    </p>
    ${spot.title ? `<h2>${escapeHtml(spot.title)}</h2>` : ""}
    ${
      !isProject
        ? `<p style="margin:6px 0 14px">
             <span class="badge ${isDone ? "badge-done" : "badge-open"}">
               ${isDone ? t("statusDone") : t("statusOpen")}
             </span>
           </p>`
        : ""
    }

    ${photos.length ? `<div class="detail-photos">${photos.join("")}</div>` : ""}

    <p class="detail-desc">${escapeHtml(spot.description)}</p>

    <div class="detail-meta">
      <div><b>${t("reportedOn")}:</b> ${formatDate(spot.created_at)}${
        spot.author_name ? ` &middot; ${escapeHtml(spot.author_name)}` : ""
      }</div>
      ${
        spot.resolved_at
          ? `<div><b>${t("cleanedOn")}:</b> ${formatDate(spot.resolved_at)}</div>`
          : ""
      }
      ${
        isProject
          ? `<div><b>${t("contact")}:</b> ${
              spot.contact ? escapeHtml(spot.contact) : t("noContact")
            }</div>`
          : ""
      }
    </div>

    ${
      !isProject && !isDone
        ? `<div id="doneBlock" style="margin-top:18px">
             <button class="btn green" style="width:100%" id="doneBtn">${t("markDone")}</button>
           </div>`
        : ""
    }
  `);

  const doneBtn = el("doneBtn");
  if (doneBtn) doneBtn.addEventListener("click", () => renderDoneForm(spot));
}

function renderDoneForm(spot) {
  const block = el("doneBlock");
  block.innerHTML = `
    <p style="font-size:14px;color:var(--ink-soft);margin:0 0 10px">${t("confirmDone")}</p>
    <div class="field">
      <label>${t("photoAfter")}</label>
      <div class="photo-input">
        <div class="photo-drop" id="dPhotoDrop"><span>${t("photo")}</span></div>
        <input type="file" id="dPhoto" accept="image/*" capture="environment">
      </div>
    </div>
    <p class="error-text" id="dError" hidden></p>
    <button class="btn green" style="width:100%" id="dSubmit" disabled>${t("markDone")}</button>
  `;

  let file = null;

  el("dPhoto").addEventListener("change", (e) => {
    file = e.target.files[0] || null;
    if (!file) return;
    const drop = el("dPhotoDrop");
    drop.classList.add("has-file");
    drop.innerHTML = `<img alt="">`;
    drop.querySelector("img").src = URL.createObjectURL(file);
    el("dSubmit").disabled = false;
  });

  el("dSubmit").addEventListener("click", async () => {
    if (!file) return;
    const btn = el("dSubmit");
    const err = el("dError");
    err.hidden = true;
    btn.disabled = true;

    try {
      btn.textContent = t("uploading");
      const url = await uploadPhoto(file);
      btn.textContent = t("saving");
      const updated = await markDone(spot.id, url);

      const idx = spots.findIndex((s) => s.id === spot.id);
      if (idx > -1 && updated) spots[idx] = updated;

      renderMarkers();
      renderStats();
      closeSheet();
      toast(t("saved"));
    } catch (error) {
      console.error(error);
      err.textContent = t("errorGeneric");
      err.hidden = false;
      btn.disabled = false;
      btn.textContent = t("markDone");
    }
  });
}

// ------------------------------------------------------------
// Helpers
// ------------------------------------------------------------

let toastTimer = null;
function toast(msg) {
  const box = el("toast");
  box.textContent = msg;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (box.hidden = true), 3200);
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", init);
