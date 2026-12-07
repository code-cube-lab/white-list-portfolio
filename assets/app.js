/* WHITE LIST — static bilingual portfolio (RU/EN). Vanilla JS, no dependencies. */
"use strict";

/* ---------- Portfolio data (28 works) ---------- */
const WORKS = [
  { id: "work-01", dur: "0:46", sec: 46.27, orient: "horizontal", featured: true, rank: 1, filters: ["commercial", "event"],
    ru: { t: "Showreel / события и коммерческий монтаж", c: "Showreel", d: "Динамичная сборка событий, интервью и коммерческих кадров — быстрое знакомство с широтой опыта." },
    en: { t: "Showreel / events and commercial editing", c: "Showreel", d: "A dynamic mix of events, interviews and commercial footage — a quick look at the breadth of experience." } },
  { id: "work-02", dur: "1:09", sec: 68.92, orient: "horizontal", featured: true, rank: 2, filters: ["commercial"],
    ru: { t: "Quality Day / рекламный ролик застройщика", c: "Commercial / Real Estate", d: "Рекламная структура от человека и локации до результата, инфографики и финального бренд-блока." },
    en: { t: "Quality Day / real estate developer ad", c: "Commercial / Real Estate", d: "An advertising structure from people and location to results, infographics and the closing brand block." } },
  { id: "work-12", dur: "0:37", sec: 36.94, orient: "vertical", featured: true, rank: 3, filters: ["digital", "reels", "commercial"],
    ru: { t: "Siberian Technology / digital-реклама", c: "Digital Video / Ad", d: "Персонаж, эмоция, монтаж и автомобильный payoff в вертикальном рекламном формате." },
    en: { t: "Siberian Technology / digital ad", c: "Digital Video / Ad", d: "Character, emotion, editing and an automotive payoff in a vertical ad format." } },
  { id: "work-27", dur: "0:20", sec: 19.56, orient: "vertical", featured: true, rank: 4, filters: ["digital", "reels", "commercial"],
    ru: { t: "Платье / fashion product", c: "Product / Fashion", d: "Товар, модель и летний lifestyle — визуал для карточки маркетплейса и рекламного размещения." },
    en: { t: "Dress / fashion product", c: "Product / Fashion", d: "Product, model and summer lifestyle — visuals for a marketplace card and ad placement." } },
  { id: "work-28", dur: "0:30", sec: 29.96, orient: "vertical", featured: true, rank: 5, filters: ["commercial", "reels"],
    ru: { t: "Юбка-шорты / product video", c: "Marketplace Product Video", d: "Продающий продуктовый ролик с преимуществами, текстовыми акцентами и понятной подачей товара." },
    en: { t: "Skort / product video", c: "Marketplace Product Video", d: "A selling product video with benefits, text accents and a clear product presentation." } },
  { id: "work-25", dur: "1:03", sec: 62.72, orient: "vertical", filters: ["digital", "reels"],
    ru: { t: "Volk / cinematic digital action", c: "Digital Video / Cinematic", d: "Кинематографичный свет, дождь и напряжение вертикального трейлера." },
    en: { t: "Volk / cinematic digital action", c: "Digital Video / Cinematic", d: "Cinematic light, rain and the tension of a vertical trailer." } },
  { id: "work-14", dur: "1:04", sec: 64.12, orient: "vertical", filters: ["digital", "reels"],
    ru: { t: "Andromeda Syndrome / vertical captions", c: "Reels / Captions", d: "Субтитры, смена визуальных слоёв и монтаж, рассчитанный на удержание в соцсетях." },
    en: { t: "Andromeda Syndrome / vertical captions", c: "Reels / Captions", d: "Captions, shifting visual layers and editing built for retention on social platforms." } },
  { id: "work-13", dur: "0:57", sec: 56.64, orient: "horizontal", filters: ["commercial", "event"],
    ru: { t: "EVO Gym Birthday / event fitness", c: "Commercial / Fitness", d: "Живое событие, движение и энергия фитнес-клуба в репортажном монтаже." },
    en: { t: "EVO Gym Birthday / event fitness", c: "Commercial / Fitness", d: "A live event, motion and gym energy in a reportage-style edit." } },
  { id: "work-21", dur: "0:45", sec: 44.68, orient: "horizontal", filters: ["commercial"],
    ru: { t: "Amore LaVita MakeUP / beauty service", c: "Beauty / Service", d: "Светлый beauty-визуал, детали процедуры и понятная упаковка услуги." },
    en: { t: "Amore LaVita MakeUP / beauty service", c: "Beauty / Service", d: "A bright beauty look, procedure details and clear packaging of the service." } },
  { id: "work-17", dur: "0:21", sec: 21.08, orient: "vertical", filters: ["commercial", "reels"],
    ru: { t: "Reels строитель / модель", c: "Commercial / Real Estate Reels", d: "Короткий вертикальный ролик с героем, объектом и lifestyle-деталями." },
    en: { t: "Builder reels / model", c: "Commercial / Real Estate Reels", d: "A short vertical reel with a hero, the property and lifestyle details." } },
  { id: "work-03", dur: "1:28", sec: 88.4, orient: "horizontal", filters: ["event", "commercial"],
    ru: { t: "5 Million / event social proof", c: "Event / Brand", d: "Сцена, люди и брендовые поверхности — ощущение масштаба живого события." },
    en: { t: "5 Million / event social proof", c: "Event / Brand", d: "Stage, people and branded surfaces — the feel of a large live event." } },
  { id: "work-11", dur: "0:23", sec: 22.8, orient: "horizontal", filters: ["commercial"],
    ru: { t: "Sport Ross / фитнес и стройка", c: "Commercial / Sport", d: "Спортивная нарезка с активным ритмом, движением и брендовым финалом." },
    en: { t: "Sport Ross / fitness and construction", c: "Commercial / Sport", d: "A sports cut with an active rhythm, motion and a branded ending." } },
  { id: "work-15", dur: "0:25", sec: 24.68, orient: "vertical", filters: ["commercial", "reels"],
    ru: { t: "Дети и библиотека / Reels застройщика", c: "Commercial / Real Estate Reels", d: "Семейная сцена и аккуратная social-подача для жилого комплекса." },
    en: { t: "Kids and library / developer reel", c: "Commercial / Real Estate Reels", d: "A family scene and careful social presentation for a residential complex." } },
  { id: "work-20", dur: "0:21", sec: 20.68, orient: "vertical", filters: ["commercial", "reels"],
    ru: { t: "Office sales / Reels отдела продаж", c: "Commercial / Real Estate Reels", d: "Вертикальный брендовый ролик с людьми, локацией и финальным фирменным блоком." },
    en: { t: "Office sales / sales team reel", c: "Commercial / Real Estate Reels", d: "A vertical branded reel with people, the location and a closing brand block." } },
  { id: "work-06", dur: "2:01", sec: 120.75, orient: "vertical", filters: ["digital", "reels"],
    ru: { t: "Digital fashion story / вертикальная история", c: "Digital Video / Vertical", d: "Кинематографичная героиня и рекламная атмосфера в полной вертикальной истории." },
    en: { t: "Digital fashion story / vertical story", c: "Digital Video / Vertical", d: "A cinematic heroine and an advertising mood in a full vertical story." } },
  { id: "work-04", dur: "1:53", sec: 112.96, orient: "horizontal", filters: ["commercial"],
    ru: { t: "Sketch TZ / постановочный скетч", c: "Scripted / Sketch", d: "Постановочная среда, диалоговая структура, смена планов и предметные детали." },
    en: { t: "Sketch TZ / staged sketch", c: "Scripted / Sketch", d: "A staged setting, dialogue structure, shot changes and prop details." } },
  { id: "work-05", dur: "0:07", sec: 6.76, orient: "horizontal", filters: ["commercial"],
    ru: { t: "Короткий промо-фрагмент / компенсация", c: "Archive / Fragment", d: "Архивный монтажный фрагмент с предметным кадром и брендовым финалом." },
    en: { t: "Short promo fragment / compensation", c: "Archive / Fragment", d: "An archival edit fragment with a product shot and a branded ending." } },
  { id: "work-07", dur: "0:46", sec: 46.32, orient: "horizontal", filters: ["event", "commercial"],
    ru: { t: "Octopus TEST / корпоративный тест", c: "Event / Corporate", d: "Репортажная сборка встреч, людей и рабочей атмосферы компании." },
    en: { t: "Octopus TEST / corporate test", c: "Event / Corporate", d: "A reportage cut of meetings, people and the company's working atmosphere." } },
  { id: "work-08", dur: "0:19", sec: 18.6, orient: "vertical", filters: ["reels"],
    ru: { t: "Lifestyle Reels / вертикальный тест", c: "Reels / Lifestyle", d: "Короткий lifestyle-ролик с понятным героем и визуальной лёгкостью." },
    en: { t: "Lifestyle Reels / vertical test", c: "Reels / Lifestyle", d: "A short lifestyle reel with a clear hero and visual lightness." } },
  { id: "work-09", dur: "11:02", sec: 662.44, orient: "horizontal", filters: ["long"],
    ru: { t: "Genekologiy / экспертное видео", c: "Long-form / Expert", d: "Полный длинный разговорный материал с аккуратной медицинской подачей." },
    en: { t: "Genekologiy / expert video", c: "Long-form / Expert", d: "A full-length conversation piece with careful medical presentation." } },
  { id: "work-10", dur: "0:24", sec: 23.9, orient: "vertical", filters: ["digital", "reels"],
    ru: { t: "Характерный персонаж / вертикальная сцена", c: "Digital Video / Reels", d: "Цифровая генерация и вертикальная сцена с характерным персонажем." },
    en: { t: "Character scene / vertical", c: "Digital Video / Reels", d: "Digital generation and a vertical scene with a distinctive character." } },
  { id: "work-16", dur: "1:39", sec: 99.08, orient: "horizontal", filters: ["commercial", "event"],
    ru: { t: "Amore дети / сервисный ролик", c: "Service / Family", d: "Локация, процесс и живые эмоции в спокойном сервисном формате." },
    en: { t: "Amore kids / service video", c: "Service / Family", d: "Location, process and live emotions in a calm service format." } },
  { id: "work-18", dur: "0:10", sec: 10.2, orient: "vertical", filters: ["commercial", "reels"],
    ru: { t: "Reels for tape / строительный ролик", c: "Commercial / Real Estate Reels", d: "Короткий branded reel: объект и бренд за несколько секунд." },
    en: { t: "Reels for tape / construction reel", c: "Commercial / Real Estate Reels", d: "A short branded reel: the property and the brand in a few seconds." } },
  { id: "work-19", dur: "0:44", sec: 43.76, orient: "horizontal", filters: ["commercial"],
    ru: { t: "Ross 20 Lit / ролик объекта", c: "Commercial / Real Estate", d: "Архивная рекламная работа с объектом, человеком и графическими акцентами." },
    en: { t: "Ross 20 Lit / property video", c: "Commercial / Real Estate", d: "An archival advertising piece with the property, a person and graphic accents." } },
  { id: "work-22", dur: "5:41", sec: 341.2, orient: "horizontal", filters: ["long", "commercial"],
    ru: { t: "Amore LaVita Massage / экспертный ролик", c: "Service / Expert", d: "Полное объясняющее видео с экспертом и понятной подачей услуги." },
    en: { t: "Amore LaVita Massage / expert video", c: "Service / Expert", d: "A full explainer video with an expert and a clear presentation of the service." } },
  { id: "work-23", dur: "0:07", sec: 6.76, orient: "horizontal", filters: ["commercial"],
    ru: { t: "Temp Standart / короткий дубль", c: "Archive / Fragment", d: "Короткий архивный дубль с предметным кадром и брендовым финалом." },
    en: { t: "Temp Standart / short take", c: "Archive / Fragment", d: "A short archival take with a product shot and a branded ending." } },
  { id: "work-24", dur: "3:15", sec: 195.48, orient: "horizontal", filters: ["event"],
    ru: { t: "Vasilisa / детское событие", c: "Event / Family", d: "Полный событийный ролик с живыми эмоциями, детьми и сценой." },
    en: { t: "Vasilisa / kids' event", c: "Event / Family", d: "A full event video with live emotions, children and the stage." } },
  { id: "work-26", dur: "12:19", sec: 739.44, orient: "horizontal", filters: ["long"],
    ru: { t: "Как помочь своему организму", c: "Long-form / Expert", d: "Полный обучающий материал со спикером для YouTube и образовательных площадок." },
    en: { t: "How to help your body", c: "Long-form / Expert", d: "A full educational video with a speaker for YouTube and learning platforms." } },
];

