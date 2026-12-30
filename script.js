/* =================================================================
   Ayaz — charity site
   Translations + lightbox + copy + gallery injection + animations
================================================================= */

// ---------- TRANSLATIONS ----------
const I18N = {
  "az": {
    "pageTitle": "Balaca Ayaza dəstək",
    "heroHeadline": "Oğlum Ayazın ayağa qalxması üçün sizdən kömək istəyirəm",
    "heroText": "Ayaz 4 yaşındadır və <strong class=\"hero-hl\">serebral ifliclə</strong> yaşayır. Yenidən ayağa qalxması üçün fasiləsiz <strong class=\"hero-hl\">reabilitasiya</strong> lazımdır. Hər dəstək onu bu yola <strong class=\"hero-hl\">bir addım</strong> yaxınlaşdırır.",
    "heroCta": "Dəstək ol",
    "heroCta3": "Sənədlərə bax",
    "cardsBtn": "Kartlara bax",
    "storyTitle": "Ayazın hekayəsi",
    "diagnosisTitle": "Diaqnoz",
    "diagnosisText": "Serebral İflic (USİ) və ağır spastik tetraparez. Ayazın əzələləri həddən artıq gərgindir, bu da onun dörd ətrafının sərbəst hərəkət etməsinə mane olur.",
    "treatmentTitle": "Müalicə",
    "treatmentText": "Ayazın daimi və bahalı reabilitasiya müalicəsinə ehtiyacı var — əzələ gərginliyini azaltmaq, onun ayağa qalxmasına və hərəkət etməsinə kömək etmək üçün.",
    "medicalTitle": "Tibbi vəziyyət və əlaqə",
    "contactTitle": "Ailə / Əlaqə",
    "fatherLabel": "Ata",
    "addressLabel": "Ünvan",
    "addressText": "Xırdalan şəhəri, AAAF Park, 25-ci küçə, bina 5, ev 13",
    "phoneLabel": "Telefon",
    "galleryTitle": "Ayazın gözündən",
    "documentsTitle": "Rəsmi sənədlər",
    "documentsCaption": "Bu sənədlər Ayazın diaqnozunu və əlillik statusunu təsdiqləyir.",
    "donationSubtitle": "Hər iki kart Ayazın ailəsinə məxsusdur — yardımlar birbaşa müalicəyə yönəlir.",
    "relFather": "(ata)",
    "copyBtn": "Kopyala",
    "copiedBtn": "Kopyalandı",
    "footerNote": "Bu sayt balaca Ayaza dəstək üçün ailəsi tərəfindən yaradılıb.",
    "daysLeft": "{n} gün qalıb",
    "daysLeftOne": "Son gün",
    "ctaStory": "Hekayəni oxu",
    "ctaTop": "Yuxarı qalx",
    "waBubble": "Ailə ilə əlaqə saxla",
    "storyQuote": "Sizin edəcəyiniz kiçik bir yardım, Ayazın gələcəyinə qoyulan böyük bir kərpic ola bilər.",
    "storyP1": "Ayaz hələ çox kiçikdir, lakin doğulduğu gündən bəri həyatın ən ağır sınaqları ilə mübarizə aparır. Ona qoyulan \"Serebral İflic (USİ) və kobud spastik tetraparez\" diaqnozu onun sərbəst hərəkət etməsinə, yaşıdları kimi qaçıb oynamasına mane olur.",
    "storyH2": "Nə lazımdır",
    "storyP2": "Ayazın bədənindəki bu gərginliyi azaltmaq və onu ayağa qaldırmaq üçün davamlı və bahalı reabilitasiya müalicələrinə ehtiyac var. Ailənin maddi imkanı bu ağır müalicə xərclərini təkbaşına qarşılamağa yetmir.",
    "storyH3": "Necə kömək etmək olar",
    "storyP3": "Hər iki kart Ayazın ailəsinə məxsusdur — yardımlar birbaşa müalicəyə yönəlir."
  },
  "tr": {
    "pageTitle": "Küçük Ayaz'a destek",
    "heroHeadline": "Oğlum Ayaz’ın ayağa kalkması için sizden yardım istiyorum",
    "heroText": "Ayaz 4 yaşında ve <strong class=\"hero-hl\">serebral palsi</strong> ile yaşıyor. Yeniden ayağa kalkabilmesi için kesintisiz <strong class=\"hero-hl\">rehabilitasyon</strong> gerekiyor. Her destek onu bu yola <strong class=\"hero-hl\">bir adım</strong> daha yaklaştırıyor.",
    "heroCta": "Destek ol",
    "heroCta3": "Belgelere bak",
    "cardsBtn": "Kartlara bak",
    "storyTitle": "Ayaz'ın hikayesi",
    "diagnosisTitle": "Tanı",
    "diagnosisText": "Serebral Palsi (CP) ve ağır spastik tetraparezi. Ayaz'ın kasları aşırı gergin, bu durum dört uzvunun da serbestçe hareket etmesine engel oluyor.",
    "treatmentTitle": "Tedavi",
    "treatmentText": "Ayaz'ın sürekli ve pahalı rehabilitasyon tedavisine ihtiyacı var — kas gerginliğini azaltmak, ayağa kalkmasına ve hareket etmesine yardımcı olmak için.",
    "medicalTitle": "Tıbbi durum ve iletişim",
    "contactTitle": "Aile / İletişim",
    "fatherLabel": "Baba",
    "addressLabel": "Adres",
    "addressText": "Xırdalan şehri, AAAF Park, 25. sokak, bina 5, daire 13",
    "phoneLabel": "Telefon",
    "galleryTitle": "Ayaz'ın gözünden",
    "documentsTitle": "Resmi belgeler",
    "documentsCaption": "Bu belgeler Ayaz'ın tanısını ve engellilik durumunu belgeliyor.",
    "donationSubtitle": "Her iki kart Ayaz'ın ailesine aittir — yardımlar doğrudan tedaviye gider.",
    "relFather": "(baba)",
    "copyBtn": "Kopyala",
    "copiedBtn": "Kopyalandı",
    "footerNote": "Bu site küçük Ayaz'a destek için ailesi tarafından oluşturuldu.",
    "daysLeft": "{n} gün kaldı",
    "daysLeftOne": "Son gün",
    "ctaStory": "Hikayeyi oku",
    "ctaTop": "Yukarı çık",
    "waBubble": "Aileyle iletişime geç",
    "storyQuote": "Sizin yapacağınız küçük bir yardım, Ayaz'ın geleceğine konan büyük bir tuğla olabilir.",
    "storyP1": "Ayaz henüz çok küçük, ama doğduğu günden beri hayatın en ağır sınavlarıyla mücadele ediyor. Konulan \"Serebral Palsi (CP) ve ağır spastik tetraparezi\" tanısı, onun bağımsız hareket etmesine, yaşıtları gibi koşup oynamasına engel oluyor.",
    "storyH2": "Ne gerekiyor",
    "storyP2": "Ayaz'ın vücudundaki bu gerginliği azaltmak ve onu ayağa kaldırmak için sürekli ve pahalı rehabilitasyon tedavilerine ihtiyaç var. Ailenin maddi imkanı bu ağır tedavi masraflarını tek başına karşılamaya yetmiyor.",
    "storyH3": "Nasıl yardım edilir",
    "storyP3": "Her iki kart Ayaz'ın ailesine aittir — yardımlar doğrudan tedaviye gider."
  },
  "ru": {
    "pageTitle": "Поддержка маленького Аяза",
    "heroHeadline": "Прошу вас помочь моему сыну Аязу встать на ноги",
    "heroText": "Аязу 4 года, он живёт с <strong class=\"hero-hl\">ДЦП</strong>. Чтобы снова встать на ноги, ему нужна постоянная <strong class=\"hero-hl\">реабилитация</strong>. Каждая помощь приближает его к этой цели <strong class=\"hero-hl\">на один шаг</strong>.",
    "heroCta": "Помочь",
    "heroCta3": "Документы",
    "cardsBtn": "Карты помощи",
    "storyTitle": "История Аяза",
    "diagnosisTitle": "Диагноз",
    "diagnosisText": "Детский церебральный паралич (ДЦП) и тяжёлый спастический тетрапарез. Мышцы Аяза находятся в чрезмерном напряжении, что мешает свободному движению всех его четырёх конечностей.",
    "treatmentTitle": "Лечение",
    "treatmentText": "Аязу необходима постоянная и дорогостоящая реабилитационная терапия — чтобы снять мышечное напряжение, помочь ему встать на ноги и двигаться.",
    "medicalTitle": "Медицинское состояние и контакты",
    "contactTitle": "Семья / Контакты",
    "fatherLabel": "Папа",
    "addressLabel": "Адрес",
    "addressText": "г. Хырдалан, AAAF Park, 25-я улица, дом 5, кв. 13",
    "phoneLabel": "Телефон",
    "galleryTitle": "Глазами Аяза",
    "documentsTitle": "Официальные документы",
    "documentsCaption": "Эти документы подтверждают диагноз и статус инвалидности Аяза.",
    "donationSubtitle": "Обе карты принадлежат семье Аяза — помощь идёт напрямую на лечение.",
    "relFather": "(папа)",
    "copyBtn": "Копировать",
    "copiedBtn": "Скопировано",
    "footerNote": "Этот сайт создан семьёй маленького Аяза для его поддержки.",
    "daysLeft": "Осталось {n} дн.",
    "daysLeftOne": "Последний день",
    "ctaStory": "Читать историю",
    "ctaTop": "Наверх",
    "waBubble": "Связаться с семьёй",
    "storyQuote": "Ваша небольшая помощь может стать большим кирпичом в фундаменте будущего Аяза.",
    "storyP1": "Аяз ещё совсем мал, но с самого рождения борется с тяжелейшими испытаниями. Поставленный ему диагноз — «Детский церебральный паралич (ДЦП) и тяжёлый спастический тетрапарез» — мешает ему свободно двигаться, бегать и играть, как его сверстники.",
    "storyH2": "Что нужно",
    "storyP2": "Чтобы уменьшить напряжение в его теле и поставить его на ноги, нужны постоянные и дорогостоящие реабилитационные процедуры. Финансовых возможностей семьи недостаточно, чтобы покрыть такие большие расходы на лечение в одиночку.",
    "storyH3": "Как помочь",
    "storyP3": "Обе карты принадлежат семье Аяза — помощь идёт напрямую на лечение."
  },
  "en": {
    "pageTitle": "Support little Ayaz",
    "heroHeadline": "I’m asking for your help so my son Ayaz can stand again",
    "heroText": "Ayaz is 4 and lives with <strong class=\"hero-hl\">cerebral palsy</strong>. To stand again, he needs ongoing <strong class=\"hero-hl\">rehabilitation</strong>. Every gift brings him <strong class=\"hero-hl\">one step</strong> closer.",
    "heroCta": "Donate",
    "heroCta3": "View documents",
    "cardsBtn": "See the cards",
    "storyTitle": "Ayaz's story",
    "diagnosisTitle": "Diagnosis",
    "diagnosisText": "Cerebral Palsy (CP) and severe spastic tetraparesis. Ayaz's muscles are extremely tense, which prevents all four of his limbs from moving freely.",
    "treatmentTitle": "Treatment",
    "treatmentText": "Ayaz needs continuous and costly rehabilitation therapy — to ease his muscle tension and help him stand and move on his own.",
    "medicalTitle": "Medical condition & contact",
    "contactTitle": "Family / Contact",
    "fatherLabel": "Father",
    "addressLabel": "Address",
    "addressText": "Khirdalan, AAAF Park, 25th street, building 5, apt 13",
    "phoneLabel": "Phone",
    "galleryTitle": "Through Ayaz's eyes",
    "documentsTitle": "Official documents",
    "documentsCaption": "These documents confirm Ayaz's diagnosis and disability status.",
    "donationSubtitle": "Both cards belong to Ayaz's family — donations go directly to his treatment.",
    "relFather": "(father)",
    "copyBtn": "Copy",
    "copiedBtn": "Copied",
    "footerNote": "This site was created by little Ayaz's family to support him.",
    "daysLeft": "{n} days left",
    "daysLeftOne": "Last day",
    "ctaStory": "Read the story",
    "ctaTop": "Back to top",
    "waBubble": "Contact the family",
    "storyQuote": "The small help you give can be a big brick laid in Ayaz's future.",
    "storyP1": "Ayaz is still very young, but ever since the day he was born he has been fighting some of life's hardest battles. His diagnosis — \"Cerebral Palsy (CP) and severe spastic tetraparesis\" — prevents him from moving freely, running and playing like his peers.",
    "storyH2": "What is needed",
    "storyP2": "To ease the tension in his body and help him stand on his feet, he needs continuous and costly rehabilitation therapy. His family cannot cover these heavy treatment costs on their own.",
    "storyH3": "How to help",
    "storyP3": "Both cards belong to Ayaz's family — donations go directly to his treatment."
  }
};

