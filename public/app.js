const storageKey = "shelflife-radar-items-v1";
const uiKey = "shelflife-radar-ui-v1";
const closedStates = new Set(["sold", "removed", "returned", "wasted"]);

const translations = {
  "zh-CN": {
    appTitle: "ShelfLife Radar",
    categories: ["饮料", "零食", "乳制品", "冷藏", "生鲜", "日用品"],
    reminderOptions: [
      { value: 3, label: "提前 3 天" },
      { value: 7, label: "提前 7 天" },
      { value: 15, label: "提前 15 天" },
      { value: 30, label: "提前 30 天" },
      { value: 60, label: "提前 60 天" }
    ],
    stateOptions: [
      { value: "all", label: "全部状态" },
      { value: "active", label: "待处理" },
      { value: "warning", label: "临期" },
      { value: "expired", label: "已过期" },
      { value: "closed", label: "已处理" }
    ],
    sortOptions: [
      { value: "expiryAsc", label: "按到期日升序" },
      { value: "createdDesc", label: "按录入时间倒序" },
      { value: "locationAsc", label: "按货架位置" }
    ],
    copy: {
      "hero.eyebrow": "小店临期管理工具",
      "hero.copy": "小超市和便利店的临期商品拍照记录与提醒系统。拍照、填日期、看提醒，减少人工逐个检查和过期损耗。",
      "hero.due": "需要处理",
      "hero.expired": "已过期",
      "toolbar.theme": "主题",
      "toolbar.language": "语言",
      "record.title": "拍照记录商品",
      "record.reset": "清空表单",
      "record.photoTitle": "点击拍照或上传商品图",
      "record.photoHint": "照片会压缩后保存在本机浏览器。",
      "record.save": "保存商品",
      "record.update": "更新商品",
      "record.footerHint": "第一版先把“拍照 + 填日期 + 提醒”这条流程做稳定。",
      "fields.name": "商品名",
      "fields.category": "分类",
      "fields.location": "货架位置",
      "fields.quantity": "数量",
      "fields.expiry": "保质期到期日",
      "fields.reminder": "提前提醒",
      "fields.notes": "备注",
      "radar.title": "临期看板",
      "radar.notify": "开启通知",
      "radar.normal": "正常商品",
      "radar.warning": "临期商品",
      "radar.expired": "已过期",
      "radar.handled": "已处理",
      "radar.empty": "暂无需要提醒的商品。",
      "inventory.title": "商品台账",
      "inventory.exportCsv": "导出 CSV",
      "inventory.exportJson": "导出 JSON",
      "inventory.importJson": "导入 JSON",
      "placeholders.name": "例：某品牌牛奶 250ml",
      "placeholders.category": "饮料 / 零食 / 乳制品",
      "placeholders.location": "例：饮料区 A1 / 冷柜 C2",
      "placeholders.notes": "例：同批次还有 6 瓶，在第二排内侧；准备 7 折处理。",
      "placeholders.search": "搜索商品名、分类、货架位置...",
      "card.noPhoto": "无图"
    },
    labels: {
      ok: "正常",
      warning: "临期",
      expired: "已过期",
      closed: "已处理",
      discounted: "已打折",
      sold: "已售出",
      removed: "已下架",
      returned: "已退货",
      wasted: "已报损",
      unknown: "待处理",
      category: "分类",
      location: "位置",
      quantity: "数量",
      expiry: "到期"
    },
    actions: {
      edit: "编辑",
      discounted: "已打折",
      sold: "已售出",
      removed: "已下架",
      returned: "已退货",
      wasted: "报损",
      delete: "删除"
    },
    messages: {
      photoReadError: "图片读取失败",
      requiredFields: "商品名、货架位置和到期日必须填写。",
      updated: "商品记录已更新。",
      created: "商品已加入临期台账。",
      deleteConfirm: "确定删除这条商品记录吗？",
      resetSaved: "界面设置已保存。",
      imported: (count) => `已导入 ${count} 条记录。`,
      importFailed: (msg) => `导入失败：${msg}`,
      unsupportedNotify: "当前浏览器不支持通知。",
      notifyDenied: "通知权限没有开启。",
      notifyEmpty: "当前没有临期或过期商品。",
      notifyBody: (count, name, text) => `有 ${count} 个商品需要处理，最急：${name}（${text}）`,
      setDiscounted: "已标记为打折处理。",
      setSold: "已标记为售出。",
      setRemoved: "已标记为下架。",
      setReturned: "已标记为退货。",
      setWasted: "已标记为报损。",
      invalidJson: "JSON 中没有 items 数组。"
    },
    statusText: {
      expired: (days) => `已过期 ${days} 天`,
      today: "今天到期",
      dueIn: (days) => `还有 ${days} 天到期`
    },
    csvHeaders: ["商品名", "分类", "货架位置", "数量", "到期日", "提醒天数", "状态", "备注", "创建时间", "处理时间"],
    files: {
      csv: "shelflife-radar",
      json: "shelflife-radar"
    }
  },
  en: {
    appTitle: "ShelfLife Radar",
    categories: ["Drinks", "Snacks", "Dairy", "Chilled", "Fresh", "Daily Goods"],
    reminderOptions: [
      { value: 3, label: "3 days before" },
      { value: 7, label: "7 days before" },
      { value: 15, label: "15 days before" },
      { value: 30, label: "30 days before" },
      { value: 60, label: "60 days before" }
    ],
    stateOptions: [
      { value: "all", label: "All states" },
      { value: "active", label: "Open items" },
      { value: "warning", label: "Near expiry" },
      { value: "expired", label: "Expired" },
      { value: "closed", label: "Handled" }
    ],
    sortOptions: [
      { value: "expiryAsc", label: "Sort by expiry date" },
      { value: "createdDesc", label: "Newest first" },
      { value: "locationAsc", label: "Sort by shelf location" }
    ],
    copy: {
      "hero.eyebrow": "Expiry Tracking For Small Shops",
      "hero.copy": "A local-first expiry reminder workflow for convenience stores and neighborhood groceries. Capture product photos, fill dates, and review what needs action before stock goes bad.",
      "hero.due": "Need action",
      "hero.expired": "Expired",
      "toolbar.theme": "Theme",
      "toolbar.language": "Language",
      "record.title": "Record products with photos",
      "record.reset": "Reset form",
      "record.photoTitle": "Take a photo or upload a product image",
      "record.photoHint": "Images are compressed and stored in this browser only.",
      "record.save": "Save product",
      "record.update": "Update product",
      "record.footerHint": "The first version focuses on one stable loop: photo + date + reminder.",
      "fields.name": "Product name",
      "fields.category": "Category",
      "fields.location": "Shelf location",
      "fields.quantity": "Quantity",
      "fields.expiry": "Expiry date",
      "fields.reminder": "Reminder window",
      "fields.notes": "Notes",
      "radar.title": "Expiry radar",
      "radar.notify": "Enable notifications",
      "radar.normal": "Healthy stock",
      "radar.warning": "Near expiry",
      "radar.expired": "Expired",
      "radar.handled": "Handled",
      "radar.empty": "No urgent products right now.",
      "inventory.title": "Inventory ledger",
      "inventory.exportCsv": "Export CSV",
      "inventory.exportJson": "Export JSON",
      "inventory.importJson": "Import JSON",
      "placeholders.name": "Example: Milk 250ml",
      "placeholders.category": "Drinks / Snacks / Dairy",
      "placeholders.location": "Example: Drinks A1 / Chiller C2",
      "placeholders.notes": "Example: 6 bottles left from the same batch; place on discount tomorrow.",
      "placeholders.search": "Search by name, category, or shelf location...",
      "card.noPhoto": "No photo"
    },
    labels: {
      ok: "Normal",
      warning: "Near expiry",
      expired: "Expired",
      closed: "Handled",
      discounted: "Discounted",
      sold: "Sold",
      removed: "Removed",
      returned: "Returned",
      wasted: "Wasted",
      unknown: "Open",
      category: "Category",
      location: "Location",
      quantity: "Qty",
      expiry: "Expiry"
    },
    actions: {
      edit: "Edit",
      discounted: "Discounted",
      sold: "Sold",
      removed: "Removed",
      returned: "Returned",
      wasted: "Waste",
      delete: "Delete"
    },
    messages: {
      photoReadError: "Failed to read image.",
      requiredFields: "Product name, shelf location, and expiry date are required.",
      updated: "Product record updated.",
      created: "Product added to the ledger.",
      deleteConfirm: "Delete this product record?",
      resetSaved: "Interface settings saved.",
      imported: (count) => `Imported ${count} records.`,
      importFailed: (msg) => `Import failed: ${msg}`,
      unsupportedNotify: "This browser does not support notifications.",
      notifyDenied: "Notification permission was not granted.",
      notifyEmpty: "There are no near-expiry or expired products right now.",
      notifyBody: (count, name, text) => `${count} products need attention. Most urgent: ${name} (${text})`,
      setDiscounted: "Marked as discounted.",
      setSold: "Marked as sold.",
      setRemoved: "Marked as removed.",
      setReturned: "Marked as returned.",
      setWasted: "Marked as wasted.",
      invalidJson: "The JSON file does not contain an items array."
    },
    statusText: {
      expired: (days) => `${days} day(s) expired`,
      today: "Expires today",
      dueIn: (days) => `${days} day(s) left`
    },
    csvHeaders: ["Product", "Category", "Shelf Location", "Quantity", "Expiry Date", "Reminder Days", "Status", "Notes", "Created At", "Handled At"],
    files: {
      csv: "shelflife-radar",
      json: "shelflife-radar"
    }
  }
};

