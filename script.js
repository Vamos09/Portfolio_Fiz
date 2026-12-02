/* =====================================================
   EDIT YOUR CONTENT HERE (data is at the top of this file)
   ===================================================== */

// Contact form: paste a Formspree URL (https://formspree.io/f/xxxx) to receive
// messages directly. Left empty = opens the visitor's email app instead.
const FORM_ENDPOINT = "";
const EMAIL = "hafizuddinahamd011@gmail.com";

const ROLES = ["Web Developer", "Mobile App Developer", "UI/UX Enthusiast", "Problem Solver"];
const GREETINGS = ["Hello", "Selamat Datang", "Welcome", "Assalamualaikum"];

const CERTIFICATES = [
  { icon: "🏅", title: "SKM Level 3 — Application Development (Web)", text: "Sijil Kemahiran Malaysia, ADTEC JTM Kuala Langat.", year: "2023 — 2027", image: "assets/certificate-skm.jpg" },
  { icon: "🎓", title: "Diploma — Application Development (Web & Mobile)", text: "ADTEC JTM Kuala Langat. In progress.", year: "Expected 2027" },
  { icon: "➕", title: "Add your certificate", text: "Edit CERTIFICATES in script.js to add more.", year: "", todo: true }
];

const ACHIEVEMENTS = [
  { icon: "🏆", title: "SKM Level 3 Pathway", text: "Completed the skills certification pathway in web application development." },
  { icon: "🚀", title: "4 Projects Delivered", text: "From an RFID attendance system to mobile app and web system concepts." },
  { icon: "🤝", title: "Teamwork Experience", text: "Part-time warehouse and event service work building communication and responsibility." },
  { icon: "➕", title: "Add your achievement", text: "Edit ACHIEVEMENTS in script.js to add competitions, awards or recognitions.", todo: true }
];

const TECH = [
  { group: "Development", icon: "💻", skills: [["HTML & CSS", 90], ["JavaScript", 75], ["PHP", 75], ["Java", 60]] },
  { group: "Database", icon: "🗄️", skills: [["MySQL", 78], ["Database Design", 72], ["CRUD Systems", 80]] },
  { group: "Design & UI/UX", icon: "🎨", skills: [["Figma", 80], ["Wireframing", 78], ["Prototyping", 74]] },
  { group: "Tools & Frameworks", icon: "🛠️", skills: [["VS Code", 92], ["GitHub", 78], ["Bootstrap", 82], ["React Native", 55], ["Laragon", 80]] }
];

