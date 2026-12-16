// Общее для всех страниц: шапка, подвал-«пол», язык, туман, полоса прокрутки, переходы, помощники.
{
const UI = {
  ru: {home: "Главная", about: "Обо мне", projects: "Проекты", contact: "Контакты",
    done: "Готово", dev: "В разработке", doneList: "Готовые", devList: "В работе", more: "Подробнее",
    order: "Заказать сайт", allProjects: "Все проекты", back: "Все проекты", skills: "Что умею", notFound: "Проект не найден.",
    loading: "Загрузка…", name: "Как вас зовут", contactF: "Как с вами связаться", contactPh: "Telegram, почта или KakaoTalk", message: "Что нужно сделать",
    send: "Отправить заявку", sent: "Спасибо! Заявка отправлена, я отвечу в ближайшее время.", sendErr: "Не получилось отправить. Попробуйте ещё раз или напишите мне напрямую.",
    contactTitle: "Связаться со мной", contactLead: "Оставьте заявку, и она сразу придёт ко мне.", direct: "Или напишите напрямую", soon: "скоро",
    demo: "Демо-режим: данные хранятся только в этом браузере", stack: "Технологии", links: "Ссылки", video: "Видео", watch: "Смотреть видео", vFail: "Здесь видео не загрузилось", frames2: "Кадры", openYt: "Открыть на YouTube",
    languages: "Языки", factsT: "Коротко", eyebrow: "3D · видео · сайты", offerT: "Сделаю сайт и вам",
    uz: "Узбекистан", ornament: "национальный узор", uni: "Университет Joongbu", photoSoon: "Фото скоро появятся", projLead: "Готовые работы и то, над чем я сейчас работаю.", frames: "кадра"},
  en: {home: "Home", about: "About", projects: "Projects", contact: "Contact",
    done: "Finished", dev: "In development", doneList: "Finished", devList: "In progress", more: "More",
    order: "Order a site", allProjects: "All projects", back: "All projects", skills: "What I do", notFound: "Project not found.",
    loading: "Loading…", name: "Your name", contactF: "How can I reach you", contactPh: "Telegram, email or KakaoTalk", message: "What do you need",
    send: "Send request", sent: "Thank you! Your request has been sent, I'll reply soon.", sendErr: "Couldn't send. Please try again or message me directly.",
    contactTitle: "Get in touch", contactLead: "Leave a request and it comes straight to me.", direct: "Or write directly", soon: "soon",
    demo: "Demo mode: data is stored only in this browser", stack: "Tech", links: "Links", video: "Video", watch: "Watch video", vFail: "The video couldn’t load here", frames2: "Frames", openYt: "Open on YouTube",
    languages: "Languages", factsT: "In short", eyebrow: "3D · video · websites", offerT: "Let’s build your site",
    uz: "Uzbekistan", ornament: "national ornament", uni: "Joongbu University", photoSoon: "Photos coming soon", projLead: "Finished work and what I’m working on now.", frames: "frames"},
  ko: {home: "홈", about: "소개", projects: "프로젝트", contact: "연락하기",
    done: "완료", dev: "진행 중", doneList: "완료", devList: "진행 중", more: "자세히",
    order: "사이트 주문하기", allProjects: "모든 프로젝트", back: "모든 프로젝트", skills: "할 수 있는 것", notFound: "프로젝트를 찾을 수 없습니다.",
    loading: "불러오는 중…", name: "이름", contactF: "연락받으실 방법", contactPh: "텔레그램, 이메일 또는 카카오톡", message: "필요한 작업",
    send: "요청 보내기", sent: "감사합니다! 요청이 전송되었습니다. 곧 답변드리겠습니다.", sendErr: "전송하지 못했습니다. 다시 시도하거나 직접 연락해 주세요.",
    contactTitle: "연락하기", contactLead: "요청을 남겨 주시면 바로 저에게 전달됩니다.", direct: "직접 연락하기", soon: "곧 추가",
    demo: "데모 모드: 데이터는 이 브라우저에만 저장됩니다", stack: "기술", links: "링크", video: "영상", watch: "영상 보기", vFail: "여기서 영상을 불러오지 못했습니다", frames2: "장면", openYt: "YouTube에서 보기",
    languages: "언어", factsT: "간단히", eyebrow: "3D · 영상 · 웹사이트", offerT: "당신의 사이트를 만들어 드립니다",
    uz: "우즈베키스탄", ornament: "전통 문양", uni: "중부대학교", photoSoon: "사진은 곧 추가됩니다", projLead: "완성한 작업과 지금 진행 중인 작업입니다.", frames: "장"}
};
let lang = "ru";
try { const nl = navigator.language; lang = localStorage.getItem("lang") || (nl.startsWith("ru") || nl.startsWith("uz") ? "ru" : nl.startsWith("ko") ? "ko" : "en"); } catch (e) {}
if (!UI[lang]) lang = "ru";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const tr = v => (v && typeof v === "object") ? (v[lang] || (lang === "ko" ? v.en || v.ru : v.ru || v.en) || "") : (v ?? "");
const paras = s => esc(s).split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
const lines = s => String(s || "").split("\n").map(x => x.trim()).filter(Boolean);
const pairs = s => lines(s).map(l => { const [a, ...b] = l.split("|").map(x => x.trim()); const u = b.join("|").trim(); return u ? {label: a, url: u} : {label: a, url: a}; });
const safeUrl = u => /^(https?:|mailto:|tel:)/i.test(u) ? u : (/^t\.me\//i.test(u) ? "https://" + u : "#");
const t = k => UI[lang][k] || UI.ru[k] || k;

// ---------- шапка, подвал, общие слои ----------
function header(active, over) {
  const pages = [["index.html", "home"], ["about.html", "about"], ["projects.html", "projects"], ["contact.html", "contact"]];
  const LN = {ru: "RU", en: "EN", ko: "한"};
  const order = [lang, ...["ru", "en", "ko"].filter(l => l !== lang)];
  document.querySelector("header.nav").innerHTML = `<a class="logo" href="index.html" id="logo">Abi-1-1</a>
    <button id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
    <nav id="menu">${pages.map(([h, k]) => `<a href="${h}" ${k === active ? 'aria-current="page"' : ""}>${t(k)}</a>`).join("")}
    <span class="lang" role="group" aria-label="Language">${order.map(l => `<button data-lang="${l}" ${l === lang ? 'aria-current="true"' : ""}>${LN[l]}</button>`).join("")}</span></nav>`;
  const bg = document.getElementById("burger");
  bg.onclick = () => { const o = document.body.classList.toggle("menu-open"); bg.setAttribute("aria-expanded", o); };
  const ls = document.querySelector(".lang");
  ls.querySelectorAll("button").forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (b.dataset.lang === lang) { ls.classList.toggle("open"); return; } // касание на телефоне раскрывает список
    try { localStorage.setItem("lang", b.dataset.lang); } catch (_) {}
    go(location.href);
  });
  document.addEventListener("click", () => ls.classList.remove("open"));

  const foot = document.querySelector("footer");
  foot.className = "floor";
  foot.innerHTML = `<div class="floor-in"><span class="copy" id="copy">© ${new Date().getFullYear()} <span id="fname">Abi-1-1</span></span>
    <span class="fnav">${pages.map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join("")}</span></div>`;
  secret(document.getElementById("copy"));

  layers();
  const nav = document.querySelector("header.nav");
  const f = () => nav.classList.toggle("over", !!over && scrollY < 40);
  f(); addEventListener("scroll", f, {passive: true});
  document.documentElement.lang = lang;
  Store.ready.then(() => { if (Store.demo) { const d = document.createElement("div"); d.className = "demo"; d.textContent = t("demo"); document.body.append(d); } });
  Store.profile().then(p => { document.getElementById("logo").textContent = p.name; document.getElementById("fname").textContent = p.name; });
  setTimeout(reveal, 0);
}
// Живой туман: светлые клочья с лёгкой тенью медленно плывут поверх фона (за текстом)
function mist(cv) {
  const S = 256, mk = () => { const c = document.createElement("canvas"); c.width = c.height = S; return c; };
  const tile = mk(), shade = mk(), g = tile.getContext("2d"), gs = shade.getContext("2d");
  const img = g.createImageData(S, S), sh = gs.createImageData(S, S);
  const grid = (n, seed) => { const a = []; for (let i = 0; i < n * n; i++) a.push(Math.abs(Math.sin((i + seed) * 12.9898) * 43758.5453) % 1); return a; };
  const oct = [[3, 1, grid(3, 1)], [6, .5, grid(6, 7)], [12, .25, grid(12, 13)], [24, .12, grid(24, 29)]];
  const sm = t => t * t * (3 - 2 * t);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0;
    for (const [n, amp, G] of oct) {
      const fx = x / S * n, fy = y / S * n, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = sm(fx - x0), ty = sm(fy - y0);
      const at = (i, j) => G[((j % n) * n + (i % n))];
      const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx, b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
      v += (a + (b - a) * ty) * amp;
    }
    v /= 1.87; const al = Math.max(0, Math.min(1, (v - .34) * 3.4)), k = (y * S + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 255; img.data[k + 3] = al * 255;
    sh.data[k] = 150; sh.data[k + 1] = 162; sh.data[k + 2] = 176; sh.data[k + 3] = al * 70;
  }
  g.putImageData(img, 0, 0); gs.putImageData(sh, 0, 0);
  const c = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, last = 0;
  const size = () => { W = cv.width = Math.ceil(innerWidth / 4); H = cv.height = Math.ceil(innerHeight / 4); };
  size(); addEventListener("resize", size);
  const wrap = (x, m) => ((x % m) + m) % m;
  function layer(src, dx, dy, s2, a) {
    c.globalAlpha = a; const x = wrap(dx, s2), y = wrap(dy, s2);
    for (let i = -1; i <= Math.ceil(W / s2); i++) for (let j = -1; j <= Math.ceil(H / s2); j++) c.drawImage(src, x + i * s2, y + j * s2, s2, s2);
  }
  function draw(t) {
    if (!still) requestAnimationFrame(draw);
    if (t - last < 33) return; last = t;
    c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H);
    const sc = Math.max(W, H) * .95, o = scrollY / 4;
    layer(shade, t * .006 + 6, -o * .25 + 8, sc, 1);           // тень под клочьями — даёт объём на светлом фоне
    layer(tile, t * .006, -o * .25, sc, .95);                  // ближний слой
    layer(tile, -t * .0035 + 70, -o * .12 + 40, sc * .7, .55);  // дальний слой, плывёт навстречу
    c.globalAlpha = 1; c.globalCompositeOperation = "destination-in";
    const m = c.createLinearGradient(0, 0, 0, H);
    m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(.4, "rgba(0,0,0,.55)"); m.addColorStop(.62, "rgba(0,0,0,.75)"); m.addColorStop(1, "rgba(0,0,0,1)");
    c.fillStyle = m; c.fillRect(0, 0, W, H);
  }
  requestAnimationFrame(draw);
}
// Увеличение картинки по клику (аватар, кадры)
function zoom(src) {
  const z = document.createElement("div"); z.className = "zoom"; z.innerHTML = `<img src="${esc(src)}" alt="">`;
  const close = () => { z.classList.add("out"); setTimeout(() => z.remove(), 300); removeEventListener("keydown", key); };
  const key = e => e.key === "Escape" && close();
  z.onclick = close; addEventListener("keydown", key); document.body.append(z);
}
// Туман и своя тонкая полоса прокрутки вместо системной
function layers() {
  if (document.querySelector(".fog")) return;
  const fog = document.createElement("div"); fog.className = "fog"; fog.setAttribute("aria-hidden", "true"); fog.innerHTML = "<i></i><i></i><i></i><canvas></canvas>";
  document.body.append(fog);
  mist(fog.querySelector("canvas"));
  const rail = document.createElement("div"); rail.className = "rail"; rail.setAttribute("aria-hidden", "true"); rail.innerHTML = "<i></i>";
  document.body.append(rail);
  const thumb = rail.firstChild; let hide;
  const upd = () => {
    const H = document.documentElement.scrollHeight, h = innerHeight;
    if (H <= h + 4) { rail.hidden = true; return; } rail.hidden = false;
    const size = Math.max(0.08, h / H);
    thumb.style.height = size * 100 + "%";
    thumb.style.transform = `translateY(${(scrollY / (H - h)) * (1 / size - 1) * 100}%)`;
  };
  addEventListener("scroll", () => { upd(); rail.classList.add("on"); clearTimeout(hide); hide = setTimeout(() => rail.classList.remove("on"), 900); }, {passive: true});
  addEventListener("resize", upd); setTimeout(upd, 300); setTimeout(upd, 1500);
}
// Тайный вход: 2–3 быстрых нажатия на «© год имя», на последнем зажать и провести в сторону
function secret(el) {
  let last = 0, count = 0, x0 = null;
  el.addEventListener("pointerdown", e => {
    const now = performance.now();
    count = now - last < 500 ? count + 1 : 1; last = now;
    if (count >= 2) { x0 = e.clientX; try { el.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); }
  });
  el.addEventListener("pointermove", e => {
    if (x0 === null) return;
    const d = e.clientX - x0;
    el.style.setProperty("--pull", Math.max(-1, Math.min(1, d / 90)));
    if (Math.abs(d) > 90) { x0 = null; el.classList.add("unlock"); setTimeout(() => go("admin.html"), 300); }
  });
  const stop = () => { x0 = null; el.style.removeProperty("--pull"); };
  el.addEventListener("pointerup", stop); el.addEventListener("pointercancel", stop);
}
// Плавный переход между страницами
function go(href) { document.body.classList.add("leaving"); setTimeout(() => { location.href = href; }, 180); }
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
  const h = a.getAttribute("href");
  if (/^(mailto|tel|#)/i.test(h) || /^https?:/i.test(h)) return;
  e.preventDefault(); go(a.href);
});
addEventListener("pageshow", () => document.body && document.body.classList.remove("leaving"));