const defaultUi = { language: "zh-CN", theme: "day", remindDays: "7", location: "", category: "" };

const els = {
  body: document.body,
  heroDue: document.querySelector("#heroDue"),
  heroExpired: document.querySelector("#heroExpired"),
  productForm: document.querySelector("#productForm"),
  resetFormBtn: document.querySelector("#resetFormBtn"),
  photoInput: document.querySelector("#photoInput"),
  photoPreview: document.querySelector("#photoPreview"),
  photoEmpty: document.querySelector("#photoEmpty"),
  nameInput: document.querySelector("#nameInput"),
  categoryInput: document.querySelector("#categoryInput"),
  categoryList: document.querySelector("#categoryList"),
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
  toast: document.querySelector("#toast"),
  themeDayBtn: document.querySelector("#themeDayBtn"),
  themeNightBtn: document.querySelector("#themeNightBtn"),
  langZhBtn: document.querySelector("#langZhBtn"),
  langEnBtn: document.querySelector("#langEnBtn")
};

let items = loadItems();
let ui = loadUi();
let editingId = "";
let currentPhoto = "";

function uid() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function locale() {
  return ui.language in translations ? ui.language : "zh-CN";
}

function pack() {
  return translations[locale()];
}

function t(path) {
  return path.split(".").reduce((acc, key) => acc?.[key], pack().copy) || path;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    els.toast.hidden = true;
  }, 3200);
}

