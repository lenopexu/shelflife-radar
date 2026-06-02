const storageKey = "shelflife-radar-items-v1";
const settingsKey = "shelflife-radar-settings-v1";
const closedStates = new Set(["sold", "removed", "returned", "wasted"]);

const els = {
  heroDue: document.querySelector("#heroDue"),
  heroExpired: document.querySelector("#heroExpired"),
  productForm: document.querySelector("#productForm"),
  resetFormBtn: document.querySelector("#resetFormBtn"),
  photoInput: document.querySelector("#photoInput"),
  photoPreview: document.querySelector("#photoPreview"),
  photoEmpty: document.querySelector("#photoEmpty"),
  nameInput: document.querySelector("#nameInput"),
  categoryInput: document.querySelector("#categoryInput"),
  locationInput: document.querySelector("#locationInput"),
  quantityInput: document.querySelector("#quantityInput"),
  expiryInput: document.querySelector("#expiryInput"),
  remindInput: document.querySelector("#remindInput"),
  notesInput: document.querySelector("#notesInput"),
  saveProductBtn: document.querySelector("#saveProductBtn"),
  notifyBtn: document.querySelector("#notifyBtn"),
  okCount: document.querySelector("#okCount"),
  warnCount: document.querySelector("#warnCount"),
  expiredCount: document.querySelector("#expiredCount"),
  closedCount: document.querySelector("#closedCount"),
  alertList: document.querySelector("#alertList"),
  exportCsvBtn: document.querySelector("#exportCsvBtn"),
  exportJsonBtn: document.querySelector("#exportJsonBtn"),
  importJsonInput: document.querySelector("#importJsonInput"),
  searchInput: document.querySelector("#searchInput"),
  stateFilter: document.querySelector("#stateFilter"),
  sortSelect: document.querySelector("#sortSelect"),
  inventoryList: document.querySelector("#inventoryList"),
  toast: document.querySelector("#toast")
};

let items = loadItems();
let editingId = "";
let currentPhoto = "";

function uid() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    els.toast.hidden = true;
  }, 3600);
}

function loadItems() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

function saveSettings() {
  localStorage.setItem(settingsKey, JSON.stringify({
    remindDays: els.remindInput.value,
    location: els.locationInput.value,
    category: els.categoryInput.value
  }));
}

function loadSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(settingsKey) || "{}");
    if (settings.remindDays) els.remindInput.value = settings.remindDays;
    if (settings.location) els.locationInput.value = settings.location;
    if (settings.category) els.categoryInput.value = settings.category;
  } catch {
    // Ignore malformed settings.
  }
}

function dateOnly(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function daysUntil(dateText) {
  const target = new Date(`${dateText}T00:00:00`);
  return Math.ceil((target - dateOnly()) / 86400000);
}

function formatDate(dateText) {
  if (!dateText) return "-";
  const date = new Date(`${dateText}T00:00:00`);
  return Number.isNaN(date.getTime()) ? dateText : date.toLocaleDateString("zh-CN");
}

function itemState(item) {
  if (closedStates.has(item.state)) return "closed";
  const days = daysUntil(item.expiryDate);
  if (days < 0) return "expired";
  if (days <= Number(item.remindDays || 7)) return "warning";
  return "ok";
}

function stateLabel(item) {
  const map = {
    ok: "正常",
    warning: "临期",
    expired: "已过期",
    closed: "已处理",
    discounted: "已打折",
    sold: "已售出",
    removed: "已下架",
    returned: "已退货",
    wasted: "已报损"
  };
  if (item.state === "discounted") return map.discounted;
  return map[itemState(item)] || "待处理";
}

function statusText(item) {
  if (closedStates.has(item.state)) return stateLabel(item);
  const days = daysUntil(item.expiryDate);
  if (days < 0) return `已过期 ${Math.abs(days)} 天`;
  if (days === 0) return "今天到期";
  return `还有 ${days} 天到期`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function compressImage(file) {
  const src = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("图片读取失败"));
      image.src = src;
    });

    const maxSide = 1280;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(src);
  }
}

function setPhoto(dataUrl) {
  currentPhoto = dataUrl;
  els.photoPreview.src = dataUrl || "";
  els.photoPreview.hidden = !dataUrl;
  els.photoEmpty.hidden = Boolean(dataUrl);
}

function resetForm(keepDefaults = true) {
  editingId = "";
  els.productForm.reset();
  if (keepDefaults) loadSettings();
  els.quantityInput.value = "1";
  els.saveProductBtn.textContent = "保存商品";
  setPhoto("");
}

function readForm() {
  return {
    name: els.nameInput.value.trim(),
    category: els.categoryInput.value.trim() || "未分类",
    location: els.locationInput.value.trim(),
    quantity: Math.max(1, Number(els.quantityInput.value || 1)),
    expiryDate: els.expiryInput.value,
    remindDays: Number(els.remindInput.value || 7),
    notes: els.notesInput.value.trim(),
    photo: currentPhoto
  };
}