// ---------- LANGUAGE SWITCHING ----------
const SUPPORTED = ["az", "tr", "ru", "en"];
const DEFAULT_LANG = "az";

function getStoredLang() {
  let stored = null;
  try { stored = localStorage.getItem("ayaz-lang"); } catch (e) { /* private mode */ }
  return SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
}

function applyLang(lang) {
  const dict = I18N[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  try { localStorage.setItem("ayaz-lang", lang); } catch (e) { /* private mode */ }
  document.title = dict.pageTitle;

  // Update all i18n nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  renderPaidChip(dict);

  // Toggle active state on language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function initLangSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
}

// ---------- PAID DAYS LEFT ----------
// Neutral billing marker in the hero corner; PAID_UNTIL is set by the gate in <head>.
function renderPaidChip(dict) {
  const chip = document.getElementById("paidChip");
  if (!chip || !window.PAID_UNTIL) return;

  const days = Math.ceil((new Date(window.PAID_UNTIL + "T23:59:59+04:00") - Date.now()) / 86400000);
  if (days <= 0) { chip.hidden = true; return; }

  const label = days === 1 ? dict.daysLeftOne : dict.daysLeft.replace("{n}", days);
  chip.textContent = days;
  chip.setAttribute("aria-label", label);
  chip.title = label;
  chip.classList.toggle("is-soon", days <= 3);
  chip.hidden = false;
}

// ---------- GALLERY & DOCS INJECTION ----------
const PHOTOS = [1, 2, 3, 4, 5, 7, 8, 9].map((n) => `images/photo-${n}.jpg`);
const DOCS   = Array.from({ length: 6 }, (_, i) => `images/doc-${i + 1}.jpg?v=2`);

// Fixed album tilts (degrees) so the layout is the same on every visit.
const TILTS = [-1.6, 1.2, -0.6, 1.5, -1.1, 0.7, -1.4, 0.9, -0.4];

// Make a clickable tile reachable and openable from the keyboard too.
function makeOpenable(el, open) {
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
}

function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!PHOTOS.length) { document.getElementById("gallery").hidden = true; return; }
  PHOTOS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.style.setProperty("--tilt", `${TILTS[idx % TILTS.length]}deg`);
    div.innerHTML = `<img src="${src}" alt="Ayaz, foto ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(PHOTOS, idx));
    grid.appendChild(div);
  });
}

function buildDocs() {
  const grid = document.getElementById("docsGrid");
  if (!DOCS.length) { document.getElementById("documents").hidden = true; return; }
  DOCS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "doc-item";
    div.innerHTML = `<img src="${src}" alt="Sənəd ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(DOCS, idx));
    grid.appendChild(div);
  });
}