function loadItems() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function loadUi() {
  try {
    return { ...defaultUi, ...JSON.parse(localStorage.getItem(uiKey) || "{}") };
  } catch {
    return { ...defaultUi };
  }
}

function saveItems() {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

function saveUi(silent = false) {
  localStorage.setItem(uiKey, JSON.stringify(ui));
  if (!silent) showToast(pack().messages.resetSaved);
}

function applyTheme() {
  els.body.dataset.theme = ui.theme;
  els.themeDayBtn.classList.toggle("active", ui.theme === "day");
  els.themeNightBtn.classList.toggle("active", ui.theme === "night");
}

function applyLanguageChrome() {
  document.documentElement.lang = locale();
  document.title = pack().appTitle;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });

  els.photoPreview.alt = locale() === "zh-CN" ? "商品照片预览" : "Product photo preview";
  els.langZhBtn.classList.toggle("active", locale() === "zh-CN");
  els.langEnBtn.classList.toggle("active", locale() === "en");
}

function rebuildStaticOptions() {
  const currentCategory = els.categoryInput.value;
  const currentReminder = els.remindInput.value || ui.remindDays;
  const currentState = els.stateFilter.value || "all";
  const currentSort = els.sortSelect.value || "expiryAsc";

  els.categoryList.innerHTML = pack().categories.map((item) => `<option value="${item}"></option>`).join("");

  els.remindInput.innerHTML = pack().reminderOptions
    .map((option) => `<option value="${option.value}">${option.label}</option>`)
    .join("");
  els.remindInput.value = currentReminder;

  els.stateFilter.innerHTML = pack().stateOptions
    .map((option) => `<option value="${option.value}">${option.label}</option>`)
    .join("");
  els.stateFilter.value = currentState;

  els.sortSelect.innerHTML = pack().sortOptions
    .map((option) => `<option value="${option.value}">${option.label}</option>`)
    .join("");
  els.sortSelect.value = currentSort;

  if (currentCategory) els.categoryInput.value = currentCategory;
}