// ---------- проекты: обложки и превью ----------
function kindOf(p) {
  const k = (tr(p.kind) + " " + (p.kind?.en || "")).toLowerCase();
  if (/3d|blender|модел|render|рендер/.test(k)) return "3d";
  if (/видео|video|монтаж|davinci|ролик|клип/.test(k)) return "video";
  if (/игр|game|unity/.test(k)) return "game";
  return "web";
}
// Тонкие линейные значки в стиле сайта
const ICON = {
  web: `<rect x="18" y="26" width="124" height="88" rx="8"/><path d="M18 44h124"/><circle cx="30" cy="35" r="2.5"/><circle cx="40" cy="35" r="2.5"/><path d="M34 64h52M34 78h76M34 92h36"/>`,
  "3d": `<path d="M80 20l52 30v60l-52 30-52-30V50z"/><path d="M28 50l52 30 52-30M80 80v60"/>`,
  video: `<rect x="18" y="30" width="124" height="80" rx="10"/><path d="M70 56l26 14-26 14z"/><path d="M18 124h124"/><circle cx="64" cy="124" r="4"/>`,
  game: `<path d="M52 50h56a30 30 0 0 1 30 30v2a26 26 0 0 1-46 16l-4-5H72l-4 5a26 26 0 0 1-46-16v-2a30 30 0 0 1 30-30z"/><path d="M50 68v20M40 78h20"/><circle cx="106" cy="72" r="4"/><circle cx="118" cy="84" r="4"/>`
};
const cover = p => `<svg class="cover" viewBox="0 0 160 150" aria-hidden="true">${ICON[kindOf(p)]}</svg>`;
// Превью как на YouTube: кадр, внизу метка; при наведении листает кадры проекта с полоской прогресса
function thumb(p) {
  const frames = [p.image, ...(p.gallery || [])].filter(Boolean);
  const chip = frames.length > 1 ? `${frames.length} ${t("frames")}` : esc(tr(p.kind));
  if (!frames.length) return `<div class="yt blank ${p.status}">${cover(p)}<span class="yt-name">${esc(tr(p.title))}</span><span class="yt-chip">${esc(tr(p.kind))}</span></div>`;
  return `<div class="yt" data-frames="${esc(JSON.stringify(frames))}"><img src="${esc(frames[0])}" alt="" loading="lazy"><span class="yt-chip">${chip}</span><i class="yt-bar"></i></div>`;
}
document.addEventListener("pointerover", e => {
  const yt = e.target.closest && e.target.closest(".yt[data-frames]");
  if (!yt || yt._run) return;
  const fr = JSON.parse(yt.dataset.frames); if (fr.length < 2) return;
  const img = yt.querySelector("img"), bar = yt.querySelector(".yt-bar"); let i = 0;
  yt.classList.add("play"); bar.style.setProperty("--n", fr.length);
  const step = () => { i = (i + 1) % fr.length; img.src = fr[i]; bar.style.setProperty("--i", i); };
  yt._run = setInterval(step, 1100);
  const leave = () => { clearInterval(yt._run); yt._run = null; yt.classList.remove("play"); i = 0; img.src = fr[0]; bar.style.setProperty("--i", 0); yt.removeEventListener("pointerleave", leave); };
  yt.addEventListener("pointerleave", leave);
});

