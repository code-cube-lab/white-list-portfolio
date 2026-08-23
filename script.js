const state = {
  data: null,
  filter: "top15",
  search: "",
};

const scoreLabels = {
  edit: "Монтаж",
  camera: "Камера / кадр",
  sound: "Звук",
  color: "Цвет",
  dynamics: "Динамика",
  story: "Сценарий",
  commercial: "Коммерция",
};

const budgetExamples = [
  {
    id: "work-28",
    format: "Product video / маркетплейс",
    budget: "от 15 000 до 30 000 ₽",
    note: "Товар, преимущества, титры, динамика и версия под карточку или рекламу.",
  },
  {
    id: "work-12",
    format: "AI-реклама / вертикальный ролик",
    budget: "от 20 000 до 45 000 ₽",
    note: "AI-сцены, персонаж, монтаж, звук, финальный рекламный payoff.",
  },
  {
    id: "work-02",
    format: "Рекламный ролик для бизнеса",
    budget: "от 20 000 до 60 000 ₽",
    note: "Монтаж из съемки, структура, титры/графика, брендовый финал и CTA.",
  },
  {
    id: "work-14",
    format: "Reels / Shorts с удержанием",
    budget: "от 10 000 до 25 000 ₽",
    note: "Сильные субтитры, монтаж под темп, визуальные слои и формат 9:16.",
  },
  {
    id: "work-21",
    format: "Beauty / service video",
    budget: "от 12 000 до 30 000 ₽",
    note: "Подача услуги, детали процесса, чистая картинка, музыка и короткая история.",
  },
  {
    id: "work-01",
    format: "Шоу-рил / упаковка архива",
    budget: "от 20 000 до 50 000 ₽",
    note: "Отбор лучших фрагментов, ритм, структура и портфельная сборка.",
  },
];

const byId = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function matchesFilter(work) {
  if (state.filter === "all") return true;
  if (state.filter === "top15") return work.tier === "top5" || work.tier === "top15";
  if (state.filter === "archive") return work.tier === "archive";
  if (state.filter === "ai") return /AI|Product|Marketplace/i.test(work.category);
  if (state.filter === "commercial") return /Commercial|Marketplace|Beauty|Service/i.test(work.category);
  if (state.filter === "reels") return /Reels|Vertical|Shorts/i.test(`${work.category} ${work.title}`);
  return true;
}

function matchesSearch(work) {
  const q = state.search.trim().toLowerCase();
  if (!q) return true;
  return [work.title, work.category, work.file, work.best_for, work.strength].some((field) =>
    String(field).toLowerCase().includes(q),
  );
}

function renderHeroStats() {
  const works = state.data.works;
  const aiCount = works.filter((work) => /AI|Product|Marketplace/i.test(work.category)).length;
  byId("heroStats").innerHTML = [
    ["2011", "путь в видео"],
    [String(works.length), "работ в архиве"],
    [String(aiCount), "AI / product кейсов"],
    ["WHITE LIST", "мой формат упаковки"],
  ]
    .map(([value, label]) => `<div><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></div>`)
    .join("");
}

function mediaHtml(work, autoplay = false) {
  const attrs = autoplay ? "autoplay muted loop playsinline" : "muted loop playsinline preload=\"metadata\"";
  if (work.preview) {
    return `<video src="${escapeHtml(work.preview)}" poster="${escapeHtml(work.poster)}" ${attrs}></video>`;
  }
  return `<img src="${escapeHtml(work.poster)}" alt="${escapeHtml(work.title)}" loading="lazy" />`;
}

function rankPill(work) {
  if (work.tier === "top5") return `<span class="pill">TOP-${work.rank}</span>`;
  if (work.tier === "top15") return `<span class="pill dark">TOP-15</span>`;
  return `<span class="pill dark">Архив</span>`;
}

function budgetFor(work) {
  return budgetExamples.find((example) => example.id === work.id);
}