// ---------- LIGHTBOX ----------
const lightbox     = document.getElementById("lightbox");
const lightboxImg  = document.getElementById("lightboxImg");
const lightboxClose= document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let lbList = [];
let lbIndex = 0;
// Track whether we've pushed a history entry for the open lightbox so the
// phone BACK button just closes the lightbox instead of leaving the site.
let lbStatePushed = false;

function openLightbox(list, idx) {
  lbList = list;
  lbIndex = idx;
  lightboxImg.src = list[idx];
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Push one history entry per open; navigation between photos shares it.
  if (!lbStatePushed) {
    history.pushState({ lightbox: true }, "");
    lbStatePushed = true;
  }
}

// fromPopstate=true means the browser has already popped the history entry
// (user pressed BACK / swiped back), so we must NOT call history.back() again.
function closeLightbox(fromPopstate) {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lbStatePushed && !fromPopstate) {
    lbStatePushed = false;
    history.back();
  } else {
    lbStatePushed = false;
  }
}

function navLightbox(delta) {
  if (!lbList.length) return;
  lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
  lightboxImg.src = lbList[lbIndex];
}

function initLightbox() {
  lightboxClose.addEventListener("click", () => closeLightbox(false));
  lightboxPrev.addEventListener("click", () => navLightbox(-1));
  lightboxNext.addEventListener("click", () => navLightbox(1));

  // Click outside image closes
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox(false);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape")      closeLightbox(false);
    if (e.key === "ArrowLeft")   navLightbox(-1);
    if (e.key === "ArrowRight")  navLightbox(1);
  });

  // Phone BACK button / browser back closes the lightbox instead of the site.
  window.addEventListener("popstate", () => {
    if (lightbox.classList.contains("open")) closeLightbox(true);
  });
}