// ---------- слайд-шоу ----------
// items: [{src, caption, credit}] или [{html, caption}]
function slides(el, items, opts = {}) {
  el.classList.add("slides");
  if (!items.length) items = [{html: `<div class="ph">${opts.icon || ""}<span>${esc(opts.empty || t("photoSoon"))}</span></div>`}];
  el.innerHTML = `<div class="sl-stage">${items.map((it, i) => `<figure class="sl${i ? "" : " on"}">${it.src ? `<img src="${esc(it.src)}" alt="${esc(it.caption || "")}" ${i ? 'loading="lazy"' : ""}>` : it.html}</figure>`).join("")}
    ${items.length > 1 ? `<div class="sl-prog">${items.map(() => "<i></i>").join("")}</div>` : ""}</div>
    ${opts.title || items[0].caption ? `<div class="sl-cap"><b>${esc(opts.title || "")}</b><span>${esc(items[0].caption || "")}</span><small>${esc(items[0].credit || "")}</small></div>` : ""}`;
  if (items.length < 2) return;
  const figs = el.querySelectorAll(".sl"), bars = el.querySelectorAll(".sl-prog i");
  const cap = el.querySelector(".sl-cap span"), cr = el.querySelector(".sl-cap small");
  const every = opts.every || 5000; let i = 0, timer;
  el.style.setProperty("--every", every + "ms");
  const show = n => {
    figs[i].classList.remove("on");
    i = (n + items.length) % items.length;
    figs[i].classList.add("on");
    bars.forEach((b, k) => { b.classList.toggle("done", k < i); b.classList.remove("run"); });
    void bars[i].offsetWidth; bars[i].classList.add("run");
    if (cap) { cap.textContent = items[i].caption || ""; cr.textContent = items[i].credit || ""; }
  };
  const run = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), every); };
  bars.forEach((b, k) => b.onclick = () => { show(k); run(); });
  let sx = null;
  el.addEventListener("pointerdown", e => sx = e.clientX);
  el.addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) { show(i + (e.clientX < sx ? 1 : -1)); run(); } sx = null; });
  setTimeout(() => { show(0); run(); }, opts.delay || 0);
}