function renderBudgetExamples() {
  const target = byId("budgetExamples");
  if (!target) return;

  target.innerHTML = budgetExamples
    .map((example) => {
      const work = state.data.works.find((item) => item.id === example.id);
      if (!work) return "";
      const isPortrait = work.orientation === "vertical";

      return `
        <article class="budget-card ${isPortrait ? "portrait" : ""}" data-open="${escapeHtml(work.id)}" tabindex="0">
          <div class="budget-media">
            ${mediaHtml(work, true)}
            <div class="case-meta">
              <span class="pill">${escapeHtml(example.format)}</span>
              <span class="pill dark">${escapeHtml(work.duration)}</span>
            </div>
          </div>
          <div class="budget-body">
            <span class="budget-kicker">${escapeHtml(work.category)}</span>
            <h3>${escapeHtml(work.title)}</h3>
            <strong>${escapeHtml(example.budget)}</strong>
            <p>${escapeHtml(example.note)}</p>
            <span class="text-button">Смотреть видео и разбор</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderFeatured() {
  const works = state.data.rankings.top5.map((id) => state.data.works.find((work) => work.id === id));
  byId("featuredCases").innerHTML = works
    .map(
      (work) => `
        <article class="feature-card" data-open="${escapeHtml(work.id)}" tabindex="0">
          ${mediaHtml(work, true)}
          <div class="feature-body">
            <div class="pill-row">
              ${rankPill(work)}
              <span class="pill dark">${escapeHtml(work.category)}</span>
              <span class="pill dark">${escapeHtml(work.duration)}</span>
            </div>
            <h3>${escapeHtml(work.title)}</h3>
            <p>${escapeHtml(work.best_for)}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function caseCard(work) {
  const isPortrait = work.orientation === "vertical";
  return `
    <article class="case-card" data-open="${escapeHtml(work.id)}" tabindex="0">
      <div class="case-thumb ${isPortrait ? "portrait" : ""}">
        ${mediaHtml(work)}
        <div class="case-meta">
          ${rankPill(work)}
          <span class="pill dark">${escapeHtml(work.duration)}</span>
        </div>
      </div>
      <div class="case-body">
        <h3>${escapeHtml(work.title)}</h3>
        <p>${escapeHtml(work.category)} · ${escapeHtml(work.resolution)}</p>
        <div class="score-line">
          <span>${work.score_average}/10</span>
          <div class="score-bar"><span style="width:${Math.max(10, work.score_average * 10)}%"></span></div>
        </div>
      </div>
    </article>
  `;
}

function renderGrid() {
  const works = state.data.works
    .filter(matchesFilter)
    .filter(matchesSearch)
    .sort((a, b) => {
      const rankA = a.rank ?? 999;
      const rankB = b.rank ?? 999;
      if (rankA !== rankB) return rankA - rankB;
      return b.score_average - a.score_average;
    });
  byId("caseGrid").innerHTML = works.map(caseCard).join("");
  attachCardEvents();
}

function scoreGrid(work) {
  return Object.entries(scoreLabels)
    .map(([key, label]) => {
      const score = work.scores[key];
      return `<div class="score-item"><span>${escapeHtml(label)}</span><strong>${score}/10</strong></div>`;
    })
    .join("");
}

function openCase(id) {
  const work = state.data.works.find((item) => item.id === id);
  if (!work) return;
  const modal = byId("caseModal");
  byId("modalMedia").innerHTML = work.preview
    ? `<video src="${escapeHtml(work.preview)}" poster="${escapeHtml(work.poster)}" controls autoplay playsinline></video>`
    : `<img src="${escapeHtml(work.poster)}" alt="${escapeHtml(work.title)}" />`;
  byId("modalCopy").innerHTML = `
    <div class="pill-row">
      ${rankPill(work)}
      <span class="pill dark">${escapeHtml(work.category)}</span>
      <span class="pill dark">${escapeHtml(work.duration)}</span>
    </div>
    <h2>${escapeHtml(work.title)}</h2>
    <p><strong>Что я делал:</strong> ${escapeHtml(work.role)}</p>
    <p><strong>Для чего полезно:</strong> ${escapeHtml(work.best_for)}</p>
    <p><strong>Почему это сильный кейс:</strong> ${escapeHtml(work.strength)}</p>
    ${
      budgetFor(work)
        ? `<p><strong>Ориентир бюджета за похожий формат сейчас:</strong> ${escapeHtml(budgetFor(work).budget)}. ${escapeHtml(budgetFor(work).note)}</p>`
        : ""
    }
    <p><strong>Что улучшить перед публикацией:</strong> ${escapeHtml(work.risk)}</p>
    <p><strong>Файл:</strong> ${escapeHtml(work.file)} · ${escapeHtml(work.resolution)} · ${escapeHtml(work.orientation)}</p>
    <div class="score-grid">${scoreGrid(work)}</div>
  `;
  modal.showModal();
  document.body.classList.add("modal-open");
}

function closeCase() {
  const modal = byId("caseModal");
  const video = modal.querySelector("video");
  if (video) video.pause();
  modal.close();
  document.body.classList.remove("modal-open");
}

function fieldValue(id) {
  return byId(id)?.value.trim() || "не указано";
}

function buildLeadMessage() {
  return [
    "Олег, добрый день. Хочу обсудить видео.",
    "",
    `Имя / компания: ${fieldValue("leadName")}`,
    `Куда ответить: ${fieldValue("leadContact")}`,
    `Что нужно сделать: ${fieldValue("leadTask")}`,
    `Где будет использоваться: ${fieldValue("leadPlatform")}`,
    `Материалы / товар / ссылка: ${fieldValue("leadMaterials")}`,
    `Главная задача ролика: ${fieldValue("leadGoal")}`,
    `Ориентир по бюджету: ${fieldValue("leadBudget")}`,
    `Срок: ${fieldValue("leadDeadline")}`,
    "",
    "Посмотрите, пожалуйста, что из этого лучше собрать и какой будет первый шаг по цене/формату.",
  ].join("\n");
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const temporary = document.createElement("textarea");
  temporary.value = text;
  temporary.setAttribute("readonly", "");
  temporary.style.position = "fixed";
  temporary.style.opacity = "0";
  document.body.append(temporary);
  temporary.select();
  const copied = document.execCommand("copy");
  temporary.remove();
  return copied;
}

function attachLeadForm() {
  const form = byId("leadForm");
  if (!form) return;

  const output = byId("leadMessage");
  const status = byId("leadStatus");
  const updatePreview = () => {
    output.value = buildLeadMessage();
  };

  form.addEventListener("input", updatePreview);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    updatePreview();

    try {
      const copied = await copyText(output.value);
      status.textContent = copied
        ? "Текст заявки скопирован. Telegram открылся - вставьте сообщение и отправьте его мне."
        : "Заявка сформирована ниже. Скопируйте текст вручную и отправьте его мне в Telegram.";
    } catch {
      status.textContent = "Заявка сформирована ниже. Скопируйте текст вручную и отправьте его мне в Telegram.";
    }

    window.open("https://t.me/wise_video", "_blank", "noopener");
  });

  updatePreview();
}

function attachCardEvents() {
  document.querySelectorAll("[data-open]").forEach((card) => {
    if (card.dataset.bound === "1") return;
    card.dataset.bound = "1";
    const open = () => openCase(card.dataset.open);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
    const video = card.querySelector("video");
    if (video) {
      card.addEventListener("mouseenter", () => video.play().catch(() => {}));
      card.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
      });
    }
  });
}