const SORTED = [...WORKS].sort((a, b) => (a.rank ?? 100) - (b.rank ?? 100) || a.id.localeCompare(b.id));
const TOTAL_SEC = WORKS.reduce((s, w) => s + w.sec, 0);
/* Backup media host (used only if the primary host resets the connection) */
const MIRRORS = { "work-01":"12","work-02":"09","work-03":"05","work-04":"01","work-05":"03","work-06":"07","work-07":"14","work-08":"10","work-09":"03","work-10":"15","work-11":"10","work-12":"11","work-13":"13","work-14":"11","work-15":"09","work-16":"06","work-17":"13","work-18":"02","work-19":"15","work-20":"10","work-21":"14","work-22":"08","work-23":"10","work-24":"04","work-25":"12","work-26":"02","work-27":"10","work-28":"10" };
const mirrorSrc = (w) => `https://white-list-media-${MIRRORS[w.id]}.kimi.page/${w.id}.mp4`;

/* ---------- Icons ---------- */
const SVG = {
  arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  arrowUp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
  play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21"/></svg>',
  check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  left: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  right: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  zap: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
  wand: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M3 8h4"/><path d="M17 18h4"/></svg>',
  rocket: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  playRect: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
  heart: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  briefcase: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  msg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.99-5.54 10.37-7.4 12.28a1 1 0 0 1-1.2 0C9.54 20.37 4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  volume: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.7a.76.76 0 0 0-1.2-.53l-5.16 4.3H2.5a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 .5.5h2.14l5.16 4.3a.76.76 0 0 0 1.2-.53Z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  rotate: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
};