// ---------- появление при прокрутке ----------
let io;
function reveal() {
  if (!("IntersectionObserver" in window)) { document.querySelectorAll(".rv,.rv-img").forEach(el => el.classList.add("in")); return; }
  io ||= new IntersectionObserver(es => {
    let n = 0;
    es.forEach(e => { if (e.isIntersecting) { e.target.style.transitionDelay = Math.min(n++ * 80, 320) + "ms"; e.target.classList.add("in"); io.unobserve(e.target); } });
  }, {rootMargin: "0px 0px -6% 0px"});
  document.querySelectorAll(".rv:not(.in),.rv-img:not(.in)").forEach(el => io.observe(el));
}
// Поле ввода растёт вместе с текстом, без полосы прокрутки
function autoGrow(ta) { const f = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 2 + "px"; }; ta.addEventListener("input", f); f(); }

// Свой плеер в стиле сайта: YouTube (обычные видео и Shorts) через API без его панели, или файл mp4/webm.
// Обложка, большая кнопка, своя полоса: пауза, перемотка, время, звук, во весь экран.
function vidInfo(u, file) {
  u = String(u || "").trim(); let m;
  if (!u) return null;
  if (file || /^(blob:|data:video)/.test(u) || /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(u) || /firebasestorage/.test(u)) return {file: u, url: u};
  if (m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)) return {yt: m[1], tall: /\/shorts\//.test(u), url: u};
  return {url: u};
}
let ytApi;
function loadYt() {
  if (ytApi) return ytApi;
  ytApi = new Promise((ok, no) => {
    if (window.YT && YT.Player) return ok();
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = no;
    window.onYouTubeIframeAPIReady = ok; document.head.append(s); setTimeout(no, 9000);
  });
  return ytApi;
}
const PI = {play: '<path d="M8 5.5v13l11-6.5z"/>', pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>',
  vol: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  mute: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'};
const ico = k => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${PI[k]}</svg>`;
// Свой плеер в стиле сайта для любого видео: файл любого размера и пропорций (подстраивается под кадр)
// или YouTube (обычное и Shorts) через API без его панели. Своя обложка, кнопка и полоса управления.
function player(el, url, opts = {}) {
  const v = vidInfo(url, opts.file); if (!v || !(v.yt || v.file)) return false;
  const ps = opts.poster || (v.yt ? `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg` : "");
  el.className = "player" + (v.tall ? " tall" : "");
  if (v.yt) el.style.aspectRatio = v.tall ? "9/16" : "16/9";
  el.innerHTML = `<div class="pl-stage"><div class="pl-host"></div></div>
    <button type="button" class="pl-cover${ps ? "" : " clear"}" aria-label="${t("video")}">${ps ? `<img src="${esc(ps)}" alt="">` : ""}<span class="pl-big">${ico("play")}</span></button>
    <div class="pl-bar"><button type="button" class="pl-b pl-pp">${ico("play")}</button><div class="pl-track"><i></i><b></b></div>
      <span class="pl-time">0:00</span><button type="button" class="pl-b pl-vol">${ico("vol")}</button><button type="button" class="pl-b pl-fs">${ico("full")}</button></div>`;
  const $ = s => el.querySelector(s), host = $(".pl-host"), fill = $(".pl-track i"), knob = $(".pl-track b");
  const cimg = $(".pl-cover img"); if (cimg) cimg.onerror = () => { if (opts.fallback && !cimg.src.endsWith(opts.fallback)) cimg.src = opts.fallback; else { cimg.remove(); $(".pl-cover").classList.add("clear"); } };
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const shape = (w, h) => { if (!w || !h) return; el.style.aspectRatio = w + "/" + h; el.classList.toggle("tall", h > w * 1.05); };
  let api = null, started = false, timer;
  const fail = () => { el.classList.add("failed"); el.classList.remove("busy");
    $(".pl-stage").innerHTML = `<div class="pl-fail">${opts.fallback ? `<img src="${esc(opts.fallback)}" alt="">` : ""}<div><span>${t("vFail")}</span>${v.yt ? `<a class="btn primary" href="https://www.youtube.com/${v.tall ? "shorts/" : "watch?v="}${v.yt}" target="_blank" rel="noopener">${t("openYt")}</a>` : ""}</div></div>`; };
  const tick = () => { if (!api) return; const d = api.dur() || 0, c = api.cur() || 0, k = d ? c / d * 100 : 0;
    fill.style.width = k + "%"; knob.style.left = k + "%"; $(".pl-time").textContent = fmt(c) + " / " + fmt(d); };
  const setPlaying = on => { el.classList.toggle("playing", on); $(".pl-pp").innerHTML = ico(on ? "pause" : "play"); clearInterval(timer); if (on) timer = setInterval(tick, 200); tick(); };
  const fs = () => { if (document.fullscreenElement) return document.exitFullscreen(); (el.requestFullscreen || el.webkitRequestFullscreen || (() => {})).call(el); };
  if (v.file) { // файл: видео сразу на месте, чтобы взять его настоящие пропорции и первый кадр
    const vd = document.createElement("video"); vd.src = v.file; vd.playsInline = true; vd.preload = /^blob:/.test(v.file) ? "auto" : "metadata"; host.append(vd);
    vd.onloadedmetadata = () => { shape(vd.videoWidth, vd.videoHeight); tick(); if (!/^blob:/.test(v.file) && vd.currentTime === 0) try { vd.currentTime = .05; } catch (e) {} };
    vd.onplay = () => { el.classList.add("on"); el.classList.remove("busy"); setPlaying(true); }; vd.onpause = () => setPlaying(false);
    vd.onended = () => { setPlaying(false); el.classList.remove("on"); }; vd.onerror = fail;
    api = {toggle: () => vd.paused ? vd.play() : vd.pause(), dur: () => vd.duration, cur: () => vd.currentTime, seek: s => vd.currentTime = s, mute: () => (vd.muted = !vd.muted), fs};
  }
  function start() {
    if (api && (v.file || started)) return api.toggle();
    started = true; el.classList.add("busy");
    let ready = false; setTimeout(() => ready || fail(), 10000);
    loadYt().then(() => {
      const yp = new YT.Player(host, {videoId: v.yt, host: "https://www.youtube-nocookie.com",
        playerVars: {controls: 0, rel: 0, modestbranding: 1, playsinline: 1, disablekb: 1, iv_load_policy: 3, fs: 0, autoplay: 1, ...(location.origin.startsWith("http") ? {origin: location.origin} : {})},
        events: {onReady: () => { ready = true; yp.playVideo(); },
          onStateChange: e => { if (e.data === 1) { el.classList.add("on"); el.classList.remove("busy"); } setPlaying(e.data === 1 || e.data === 3); if (e.data === 0) { el.classList.remove("on"); yp.seekTo(0); yp.pauseVideo(); } },
          onError: fail}});
      api = {toggle: () => yp.getPlayerState() === 1 ? yp.pauseVideo() : yp.playVideo(), dur: () => yp.getDuration && yp.getDuration(), cur: () => yp.getCurrentTime && yp.getCurrentTime(),
        seek: s => yp.seekTo(s, true), mute: () => { yp.isMuted() ? yp.unMute() : yp.mute(); return !yp.isMuted(); }, fs};
    }, fail);
  }
  $(".pl-cover").onclick = start; $(".pl-pp").onclick = start;
  $(".pl-stage").onclick = () => api && api.toggle();
  el.ondblclick = e => { if (!e.target.closest(".pl-bar")) fs(); };
  $(".pl-vol").onclick = () => { if (!api) return; const m = api.mute(); $(".pl-vol").innerHTML = ico(m ? "mute" : "vol"); };
  $(".pl-fs").onclick = fs;
  const tk = $(".pl-track"); tk.onpointerdown = e => { if (!api) return; const go2 = ev => { const r = tk.getBoundingClientRect(); api.seek(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * (api.dur() || 0)); tick(); };
    go2(e); tk.setPointerCapture(e.pointerId); tk.onpointermove = go2; tk.onpointerup = () => tk.onpointermove = null; };
  return true;
}
// Коллаж кадров: ряды на всю ширину, каждый кадр в своих пропорциях (вертикальные остаются вертикальными)
function collage(el, srcs) {
  el.className = "collage";
  const items = srcs.map(src => { const a = document.createElement("button"); a.type = "button"; a.className = "cl"; a.innerHTML = `<img src="${esc(src)}" alt="" loading="lazy">`; a.onclick = () => zoom(src); el.append(a); return {a, img: a.firstChild, ar: 1.5}; });
  // ряды подбираются так, чтобы все были примерно одной высоты и последний не оставался полупустым
  const layout = () => {
    const live = items.filter(it => it.a.isConnected); if (!live.length) return;
    const W = el.clientWidth - 1, gap = innerWidth < 760 ? 8 : 12, target = innerWidth < 760 ? 170 : Math.max(220, Math.min(320, W / 3.6));
    const ars = live.map(it => it.ar), n = ars.length, total = ars.reduce((q, x) => q + x, 0);
    const put = (r, h) => r.forEach(it => { it.a.style.width = it.ar * h + "px"; it.a.style.height = h + "px"; });
    const k = Math.min(n, Math.max(1, Math.round((total * target + gap * n) / W)));
    if (k === 1) { put(live, Math.min(target * 1.5, (W - gap * (n - 1)) / total)); return; }
    // линейное разбиение: делим ряд кадров на k групп с самыми ровными суммами пропорций
    const pre = [0]; ars.forEach(x => pre.push(pre[pre.length - 1] + x));
    const D = [...Array(n + 1)].map(() => Array(k + 1).fill(Infinity)), P = [...Array(n + 1)].map(() => Array(k + 1).fill(0));
    D[0][0] = 0;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= Math.min(i, k); j++) for (let s = j - 1; s < i; s++) {
      const c = Math.max(D[s][j - 1], pre[i] - pre[s]); if (c < D[i][j]) { D[i][j] = c; P[i][j] = s; } }
    const rows = []; let i = n; for (let j = k; j > 0; j--) { const s = P[i][j]; rows.unshift(live.slice(s, i)); i = s; }
    rows.forEach(r => put(r, (W - gap * (r.length - 1)) / r.reduce((q, it) => q + it.ar, 0)));
  };
  let left = items.length;
  items.forEach(it => { const done = () => { if (it.img.naturalWidth) it.ar = it.img.naturalWidth / it.img.naturalHeight; layout(); if (--left === 0) reveal(); };
    if (it.img.complete && it.img.naturalWidth) done(); else { it.img.onload = done; it.img.onerror = () => { it.a.remove(); done(); }; } });
  new ResizeObserver(layout).observe(el); layout();
}
function embed(u) {
  u = String(u || "").trim(); let m;
  if (m = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/)) return "https://www.youtube-nocookie.com/embed/" + m[1];
  if (m = u.match(/vimeo\.com\/(\d+)/)) return "https://player.vimeo.com/video/" + m[1];
  return "";
}
window.App = {lang: () => lang, t, tr, esc, paras, lines, pairs, safeUrl, header, cover, thumb, slides, embed, reveal, go, autoGrow, layers, zoom, player, collage};
}