function upsertItem(event) {
  event.preventDefault();
  const form = readForm();

  if (!form.name || !form.location || !form.expiryDate) {
    showToast("商品名、货架位置和到期日必须填写。");
    return;
  }

  saveSettings();
  const now = new Date().toISOString();

  if (editingId) {
    items = items.map((item) => item.id === editingId ? { ...item, ...form, updatedAt: now } : item);
    showToast("商品记录已更新。");
  } else {
    items.unshift({
      id: uid(),
      ...form,
      state: "active",
      createdAt: now,
      updatedAt: now,
      history: [{ at: now, action: "created", label: "创建记录" }]
    });
    showToast("商品已加入临期台账。");
  }

  saveItems();
  resetForm();
  render();
}

function editItem(id) {
  const item = items.find((entry) => entry.id === id);
  if (!item) return;
  editingId = id;
  els.nameInput.value = item.name || "";
  els.categoryInput.value = item.category || "";
  els.locationInput.value = item.location || "";
  els.quantityInput.value = item.quantity || 1;
  els.expiryInput.value = item.expiryDate || "";
  els.remindInput.value = String(item.remindDays || 7);
  els.notesInput.value = item.notes || "";
  els.saveProductBtn.textContent = "更新商品";
  setPhoto(item.photo || "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setState(id, state, label) {
  const now = new Date().toISOString();
  items = items.map((item) => {
    if (item.id !== id) return item;
    return {
      ...item,
      state,
      updatedAt: now,
      handledAt: closedStates.has(state) ? now : item.handledAt,
      history: [...(item.history || []), { at: now, action: state, label }]
    };
  });
  saveItems();
  render();
  showToast(label);
}

function deleteItem(id) {
  if (!confirm("确定删除这条商品记录吗？")) return;
  items = items.filter((item) => item.id !== id);
  saveItems();
  render();
}

function counts() {
  return items.reduce((acc, item) => {
    const state = itemState(item);
    acc[state] += 1;
    if (!closedStates.has(item.state) && (state === "warning" || state === "expired")) acc.due += 1;
    return acc;
  }, { ok: 0, warning: 0, expired: 0, closed: 0, due: 0 });
}

function renderStats() {
  const data = counts();
  els.heroDue.textContent = data.due;
  els.heroExpired.textContent = data.expired;
  els.okCount.textContent = data.ok;
  els.warnCount.textContent = data.warning;
  els.expiredCount.textContent = data.expired;
  els.closedCount.textContent = data.closed;
}

function dueItems() {
  return items
    .filter((item) => !closedStates.has(item.state))
    .filter((item) => {
      const state = itemState(item);
      return state === "warning" || state === "expired";
    })
    .sort((a, b) => daysUntil(a.expiryDate) - daysUntil(b.expiryDate));
}

function renderAlerts() {
  const due = dueItems().slice(0, 8);
  if (!due.length) {
    els.alertList.innerHTML = '<p class="empty-text">暂无需要提醒的商品。</p>';
    return;
  }

  els.alertList.innerHTML = due.map((item) => `
    <article class="alert-item ${itemState(item)}">
      <div>
        <strong>${escapeHtml(item.name)}</strong>
        <p>${escapeHtml(item.location)} · ${formatDate(item.expiryDate)} · ${statusText(item)}</p>
      </div>
      <button class="tiny" data-action="discounted" data-id="${item.id}">打折</button>
    </article>
  `).join("");
}

function filteredItems() {
  const keyword = els.searchInput.value.trim().toLowerCase();
  const stateFilter = els.stateFilter.value;
  const sort = els.sortSelect.value;

  let data = items.filter((item) => {
    const haystack = `${item.name} ${item.category} ${item.location} ${item.notes}`.toLowerCase();
    if (keyword && !haystack.includes(keyword)) return false;
    const state = itemState(item);
    if (stateFilter === "all") return true;
    if (stateFilter === "active") return !closedStates.has(item.state);
    if (stateFilter === "closed") return state === "closed";
    return state === stateFilter;
  });

  data = [...data].sort((a, b) => {
    if (sort === "createdDesc") return String(b.createdAt).localeCompare(String(a.createdAt));
    if (sort === "locationAsc") return String(a.location).localeCompare(String(b.location), "zh-CN");
    return daysUntil(a.expiryDate) - daysUntil(b.expiryDate);
  });

  return data;
}

function renderInventory() {
  const data = filteredItems();

  if (!data.length) {
    els.inventoryList.innerHTML = '<p class="empty-text inventory-empty">暂无商品记录。先拍照录入一个临期商品。</p>';
    return;
  }

  els.inventoryList.innerHTML = data.map((item) => {
    const state = itemState(item);
    const photo = item.photo ? `<img class="product-photo" src="${item.photo}" alt="${escapeHtml(item.name)}" />` : '<div class="product-photo placeholder">无图</div>';
    return `
      <article class="product-card ${state}">
        ${photo}
        <div class="product-main">
          <div class="product-head">
            <div>
              <span class="badge ${state}">${stateLabel(item)}</span>
              <h3>${escapeHtml(item.name)}</h3>
            </div>
            <strong class="days">${statusText(item)}</strong>
          </div>
          <div class="product-meta">
            <span>分类：${escapeHtml(item.category)}</span>
            <span>位置：${escapeHtml(item.location)}</span>
            <span>数量：${Number(item.quantity || 1)}</span>
            <span>到期：${formatDate(item.expiryDate)}</span>
          </div>
          ${item.notes ? `<p class="notes">${escapeHtml(item.notes)}</p>` : ""}
          <div class="button-row">
            <button class="tiny" data-action="edit" data-id="${item.id}">编辑</button>
            <button class="tiny" data-action="discounted" data-id="${item.id}">已打折</button>
            <button class="tiny" data-action="sold" data-id="${item.id}">已售出</button>
            <button class="tiny" data-action="removed" data-id="${item.id}">已下架</button>
            <button class="tiny" data-action="returned" data-id="${item.id}">已退货</button>
            <button class="tiny danger-btn" data-action="wasted" data-id="${item.id}">报损</button>
            <button class="tiny danger-btn" data-action="delete" data-id="${item.id}">删除</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function render() {
  renderStats();
  renderAlerts();
  renderInventory();
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function exportCsv() {
  const header = ["商品名", "分类", "货架位置", "数量", "到期日", "提醒天数", "状态", "备注", "创建时间", "处理时间"];
  const rows = items.map((item) => [
    item.name,
    item.category,
    item.location,
    item.quantity,
    item.expiryDate,
    item.remindDays,
    stateLabel(item),
    item.notes,
    item.createdAt,
    item.handledAt || ""
  ]);
  const csv = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  downloadFile(`shelflife-radar-${new Date().toISOString().slice(0, 10)}.csv`, `\ufeff${csv}`, "text/csv;charset=utf-8");
}

function exportJson() {
  downloadFile(
    `shelflife-radar-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), items }, null, 2),
    "application/json;charset=utf-8"
  );
}