/* ---------- Dictionaries ---------- */
const TASK_KEYS = ["reels", "commercial", "digital", "youtube", "wedding"];
const T = {
  ru: {
    docTitle: "WHITE LIST — видеомонтаж для брендов и экспертов",
    docDesc: "Рекламные ролики, Reels и product-видео для брендов и экспертов. 28 полных работ, монтаж с 2011 года. Свадьбы и travel-ролики — по запросу.",
    brandSmall: "video editor",
    navFormats: "Форматы",
    navWorks: "Работы",
    navProcess: "Процесс",
    navFaq: "Вопросы",
    navAria: "Основная навигация",
    headerCta: "Получить план ролика",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    heroKicker: "Олег Михайличенко · монтаж с 2011 года",
    heroTitleA: "Видео, которое ведёт",
    heroTitleB: "к заявке.",
    heroLead: "Рекламные ролики, Reels и product-видео для брендов и экспертов. От первого кадра и структуры до версий для каждой площадки.",
    heroCtaPrimary: "Подобрать формат ролика",
    heroCtaWorks: "Смотреть {n} работ",
    statVideos: "полных видео",
    statSince: "старт в профессии",
    statContent: "контента без обрезки",
    heroMute: "Фоновое шоурил без звука",
    heroSound: "Смотреть со звуком",
    heroSoundAria: "Смотреть шоурил со звуком",
    step1: "Задача",
    step2: "Формат и цена",
    step3: "Доказательства",
    step4: "Заявка",
    stepsAria: "Путь по сайту",
    ticker: ["COMMERCIAL", "REELS / SHORTS", "PRODUCT VIDEO", "LONG-FORM", "EVENT", "WEDDING", "TRAVEL"],
    tickerAria: "Направления работы",
    fitEyebrow: "01 / Ваша задача",
    fitTitleA: "Куда нужно",
    fitTitleB: "прийти?",
    fitLead: "Выберите результат. Сайт подставит нужный формат в бриф и покажет подходящий следующий шаг.",
    fitPick: "Подобрать решение",
    fit: [
      { n: "01", icon: "rocket", title: "Запустить продукт", text: "Показать товар, услугу или новый проект так, чтобы зритель понял ценность и следующий шаг.", task: "commercial" },
      { n: "02", icon: "zap", title: "Усилить соцсети", text: "Собрать вертикальный ролик с быстрым входом, понятной мыслью и версией для площадки.", task: "reels" },
      { n: "03", icon: "wand", title: "Создать digital-визуал", text: "Добавить персонажа, товарную сцену или мир, который сложно снять обычной камерой.", task: "digital" },
      { n: "04", icon: "playRect", title: "Упаковать экспертизу", text: "Выстроить длинный материал, очистить звук и подготовить короткие фрагменты для знакомства.", task: "youtube" },
      { n: "05", icon: "heart", title: "Сохранить событие", text: "Свадебный фильм или travel-ролик из ваших исходников. Примеры таких работ присылаю по запросу.", task: "wedding" },
    ],
    servicesEyebrow: "02 / Формат и бюджет",
    servicesTitleA: "Выберите",
    servicesTitleB: "точку старта.",
    servicesLead: "Стартовые цены и состав работ видны сразу. Точную смету фиксирую после просмотра исходников.",
    offerBadge: "Частый выбор для запуска",
    offerBestLabel: "Кому подходит",
    offerBtn: "Обсудить этот формат",
    offerRequestNote: "Примеры — по запросу",
    offers: [
      { n: "01", icon: "zap", title: "Reels / Shorts", price: "от 7 000 ₽", text: "Для регулярных вертикальных роликов и коротких рекламных связок.", task: "reels", best: "Экспертам, брендам и локальному бизнесу",
        list: ["Структура и монтаж", "Музыка, субтитры и базовый цвет", "1–2 круга правок"] },
      { n: "02", icon: "rocket", title: "Рекламный креатив", price: "от 15 000 ₽", text: "Для запуска продукта, услуги или рекламной кампании с понятным оффером.", task: "commercial", best: "Запускам, застройщикам и коммерческим проектам", featured: true,
        list: ["Хук и сценарная логика", "Титры, графика и финальный CTA", "Версии под выбранную площадку"] },
      { n: "03", icon: "wand", title: "Digital product video", price: "от 20 000 ₽", text: "Для товарных историй, персонажей и визуальных сцен без полноценной съёмки.", task: "digital", best: "Маркетплейсам, fashion и digital-продуктам",
        list: ["Цифровые сцены и товарный образ", "Модель или персонаж под задачу", "Сборка ролика и рекламный финал"] },
      { n: "04", icon: "playRect", title: "YouTube / long-form", price: "от 20 000 ₽", text: "Для интервью, экспертных выпусков и материалов, где важно удержать внимание.", task: "youtube", best: "Экспертам, образованию и личным брендам",
        list: ["Чистка исходников и структура", "Звук, перебивки и титры", "Короткие нарезки по договорённости"] },
      { n: "05", icon: "heart", title: "Свадьбы и travel-ролики", price: "по запросу", text: "Свадебный фильм, ролик путешествия или семейный монтаж из ваших исходников. Примеры этих работ присылаю по запросу.", task: "wedding", best: "Парам, семьям и организаторам событий", request: true,
        list: ["Длинный фильм и короткий тизер", "Музыка, цвет и нежный ритм события", "Вертикальные версии для соцсетей"] },
    ],
    worksEyebrow: "03 / Доказательства",
    worksTitleA: "Смотрите",
    worksTitleB: "полные работы.",
    worksLead: "28 проектов в разных форматах. Каждый ролик открывается с начала и играет до конца: со звуком, перемоткой и полным экраном.",
    filters: [["all", "Все работы"], ["digital", "Digital / Product"], ["commercial", "Реклама"], ["reels", "Reels / Shorts"], ["long", "Long-form"], ["event", "События"]],
    filtersAria: "Фильтр работ",
    searchPlaceholder: "Найти проект…",
    searchAria: "Поиск по работам",
    searchClear: "Очистить поиск",
    projectsCount: "проектов",
    worksHint: "нажмите на обложку, чтобы смотреть",
    top: "TOP",
    fullVersion: "Полная версия",
    watchAria: "Смотреть полное видео",
    posterAlt: "Кадр из проекта",
    emptyTitle: "Ничего не найдено",
    emptyText: "Попробуйте другой запрос или сбросьте фильтр.",
    emptyBtn: "Показать все 28 работ",
    manifestEyebrow: "Подход",
    revEyebrow: "Отзывы",
    revTitle: "Отзывы о работе — на Авито.",
    revText: "Живые отзывы клиентов собраны на моём профиле Авито. Их нельзя подделать со стороны сайта — откройте профиль и проверьте сами.",
    revBtn: "Смотреть отзывы на Авито",
    revNote: "Откроется в новой вкладке",
    manifestTitleA: "В каждом ролике",
    manifestTitleB: "есть маршрут.",
    manifestP1: "Первый кадр обещает пользу. Следующие сцены раскрывают продукт и снимают сомнения. Финал показывает, что сделать дальше.",
    manifestP2: "Соединяю операторский опыт, классический монтаж и современные digital-инструменты под конкретную задачу бизнеса.",
    principles: [
      { n: "01", t: "Хук", d: "Первые секунды дают зрителю причину остаться." },
      { n: "02", t: "Аргументы", d: "Кадры отвечают на вопросы о продукте в понятном порядке." },
      { n: "03", t: "Действие", d: "Финал помогает написать, купить или посмотреть дальше." },
    ],
    bizEyebrow: "Для компаний",
    bizTitle: "Работаю с компаниями и командами.",
    bizText: "Могу стать вашим монтажёром на проект или на постоянной основе: быстро вхожу в задачу, работаю по ТЗ и сдаю ролики в оговорённые сроки.",
    bizBullets: [
      "Разовый проект или регулярный поток роликов",
      "Удалённо, московское время, на связи каждый день",
      "Опыт с застройщиками, фитнесом, beauty и сервисами",
      "Этапы и смета фиксируются до старта работ",
    ],
    bizFacts: [
      { v: "2011", l: "старт в профессии" },
      { v: "28", l: "полных работ в витрине" },
      { v: "Remote", l: "работаю удалённо" },
      { v: "1–2", l: "круга правок в базовых форматах" },
    ],
    bizCta: "Обсудить сотрудничество",
    processEyebrow: "04 / Процесс",
    processTitleA: "От брифа",
    processTitleB: "до запуска.",
    processLead: "Вы видите, что происходит на каждом этапе и какой результат получаете.",
    processCta: "Обсудить исходники",
    processSteps: [
      { n: "01", t: "Задача и материалы", d: "Смотрю исходники, уточняю аудиторию, площадку, результат и ограничения." },
      { n: "02", t: "Структура и смета", d: "Согласуем хук, порядок аргументов, объём работ, стоимость и срок." },
      { n: "03", t: "Монтаж и правки", d: "Собираю ритм, звук, цвет, титры и цифровые сцены. Вы проверяете согласованные этапы." },
      { n: "04", t: "Версии для площадок", d: "Передаю мастер-ролик и оговорённые форматы для рекламы, соцсетей или карточки." },
    ],
    faqEyebrow: "05 / Перед стартом",
    faqTitleA: "Что обычно",
    faqTitleB: "уточняют.",
    faqLead: "Цена, сроки, исходники и правки — ответы на главные вопросы до первого сообщения.",
    faq: [
      { q: "Сколько будет стоить мой ролик?", a: "На странице указаны стартовые цены. Точную сумму называю после просмотра исходников: она зависит от объёма материала, цифровых сцен, графики и количества версий." },
      { q: "Когда будет готово?", a: "Срок зависит от задачи и исходников. До начала монтажа согласуем объём работ, этапы и дату готовности, чтобы вы понимали план." },
      { q: "Можно использовать съёмку с телефона?", a: "Да. Сначала отберу сильные кадры и проверю звук. Если материалу не хватает наглядности, предложу титры, графику, перебивки или цифровые сцены." },
      { q: "Как проходят правки?", a: "Сначала согласуем структуру и референсы. Количество кругов фиксируется в предложении; у Reels в базовый формат входят 1–2 круга." },
      { q: "Монтируете свадьбы и путешествия?", a: "Да. Свадебные фильмы и travel-ролики собираю из ваших исходников: длинный фильм, тизер и вертикальные версии. Примеры таких работ присылаю по запросу в личные сообщения." },
      { q: "Работаете с компаниями на постоянной основе?", a: "Да. Возможен разовый проект или регулярное производство роликов: объём, этапы и смету фиксируем до старта." },
      { q: "Что нужно для старта?", a: "Достаточно описать продукт, площадку и желаемый результат. Если есть исходники, приложите ссылку. Если формат пока неясен, выберите в брифе «Нужен совет»." },
    ],
    contactEyebrow: "06 / Ваш проект",
    contactTitleA: "Получите план",
    contactTitleB: "своего ролика.",
    contactLead: "Расскажите о задаче. Сайт соберёт готовое сообщение и откроет Telegram — вы проверите текст перед отправкой.",
    contactAssurance: ["2 обязательных поля", "Бесплатный разбор исходников", "Детали можно обсудить в чате"],
    telegramLabel: "Telegram",
    phoneLabel: "Телефон",
    briefLabel: "Короткий бриф",
    briefSteps: "01 → 02 → Telegram",
    fieldName: "Как к вам обращаться *",
    fieldNamePh: "Имя или компания",
    fieldContact: "Куда ответить *",
    fieldContactPh: "Telegram, телефон или почта",
    fieldTask: "Что нужно сделать",
    fieldGoal: "Задача и ссылка на материалы",
    fieldGoalNote: "необязательно",
    fieldGoalPh: "Что за продукт, где будет ролик, какой результат нужен…",
    tasks: {
      reels: "Reels / Shorts",
      commercial: "Рекламный ролик / product video",
      digital: "Digital-видео / товарная сцена",
      youtube: "YouTube / длинное видео",
      wedding: "Свадебный / travel-ролик",
      advice: "Нужен совет по формату",
    },
    briefSubmit: "Получить план ролика в Telegram",
    briefNote: "Ничего не отправляется автоматически: вы контролируете сообщение в Telegram.",
    statusCopied: "Заявка скопирована. Вставьте её в открывшийся чат Telegram.",
    statusManual: "Открылся Telegram. Скопируйте данные из формы вручную, если текст не появился.",
    msgGreeting: "Олег, добрый день! Хочу обсудить видео.",
    msgName: "Имя / компания",
    msgContact: "Куда ответить",
    msgTask: "Формат",
    msgGoal: "Задача и материалы",
    msgGoalEmpty: "обсудим в переписке",
    msgFooter: "Заявка с сайта WHITE LIST.",
    footerTags: "Монтаж · Digital · Реклама · Reels · YouTube",
    toTop: "Наверх",
    mobileCta: "Получить план ролика",
    modalFull: "Полная версия · без обрезки",
    modalClose: "Закрыть видео",
    modalLoading: "Загружаю ролик…",
    modalErrorTitle: "Видео не загрузилось",
    modalErrorText: "Проверьте соединение и попробуйте ещё раз.",
    modalRetry: "Повторить загрузку",
    modalEnded: "Ролик просмотрен до конца",
    modalAgain: "Ещё раз",
    modalNext: "Следующая работа",
    modalPrevAria: "Предыдущая работа",
    modalNextAria: "Следующая работа",
    modalFooterHint: "Звук · перемотка · полный экран доступны в плеере",
    modalWatched: "Просмотрено",
    modalOf: "из",
    videoAria: "Полное видео",
  },
  en: {
    docTitle: "WHITE LIST — video editing for brands and experts",
    docDesc: "Commercial videos, Reels and product videos for brands and experts. 28 full works, editing since 2011. Weddings and travel films on request.",
    brandSmall: "video editor",
    navFormats: "Formats",
    navWorks: "Works",
    navProcess: "Process",
    navFaq: "FAQ",
    navAria: "Main navigation",
    headerCta: "Get a video plan",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    heroKicker: "Oleg Mikhaylichenko · video editing since 2011",
    heroTitleA: "Video that leads",
    heroTitleB: "to an inquiry.",
    heroLead: "Commercial videos, Reels and product videos for brands and experts. From the first frame and structure to versions for every platform.",
    heroCtaPrimary: "Find your video format",
    heroCtaWorks: "Watch {n} works",
    statVideos: "full videos",
    statSince: "started in the profession",
    statContent: "of uncut content",
    heroMute: "Background showreel without sound",
    heroSound: "Watch with sound",
    heroSoundAria: "Watch the showreel with sound",
    step1: "Your goal",
    step2: "Format & price",
    step3: "Proof",
    step4: "Inquiry",
    stepsAria: "Site path",
    ticker: ["COMMERCIAL", "REELS / SHORTS", "PRODUCT VIDEO", "LONG-FORM", "EVENT", "WEDDING", "TRAVEL"],
    tickerAria: "Areas of work",
    fitEyebrow: "01 / Your goal",
    fitTitleA: "Where do you need",
    fitTitleB: "to get?",
    fitLead: "Pick a result. The site puts the right format into the brief and shows the fitting next step.",
    fitPick: "Find the solution",
    fit: [
      { n: "01", icon: "rocket", title: "Launch a product", text: "Show a product, service or new project so the viewer understands the value and the next step.", task: "commercial" },
      { n: "02", icon: "zap", title: "Boost socials", text: "Build a vertical video with a fast entry, a clear message and a version for the platform.", task: "reels" },
      { n: "03", icon: "wand", title: "Create digital visuals", text: "Add a character, a product scene or a world that a regular camera cannot capture.", task: "digital" },
      { n: "04", icon: "playRect", title: "Package expertise", text: "Structure long material, clean the sound and prepare short fragments for introductions.", task: "youtube" },
      { n: "05", icon: "heart", title: "Keep the event", text: "A wedding film or travel video edited from your footage. Examples of this work are sent on request.", task: "wedding" },
    ],
    servicesEyebrow: "02 / Format and budget",
    servicesTitleA: "Choose",
    servicesTitleB: "your starting point.",
    servicesLead: "Starting prices and scope are visible upfront. The exact estimate is fixed after I review your footage.",
    offerBadge: "Popular choice for launches",
    offerBestLabel: "Best for",
    offerBtn: "Discuss this format",
    offerRequestNote: "Examples on request",
    offers: [
      { n: "01", icon: "zap", title: "Reels / Shorts", price: "from 7 000 ₽", text: "For regular vertical videos and short ad bundles.", task: "reels", best: "Experts, brands and local businesses",
        list: ["Structure and editing", "Music, captions and basic color", "1–2 revision rounds"] },
      { n: "02", icon: "rocket", title: "Ad creative", price: "from 15 000 ₽", text: "For launching a product, service or ad campaign with a clear offer.", task: "commercial", best: "Launches, developers and commercial projects", featured: true,
        list: ["Hook and story logic", "Titles, graphics and a final CTA", "Versions for the chosen platform"] },
      { n: "03", icon: "wand", title: "Digital product video", price: "from 20 000 ₽", text: "For product stories, characters and visual scenes without a full shoot.", task: "digital", best: "Marketplaces, fashion and digital products",
        list: ["Digital scenes and product imagery", "A model or character for the task", "Video assembly and an advertising ending"] },
      { n: "04", icon: "playRect", title: "YouTube / long-form", price: "from 20 000 ₽", text: "For interviews, expert episodes and materials where retention matters.", task: "youtube", best: "Experts, education and personal brands",
        list: ["Footage cleanup and structure", "Sound, b-roll and titles", "Short cuts as agreed"] },
      { n: "05", icon: "heart", title: "Weddings & travel films", price: "on request", text: "A wedding film, travel video or family edit from your footage. Examples of this work are sent on request.", task: "wedding", best: "Couples, families and event organizers", request: true,
        list: ["Long film plus a short teaser", "Music, color and the gentle rhythm of the event", "Vertical versions for social media"] },
    ],
    worksEyebrow: "03 / Proof",
    worksTitleA: "Watch",
    worksTitleB: "full works.",
    worksLead: "28 projects in different formats. Every video opens from the start and plays to the end: with sound, seeking and fullscreen.",
    filters: [["all", "All works"], ["digital", "Digital / Product"], ["commercial", "Commercial"], ["reels", "Reels / Shorts"], ["long", "Long-form"], ["event", "Events"]],
    filtersAria: "Works filter",
    searchPlaceholder: "Find a project…",
    searchAria: "Search works",
    searchClear: "Clear search",
    projectsCount: "projects",
    worksHint: "click a cover to watch",
    top: "TOP",
    fullVersion: "Full version",
    watchAria: "Watch the full video",
    posterAlt: "Frame from the project",
    emptyTitle: "Nothing found",
    emptyText: "Try another query or reset the filter.",
    emptyBtn: "Show all 28 works",
    manifestEyebrow: "Approach",
    revEyebrow: "Reviews",
    revTitle: "Client reviews — on Avito.",
    revText: "Real client reviews live on my Avito profile. They cannot be faked from this site — open the profile and check them yourself.",
    revBtn: "View reviews on Avito",
    revNote: "Opens in a new tab",
    manifestTitleA: "Every video has",
    manifestTitleB: "a route.",
    manifestP1: "The first frame promises value. The next scenes reveal the product and remove doubts. The ending shows what to do next.",
    manifestP2: "I combine camera experience, classic editing and modern digital tools for the specific task of the business.",
    principles: [
      { n: "01", t: "Hook", d: "The first seconds give the viewer a reason to stay." },
      { n: "02", t: "Arguments", d: "Shots answer questions about the product in a clear order." },
      { n: "03", t: "Action", d: "The ending helps the viewer write, buy or keep watching." },
    ],
    bizEyebrow: "For companies",
    bizTitle: "I work with companies and teams.",
    bizText: "I can be your video editor for a project or on an ongoing basis: I onboard fast, work to the brief and deliver on agreed deadlines.",
    bizBullets: [
      "One-off project or a regular flow of videos",
      "Remote, Moscow time, available every day",
      "Experience with developers, fitness, beauty and services",
      "Stages and estimate are fixed before the work starts",
    ],
    bizFacts: [
      { v: "2011", l: "started in the profession" },
      { v: "28", l: "full works in the showcase" },
      { v: "Remote", l: "working remotely" },
      { v: "1–2", l: "revision rounds in base formats" },
    ],
    bizCta: "Discuss cooperation",
    processEyebrow: "04 / Process",
    processTitleA: "From brief",
    processTitleB: "to launch.",
    processLead: "You see what happens at each stage and what result you get.",
    processCta: "Discuss your footage",
    processSteps: [
      { n: "01", t: "Goal and materials", d: "I review the footage and clarify the audience, platform, result and constraints." },
      { n: "02", t: "Structure and estimate", d: "We agree the hook, order of arguments, scope, cost and deadline." },
      { n: "03", t: "Editing and revisions", d: "I assemble rhythm, sound, color, titles and digital scenes. You review the agreed stages." },
      { n: "04", t: "Platform versions", d: "I deliver the master video and the agreed formats for ads, socials or product cards." },
    ],
    faqEyebrow: "05 / Before we start",
    faqTitleA: "What people usually",
    faqTitleB: "ask.",
    faqLead: "Price, timelines, footage and revisions — answers to the main questions before the first message.",
    faq: [
      { q: "How much will my video cost?", a: "Starting prices are listed on this page. The exact figure comes after I review your footage: it depends on the amount of material, digital scenes, graphics and the number of versions." },
      { q: "When will it be ready?", a: "The timeline depends on the task and footage. Before editing starts we agree the scope, stages and delivery date, so you know the plan." },
      { q: "Can you use phone footage?", a: "Yes. First I select the strong shots and check the sound. If the material needs more clarity, I suggest titles, graphics, b-roll or digital scenes." },
      { q: "How do revisions work?", a: "First we agree the structure and references. The number of rounds is fixed in the offer; Reels include 1–2 rounds in the base format." },
      { q: "Do you edit weddings and travel?", a: "Yes. Wedding films and travel videos are edited from your footage: a long film, a teaser and vertical versions. Examples of this work are sent on request in private messages." },
      { q: "Do you work with companies long-term?", a: "Yes. A one-off project or regular video production are both possible: scope, stages and estimate are fixed before the start." },
      { q: "What do I need to start?", a: "Just describe the product, platform and desired result. If you have footage, add a link. If the format is unclear, pick “Need advice” in the brief." },
    ],
    contactEyebrow: "06 / Your project",
    contactTitleA: "Get a plan",
    contactTitleB: "for your video.",
    contactLead: "Tell me about the task. The site builds a ready message and opens Telegram — you check the text before sending.",
    contactAssurance: ["Only 2 required fields", "Free review of your footage", "Details can be discussed in chat"],
    telegramLabel: "Telegram",
    phoneLabel: "Phone",
    briefLabel: "Short brief",
    briefSteps: "01 → 02 → Telegram",
    fieldName: "How to address you *",
    fieldNamePh: "Name or company",
    fieldContact: "Where to reply *",
    fieldContactPh: "Telegram, phone or email",
    fieldTask: "What needs to be done",
    fieldGoal: "Task and link to materials",
    fieldGoalNote: "optional",
    fieldGoalPh: "What product, where the video will run, what result is needed…",
    tasks: {
      reels: "Reels / Shorts",
      commercial: "Commercial video / product video",
      digital: "Digital video / product scene",
      youtube: "YouTube / long video",
      wedding: "Wedding / travel film",
      advice: "Need advice on the format",
    },
    briefSubmit: "Get the video plan in Telegram",
    briefNote: "Nothing is sent automatically: you control the message in Telegram.",
    statusCopied: "Inquiry copied. Paste it into the Telegram chat that opened.",
    statusManual: "Telegram opened. Copy the form data manually if the text did not appear.",
    msgGreeting: "Hi Oleg! I'd like to discuss a video.",
    msgName: "Name / company",
    msgContact: "Reply to",
    msgTask: "Format",
    msgGoal: "Task and materials",
    msgGoalEmpty: "let's discuss in chat",
    msgFooter: "Inquiry from the WHITE LIST website.",
    footerTags: "Editing · Digital · Commercial · Reels · YouTube",
    toTop: "Back to top",
    mobileCta: "Get a video plan",
    modalFull: "Full version · uncut",
    modalClose: "Close video",
    modalLoading: "Loading the video…",
    modalErrorTitle: "Video failed to load",
    modalErrorText: "Check your connection and try again.",
    modalRetry: "Retry loading",
    modalEnded: "Video watched to the end",
    modalAgain: "Watch again",
    modalNext: "Next work",
    modalPrevAria: "Previous work",
    modalNextAria: "Next work",
    modalFooterHint: "Sound · seeking · fullscreen available in the player",
    modalWatched: "Watched",
    modalOf: "of",
    videoAria: "Full video",
  },
};

