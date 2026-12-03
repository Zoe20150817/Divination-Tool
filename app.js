const RECORDS_KEY = "daily_oracle_records_v14";

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function loadRecords() {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const todayStr = getTodayStr();
let activePage = "divination";
let selectedTheme = "tarot";
let selectedSpread = "single";
let includeWyrd = true;

let compTheme = "tarot";
let compGroup = "all";
let compSearch = "";
const expandedCompIds = new Set();

const mainHeading = document.getElementById("mainHeading");
const todayLabel = document.getElementById("todayLabel");
const pageTabDivinationBtn = document.getElementById("pageTabDivinationBtn");
const pageTabCompendiumBtn = document.getElementById("pageTabCompendiumBtn");
const divinationPage = document.getElementById("divinationPage");
const compendiumPage = document.getElementById("compendiumPage");

const themeTarotBtn = document.getElementById("themeTarotBtn");
const themeRunesBtn = document.getElementById("themeRunesBtn");
const spreadSingleBtn = document.getElementById("spreadSingleBtn");
const spreadThreeBtn = document.getElementById("spreadThreeBtn");
const runeOptionsRow = document.getElementById("runeOptionsRow");
const includeWyrdToggle = document.getElementById("includeWyrdToggle");
const wyrdModeHint = document.getElementById("wyrdModeHint");
const cardBacksArea = document.getElementById("cardBacksArea");
const drawPromptText = document.getElementById("drawPromptText");
const drawView = document.getElementById("drawView");
const resultView = document.getElementById("resultView");
const drawBtn = document.getElementById("drawBtn");
const resetTodayBtn = document.getElementById("resetTodayBtn");
const resultHeading = document.getElementById("resultHeading");
const resultSubMeta = document.getElementById("resultSubMeta");
const spreadGrid = document.getElementById("spreadGrid");
const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const saveStatus = document.getElementById("saveStatus");
const historyList = document.getElementById("historyList");
const exportJsonBtn = document.getElementById("exportJsonBtn");

const compTabTarotBtn = document.getElementById("compTabTarotBtn");
const compTabRunesBtn = document.getElementById("compTabRunesBtn");
const compSearchInput = document.getElementById("compSearchInput");
const compFilterPills = document.getElementById("compFilterPills");
const compResultCount = document.getElementById("compResultCount");
const toggleAllCompBtn = document.getElementById("toggleAllCompBtn");
const compendiumGrid = document.getElementById("compendiumGrid");

document.title = "占卜紀錄與圖鑑";
mainHeading.textContent = "占卜紀錄與圖鑑";
todayLabel.textContent = `今天：${todayStr}`;

function setActivePage(page) {
  activePage = page === "compendium" ? "compendium" : "divination";
  const isDivination = activePage === "divination";

  pageTabDivinationBtn.classList.toggle("active", isDivination);
  pageTabDivinationBtn.setAttribute("aria-selected", isDivination ? "true" : "false");

  pageTabCompendiumBtn.classList.toggle("active", !isDivination);
  pageTabCompendiumBtn.setAttribute("aria-selected", !isDivination ? "true" : "false");

  divinationPage.classList.toggle("hidden", !isDivination);
  compendiumPage.classList.toggle("hidden", isDivination);
}

pageTabDivinationBtn.addEventListener("click", () => setActivePage("divination"));
pageTabCompendiumBtn.addEventListener("click", () => setActivePage("compendium"));

function getRunePool(withWyrd) {
  return withWyrd ? RUNE_CARDS : TRADITIONAL_RUNE_CARDS;
}

function getThemeMeta(theme, withWyrd = includeWyrd) {
  if (theme === "runes") {
    return withWyrd
      ? { label: "盧恩符文（25 顆・含 Wyrd）", glyph: "ᚠ" }
      : { label: "盧恩符文（24 顆・傳統）", glyph: "ᚠ" };
  }
  return { label: "偉特塔羅牌（78 張・含正逆位）", glyph: "☾" };
}

function syncThemeOptionsVisibility() {
  runeOptionsRow.classList.toggle("hidden", selectedTheme !== "runes");
  const runeCount = getRunePool(includeWyrd).length;
  themeRunesBtn.textContent = includeWyrd
    ? `盧恩符文（${runeCount} 顆・含 Wyrd）`
    : `盧恩符文（${runeCount} 顆・傳統）`;
  wyrdModeHint.textContent = includeWyrd
    ? "目前抽牌納入空白符文 / Wyrd：象徵留白、尚未定型的空間與命運織網"
    : "目前僅抽傳統 24 顆 Elder Futhark 盧恩符文（不含空白符文 / Wyrd）";
}

function getDeckByTheme(theme, withWyrd = includeWyrd) {
  if (theme === "runes") return getRunePool(withWyrd);
  return RIDER_WAITE_CARDS;
}

function renderCardBacks() {
  const positions = SPREAD_CONFIG[selectedSpread].positions;
  const meta = getThemeMeta(selectedTheme, includeWyrd);

  cardBacksArea.innerHTML = positions.map(pos => `
    <div class="card-back-slot">
      <div class="card-back">${escapeHtml(meta.glyph)}</div>
      <span class="slot-label">${escapeHtml(pos)}</span>
    </div>
  `).join("");

  const modeNote = selectedTheme === "tarot" ? "（隨機判定正位或逆位）" : "";
  if (selectedSpread === "single") {
    drawPromptText.textContent = `目前選擇「${meta.label}・單張牌」${modeNote}，靜下心來抽取今日指引。`;
  } else {
    drawPromptText.textContent = `目前選擇「${meta.label}・三張牌陣」${modeNote}，依序抽取過去、現在、未來三張指引。`;
  }
}

function setTheme(theme) {
  selectedTheme = theme;
  themeTarotBtn.classList.toggle("active", theme === "tarot");
  themeRunesBtn.classList.toggle("active", theme === "runes");
  syncThemeOptionsVisibility();
  renderCardBacks();
}

function setSpread(spread) {
  selectedSpread = spread;
  spreadSingleBtn.classList.toggle("active", spread === "single");
  spreadThreeBtn.classList.toggle("active", spread === "three");
  renderCardBacks();
}

themeTarotBtn.addEventListener("click", () => setTheme("tarot"));
themeRunesBtn.addEventListener("click", () => setTheme("runes"));
spreadSingleBtn.addEventListener("click", () => setSpread("single"));
spreadThreeBtn.addEventListener("click", () => setSpread("three"));

includeWyrdToggle.addEventListener("change", () => {
  includeWyrd = includeWyrdToggle.checked;
  syncThemeOptionsVisibility();
  renderCardBacks();
});

function drawCards(theme, spread, withWyrd) {
  const pool = [...getDeckByTheme(theme, withWyrd)];
  const positions = SPREAD_CONFIG[spread].positions;

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return positions.map((position, idx) => {
    const card = pool[idx % pool.length];
    const isReversed = theme === "tarot" ? Math.random() < 0.5 : false;
    const orientation = theme === "tarot" ? (isReversed ? "reversed" : "upright") : "";
    const orientationLabel = theme === "tarot" ? (isReversed ? "逆位" : "正位") : "";

    const activeKeywords = isReversed && card.reversedKeywords
      ? card.reversedKeywords
      : (card.keywords || "");
    const activeMeaning = isReversed && card.reversedMeaning
      ? card.reversedMeaning
      : (card.meaning || "");
    const activeAdvice = isReversed && card.reversedAdvice
      ? card.reversedAdvice
      : (card.advice || "");

    return {
      position,
      cardId: card.id,
      cardName: card.name,
      badge: card.badge || "",
      orientation,
      orientationLabel,
      isReversed,
      runeGlyph: card.runeGlyph || "",
      runeInfo: card.runeInfo || "",
      tarotArcana: card.tarotArcana || "",
      keywords: activeKeywords,
      meaning: activeMeaning,
      advice: activeAdvice
    };
  });
}

function buildCardPanelHtml(item, showPosition) {
  const isRev = Boolean(item.isReversed);
  const runeBlock = item.runeGlyph
    ? `
      <div class="rune-glyph-box">
        <span class="rune-symbol">${escapeHtml(item.runeGlyph)}</span>
        <span class="rune-sub">${escapeHtml(item.runeInfo)}</span>
      </div>
    `
    : "";

  const tarotBlock = item.tarotArcana
    ? `<div class="tarot-sub-box">${escapeHtml(item.tarotArcana)}</div>`
    : "";

  const orientationBadgeHtml = item.orientationLabel
    ? `<span class="orientation-badge ${isRev ? "orientation-reversed" : "orientation-upright"}">${escapeHtml(item.orientationLabel)}</span>`
    : "";

  return `
    <article class="drawn-card-panel ${isRev ? "reversed" : ""}">
      <div>
        ${showPosition ? `<span class="position-tag">${escapeHtml(item.position)}</span>` : ""}
        <div class="card-name-row">
          <h3 class="card-title">${escapeHtml(item.cardName)}</h3>
          <div class="card-badges-group">
            ${orientationBadgeHtml}
            ${item.badge ? `<span class="level-badge">${escapeHtml(item.badge)}</span>` : ""}
          </div>
        </div>
        ${runeBlock}
        ${tarotBlock}
        ${item.keywords ? `<div class="keywords">${isRev ? "逆位關鍵字" : "關鍵字"}：${escapeHtml(item.keywords)}</div>` : ""}
        <p class="reading-text">${escapeHtml(item.meaning)}</p>
      </div>
      ${item.advice ? `<div class="advice ${isRev ? "reversed-advice" : ""}">${escapeHtml(item.advice)}</div>` : ""}
    </article>
  `;
}

function renderTodayState() {
  const records = loadRecords();
  const todayRecord = records.find(r => r.date === todayStr);

  if (!todayRecord) {
    drawView.classList.remove("hidden");
    resultView.classList.add("hidden");
    renderCardBacks();
    return;
  }

  const theme = todayRecord.theme === "runes" ? "runes" : "tarot";
  const spread = todayRecord.spread === "three" ? "three" : "single";
  const recWyrd = typeof todayRecord.includeWyrd === "boolean" ? todayRecord.includeWyrd : true;
  const drawnItems = Array.isArray(todayRecord.draws) ? todayRecord.draws : [];

  drawView.classList.add("hidden");
  resultView.classList.remove("hidden");

  const meta = getThemeMeta(theme, recWyrd);
  resultHeading.textContent = spread === "three"
    ? `今日${meta.label}三張牌陣`
    : `今日${meta.label}指引`;
  resultSubMeta.textContent = `主題：${meta.label}・牌陣：${SPREAD_CONFIG[spread].label}・日期：${todayRecord.date}`;

  spreadGrid.classList.toggle("three-cards", spread === "three");
  spreadGrid.innerHTML = drawnItems
    .map(item => buildCardPanelHtml(item, spread === "three"))
    .join("");

  noteInput.value = todayRecord.note || "";
}

function getCompFilterList(theme) {
  if (theme === "runes") {
    return [
      { key: "all", label: `全部（${RUNE_CARDS.length}）` },
      { key: "first", label: "第一組・弗雷亞組（8）" },
      { key: "second", label: "第二組・海姆達爾組（8）" },
      { key: "third", label: "第三組・提爾組（8）" },
      { key: "wyrd", label: "現代延伸・Wyrd（1）" }
    ];
  }
  return [
    { key: "all", label: "全部（78）" },
    { key: "major", label: "大阿爾克那（22）" },
    { key: "wands", label: "權杖（14）" },
    { key: "cups", label: "聖杯（14）" },
    { key: "swords", label: "寶劍（14）" },
    { key: "pentacles", label: "錢幣（14）" }
  ];
}

function renderCompFilterPills() {
  const pills = getCompFilterList(compTheme);
  compFilterPills.innerHTML = pills.map(p => `
    <button
      type="button"
      class="filter-pill ${p.key === compGroup ? "active" : ""}"
      data-group="${escapeHtml(p.key)}"
    >
      ${escapeHtml(p.label)}
    </button>
  `).join("");

  compFilterPills.querySelectorAll(".filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      compGroup = btn.getAttribute("data-group") || "all";
      renderCompFilterPills();
      renderCompendium();
    });
  });
}