function applyUi() {
  applyTheme();
  applyLanguageChrome();
  rebuildStaticOptions();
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
  return Number.isNaN(date.getTime()) ? dateText : date.toLocaleDateString(locale());
}

function itemState(item) {
  if (closedStates.has(item.state)) return "closed";
  const days = daysUntil(item.expiryDate);
  if (days < 0) return "expired";
  if (days <= Number(item.remindDays || 7)) return "warning";
  return "ok";
}

function stateLabel(item) {
  const labels = pack().labels;
  if (item.state === "discounted") return labels.discounted;
  return labels[itemState(item)] || labels.unknown;
}

function statusText(item) {
  if (closedStates.has(item.state)) return stateLabel(item);
  const days = daysUntil(item.expiryDate);
  if (days < 0) return pack().statusText.expired(Math.abs(days));
  if (days === 0) return pack().statusText.today;
  return pack().statusText.dueIn(days);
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
      image.onerror = () => reject(new Error(pack().messages.photoReadError));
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
  if (keepDefaults) {
    els.remindInput.value = ui.remindDays;
    els.locationInput.value = ui.location;
    els.categoryInput.value = ui.category;
  }
  els.quantityInput.value = "1";
  els.saveProductBtn.textContent = t("record.save");
  setPhoto("");
}

function readForm() {
  return {
    name: els.nameInput.value.trim(),
    category: els.categoryInput.value.trim() || pack().categories[0],
    location: els.locationInput.value.trim(),
    quantity: Math.max(1, Number(els.quantityInput.value || 1)),
    expiryDate: els.expiryInput.value,
    remindDays: Number(els.remindInput.value || 7),
    notes: els.notesInput.value.trim(),
    photo: currentPhoto
  };
}

function persistFormDefaults() {
  ui.remindDays = els.remindInput.value;
  ui.location = els.locationInput.value.trim();
  ui.category = els.categoryInput.value.trim();
  saveUi(true);
}