// Portfolio items: tap one → opens detail with images, info & links.
// Replace the image paths with your own screenshots inside /assets
const PORTFOLIO = [
  { id: "atto", cat: "Web System", groups: ["Web System"], title: "Student Attendance System", short: "RFID · ESP32-CAM · Raspberry Pi · PHP",
    desc: "A time-slot based attendance concept that combines RFID identification, camera capture and a web dashboard so lecturers can monitor attendance in real time.",
    points: ["RFID card scan to identify each student", "ESP32-CAM captures a photo for verification", "Web dashboard shows live attendance logs"],
    tags: ["PHP", "MySQL", "ESP32-CAM", "RFID", "Raspberry Pi"], images: ["assets/atto-1.svg", "assets/atto-2.svg"],
    links: [["View on GitHub", "https://github.com/Vamos09/atto"]] },
  { id: "fizfood", cat: "Mobile UI", groups: ["Apps", "Figma", "Mobile"], title: "FizFood", short: "Food delivery app concept",
    desc: "A food ordering app concept focused on a friendly interface and a smooth ordering flow, from browsing menus to checkout.",
    points: ["Clean menu browsing and search", "Simple cart and checkout flow", "Designed in Figma, prototyped for mobile"],
    tags: ["Figma", "UI/UX", "Prototype"], images: ["assets/fizfood-1.svg", "assets/fizfood-2.svg"], links: [["View on Figma", "https://www.figma.com/design/iue7FfIeeM2yzTDsvTjJpA/FizFood-fod-delivery?node-id=14-2529&t=MVbac3nwp0xrDdM9-1"]] },
  { id: "directory", cat: "Web System", groups: ["Web System"], title: "Student Directory System", short: "PHP · MySQL · Bootstrap",
    desc: "A directory platform for ADTEC with student information management and admin functions.",
    points: ["Search and view student profiles", "Admin panel with full CRUD", "Responsive layout using Bootstrap"],
    tags: ["PHP", "MySQL", "Bootstrap"], images: ["assets/directory-1.svg", "assets/directory-2.svg"], links: [] },
  { id: "clothing", cat: "Mobile UI", groups: ["Apps", "Figma", "Mobile"], title: "Online Clothing Booking", short: "Figma · UI/UX · Prototype",
    desc: "An online clothing shopping and booking experience with product sizes, promotions and a cart flow.",
    points: ["Product pages with size selection", "Promotions and discount banners", "Booking and cart prototype"],
    tags: ["Figma", "UI/UX", "Prototype"], images: ["assets/clothing-1.png", "assets/clothing-2.png"], links: [["View on Figma", "https://www.figma.com/design/GM0jlmrvetjAMHvHTLbw87/VESTIQ-FULL-DESIGN?node-id=0-1&t=IykVYN1J82QPvGXE-1"]] },
  { id: "portfolio", cat: "Website", groups: ["Website"], title: "Personal Portfolio", short: "HTML · CSS · JavaScript",
    desc: "This responsive portfolio website — built from scratch with plain HTML, CSS and JavaScript.",
    points: ["Works on phone, tablet and desktop", "Animated welcome screen and scroll effects", "Interactive portfolio gallery"],
    tags: ["HTML", "CSS", "JavaScript"], images: ["assets/web-1.svg"],
    links: [["View on GitHub", "https://github.com/Vamos09"]] },
  { id: "sample-website", cat: "Website", groups: ["Website"], title: "Sample — Landing Page", short: "Responsive promotional website",
    desc: "Sample card for checking the portfolio carousel on desktop and mobile. This is demo content, not a completed client project.",
    points: ["Responsive landing page layout", "Clear call-to-action sections", "Demo content for scroll testing"],
    tags: ["Sample", "HTML", "CSS"], images: ["assets/web-1.svg"], links: [] },
  { id: "sample-system", cat: "Web System", groups: ["Web System"], title: "Sample — Booking Dashboard", short: "Web system interface concept",
    desc: "Sample card for checking the portfolio carousel on desktop and mobile. This is demo content, not a completed client project.",
    points: ["Dashboard layout concept", "Example data panels", "Demo content for scroll testing"],
    tags: ["Sample", "Dashboard", "Web"], images: ["assets/directory-2.svg"], links: [] },
  { id: "sample-app", cat: "Mobile UI", groups: ["Apps", "Mobile"], title: "Sample — Food Ordering App", short: "Mobile food-ordering interface",
    desc: "Sample card for checking the portfolio carousel on desktop and mobile. This is demo content, not a completed client project.",
    points: ["Menu browsing screen", "Example ordering flow", "Demo content for scroll testing"],
    tags: ["Sample", "App", "Mobile"], images: ["assets/fizfood-2.svg"], links: [] },
  { id: "sample-figma", cat: "Mobile UI", groups: ["Apps", "Figma", "Mobile"], title: "Sample — Event App Prototype", short: "Figma mobile prototype concept",
    desc: "Sample card for checking the portfolio carousel on desktop and mobile. This is demo content, not a completed client project.",
    points: ["Example prototype screens", "Sample event booking flow", "Demo content for scroll testing"],
    tags: ["Sample", "Figma", "Prototype"], images: ["assets/clothing-1.png"], links: [] },
  { id: "sample-mobile", cat: "Mobile UI", groups: ["Apps", "Figma", "Mobile"], title: "Sample — Travel Planner App", short: "Mobile trip-planning interface",
    desc: "Sample card for checking the portfolio carousel on desktop and mobile. This is demo content, not a completed client project.",
    points: ["Trip planning screen concept", "Example destination cards", "Demo content for scroll testing"],
    tags: ["Sample", "Figma", "Mobile"], images: ["assets/atto-2.svg"], links: [] },
  // ===== ADD NEW PORTFOLIO ITEMS BELOW THIS LINE =====
  // Copy this example, edit it, and keep it inside the PORTFOLIO array:
  // {
  //   id: "my-project", // must be unique
  //   cat: "Website",
  //   groups: ["Website"], // Web System, Website, Apps, Figma, Mobile
  //   title: "My project",
  //   short: "One-line summary",
  //   desc: "What the project does.",
  //   points: ["Feature one", "Feature two"],
  //   tags: ["HTML", "CSS"],
  //   images: ["assets/my-project.png"],
  //   links: [["Open project", "https://example.com"]]
  // }
  // ===== END ADD AREA =====
];