function attachUi() {
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      document.querySelectorAll(".filter").forEach((item) => item.classList.toggle("is-active", item === button));
      renderGrid();
    });
  });
  byId("caseSearch").addEventListener("input", (event) => {
    state.search = event.target.value;
    renderGrid();
  });
  document.querySelector(".modal-close").addEventListener("click", closeCase);
  byId("caseModal").addEventListener("click", (event) => {
    if (event.target.id === "caseModal") closeCase();
  });
  attachLeadForm();
}

function syncHashPosition() {
  const id = decodeURIComponent(location.hash.replace("#", ""));
  if (!id) return;

  const target = byId(id);
  if (!target) return;

  if (id === "top") {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  const topbar = document.querySelector(".topbar");
  const isMobile = window.matchMedia("(max-width: 540px)").matches;
  const offset = topbar ? topbar.getBoundingClientRect().height + (isMobile ? 0 : 18) : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

function scheduleHashPosition() {
  [80, 360, 900, 1500].forEach((delay) => {
    window.setTimeout(() => requestAnimationFrame(syncHashPosition), delay);
  });
}

async function init() {
  const response = await fetch("data/portfolio.json");
  state.data = await response.json();
  renderHeroStats();
  renderBudgetExamples();
  renderFeatured();
  renderGrid();
  attachUi();
  scheduleHashPosition();

  if (document.fonts?.ready) {
    document.fonts.ready.then(scheduleHashPosition).catch(() => {});
  }
}

window.addEventListener("hashchange", scheduleHashPosition);

init().catch((error) => {
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div style="padding:16px;background:#a76a54;color:#fff">Не удалось загрузить данные портфолио: ${escapeHtml(error.message)}</div>`,
  );
});