/* ---------- State ---------- */
const state = {
  lang: localStorage.getItem("wl-lang") === "en" ? "en" : "ru",
  filter: "all",
  query: "",
  task: "commercial",
};
let savedOverflow = "";
const $root = document.getElementById("root");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (sec) => {
  const t = Math.max(0, Math.floor(sec));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};
const videoSrc = (w) => `./videos/${w.id}.mp4`;
const posterSrc = (w) => `./posters/${w.id}.jpg`;

/* ---------- Renderers ---------- */
function render() {
  const t = T[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.docTitle;
  document.querySelector('meta[name="description"]').setAttribute("content", t.docDesc);
  $root.innerHTML = `
  <div class="site-shell" id="top">
    <header class="site-header">
      <a class="brand" href="#top" aria-label="WHITE LIST — ${esc(t.toTop)}">
        <span class="brand__mark">WL</span>
        <span>WHITE LIST<small>${esc(t.brandSmall)}</small></span>
      </a>
      <nav class="main-nav" id="mainNav" aria-label="${esc(t.navAria)}">
        <a href="#services">${esc(t.navFormats)}</a>
        <a href="#works">${esc(t.navWorks)} <sup>${WORKS.length}</sup></a>
        <a href="#process">${esc(t.navProcess)}</a>
        <a href="#faq">${esc(t.navFaq)}</a>
      </nav>
      <div class="lang-toggle" role="group" aria-label="Language / Язык">
        <button type="button" class="${state.lang === "ru" ? "is-active" : ""}" data-lang="ru">RU</button>
        <button type="button" class="${state.lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
      </div>
      <a class="header-cta" href="#contacts">${esc(t.headerCta)} ${SVG.arrow}</a>
      <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-label="${esc(t.menuOpen)}">${SVG.menu}</button>
    </header>

    <main>
      <section class="hero" aria-labelledby="hero-title">
        <video class="hero__video" src="${videoSrc(SORTED[0])}" poster="${posterSrc(SORTED[0])}" autoplay muted loop playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>
        <div class="hero__scrim"></div>
        <button class="hero__sound" type="button" data-open="${SORTED[0].id}" aria-label="${esc(t.heroSoundAria)}: ${esc(SORTED[0][state.lang].t)}">
          ${SVG.play}<span>${esc(t.heroSound)}</span><strong>${SORTED[0].dur}</strong>
        </button>
        <div class="hero__copy">
          <div class="hero__kicker"><span></span> ${esc(t.heroKicker)}</div>
          <h1 id="hero-title">${esc(t.heroTitleA)} <span>${esc(t.heroTitleB)}</span></h1>
          <p>${esc(t.heroLead)}</p>
          <div class="hero__actions">
            <a class="button button--acid" href="#fit">${esc(t.heroCtaPrimary)} ${SVG.arrow}</a>
            <a class="button button--glass" href="#works">${esc(t.heroCtaWorks.replace("{n}", WORKS.length))} ${SVG.arrowUp}</a>
          </div>
          <div class="hero__stats" aria-label="${esc(t.statVideos)}">
            <div><strong>${WORKS.length}</strong><span>${esc(t.statVideos)}</span></div>
            <div><strong>2011</strong><span>${esc(t.statSince)}</span></div>
            <div><strong>${fmt(TOTAL_SEC)}</strong><span>${esc(t.statContent)}</span></div>
          </div>
        </div>
        <div class="hero__mute">${SVG.volume} ${esc(t.heroMute)}</div>
        <nav class="hero__steps" aria-label="${esc(t.stepsAria)}">
          <a href="#fit"><span>01</span><strong>${esc(t.step1)}</strong></a>
          <a href="#services"><span>02</span><strong>${esc(t.step2)}</strong></a>
          <a href="#works"><span>03</span><strong>${esc(t.step3)}</strong></a>
          <a href="#contacts"><span>04</span><strong>${esc(t.step4)}</strong></a>
        </nav>
      </section>

      <div class="ticker" aria-label="${esc(t.tickerAria)}"><div>${t.ticker.map((x) => `${esc(x)} <span>✳</span>`).join(" ")}</div></div>

      <section class="fit section" id="fit" aria-labelledby="fit-title">
        <div class="section-heading">
          <div>
            <span class="eyebrow">${esc(t.fitEyebrow)}</span>
            <h2 id="fit-title">${esc(t.fitTitleA)}<br /><em>${esc(t.fitTitleB)}</em></h2>
          </div>
          <p>${esc(t.fitLead)}</p>
        </div>
        <div class="fit-grid">
          ${t.fit.map((f) => `
          <button type="button" class="fit-card ${state.task === f.task ? "is-selected" : ""}" data-task="${f.task}" aria-pressed="${state.task === f.task}">
            <span class="fit-card__top"><span>${f.n}</span>${SVG[f.icon]}</span>
            <h3>${esc(f.title)}</h3>
            <p>${esc(f.text)}</p>
            <span class="fit-card__link">${esc(t.fitPick)} ${SVG.arrow}</span>
          </button>`).join("")}
        </div>
      </section>

      <section class="services section" id="services" aria-labelledby="services-title">
        <div class="section-heading">
          <div>
            <span class="eyebrow">${esc(t.servicesEyebrow)}</span>
            <h2 id="services-title">${esc(t.servicesTitleA)}<br /><em>${esc(t.servicesTitleB)}</em></h2>
          </div>
          <p>${esc(t.servicesLead)}</p>
        </div>
        <div class="offer-grid">
          ${t.offers.map((o) => `
          <article class="offer-card ${o.featured ? "offer-card--featured" : ""} ${o.request ? "offer-card--request" : ""}">
            <div class="offer-card__top"><span>${o.n}</span>${SVG[o.icon]}</div>
            ${o.featured ? `<span class="offer-card__badge">${esc(t.offerBadge)}</span>` : ""}
            <h3>${esc(o.title)}</h3>
            <strong class="offer-card__price">${esc(o.price)}</strong>
            <p>${esc(o.text)}</p>
            <ul>${o.list.map((li) => `<li>${SVG.check}${esc(li)}</li>`).join("")}</ul>
            <div class="offer-card__best"><span>${esc(t.offerBestLabel)}</span><p>${esc(o.best)}</p></div>
            ${o.request ? `<span class="offer-card__note">${SVG.msg} ${esc(t.offerRequestNote)}</span>` : ""}
            <button class="button offer-card__button" type="button" data-task="${o.task}" data-target="contacts">${esc(t.offerBtn)} ${SVG.arrow}</button>
          </article>`).join("")}
        </div>
      </section>

      <section class="works-section section" id="works" aria-labelledby="works-title">
        <div class="section-heading">
          <div>
            <span class="eyebrow">${esc(t.worksEyebrow)}</span>
            <h2 id="works-title">${esc(t.worksTitleA)}<br /><em>${esc(t.worksTitleB)}</em></h2>
          </div>
          <p>${esc(t.worksLead)}</p>
        </div>
        <div class="works-toolbar">
          <div class="filter-list" role="group" aria-label="${esc(t.filtersAria)}">
            ${t.filters.map(([v, l]) => `<button type="button" class="filter-button ${state.filter === v ? "is-active" : ""}" data-filter="${v}" aria-pressed="${state.filter === v}">${esc(l)}</button>`).join("")}
          </div>
          <label class="search-box">
            ${SVG.search}
            <span class="sr-only">${esc(t.searchAria)}</span>
            <input id="workSearch" value="${esc(state.query)}" placeholder="${esc(t.searchPlaceholder)}" type="search" />
            ${state.query ? `<button type="button" id="searchClear" aria-label="${esc(t.searchClear)}">${SVG.x}</button>` : ""}
          </label>
        </div>
        <div class="works-count" id="worksCount"></div>
        <div id="worksArea"></div>
      </section>

      <section class="reviews-band" id="reviews" aria-labelledby="reviews-title">
        <div class="reviews-band__inner">
          <span class="eyebrow">${esc(t.revEyebrow)}</span>
          <h2 id="reviews-title">${esc(t.revTitle)}</h2>
          <p>${esc(t.revText)}</p>
          <a class="button button--acid reviews-band__btn" href="https://www.avito.ru/brands/263715b0b748c0947c790c0b02694802" target="_blank" rel="noreferrer">${esc(t.revBtn)} ${SVG.arrow}</a>
          <span class="reviews-band__note">${esc(t.revNote)}</span>
        </div>
      </section>

      <section class="manifest section" id="about" aria-labelledby="about-title">
        <div class="manifest__label"><span class="eyebrow">${esc(t.manifestEyebrow)}</span><span>WHITE LIST®</span></div>
        <div class="manifest__main">
          <h2 id="about-title">${esc(t.manifestTitleA)}<br /><span>${esc(t.manifestTitleB)}</span></h2>
          <div class="manifest__copy"><p>${esc(t.manifestP1)}</p><p>${esc(t.manifestP2)}</p></div>
        </div>
        <div class="principles">
          ${t.principles.map((p) => `<div><span>${p.n}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>`).join("")}
        </div>
      </section>

      <section class="business-band" id="business" aria-labelledby="business-title">
        <div class="business-band__inner">
          <div>
            <span class="eyebrow">${esc(t.bizEyebrow)}</span>
            <h2 id="business-title">${esc(t.bizTitle)}</h2>
            <p>${esc(t.bizText)}</p>
            <ul class="business-band__list">
              ${t.bizBullets.map((b) => `<li>${SVG.check}<span>${esc(b)}</span></li>`).join("")}
            </ul>
            <p style="margin-top:22px"><a class="button button--acid" href="#contacts">${esc(t.bizCta)} ${SVG.arrow}</a></p>
          </div>
          <div class="business-band__facts">
            ${t.bizFacts.map((f) => `<div class="business-band__fact"><strong>${esc(f.v)}</strong><span>${esc(f.l)}</span></div>`).join("")}
          </div>
        </div>
      </section>

      <section class="process section" id="process" aria-labelledby="process-title">
        <div class="process__intro">
          <span class="eyebrow">${esc(t.processEyebrow)}</span>
          <h2 id="process-title">${esc(t.processTitleA)}<br />${esc(t.processTitleB)}</h2>
          <p>${esc(t.processLead)}</p>
          <a class="button button--outline" href="#contacts">${esc(t.processCta)} ${SVG.arrow}</a>
        </div>
        <ol class="process__steps">
          ${t.processSteps.map((s) => `<li><span>${s.n}</span><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join("")}
        </ol>
      </section>

      <section class="faq section" id="faq" aria-labelledby="faq-title">
        <div class="section-heading">
          <div>
            <span class="eyebrow">${esc(t.faqEyebrow)}</span>
            <h2 id="faq-title">${esc(t.faqTitleA)}<br /><em>${esc(t.faqTitleB)}</em></h2>
          </div>
          <p>${esc(t.faqLead)}</p>
        </div>
        <div class="faq-grid">
          ${t.faq.map((f, i) => `<article><span>0${i + 1}</span><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></article>`).join("")}
        </div>
      </section>

      <section class="contact section" id="contacts" aria-labelledby="contact-title">
        <div class="contact__copy">
          <span class="eyebrow">${esc(t.contactEyebrow)}</span>
          <h2 id="contact-title">${esc(t.contactTitleA)}<br /><em>${esc(t.contactTitleB)}</em></h2>
          <p>${esc(t.contactLead)}</p>
          <div class="contact__assurance">
            ${t.contactAssurance.map((a) => `${SVG.check}<span>${esc(a)}</span>`).join("")}
          </div>
          <div class="contact__links">
            <a href="https://t.me/wise_video" target="_blank" rel="noreferrer"><span>${esc(t.telegramLabel)}</span><strong>@wise_video</strong>${SVG.arrow}</a>
            <a href="tel:+79064713314"><span>${esc(t.phoneLabel)}</span><strong>+7 906 471-33-14</strong>${SVG.arrow}</a>
          </div>
        </div>
        <form class="brief-form" id="briefForm">
          <div class="brief-form__heading"><span>${esc(t.briefLabel)}</span><strong>${esc(t.briefSteps)}</strong></div>
          <label><span>${esc(t.fieldName)}</span><input name="name" required placeholder="${esc(t.fieldNamePh)}" autocomplete="name" /></label>
          <label><span>${esc(t.fieldContact)}</span><input name="contact" required placeholder="${esc(t.fieldContactPh)}" autocomplete="email" /></label>
          <label><span>${esc(t.fieldTask)}</span>
            <select name="task" id="taskSelect">
              ${TASK_KEYS.map((k) => `<option value="${k}" ${state.task === k ? "selected" : ""}>${esc(t.tasks[k])}</option>`).join("")}
              <option value="advice" ${state.task === "advice" ? "selected" : ""}>${esc(t.tasks.advice)}</option>
            </select>
          </label>
          <label><span>${esc(t.fieldGoal)} <i>${esc(t.fieldGoalNote)}</i></span><textarea name="goal" rows="4" placeholder="${esc(t.fieldGoalPh)}"></textarea></label>
          <button class="button button--acid brief-form__submit" type="submit">${SVG.send} ${esc(t.briefSubmit)} ${SVG.msg}</button>
          <p class="form-status" id="formStatus" role="status" hidden></p>
          <small>${esc(t.briefNote)}</small>
        </form>
      </section>
    </main>

    <footer class="site-footer">
      <a class="brand" href="#top"><span class="brand__mark">WL</span><span>WHITE LIST<small>${esc(t.brandSmall)}</small></span></a>
      <p>${SVG.pin} ${esc(t.footerTags)}</p>
      <a href="#top">${esc(t.toTop)} ${SVG.arrowUp}</a>
    </footer>

    <a class="mobile-cta" href="#contacts">${SVG.msg} ${esc(t.mobileCta)}</a>
    <div id="modalHost"></div>
  </div>`;

  bindEvents();
  renderWorks();
}

function filteredWorks() {
  const q = state.query.trim().toLowerCase();
  return SORTED.filter((w) => {
    const okFilter = state.filter === "all" || w.filters.includes(state.filter);
    const text = `${w.ru.t} ${w.ru.c} ${w.ru.d} ${w.en.t} ${w.en.c} ${w.en.d}`.toLowerCase();
    return okFilter && (!q || text.includes(q));
  });
}

function renderWorks() {
  const t = T[state.lang];
  const list = filteredWorks();
  const count = document.getElementById("worksCount");
  const area = document.getElementById("worksArea");
  if (!count || !area) return;
  count.innerHTML = `<span>${String(list.length).padStart(2, "0")} ${esc(t.projectsCount)}</span><i></i><span>${esc(t.worksHint)}</span>`;
  if (!list.length) {
    area.innerHTML = `<div class="empty-state">${SVG.search}<h3>${esc(t.emptyTitle)}</h3><p>${esc(t.emptyText)}</p>
      <button class="button button--acid" type="button" id="resetFilters">${esc(t.emptyBtn)}</button></div>`;
    const rb = document.getElementById("resetFilters");
    if (rb) rb.addEventListener("click", () => { state.filter = "all"; state.query = ""; render(); });
    return;
  }
  area.innerHTML = `<div class="works-grid">${list.map((w, i) => {
    const L = w[state.lang];
    const lead = w.rank === 1 && state.filter === "all" && !state.query ? "work-card--lead" : "";
    return `<article class="work-card ${lead}">
      <button type="button" data-open="${w.id}" aria-label="${esc(t.watchAria)}: ${esc(L.t)}, ${w.dur}">
        <div class="work-card__media">
          <img src="${posterSrc(w)}" alt="${esc(t.posterAlt)} «${esc(L.t)}»" loading="${i < 4 ? "eager" : "lazy"}" />
          <span class="work-card__gradient"></span>
          <span class="work-card__number">${w.id.slice(-2)}</span>
          ${w.featured ? `<span class="work-card__featured">${esc(t.top)} ${w.rank}</span>` : ""}
          <span class="work-card__duration">${w.dur}</span>
          <span class="work-card__play">${SVG.play}</span>
        </div>
        <div class="work-card__body">
          <span>${esc(L.c)}</span>
          <h3>${esc(L.t)}</h3>
          <p>${esc(L.d)}</p>
          <div><span>${esc(t.fullVersion)} ${SVG.check}</span>${SVG.arrow}</div>
        </div>
      </button>
    </article>`;
  }).join("")}</div>`;
}

/* ---------- Modal ---------- */
function openModal(work) {
  const t = T[state.lang];
  const host = document.getElementById("modalHost");
  const idx = SORTED.findIndex((w) => w.id === work.id);
  const prev = SORTED[(idx - 1 + SORTED.length) % SORTED.length];
  const next = SORTED[(idx + 1) % SORTED.length];
  const L = work[state.lang];
  host.innerHTML = `
  <dialog class="video-dialog ${work.orient === "vertical" ? "video-dialog--vertical" : ""}" aria-labelledby="video-dialog-title">
    <div class="video-dialog__panel">
      <div class="video-dialog__topline">
        <span><i></i> ${esc(t.modalFull)}</span>
        <button class="icon-button" type="button" id="modalClose" aria-label="${esc(t.modalClose)}">${SVG.x}</button>
      </div>
      <div class="video-dialog__stage">
        <div class="video-loading" id="vLoading"><span></span> ${esc(t.modalLoading)}</div>
        <div class="video-error" id="vError" hidden>
          <strong>${esc(t.modalErrorTitle)}</strong>
          <span>${esc(t.modalErrorText)}</span>
          <button type="button" class="button button--acid" id="vRetry">${esc(t.modalRetry)}</button>
        </div>
        <video id="vPlayer" src="${videoSrc(work)}" poster="${posterSrc(work)}" controls autoplay playsinline preload="auto" aria-label="${esc(L.t)}. ${esc(t.videoAria)}">${esc(work.id)}</video>
        <div class="video-ended" id="vEnded" hidden>
          <span class="video-ended__check">${SVG.check}</span>
          <strong>${esc(t.modalEnded)}</strong>
          <div>
            <button type="button" class="button button--ghost" id="vAgain">${SVG.rotate} ${esc(t.modalAgain)}</button>
            <button type="button" class="button button--acid" id="vNext2">${esc(t.modalNext)} ${SVG.right}</button>
          </div>
        </div>
      </div>
      <div class="video-dialog__info">
        <div>
          <span class="eyebrow">${esc(L.c)}</span>
          <h2 id="video-dialog-title">${esc(L.t)}</h2>
          <p>${esc(L.d)}</p>
        </div>
        <div class="video-dialog__time" id="vTime" aria-label="${esc(t.modalWatched)} 0:00 ${esc(t.modalOf)} ${fmt(work.sec)}">
          <strong>0:00</strong><span>/ ${fmt(work.sec)}</span>
        </div>
      </div>
      <div class="video-dialog__footer">
        <span>${esc(t.modalFooterHint)}</span>
        <div>
          <button type="button" class="round-nav" id="vPrev" aria-label="${esc(t.modalPrevAria)}: ${esc(prev[state.lang].t)}">${SVG.left}</button>
          <span>${String(idx + 1).padStart(2, "0")} / ${SORTED.length}</span>
          <button type="button" class="round-nav" id="vNext" aria-label="${esc(t.modalNextAria)}: ${esc(next[state.lang].t)}">${SVG.right}</button>
        </div>
      </div>
    </div>
  </dialog>`;

  const dlg = host.querySelector("dialog");
  const player = host.querySelector("#vPlayer");
  const loading = host.querySelector("#vLoading");
  const errorBox = host.querySelector("#vError");
  const endedBox = host.querySelector("#vEnded");
  const timeBox = host.querySelector("#vTime");
  if (document.body.style.overflow !== "hidden") savedOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  dlg.showModal();

  const close = () => {
    clearWatch();
    player.pause();
    dlg.close();
    host.innerHTML = "";
    document.body.style.overflow = savedOverflow;
  };
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  host.querySelector("#modalClose").addEventListener("click", close);

  let attempts = 0;
  const MAX_ATTEMPTS = 8;
  let switched = false; // once on the backup host, stay on it
  let watchdog = null;
  const clearWatch = () => { if (watchdog) { clearTimeout(watchdog); watchdog = null; } };
  const kick = () => { player.load(); player.play().catch(() => {}); armWatchdog(); };
  function armWatchdog() {
    clearWatch();
    watchdog = setTimeout(() => {
      if (!document.body.contains(player) || player.readyState >= 3) return;
      attempts += 1;
      if (attempts >= MAX_ATTEMPTS) {
        loading.hidden = true;
        errorBox.hidden = false;
        return;
      }
      if (!switched) { switched = true; player.src = mirrorSrc(work); }
      loading.hidden = false;
      errorBox.hidden = true;
      kick();
    }, 10000);
  }
  const tryLoad = () => {
    errorBox.hidden = true;
    loading.hidden = false;
    if (attempts >= 2 && !switched) { switched = true; player.src = mirrorSrc(work); }
    kick();
  };
  armWatchdog();
  player.addEventListener("loadedmetadata", () => { loading.hidden = true; });
  player.addEventListener("canplay", () => { loading.hidden = true; clearWatch(); });
  player.addEventListener("timeupdate", () => {
    timeBox.querySelector("strong").textContent = fmt(player.currentTime);
    timeBox.setAttribute("aria-label", `${t.modalWatched} ${fmt(player.currentTime)} ${t.modalOf} ${fmt(player.duration || work.sec)}`);
  });
  player.addEventListener("ended", () => { endedBox.hidden = false; });
  player.addEventListener("play", () => { endedBox.hidden = true; });
  player.addEventListener("error", () => {
    attempts += 1;
    if (attempts < MAX_ATTEMPTS) {
      loading.hidden = false;
      errorBox.hidden = true;
      setTimeout(() => { if (document.body.contains(player)) tryLoad(); }, 2000);
    } else {
      clearWatch();
      loading.hidden = true;
      errorBox.hidden = false;
    }
  });
  host.querySelector("#vRetry").addEventListener("click", () => {
    attempts = 0;
    switched = false;
    player.src = videoSrc(work);
    tryLoad();
  });
  host.querySelector("#vAgain").addEventListener("click", () => {
    player.currentTime = 0; endedBox.hidden = true; player.play().catch(() => {});
  });
  const swap = (w) => { player.pause(); dlg.close(); openModal(w); };
  host.querySelector("#vPrev").addEventListener("click", () => swap(prev));
  host.querySelector("#vNext").addEventListener("click", () => swap(next));
  host.querySelector("#vNext2").addEventListener("click", () => swap(next));
}

/* ---------- Events ---------- */
function bindEvents() {
  const t = T[state.lang];

  const hero = document.querySelector(".hero__video");
  if (hero) {
    const heroFail = () => {
      if (!document.body.contains(hero) || hero.readyState >= 2 || hero.dataset.fbk) return;
      hero.dataset.fbk = "1";
      hero.src = mirrorSrc(SORTED[0]);
      hero.load();
      hero.play().catch(() => {});
    };
    hero.addEventListener("error", heroFail);
    setTimeout(heroFail, 10000);
  }

  document.querySelectorAll(".lang-toggle button").forEach((b) => {
    b.addEventListener("click", () => {
      const nl = b.getAttribute("data-lang");
      if (nl && nl !== state.lang) {
        state.lang = nl;
        localStorage.setItem("wl-lang", nl);
        render();
      }
    });
  });

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("main-nav--open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? t.menuClose : t.menuOpen);
      menuToggle.innerHTML = open ? SVG.x : SVG.menu;
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("main-nav--open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.innerHTML = SVG.menu;
    }));
  }

  document.querySelectorAll("[data-task]").forEach((el) => {
    el.addEventListener("click", () => {
      state.task = el.getAttribute("data-task");
      const sel = document.getElementById("taskSelect");
      if (sel) sel.value = state.task;
      document.querySelectorAll(".fit-card").forEach((c) => {
        const on = c.getAttribute("data-task") === state.task;
        c.classList.toggle("is-selected", on);
        c.setAttribute("aria-pressed", String(on));
      });
      const target = el.getAttribute("data-target") || "services";
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      state.filter = b.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach((x) => {
        const on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-pressed", String(on));
      });
      renderWorks();
    });
  });

  const search = document.getElementById("workSearch");
  if (search) {
    search.addEventListener("input", () => {
      state.query = search.value;
      renderWorks();
      const clearBtn = document.getElementById("searchClear");
      if (clearBtn) clearBtn.hidden = !state.query;
    });
    search.addEventListener("keydown", (e) => { e.stopPropagation(); });
  }
  const clearBtn = document.getElementById("searchClear");
  if (clearBtn) clearBtn.addEventListener("click", () => { state.query = ""; render(); });

  if (!bindEvents.openBound) {
    bindEvents.openBound = true;
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-open]");
      if (!b) return;
      const w = SORTED.find((x) => x.id === b.getAttribute("data-open"));
      if (w) openModal(w);
    });
  }

  const form = document.getElementById("briefForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      state.task = fd.get("task") || state.task;
      const msg = [
        t.msgGreeting, "",
        `${t.msgName}: ${fd.get("name")}`,
        `${t.msgContact}: ${fd.get("contact")}`,
        `${t.msgTask}: ${t.tasks[fd.get("task")] || fd.get("task")}`,
        `${t.msgGoal}: ${fd.get("goal") || t.msgGoalEmpty}`,
        "", t.msgFooter,
      ].join("\n");
      const status = document.getElementById("formStatus");
      status.hidden = false;
      let copied = false;
      try { await navigator.clipboard.writeText(msg); copied = true; } catch (_) { copied = false; }
      status.innerHTML = `${SVG.check} ${esc(copied ? t.statusCopied : t.statusManual)}`;
      window.open("https://t.me/wise_video", "_blank", "noopener,noreferrer");
    });
  }
}

/* ---------- Init ---------- */
render();