/* =====================================================
   APP LOGIC
   ===================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Render sections ---- */
$("#year").textContent = new Date().getFullYear();

const renderCertificateCard = (c, i) => `
  <article class="card cert-card ${c.todo ? "todo" : ""}" style="--d:${i * .08}s">
    ${c.image ? `<button class="cert-preview" type="button" data-cert-image="${esc(c.image)}" data-cert-title="${esc(c.title)}" aria-label="View certificate: ${esc(c.title)}"><img src="${esc(c.image)}" alt="${esc(c.title)}" loading="lazy"><span class="cert-zoom">Click to enlarge ↗</span></button>` : `<div class="cert-placeholder" aria-hidden="true">${c.icon}</div>`}
    <div class="cert-body"><span class="cert-icon">${c.icon}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
    ${c.year ? `<div class="chips"><span>${esc(c.year)}</span></div>` : ""}</div>
  </article>`;
const renderAchievementCard = (a, i) => `
  <article class="card ${a.todo ? "todo" : ""}" style="--d:${i * .08}s">
    <div class="ico">${a.icon}</div><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>
  </article>`;
const renderTechGroup = (g, i) => `
  <div class="tech-group" style="--d:${i * .08}s">
    <h3><i>${g.icon}</i>${esc(g.group)}</h3>
    ${g.skills.map(([n, v]) => `<div class="skill"><div class="skill-top"><span>${esc(n)}</span><span>${v}%</span></div><div class="bar"><i data-w="${v}" style="width:${v}%"></i></div></div>`).join("")}
  </div>`;

const certViewer = $("#certificate-viewer"), certViewerImage = $("#certificate-viewer-image");
let certLastFocus = null;
const markMissingCertificate = e => {
  const image = e.target.closest(".cert-preview img");
  if (image) image.closest(".cert-preview").classList.add("missing");
};
const portGrid = $("#port-grid");
portGrid.addEventListener("error", markMissingCertificate, true);
portGrid.addEventListener("wheel", e => {
  if (portGrid.scrollWidth <= portGrid.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  e.preventDefault();
  portGrid.scrollLeft += e.deltaY;
}, { passive: false });
document.addEventListener("click", e => {
  const preview = e.target.closest("[data-cert-image]");
  if (!preview || preview.classList.contains("missing")) return;
  certLastFocus = preview;
  certViewerImage.src = preview.dataset.certImage;
  certViewerImage.alt = preview.dataset.certTitle;
  certViewer.showModal();
});
$("#certificate-viewer-close").addEventListener("click", () => certViewer.close());
certViewer.addEventListener("close", () => {
  certViewerImage.removeAttribute("src");
  if (certLastFocus && certLastFocus.isConnected) certLastFocus.focus();
});
certViewer.addEventListener("click", e => {
  if (e.target === certViewer) certViewer.close();
});

const PORTFOLIO_TABS = [
  ["projects", "Projects"],
  ["certificates", "Certificates"],
  ["achievements", "Achievements"],
  ["tech", "Tech Stack"]
];
const PROJECT_FILTERS = ["All", "Web System", "Website", "Apps", "Figma", "Mobile"];
let activePortfolioTab = "projects", activeProjectFilter = "All";
$("#portfolio-tabs").innerHTML = PORTFOLIO_TABS.map(([id, label], i) =>
  `<button type="button" class="${i ? "" : "on"}" data-panel="${id}" aria-pressed="${i === 0}">${label}</button>`).join("");
$("#portfolio-subfilters").innerHTML = PROJECT_FILTERS.map((label, i) =>
  `<button type="button" class="${i ? "" : "on"}" data-project-filter="${label}" aria-pressed="${i === 0}">${label}</button>`).join("");

function renderPortfolioPanel() {
  const panel = portGrid, subfilters = $("#portfolio-subfilters");
  const showProjectFilters = activePortfolioTab === "projects";
  subfilters.classList.toggle("inactive", !showProjectFilters);
  subfilters.setAttribute("aria-hidden", !showProjectFilters);
  $$("button", subfilters).forEach(button => { button.tabIndex = showProjectFilters ? 0 : -1; });

  if (activePortfolioTab === "projects") {
    const items = activeProjectFilter === "All"
      ? PORTFOLIO.filter(p => p.id !== "portfolio")
      : PORTFOLIO.filter(p => p.groups.includes(activeProjectFilter));
    panel.innerHTML = items.map(p => `
    <button type="button" class="port-item" data-open="${p.id}" data-cat="${esc(p.cat)}" aria-label="Open ${esc(p.title)}">
    <div class="thumb"><img src="${p.images[0]}" alt="${esc(p.title)}" loading="lazy"></div>
    <span class="go">↗</span>
    <div class="body"><small>${esc(p.groups.join(" · "))}</small><h3>${esc(p.title)}</h3><p>${esc(p.short)}</p></div>
  </button>`).join("");
  } else if (activePortfolioTab === "certificates") {
    panel.innerHTML = CERTIFICATES.map(renderCertificateCard).join("");
  } else if (activePortfolioTab === "achievements") {
    panel.innerHTML = ACHIEVEMENTS.map(renderAchievementCard).join("");
  } else {
    panel.innerHTML = TECH.map(renderTechGroup).join("");
  }
}

$("#portfolio-tabs").addEventListener("click", e => {
  const button = e.target.closest("[data-panel]");
  if (!button) return;
  activePortfolioTab = button.dataset.panel;
  activeProjectFilter = "All";
  $$("#portfolio-tabs button").forEach(tab => {
    const selected = tab === button;
    tab.classList.toggle("on", selected);
    tab.setAttribute("aria-pressed", selected);
  });
  $$("#portfolio-subfilters button").forEach(filter => {
    const selected = filter.dataset.projectFilter === "All";
    filter.classList.toggle("on", selected);
    filter.setAttribute("aria-pressed", selected);
  });
  renderPortfolioPanel();
});
$("#portfolio-subfilters").addEventListener("click", e => {
  const button = e.target.closest("[data-project-filter]");
  if (!button) return;
  activeProjectFilter = button.dataset.projectFilter;
  $$("#portfolio-subfilters button").forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle("on", selected);
    filter.setAttribute("aria-pressed", selected);
  });
  renderPortfolioPanel();
});
renderPortfolioPanel();