function getFilteredCompCards() {
  const deck = getDeckByTheme(compTheme, true);
  const q = compSearch.trim().toLowerCase();

  return deck.filter(card => {
    const groupMatch = compGroup === "all" || card.group === compGroup;
    if (!groupMatch) return false;
    if (!q) return true;

    const haystack = [
      card.name,
      card.badge,
      card.runeGlyph,
      card.runeInfo,
      card.tarotArcana,
      card.keywords,
      card.reversedKeywords,
      card.meaning,
      card.reversedMeaning,
      card.advice,
      card.reversedAdvice
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

function renderCompendium() {
  const list = getFilteredCompCards();
  const totalCount = getDeckByTheme(compTheme, true).length;
  compResultCount.textContent = `顯示 ${list.length} / ${totalCount} 張（點擊卡片可展開或收合詳細解讀）`;

  const allExpanded = list.length > 0 && list.every(c => expandedCompIds.has(c.id));
  toggleAllCompBtn.textContent = allExpanded ? "全部收合" : "全部展開";

  if (list.length === 0) {
    compendiumGrid.innerHTML = `<div class="empty-state span-full">找不到符合條件的牌卡或符文，請嘗試其他關鍵字或切換分類。</div>`;
    return;
  }

  compendiumGrid.innerHTML = list.map(card => {
    const isOpen = expandedCompIds.has(card.id);
    const glyphText = card.runeGlyph ? card.runeGlyph : (compTheme === "tarot" ? "☾" : "ᚠ");
    const subMeta = card.runeInfo || card.tarotArcana || "";
    const hasReversed = Boolean(card.reversedMeaning);

    const detailBodyHtml = hasReversed
      ? `
        <div class="comp-subblock">
          <div class="comp-sublabel">正位・${escapeHtml(card.keywords || "")}</div>
          <p class="reading-text">${escapeHtml(card.meaning)}</p>
          ${card.advice ? `<div class="advice">${escapeHtml(card.advice)}</div>` : ""}
        </div>
        <div class="comp-subblock comp-rev-block">
          <div class="comp-sublabel rev">逆位・${escapeHtml(card.reversedKeywords || "")}</div>
          <p class="reading-text">${escapeHtml(card.reversedMeaning)}</p>
          ${card.reversedAdvice ? `<div class="advice reversed-advice">${escapeHtml(card.reversedAdvice)}</div>` : ""}
        </div>
      `
      : `
        <p class="reading-text">${escapeHtml(card.meaning)}</p>
        ${card.advice ? `<div class="advice">${escapeHtml(card.advice)}</div>` : ""}
      `;

    return `
      <article class="encyclopedia-card" data-card-id="${escapeHtml(card.id)}">
        <div class="encyclopedia-summary" role="button" tabindex="0" aria-expanded="${isOpen ? "true" : "false"}">
          <div class="encyclopedia-title-wrap">
            <div class="encyclopedia-glyph">${escapeHtml(glyphText)}</div>
            <div>
              <h3 class="encyclopedia-name">${escapeHtml(card.name)}</h3>
              <div class="encyclopedia-kw">${escapeHtml(card.keywords || "")}</div>
            </div>
          </div>
          <span class="level-badge">${escapeHtml(card.badge || "")}</span>
        </div>
        <div class="encyclopedia-detail ${isOpen ? "" : "hidden"}">
          ${subMeta ? `<div class="tarot-sub-box">${escapeHtml(subMeta)}</div>` : ""}
          ${detailBodyHtml}
        </div>
      </article>
    `;
  }).join("");

  compendiumGrid.querySelectorAll(".encyclopedia-card").forEach(article => {
    const cardId = article.getAttribute("data-card-id");
    const summaryEl = article.querySelector(".encyclopedia-summary");
    const detailEl = article.querySelector(".encyclopedia-detail");

    const toggleCard = () => {
      if (!cardId || !detailEl || !summaryEl) return;
      if (expandedCompIds.has(cardId)) {
        expandedCompIds.delete(cardId);
        detailEl.classList.add("hidden");
        summaryEl.setAttribute("aria-expanded", "false");
      } else {
        expandedCompIds.add(cardId);
        detailEl.classList.remove("hidden");
        summaryEl.setAttribute("aria-expanded", "true");
      }
      renderCompendium();
    };

    summaryEl.addEventListener("click", toggleCard);
    summaryEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCard();
      }
    });
  });
}

function setCompTheme(theme) {
  compTheme = theme;
  compGroup = "all";
  compTabTarotBtn.classList.toggle("active", theme === "tarot");
  compTabRunesBtn.classList.toggle("active", theme === "runes");
  renderCompFilterPills();
  renderCompendium();
}

compTabTarotBtn.addEventListener("click", () => setCompTheme("tarot"));
compTabRunesBtn.addEventListener("click", () => setCompTheme("runes"));

compSearchInput.addEventListener("input", () => {
  compSearch = compSearchInput.value;
  renderCompendium();
});

toggleAllCompBtn.addEventListener("click", () => {
  const list = getFilteredCompCards();
  if (list.length === 0) return;
  const allExpanded = list.every(c => expandedCompIds.has(c.id));
  if (allExpanded) {
    list.forEach(c => expandedCompIds.delete(c.id));
  } else {
    list.forEach(c => expandedCompIds.add(c.id));
  }
  renderCompendium();
});

function renderHistory() {
  const records = loadRecords().sort((a, b) => b.date.localeCompare(a.date));
  if (records.length === 0) {
    historyList.innerHTML = `<div class="empty-state">目前還沒有占卜紀錄，完成今日抽牌後就會出現在這裡。</div>`;
    return;
  }

  historyList.innerHTML = records.map(item => {
    const recWyrd = typeof item.includeWyrd === "boolean" ? item.includeWyrd : true;
    const themeLabel = getThemeMeta(item.theme === "runes" ? "runes" : "tarot", recWyrd).label;
    const spreadLabel = item.spread === "three" ? "三張牌陣" : "單張";
    const draws = Array.isArray(item.draws) ? item.draws : [];

    const chipsHtml = draws.map(d => {
      const isRev = Boolean(d.isReversed);
      const posPrefix = item.spread === "three" && d.position ? `【${d.position}】` : "";
      const glyphPrefix = d.runeGlyph ? `${d.runeGlyph} ` : "";
      const oriSuffix = d.orientationLabel ? `（${d.orientationLabel}）` : "";
      const badgeSuffix = d.badge ? `・${d.badge}` : "";
      return `<span class="history-chip ${isRev ? "rev-chip" : ""}">${escapeHtml(posPrefix)}${escapeHtml(glyphPrefix)}${escapeHtml(d.cardName)}${escapeHtml(oriSuffix)}${escapeHtml(badgeSuffix)}</span>`;
    }).join("");

    const noteHtml = item.note
      ? `<p class="history-note">${escapeHtml(item.note)}</p>`
      : `<p class="history-note empty-note">（無筆記）</p>`;

    return `
      <div class="history-item">
        <div class="history-top">
          <span class="history-date">${escapeHtml(item.date)}・${escapeHtml(themeLabel)}（${escapeHtml(spreadLabel)}）</span>
        </div>
        <div class="history-cards-summary">${chipsHtml}</div>
        ${noteHtml}
      </div>
    `;
  }).join("");
}

drawBtn.addEventListener("click", () => {
  drawBtn.disabled = true;
  const cardBacks = cardBacksArea.querySelectorAll(".card-back");
  cardBacks.forEach(el => el.classList.add("shuffling"));

  setTimeout(() => {
    const draws = drawCards(selectedTheme, selectedSpread, includeWyrd);
    const records = loadRecords().filter(r => r.date !== todayStr);

    records.push({
      date: todayStr,
      theme: selectedTheme,
      spread: selectedSpread,
      includeWyrd,
      draws,
      note: "",
      createdAt: new Date().toISOString()
    });

    saveRecords(records);
    cardBacks.forEach(el => el.classList.remove("shuffling"));
    drawBtn.disabled = false;
    renderTodayState();
    renderHistory();
  }, 450);
});

saveNoteBtn.addEventListener("click", () => {
  const records = loadRecords();
  const target = records.find(r => r.date === todayStr);
  if (!target) return;

  target.note = noteInput.value.trim();
  saveRecords(records);
  renderHistory();

  saveStatus.textContent = "已儲存今天的筆記 ✓";
  setTimeout(() => {
    saveStatus.textContent = "";
  }, 2000);
});

resetTodayBtn.addEventListener("click", () => {
  const records = loadRecords().filter(r => r.date !== todayStr);
  saveRecords(records);
  saveStatus.textContent = "";
  renderTodayState();
  renderHistory();
});

exportJsonBtn.addEventListener("click", () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    records: loadRecords()
  };
  const dataStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `oracle-backup-${todayStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

syncThemeOptionsVisibility();
setActivePage("divination");
renderTodayState();
renderCompFilterPills();
renderCompendium();
renderHistory();