// ---------- COPY-TO-CLIPBOARD ----------
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }
}

function initCopyButtons() {
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    const labelEl = btn.querySelector(".btn-copy-label");
    let revertTimer;

    btn.addEventListener("click", async () => {
      const num = btn.getAttribute("data-copy");
      const ok = await copyToClipboard(num);
      if (!ok) return;

      // Swap label to "Kopyalandı" + green success state for ~2 seconds.
      const dict = I18N[getStoredLang()];
      labelEl.textContent = dict["copiedBtn"];
      btn.classList.add("copied");

      clearTimeout(revertTimer);
      revertTimer = setTimeout(() => {
        labelEl.textContent = I18N[getStoredLang()]["copyBtn"];
        btn.classList.remove("copied");
      }, 2000);
    });
  });
}

// ---------- STICKY DONATE BAR ----------
// Button scrolls to the donation section; it is visible from the first screen
// and hides only while the card list shows (as does the WhatsApp bubble,
// so neither covers the cards).
function initCardsFab() {
  const fab = document.getElementById("cardsFab");
  const bar = document.getElementById("donateBar");
  if (!fab || !bar) return;

  fab.addEventListener("click", () => {
    const target = document.getElementById("donate");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const donate = document.getElementById("donate");
  if (!donate) {
    bar.classList.add("visible");
    return;
  }

  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("visible", !entry.isIntersecting);
    document.body.classList.toggle("cards-in-view", entry.isIntersecting);
  }, { threshold: 0.15 }).observe(donate);
}