/* ---- Welcome screen ---- */
(function welcome() {
  const w = $("#welcome"), word = $("#welcome-word"), fill = $("#welcome-fill"), num = $("#welcome-num");
  let gi = 0, pct = 0, finished = false;
  const swap = () => { word.textContent = GREETINGS[gi % GREETINGS.length]; word.classList.remove("swap"); void word.offsetWidth; word.classList.add("swap"); gi++; };
  swap();
  const gTimer = setInterval(swap, 750);
  const finish = () => {
    if (finished) return; finished = true;
    clearInterval(gTimer); clearInterval(pTimer);
    fill.style.width = "100%"; num.textContent = "100";
    w.classList.add("done");
    document.body.classList.remove("loading");
    setTimeout(() => { w.classList.add("gone"); startHero(); }, reduce ? 50 : 1100);
  };
  const pTimer = setInterval(() => {
    pct = Math.min(100, pct + (pct < 70 ? 2.2 : 1.4));
    fill.style.width = pct + "%"; num.textContent = Math.floor(pct);
    if (pct >= 100) setTimeout(finish, 250);
  }, 40);
  $("#welcome-skip").addEventListener("click", finish);
})();

/* ---- Typed role ---- */
let typedStarted = false;
function startHero() {
  if (typedStarted) return; typedStarted = true;
  const el = $("#typed"); let r = 0, c = 0, del = false;
  if (reduce) { el.textContent = ROLES[0]; return; }
  (function tick() {
    const word = ROLES[r];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
}

/* ---- Navigation ---- */
const topbar = $("#topbar"), nav = $("#nav"), toggle = $("#menu-toggle");
const setMenu = open => { nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); document.body.classList.toggle("modal-open", open); };
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const sections = $$("main section[id]");
function onScroll() {
  topbar.classList.toggle("scrolled", scrollY > 30);
  const h = document.documentElement;
  $("#progress").style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + "%";
  let cur = "home";
  sections.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * .4) cur = s.id; });
  $$("a", nav).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ---- Reveal, counters, skill bars ---- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  $$(".bar i", e.target).forEach(b => b.style.width = b.dataset.w + "%");
  $$("[data-count]", e.target).forEach(countUp);
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