async function importJson(file) {
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    const imported = Array.isArray(payload) ? payload : payload.items;
    if (!Array.isArray(imported)) throw new Error("JSON 中没有 items 数组。");
    items = imported;
    saveItems();
    render();
    showToast(`已导入 ${items.length} 条记录。`);
  } catch (error) {
    showToast(`导入失败：${String(error.message || error)}`);
  }
}

async function requestNotifications() {
  if (!("Notification" in window)) {
    showToast("当前浏览器不支持通知。");
    return;
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    showToast("通知权限没有开启。");
    return;
  }

  const due = dueItems();
  if (!due.length) {
    new Notification("ShelfLife Radar", { body: "当前没有临期或过期商品。" });
    return;
  }

  new Notification("ShelfLife Radar 临期提醒", {
    body: `有 ${due.length} 个商品需要处理，最急：${due[0].name}（${statusText(due[0])}）`
  });
}

function handleAction(target) {
  const button = target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;

  if (action === "edit") editItem(id);
  if (action === "delete") deleteItem(id);
  if (action === "discounted") setState(id, "discounted", "已标记为打折处理。");
  if (action === "sold") setState(id, "sold", "已标记为售出。");
  if (action === "removed") setState(id, "removed", "已标记为下架。");
  if (action === "returned") setState(id, "returned", "已标记为退货。");
  if (action === "wasted") setState(id, "wasted", "已标记为报损。");
}

els.productForm.addEventListener("submit", upsertItem);
els.resetFormBtn.addEventListener("click", () => resetForm());
els.photoInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    setPhoto(await compressImage(file));
  } catch (error) {
    showToast(String(error.message || error));
  }
});
els.notifyBtn.addEventListener("click", requestNotifications);
els.exportCsvBtn.addEventListener("click", exportCsv);
els.exportJsonBtn.addEventListener("click", exportJson);
els.importJsonInput.addEventListener("change", (event) => importJson(event.target.files?.[0]));
els.searchInput.addEventListener("input", renderInventory);
els.stateFilter.addEventListener("change", renderInventory);
els.sortSelect.addEventListener("change", renderInventory);
els.inventoryList.addEventListener("click", (event) => handleAction(event.target));
els.alertList.addEventListener("click", (event) => handleAction(event.target));

loadSettings();
render();