// ---------- SCROLL HINT ----------
// Once per visit: the page slides down a little and back, to show there is more below.
// Skipped if the visitor already touched the page or prefers reduced motion.
function initScrollNudge() {
  if (location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let touched = false;
  const stop = () => { touched = true; };
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach((type) =>
    window.addEventListener(type, stop, { once: true, passive: true }));
  setTimeout(() => {
    if (touched || window.scrollY > 10 || document.hidden) return;
    // frame by frame: some phone browsers ignore native smooth scrolling
    const t0 = performance.now();
    const step = (now) => {
      if (touched) return;
      const k = Math.min((now - t0) / 1400, 1);
      window.scrollTo({ top: Math.sin(k * Math.PI) * 140, behavior: "instant" });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, 2500);
}

// ---------- BACK TO TOP ----------
// Appears once the reader is more than one screen down
function initToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  // --p (0..1) fills the ring around the button as the page nears its end
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    btn.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max) : 0);
    btn.classList.toggle("visible", window.scrollY > window.innerHeight);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---------- HERO TITLE ON TWO LINES ----------
// Shrinks the headline until it fits two lines, whatever the width or language
function fitTitle() {
  const title = document.querySelector(".hero-title");
  if (!title) return;
  title.style.fontSize = "";
  let size = parseFloat(getComputedStyle(title).fontSize);
  const tooTall = () => title.offsetHeight > parseFloat(getComputedStyle(title).lineHeight) * 2 + 2;
  while (size > 11 && tooTall()) title.style.fontSize = (size -= 0.5) + "px";
}

// ---------- INIT ----------
// The only entrance motion is the hero headline, handled in CSS.
document.addEventListener("DOMContentLoaded", () => {
  buildGallery();
  buildDocs();
  initLangSwitcher();
  initLightbox();
  initToTop();
  initScrollNudge();
  fitTitle();
  document.fonts.ready.then(fitTitle);
  window.addEventListener("resize", fitTitle);
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", fitTitle));
  initCopyButtons();
  initCardsFab();
  applyLang(getStoredLang());
});