function countUp(el) {
  const to = +el.dataset.count, dur = 1400, t0 = performance.now();
  if (reduce) { el.textContent = to; return; }
  const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---- Card spotlight ---- */
document.addEventListener("pointermove", e => {
  const c = e.target.closest(".card"); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
});

/* ---- Portfolio modal ---- */
const modal = $("#modal"), slides = $("#m-slides"), dots = $("#m-dots");
let idx = 0, count = 0, lastFocus = null;
function go(i) {
  idx = (i + count) % count;
  slides.style.transform = `translateX(-${idx * 100}%)`;
  $$("button", dots).forEach((d, k) => d.classList.toggle("on", k === idx));
}
function openItem(id, pushHash = true) {
  const p = PORTFOLIO.find(x => x.id === id); if (!p) return;
  lastFocus = document.activeElement;
  $("#m-cat").textContent = p.cat; $("#m-title").textContent = p.title; $("#m-desc").textContent = p.desc;
  $("#m-points").innerHTML = p.points.map(x => `<li>${esc(x)}</li>`).join("");
  $("#m-tags").innerHTML = p.tags.map(x => `<span>${esc(x)}</span>`).join("");
  $("#m-actions").innerHTML = p.links.map(([t, u]) => `<a class="btn btn-primary" href="${esc(u)}" target="_blank" rel="noreferrer">${esc(t)} <span>↗</span></a>`).join("")
    + `<button class="btn btn-ghost" type="button" data-close>Close</button>`;
  slides.innerHTML = p.images.map(s => `<img src="${s}" alt="${esc(p.title)}">`).join("");
  count = p.images.length;
  dots.innerHTML = p.images.map((_, k) => `<button type="button" aria-label="Image ${k + 1}"></button>`).join("");
  $$("#m-prev,#m-next,#m-dots").forEach(el => el.style.display = count > 1 ? "" : "none");
  go(0);
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("modal-open");
  if (pushHash) history.replaceState(null, "", "#portfolio/" + id);
  $(".modal-close").focus();
}
function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("modal-open");
  history.replaceState(null, "", "#portfolio");
  lastFocus && lastFocus.focus && lastFocus.focus();
}
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]");
  if (o) { e.preventDefault(); openItem(o.dataset.open); return; }
  if (e.target.closest("[data-close]")) closeModal();
});
$("#m-prev").addEventListener("click", () => go(idx - 1));
$("#m-next").addEventListener("click", () => go(idx + 1));
dots.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go($$("button", dots).indexOf(b)); });
addEventListener("keydown", e => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") go(idx - 1);
  if (e.key === "ArrowRight") go(idx + 1);
});
let sx = 0;
$(".m-gallery").addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
$(".m-gallery").addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) go(idx + (d < 0 ? 1 : -1)); });

// open directly from a shared link like  index.html#portfolio/atto
function fromHash() {
  const m = location.hash.match(/^#portfolio\/(.+)$/);
  if (m) { setTimeout(() => openItem(decodeURIComponent(m[1]), false), 300); }
}
addEventListener("load", fromHash);

/* ---- Contact form ---- */
const form = $("#contact-form"), status = $("#form-status");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let ok = true;
  $$(".field", form).forEach(f => f.classList.remove("err"));
  const bad = (n) => { ok = false; $(`[name=${n}]`).closest(".field").classList.add("err"); };
  if (!d.name.trim()) bad("name");
  if (!/^\S+@\S+\.\S+$/.test(d.email)) bad("email");
  if (!d.message.trim()) bad("message");
  status.className = "form-status";
  if (!ok) { status.textContent = "Please fill in your name, a valid email and a message."; status.classList.add("bad"); return; }

  if (FORM_ENDPOINT) {
    status.textContent = "Sending…";
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!r.ok) throw 0;
      status.textContent = "Thank you! Your message has been sent ✔"; form.reset();
    } catch { status.textContent = "Couldn't send. Please try again or email me directly."; status.classList.add("bad"); }
  } else {
    const body = `${d.message}\n\n— ${d.name} (${d.email})`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject || "Portfolio enquiry from " + d.name)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should open with the message ready. Review it and press Send. If it doesn't open, email ${EMAIL}.`;
  }
});