function upsertItem(event) {
  event.preventDefault();
  const form = readForm();

  if (!form.name || !form.location || !form.expiryDate) {
    showToast(pack().messages.requiredFields);
    return;
  }

  persistFormDefaults();
  const now = new Date().toISOString();

  if (editingId) {
    items = items.map((item) => item.id === editingId ? { ...item, ...form, updatedAt: now } : item);
    showToast(pack().messages.updated);
  } else {
    items.unshift({
      id: uid(),
      ...form,
      state: "active",
      createdAt: now,
      updatedAt: now,
      history: [{ at: now, action: "created", label: locale() === "zh-CN" ? "创建记录" : "Created record" }]
    });
    showToast(pack().messages.created);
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
  els.saveProductBtn.textContent = t("record.update");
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
  if (!confirm(pack().messages.deleteConfirm)) return;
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
    els.alertList.innerHTML = `<p class="empty-text">${t("radar.empty")}</p>`;
    return;
  }

  els.alertList.innerHTML = due.map((item) => `
    <article class="alert-item ${itemState(item)}">
      <div>
        <strong>${escapeHtml(item.name)}</strong>
        <p>${escapeHtml(item.location)} · ${formatDate(item.expiryDate)} · ${statusText(item)}</p>
      </div>
      <button class="tiny" data-action="discounted" data-id="${item.id}">${pack().actions.discounted}</button>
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
    if (sort === "locationAsc") return String(a.location).localeCompare(String(b.location), locale());
    return daysUntil(a.expiryDate) - daysUntil(b.expiryDate);
  });

  return data;
}

function renderInventory() {
  const data = filteredItems();

  if (!data.length) {
    els.inventoryList.innerHTML = `<p class="empty-text inventory-empty">${locale() === "zh-CN" ? "暂无商品记录。先拍照录入一个临期商品。" : "No product records yet. Start by adding one item with an expiry date."}</p>`;
    return;
  }

  els.inventoryList.innerHTML = data.map((item) => {
    const state = itemState(item);
    const photo = item.photo
      ? `<img class="product-photo" src="${item.photo}" alt="${escapeHtml(item.name)}" />`
      : `<div class="product-photo placeholder">${t("card.noPhoto")}</div>`;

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
            <span>${pack().labels.category}: ${escapeHtml(item.category)}</span>
            <span>${pack().labels.location}: ${escapeHtml(item.location)}</span>
            <span>${pack().labels.quantity}: ${Number(item.quantity || 1)}</span>
            <span>${pack().labels.expiry}: ${formatDate(item.expiryDate)}</span>
          </div>
          ${item.notes ? `<p class="notes">${escapeHtml(item.notes)}</p>` : ""}
          <div class="button-row">
            <button class="tiny" data-action="edit" data-id="${item.id}">${pack().actions.edit}</button>
            <button class="tiny" data-action="discounted" data-id="${item.id}">${pack().actions.discounted}</button>
            <button class="tiny" data-action="sold" data-id="${item.id}">${pack().actions.sold}</button>
            <button class="tiny" data-action="removed" data-id="${item.id}">${pack().actions.removed}</button>
            <button class="tiny" data-action="returned" data-id="${item.id}">${pack().actions.returned}</button>
            <button class="tiny danger-btn" data-action="wasted" data-id="${item.id}">${pack().actions.wasted}</button>
            <button class="tiny danger-btn" data-action="delete" data-id="${item.id}">${pack().actions.delete}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function render() {
  applyUi();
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
  const header = pack().csvHeaders;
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
  downloadFile(`${pack().files.csv}-${new Date().toISOString().slice(0, 10)}.csv`, `\ufeff${csv}`, "text/csv;charset=utf-8");
}

function exportJson() {
  downloadFile(
    `${pack().files.json}-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), items }, null, 2),
    "application/json;charset=utf-8"
  );
}

async function importJson(file) {
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    const imported = Array.isArray(payload) ? payload : payload.items;
    if (!Array.isArray(imported)) throw new Error(pack().messages.invalidJson);
    items = imported;
    saveItems();
    render();
    showToast(pack().messages.imported(items.length));
  } catch (error) {
    showToast(pack().messages.importFailed(String(error.message || error)));
  }
}

async function requestNotifications() {
  if (!("Notification" in window)) {
    showToast(pack().messages.unsupportedNotify);
    return;
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    showToast(pack().messages.notifyDenied);
    return;
  }

  const due = dueItems();
  if (!due.length) {
    new Notification(pack().appTitle, { body: pack().messages.notifyEmpty });
    return;
  }

  new Notification(pack().appTitle, {
    body: pack().messages.notifyBody(due.length, due[0].name, statusText(due[0]))
  });
}

function handleAction(target) {
  const button = target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;

  if (action === "edit") editItem(id);
  if (action === "delete") deleteItem(id);
  if (action === "discounted") setState(id, "discounted", pack().messages.setDiscounted);
  if (action === "sold") setState(id, "sold", pack().messages.setSold);
  if (action === "removed") setState(id, "removed", pack().messages.setRemoved);
  if (action === "returned") setState(id, "returned", pack().messages.setReturned);
  if (action === "wasted") setState(id, "wasted", pack().messages.setWasted);
}

function switchLanguage(next) {
  ui.language = next;
  saveUi(true);
  render();
  if (editingId) {
    els.saveProductBtn.textContent = t("record.update");
  }
}

function switchTheme(next) {
  ui.theme = next;
  saveUi(true);
  applyTheme();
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
els.themeDayBtn.addEventListener("click", () => switchTheme("day"));
els.themeNightBtn.addEventListener("click", () => switchTheme("night"));
els.langZhBtn.addEventListener("click", () => switchLanguage("zh-CN"));
els.langEnBtn.addEventListener("click", () => switchLanguage("en"));

applyUi();
resetForm();
render();
