/* ==========================================================================
   PART 1: PORTFOLIO DATA (EDIT ONLY THIS SECTION TO UPDATE CONTENT)
   All text, social links, hero slideshow, portrait photo, workflow & software,
   personal skills, works, services, and experience live right here.
   ========================================================================== */

const SITE = {
  brand: "By Jati",
  fullName: "Sasongko Jati",
  status: "Available for projects & collaborations",
  location: "Solo, ID",
  headline: "Calm, considered photography & film.",
  lead:
    "Sasongko Jati (By Jati / Terimajadi Studio) — editorial fashion, lookbooks, beauty, commercial catalogs, and natural storytelling video.",

  // Automatic slide interval in milliseconds (4000 = 4 seconds per slide)
  heroSlideDuration: 4000,

  // Profile portrait photo (always visible in the Profile section).
  // Put your image inside assets/ and set: portrait: "assets/profile.jpg"
  portrait: "",
  portraitAlt: "Portrait of Sasongko Jati",
  portraitCaption: "Sasongko Jati · Solo, Indonesia",

  bioMain:
    "Started photography in early 2016 and moved into commercial production in 2016–2017. I help brands express their character through clean, symmetrical framing and natural color grading.",
  bioSub:
    "Based in Solo (Surakarta), Indonesia — open for freelance commissions, brand campaigns, and in-house creative roles.",

  skillsLead:
    "Core interpersonal, editorial, and production strengths supporting every project from brief to final delivery.",

  contactNote:
    "Reach out directly through the links below to start a conversation.",

  // Replace empty strings ("") with your real URLs — links appear automatically.
  socials: {
    tiktok: "https://www.tiktok.com/@byjati",
    tiktokLabel: "TikTok @byjati",
    instagram: "",   // e.g. "https://instagram.com/username"
    behance: "",     // e.g. "https://behance.net/username"
    vimeo: "",       // e.g. "https://vimeo.com/username"
    youtube: "",     // e.g. "https://youtube.com/@username"
    email: "",       // e.g. "hello@domain.com"
    whatsapp: ""     // e.g. digits without +: "6281234567890"
  },

  footer: "© 2026 Sasongko Jati — By Jati / Terimajadi Studio"
};

/*
  AUTOMATIC 3-SLIDE HERO SHOWCASE
  Replace each empty image ("") with your own photo in assets/:
    image: "assets/hero-01.jpg"
*/
const HERO_SLIDES = [
  {
    id: "slide-01",
    label: "01",
    title: "Gendhana-Gendhini II",
    sub: "Editorial Lookbook · 2026",
    alt: "Editorial lookbook frame — Gendhana-Gendhini II",
    image: "",
    tone: { bg: "#ece8e0", ink: "#1d1b17", muted: "#6f685c", glow: "#dcd5c8" }
  },
  {
    id: "slide-02",
    label: "02",
    title: "Solo Cycling Lookbook",
    sub: "Multi-Location Campaign · 2026",
    alt: "Outdoor editorial campaign — Solo Cycling Lookbook",
    image: "",
    tone: { bg: "#e3e7e2", ink: "#191f1b", muted: "#5d6960", glow: "#d2d9d1" }
  },
  {
    id: "slide-03",
    label: "03",
    title: "Stories in Natural Light",
    sub: "Beauty & Motion · 2026",
    alt: "Beauty photography and storytelling film showcase",
    image: "",
    tone: { bg: "#ece6e3", ink: "#221c1a", muted: "#756863", glow: "#ddd2cc" }
  }
];

/*
  WORKFLOW & SOFTWARE (CLEANLY CATEGORIZED BY PRODUCTION STAGE)
*/
const WORKFLOW_GROUPS = [
  {
    step: "01",
    stage: "Photography & Tethering",
    tools: ["Capture One", "Wireless Tethering", "Adobe Lightroom", "Adobe Photoshop"]
  },
  {
    step: "02",
    stage: "Video & Color Grading",
    tools: ["DaVinci Resolve 20", "Adobe Premiere Pro", "CapCut"]
  },
  {
    step: "03",
    stage: "Design & Layout",
    tools: ["Canva"]
  },
  {
    step: "04",
    stage: "Workstation",
    tools: ["MacBook Pro M1"]
  }
];

/*
  PERSONAL SKILLS (7 CORE ITEMS)
*/
const PERSONAL_SKILLS = [
  {
    index: "01",
    title: "Good Communication",
    desc: "Clear creative briefings, client alignment, and smooth on-set coordination with talent and stakeholders.",
    tag: "Interpersonal"
  },
  {
    index: "02",
    title: "New Trends",
    desc: "Staying attuned to current visual formats, short-form pacing, and evolving social media aesthetics.",
    tag: "Strategy"
  },
  {
    index: "03",
    title: "Documentary Photo & Video",
    desc: "Candid visual storytelling, live event coverage, artist interviews, and unscripted cultural moments.",
    tag: "Production"
  },
  {
    index: "04",
    title: "Editing & Color Grading Photo & Video",
    desc: "Natural, balanced color grading and rhythm-driven cuts across both still imagery and motion.",
    tag: "Post-Production"
  },
  {
    index: "05",
    title: "Work with Team",
    desc: "Collaborative mindset working alongside creative directors, stylists, marketing teams, and fellow crew.",
    tag: "Collaboration"
  },
  {
    index: "06",
    title: "Problem-Solving",
    desc: "Practical adaptability on location when handling tight spaces, shifting light, or changing shoot plans.",
    tag: "Adaptability"
  },
  {
    index: "07",
    title: "Time Management",
    desc: "Disciplined scheduling from pre-production rundowns through reliable, on-time post-production delivery.",
    tag: "Delivery"
  }
];

/*
  SELECTED WORKS (PHOTO & VIDEO)
  - type: "photo" or "video"
  - For PHOTO:
      cover: "assets/cover.jpg"
      gallery: ["assets/01.jpg", "assets/02.jpg"]  (optional multi-slide gallery)
  - For VIDEO:
      cover: "assets/poster.jpg"
      videoUrl: YouTube link, Vimeo link, or local file (e.g. "assets/reel.mp4")
      duration: "01:30" (badge displayed on the card)
      externalUrl: optional TikTok / Instagram Reels link
*/
const WORKS = [
  {
    id: "gendhana-gendhini-ii",
    type: "photo",
    title: "Gendhana-Gendhini II",
    client: "Batik Nawilis & Sanarakarta",
    role: "Photographer & Videographer",
    location: "Solo",
    year: "2026",
    cover: "",
    gallery: [],
    tone: { bg: "#eceae4", ink: "#201e1a", muted: "#6f695f" },
    desc:
      "Holiday campaign lookbook crafted for Gendhana-Gendhini II with minimalist composition, clean lighting, and natural color grading."
  },
  {
    id: "hari-batik-braj",
    type: "video",
    duration: "01:30",
    title: "National Batik Day — Braj",
    client: "Storytelling Campaign · Bray Lung Ayu",
    role: "Director, Videographer & Editor",
    location: "Solo",
    year: "2026",
    cover: "",
    videoUrl: "",
    externalUrl: "https://www.tiktok.com/@byjati",
    tone: { bg: "#e6e2da", ink: "#1c1a16", muted: "#6b6356" },
    desc:
      "Short storytelling film and interview featuring traditional dancer Braj (Bray Lung Ayu) created for National Batik Day."
  },
  {
    id: "solo-cycling-lookbook",
    type: "photo",
    title: "Solo Cycling Lookbook",
    client: "Editorial · 7 Talents",
    role: "Photographer & Production",
    location: "Skate Park, Gladak, Keraton & Loske Coffee",
    year: "2026",
    cover: "",
    gallery: [],
    tone: { bg: "#e7e9e6", ink: "#1b201c", muted: "#606a62" },
    desc:
      "Multi-location cycling editorial featuring seven talents across iconic landmarks in Solo."
  },
  {
    id: "batik-catalog-reels",
    type: "video",
    duration: "00:45",
    title: "Catalog & Campaign Films",
    client: "Batik Nawilis & Sanarakarta",
    role: "Videographer & Editor",
    location: "Solo",
    year: "2026",
    cover: "",
    videoUrl: "",
    externalUrl: "https://www.tiktok.com/@byjati",
    tone: { bg: "#eae6df", ink: "#1f1d19", muted: "#686258" },
    desc:
      "Series of short-form catalog videos and campaign reels highlighting garment cuts, fabric movement, and batik details."
  },
  {
    id: "moicare-beauty",
    type: "photo",
    title: "Beauty & Body Care",
    client: "Moicare Group",
    role: "Content Creator",
    location: "Solo",
    year: "2026",
    cover: "",
    gallery: [],
    tone: { bg: "#eee9e6", ink: "#241d1b", muted: "#756661" },
    desc:
      "In-house beauty photography and body care product imagery shaped to maintain cohesive visual identity across digital channels."
  },
  {
    id: "hospitality-motion",
    type: "video",
    duration: "00:30",
    title: "Salon & Spa Campaign Film",
    client: "Architect Hair, Flo, New X & Play Spa",
    role: "Content Creator & Digital Marketer",
    location: "Solo & Solo Baru",
    year: "2026",
    cover: "",
    videoUrl: "",
    externalUrl: "",
    tone: { bg: "#e5e8eb", ink: "#1c2024", muted: "#606a73" },
    desc:
      "Promotional short films and calm spatial visuals produced for hospitality, salon, and spa brands across Solo and Solo Baru."
  },
  {
    id: "projek-d-festival",
    type: "photo",
    title: "Projek-D Festival",
    client: "Photojournalism & Coverage",
    role: "Photojournalist & Writer",
    location: "Solo",
    year: "2025 – 2026",
    cover: "",
    gallery: [],
    tone: { bg: "#e4e4e2", ink: "#191918", muted: "#5c5c58" },
    desc:
      "Live music festival photojournalism, backstage artist interviews, and editorial event writing."
  },
  {
    id: "commercial-product-series",
    type: "photo",
    title: "Product & Healthcare Catalog",
    client: "Commercial Archive",
    role: "Photographer",
    location: "Solo",
    year: "2025 – 2026",
    cover: "",
    gallery: [],
    tone: { bg: "#eaeaea", ink: "#181818", muted: "#60605e" },
    desc:
      "Clean commercial product catalogs and educational healthcare visuals tailored for e-commerce and brand communications."
  }
];

const SERVICES = [
  {
    key: "01",
    title: "Photography & Lookbooks",
    desc: "Fashion editorial, beauty, batik, product catalogs, and event coverage with natural color grading."
  },
  {
    key: "02",
    title: "Videography & Editing",
    desc: "Catalog films, brand storytelling, and short-form Reels/TikTok from shoot to final grade."
  },
  {
    key: "03",
    title: "Digital Visual Content",
    desc: "Visual concepting, shot lists, and cohesive campaign assets built for modern social platforms."
  }
];

const EXPERIENCE = [
  {
    key: "Sep–Dec 2026",
    title: "Photographer & Videographer",
    desc: "Batik Nawilis & Sanarakarta · Solo — lookbooks, catalog videos, and the Gendhana-Gendhini II holiday campaign."
  },
  {
    key: "May 2026",
    title: "Content Creator",
    desc: "Moicare Group · Solo — in-house beauty and body care visual content production."
  },
  {
    key: "Early 2026",
    title: "Content Creator & Digital Marketer",
    desc: "Architect Hair Studio, Flo Spa, New X Spa & Play Spa · Solo & Solo Baru."
  },
  {
    key: "2016 – Present",
    title: "Freelance Visual Creator",
    desc: "By Jati / Terimajadi Studio — editorial, commercial & healthcare catalogs, and festival photojournalism (Projek-D)."
  }
];

/* ==========================================================================
   PART 2: UI RENDERING & INTERACTIONS
   Usually no changes needed here unless adding new features.
   ========================================================================== */

const FILTERS = [
  { id: "all", label: "All" },
  { id: "photo", label: "Photography" },
  { id: "video", label: "Videography" }
];

const HELVETICA_SVG = "Helvetica Neue, Helvetica, Arial, sans-serif";

const state = {
  filter: "all",
  activeWork: null,
  slideIndex: 0,
  lastTrigger: null,
  heroIndex: 0,
  heroTimer: null,
  heroStartedAt: 0,
  heroRemaining: SITE.heroSlideDuration || 4000,
  heroPaused: false
};

function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function truncateText(text = "", max = 30) {
  const s = String(text || "");
  return s.length > max ? `${s.slice(0, max - 3)}...` : s;
}

// Editorial Helvetica SVG placeholder for the 3-slide hero showcase
function makeHeroSlideSvg(slide, index) {
  const t = slide.tone || { bg: "#ece8e0", ink: "#1d1b17", muted: "#6f685c", glow: "#dcd5c8" };
  const title = escapeHtml(truncateText(slide.title, 28));
  const sub = escapeHtml(truncateText(slide.sub.toUpperCase(), 38));
  const num = escapeHtml(slide.label || String(index + 1).padStart(2, "0"));
  const gradId = `heroGrad${index}`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
      <defs>
        <radialGradient id="${gradId}" cx="70%" cy="30%" r="75%">
          <stop offset="0%" stop-color="${t.glow}" />
          <stop offset="100%" stop-color="${t.bg}" />
        </radialGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#${gradId})" />
      <path d="M56 106 V56 H106 M1144 106 V56 H1094 M56 794 V844 H106 M1144 794 V844 H1094" fill="none" stroke="${t.muted}" stroke-opacity="0.45" stroke-width="2" />
      <line x1="400" y1="56" x2="400" y2="844" stroke="${t.muted}" stroke-opacity="0.1" stroke-width="1" />
      <line x1="800" y1="56" x2="800" y2="844" stroke="${t.muted}" stroke-opacity="0.1" stroke-width="1" />
      <line x1="56" y1="300" x2="1144" y2="300" stroke="${t.muted}" stroke-opacity="0.1" stroke-width="1" />
      <line x1="56" y1="600" x2="1144" y2="600" stroke="${t.muted}" stroke-opacity="0.1" stroke-width="1" />
      <circle cx="${350 + index * 250}" cy="${390 + (index % 2) * 35}" r="145" fill="none" stroke="${t.muted}" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="92" y="128" font-family="${HELVETICA_SVG}" font-size="20" font-weight="600" fill="${t.muted}" letter-spacing="4">SLIDE ${num} / 03</text>
      <text x="92" y="738" font-family="${HELVETICA_SVG}" font-size="56" font-weight="500" fill="${t.ink}" letter-spacing="-2">${title}</text>
      <text x="92" y="786" font-family="${HELVETICA_SVG}" font-size="18" font-weight="500" fill="${t.muted}" letter-spacing="3">${sub}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Editorial Helvetica SVG placeholder for the Profile portrait (4:5)
function makePortraitSvg() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
      <defs>
        <linearGradient id="portraitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ecebe6" />
          <stop offset="100%" stop-color="#dedbd3" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#portraitGrad)" />
      <rect x="44" y="44" width="712" height="912" fill="none" stroke="#6f6a60" stroke-opacity="0.25" stroke-width="1.5" />
      <circle cx="400" cy="365" r="102" fill="#c9c4ba" fill-opacity="0.6" />
      <path d="M180 790 C180 615, 275 520, 400 520 C525 520, 620 615, 620 790 Z" fill="#c9c4ba" fill-opacity="0.6" />
      <text x="400" y="106" text-anchor="middle" font-family="${HELVETICA_SVG}" font-size="18" font-weight="600" fill="#6f6a60" letter-spacing="4">PORTRAIT · 4:5</text>
      <text x="400" y="886" text-anchor="middle" font-family="${HELVETICA_SVG}" font-size="38" font-weight="700" fill="#23211d" letter-spacing="-1.2">BY JATI</text>
      <text x="400" y="924" text-anchor="middle" font-family="${HELVETICA_SVG}" font-size="16" font-weight="500" fill="#6f6a60" letter-spacing="3.5">SASONGKO JATI</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Editorial Helvetica SVG placeholder for portfolio cards
function makeCoverSvg(work) {
  const tone = work.tone || { bg: "#eceae4", ink: "#1b1b18", muted: "#6f6f68" };
  const idx = String(WORKS.indexOf(work) + 1).padStart(2, "0");
  const title = escapeHtml(truncateText(work.title, 30));
  const tagText = `${work.type === "video" ? "VIDEO" : "PHOTO"} · ${work.year}`;
  const tag = escapeHtml(truncateText(tagText.toUpperCase(), 30));

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800">
      <rect width="1280" height="800" fill="${tone.bg}" />
      <rect x="44" y="44" width="1192" height="712" fill="none" stroke="${tone.muted}" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="80" y="110" font-family="${HELVETICA_SVG}" font-size="22" font-weight="600" fill="${tone.muted}" letter-spacing="3">${escapeHtml(idx)}</text>
      <text x="1200" y="110" text-anchor="end" font-family="${HELVETICA_SVG}" font-size="19" font-weight="600" fill="${tone.muted}" letter-spacing="3">${tag}</text>
      <line x1="80" y1="680" x2="1200" y2="680" stroke="${tone.muted}" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="80" y="640" font-family="${HELVETICA_SVG}" font-size="50" font-weight="500" fill="${tone.ink}" letter-spacing="-1.6">${title}</text>
      <text x="80" y="722" font-family="${HELVETICA_SVG}" font-size="17" font-weight="500" fill="${tone.muted}" letter-spacing="2.8">${escapeHtml(truncateText(work.client.toUpperCase(), 48))}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Parse YouTube / Vimeo links or direct video files (.mp4 / .webm / .mov)
function parseVideoSource(url = "") {
  const raw = String(url || "").trim();
  if (!raw) return null;

  const ytMatch = raw.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      kind: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`
    };
  }

  const vmMatch = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vmMatch) {
    return {
      kind: "iframe",
      src: `https://player.vimeo.com/video/${vmMatch[1]}?title=0&byline=0&portrait=0`
    };
  }

  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(raw)) {
    return { kind: "video", src: raw };
  }

  return null;
}

// Render site copy & always-visible profile portrait
function renderIdentity() {
  document.getElementById("brandName").textContent = SITE.brand;
  document.getElementById("heroStatus").textContent = SITE.status;
  document.getElementById("heroLocation").textContent = SITE.location;
  document.getElementById("heroTitle").textContent = SITE.headline;
  document.getElementById("heroLead").textContent = SITE.lead;

  const portraitSrc = SITE.portrait ? escapeHtml(SITE.portrait) : makePortraitSvg();
  document.getElementById("portraitWrap").innerHTML =
    `<img src="${portraitSrc}" alt="${escapeHtml(SITE.portraitAlt)}" loading="lazy" />`;
  document.getElementById("portraitCaption").textContent = SITE.portraitCaption;

  document.getElementById("bioMain").textContent = SITE.bioMain;
  document.getElementById("bioSub").textContent = SITE.bioSub;
  document.getElementById("skillsLead").textContent = SITE.skillsLead;
  document.getElementById("contactNote").textContent = SITE.contactNote;
  document.getElementById("footerCopy").textContent = SITE.footer;
}

// Automatic 3-Slide Hero Carousel (always auto-playing unless user clicks Pause)
function renderHeroSlider() {
  const slider = document.getElementById("heroSlider");
  const viewport = document.getElementById("sliderViewport");
  const indicators = document.getElementById("sliderIndicators");
  const duration = Number(SITE.heroSlideDuration) || 4000;

  slider.style.setProperty("--slide-duration", `${duration}ms`);

  viewport.innerHTML = HERO_SLIDES.map((slide, idx) => {
    const src = slide.image ? escapeHtml(slide.image) : makeHeroSlideSvg(slide, idx);
    const total = String(HERO_SLIDES.length).padStart(2, "0");
    return `
      <div class="hero-slide" data-index="${idx}" aria-hidden="true">
        <img src="${src}" alt="${escapeHtml(slide.alt || slide.title)}" />
        <span class="slider-counter-badge type-meta" aria-hidden="true">${escapeHtml(slide.label)} / ${total}</span>
      </div>
    `;
  }).join("");

  indicators.innerHTML = HERO_SLIDES.map((slide, idx) => `
    <button
      type="button"
      role="tab"
      aria-selected="false"
      class="slider-dot type-meta"
      data-slide="${idx}"
      aria-label="Go to slide ${idx + 1}: ${escapeHtml(slide.title)}"
    >
      <span>${escapeHtml(slide.label)}</span>
      <span class="slider-track"><span class="slider-fill"></span></span>
    </button>
  `).join("");
}

function scheduleHeroTick(delayMs) {
  clearTimeout(state.heroTimer);
  if (HERO_SLIDES.length <= 1 || state.heroPaused || document.hidden) return;
  state.heroStartedAt = performance.now();
  state.heroRemaining = delayMs;
  state.heroTimer = setTimeout(() => {
    setHeroSlide((state.heroIndex + 1) % HERO_SLIDES.length);
  }, delayMs);
}

function pauseHeroClock() {
  clearTimeout(state.heroTimer);
  const elapsed = performance.now() - state.heroStartedAt;
  state.heroRemaining = Math.max(200, state.heroRemaining - elapsed);
  document.getElementById("heroSlider").classList.add("is-paused");
  document.getElementById("sliderAutoLabel").textContent = "Paused";
}

function resumeHeroClock() {
  if (state.heroPaused || document.hidden) return;
  document.getElementById("heroSlider").classList.remove("is-paused");
  document.getElementById("sliderAutoLabel").textContent = "Auto";
  scheduleHeroTick(state.heroRemaining);
}

function setHeroSlide(index) {
  const total = HERO_SLIDES.length;
  if (total === 0) return;

  const next = (index + total) % total;
  state.heroIndex = next;
  const duration = Number(SITE.heroSlideDuration) || 4000;
  state.heroRemaining = duration;

  const slides = document.querySelectorAll(".hero-slide");
  slides.forEach((el, idx) => {
    const active = idx === next;
    el.classList.remove("is-active");
    el.setAttribute("aria-hidden", active ? "false" : "true");
    if (active) {
      void el.offsetWidth; // cleanly restart Ken Burns drift
      el.classList.add("is-active");
    }
  });

  const dots = document.querySelectorAll(".slider-dot");
  dots.forEach((btn, idx) => {
    const active = idx === next;
    btn.classList.remove("is-active");
    btn.setAttribute("aria-selected", String(active));
    if (active) {
      void btn.offsetWidth; // cleanly restart progress fill
      btn.classList.add("is-active");
    }
  });

  const current = HERO_SLIDES[next];
  document.getElementById("sliderTitle").textContent = current.title;
  document.getElementById("sliderSub").textContent = current.sub;

  scheduleHeroTick(duration);
}

function initHeroSlider() {
  renderHeroSlider();
  setHeroSlide(0);

  const slider = document.getElementById("heroSlider");
  const pauseBtn = document.getElementById("sliderPause");

  document.getElementById("sliderPrev").addEventListener("click", () => {
    setHeroSlide(state.heroIndex - 1);
  });

  document.getElementById("sliderNext").addEventListener("click", () => {
    setHeroSlide(state.heroIndex + 1);
  });

  document.querySelectorAll(".slider-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      setHeroSlide(Number(btn.dataset.slide));
    });
  });

  pauseBtn.addEventListener("click", () => {
    state.heroPaused = !state.heroPaused;
    pauseBtn.setAttribute("aria-pressed", String(state.heroPaused));
    pauseBtn.setAttribute(
      "aria-label",
      state.heroPaused ? "Resume automatic slideshow" : "Pause automatic slideshow"
    );
    pauseBtn.textContent = state.heroPaused ? "Play" : "Pause";
    if (state.heroPaused) {
      pauseHeroClock();
    } else {
      resumeHeroClock();
    }
  });

  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setHeroSlide(state.heroIndex - 1);
    if (e.key === "ArrowRight") setHeroSlide(state.heroIndex + 1);
  });

  // Touch swipe support on mobile
  let touchStartX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  slider.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        setHeroSlide(dx < 0 ? state.heroIndex + 1 : state.heroIndex - 1);
      }
    },
    { passive: true }
  );

  // Cleanly pause/resume timer when browser tab changes visibility
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(state.heroTimer);
    } else if (!state.heroPaused) {
      setHeroSlide(state.heroIndex);
    }
  });
}

// Render categorized Workflow & Software rows
function renderWorkflow() {
  document.getElementById("workflowGroups").innerHTML = WORKFLOW_GROUPS.map(
    (group) => `
      <div class="workflow-row reveal">
        <div class="workflow-stage">
          <span class="type-meta">${escapeHtml(group.step)}</span>
          <span class="workflow-stage-title">${escapeHtml(group.stage)}</span>
        </div>
        <div class="workflow-tools">
          ${group.tools
            .map((tool) => `<span class="tool-chip">${escapeHtml(tool)}</span>`)
            .join("")}
        </div>
      </div>
    `
  ).join("");
}

// Render Personal Skills Swiss index list
function renderSkills() {
  document.getElementById("skillsList").innerHTML = PERSONAL_SKILLS.map(
    (skill) => `
      <li class="skill-row reveal">
        <span class="type-meta skill-index">${escapeHtml(skill.index)}</span>
        <div>
          <h3 class="skill-title">${escapeHtml(skill.title)}</h3>
          <p class="skill-desc type-body">${escapeHtml(skill.desc)}</p>
        </div>
        <span class="type-meta skill-tag">${escapeHtml(skill.tag)}</span>
      </li>
    `
  ).join("");
}

function renderLists() {
  document.getElementById("servicesList").innerHTML = SERVICES.map(
    (s) => `
      <li class="index-row reveal">
        <span class="type-meta">${escapeHtml(s.key)}</span>
        <div>
          <p class="index-title">${escapeHtml(s.title)}</p>
          <p class="index-desc type-body">${escapeHtml(s.desc)}</p>
        </div>
      </li>
    `
  ).join("");

  document.getElementById("experienceList").innerHTML = EXPERIENCE.map(
    (e) => `
      <li class="index-row reveal">
        <span class="type-meta">${escapeHtml(e.key)}</span>
        <div>
          <p class="index-title">${escapeHtml(e.title)}</p>
          <p class="index-desc type-body">${escapeHtml(e.desc)}</p>
        </div>
      </li>
    `
  ).join("");
}

function renderFilters() {
  const bar = document.getElementById("filterTabs");
  bar.innerHTML = FILTERS.map((f) => {
    const count =
      f.id === "all" ? WORKS.length : WORKS.filter((w) => w.type === f.id).length;
    const isActive = f.id === state.filter;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="filter-tab type-btn ${isActive ? "active" : ""}"
        data-filter="${f.id}"
      >
        ${escapeHtml(f.label)} (${String(count).padStart(2, "0")})
      </button>
    `;
  }).join("");

  bar.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      renderFilters();
      renderWorks();
    });
  });
}

function renderWorks() {
  const grid = document.getElementById("worksGrid");
  const list =
    state.filter === "all" ? WORKS : WORKS.filter((w) => w.type === state.filter);

  grid.innerHTML = list
    .map((work, i) => {
      const coverSrc = work.cover ? escapeHtml(work.cover) : makeCoverSvg(work);
      const idx = String(i + 1).padStart(2, "0");
      const typeLabel = work.type === "video" ? "Video" : "Photo";
      const badge =
        work.type === "video"
          ? `<span class="video-badge type-meta" aria-hidden="true">▶ ${escapeHtml(work.duration || "Play")}</span>`
          : "";

      return `
        <button type="button" class="work-card reveal is-visible" data-id="${escapeHtml(work.id)}">
          <div class="work-frame">
            <img src="${coverSrc}" alt="${escapeHtml(work.title)} — ${escapeHtml(work.client)}" loading="lazy" />
            ${badge}
          </div>
          <div class="work-caption">
            <div class="work-title-wrap">
              <span class="work-index type-meta">${idx}</span>
              <h3 class="work-title">${escapeHtml(work.title)}</h3>
            </div>
            <span class="work-meta type-meta">${typeLabel} · ${escapeHtml(work.year)}</span>
          </div>
          <p class="work-client">${escapeHtml(work.client)}</p>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".work-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card.dataset.id, card));
  });
}

function renderContacts() {
  const s = SITE.socials;
  const items = [];
  if (s.tiktok) items.push({ label: s.tiktokLabel || "TikTok", href: s.tiktok, ext: true });
  if (s.instagram) items.push({ label: "Instagram", href: s.instagram, ext: true });
  if (s.behance) items.push({ label: "Behance", href: s.behance, ext: true });
  if (s.vimeo) items.push({ label: "Vimeo", href: s.vimeo, ext: true });
  if (s.youtube) items.push({ label: "YouTube", href: s.youtube, ext: true });
  if (s.email) items.push({ label: s.email, href: `mailto:${s.email}`, ext: false });
  if (s.whatsapp) {
    items.push({
      label: "WhatsApp",
      href: `https://wa.me/${s.whatsapp.replace(/\D/g, "")}`,
      ext: true
    });
  }

  document.getElementById("contactLinks").innerHTML = items
    .map(
      (item) => `
        <a
          class="contact-link"
          href="${escapeHtml(item.href)}"
          ${item.ext ? 'target="_blank" rel="noopener noreferrer"' : ""}
        >
          ${escapeHtml(item.label)} ↗
        </a>
      `
    )
    .join("");
}

function getSlides(work) {
  if (Array.isArray(work.gallery) && work.gallery.length > 0) return work.gallery;
  if (work.cover) return [work.cover];
  return [makeCoverSvg(work)];
}

function renderLightboxMedia() {
  const work = state.activeWork;
  if (!work) return;

  const stage = document.getElementById("lbStage");
  const controls = document.getElementById("lbControls");
  const extLink = document.getElementById("lbExternalLink");

  const parsedVideo = work.type === "video" ? parseVideoSource(work.videoUrl) : null;

  if (parsedVideo) {
    controls.hidden = true;
    if (parsedVideo.kind === "iframe") {
      stage.innerHTML = `<iframe src="${escapeHtml(parsedVideo.src)}" title="${escapeHtml(work.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      const posterAttr = work.cover ? ` poster="${escapeHtml(work.cover)}"` : "";
      stage.innerHTML = `<video controls playsinline preload="metadata"${posterAttr}><source src="${escapeHtml(parsedVideo.src)}" /></video>`;
    }
  } else {
    const slides = getSlides(work);
    const src = slides[state.slideIndex];
    stage.innerHTML = `<img src="${src}" alt="${escapeHtml(work.title)} — slide ${state.slideIndex + 1}" />`;

    if (slides.length > 1) {
      controls.hidden = false;
      document.getElementById("lbCounter").textContent = `${state.slideIndex + 1} / ${slides.length}`;
    } else {
      controls.hidden = true;
    }
  }

  if (work.externalUrl) {
    extLink.hidden = false;
    extLink.href = work.externalUrl;
    extLink.textContent = work.type === "video" ? "Watch externally ↗" : "View full series ↗";
  } else {
    extLink.hidden = true;
  }
}

function openLightbox(id, triggerEl = null) {
  const work = WORKS.find((w) => w.id === id);
  if (!work) return;

  state.activeWork = work;
  state.slideIndex = 0;
  state.lastTrigger = triggerEl;

  const globalIdx = String(WORKS.indexOf(work) + 1).padStart(2, "0");
  document.getElementById("lbIndex").textContent = `${globalIdx} · ${work.type === "video" ? "VIDEO" : "PHOTO"}`;
  document.getElementById("lbTitle").textContent = work.title;
  document.getElementById("lbDesc").textContent = work.desc;
  document.getElementById("lbMeta").innerHTML = `
    <div><dt>Client</dt><dd>${escapeHtml(work.client)}</dd></div>
    <div><dt>Role</dt><dd>${escapeHtml(work.role)}</dd></div>
    <div><dt>Location</dt><dd>${escapeHtml(work.location)}</dd></div>
    <div><dt>Year</dt><dd>${escapeHtml(work.year)}</dd></div>
  `;

  renderLightboxMedia();

  const lb = document.getElementById("lightbox");
  lb.hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("lbClose").focus();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (lb.hidden) return;

  document.getElementById("lbStage").innerHTML = "";
  lb.hidden = true;
  document.body.classList.remove("modal-open");
  state.activeWork = null;

  if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
    state.lastTrigger.focus();
  }
}

function stepSlide(delta) {
  if (!state.activeWork) return;
  const total = getSlides(state.activeWork).length;
  if (total <= 1) return;
  state.slideIndex = (state.slideIndex + delta + total) % total;
  renderLightboxMedia();
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => stepSlide(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepSlide(1));

  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepSlide(-1);
    if (e.key === "ArrowRight") stepSlide(1);
  });
}

function initTheme() {
  const root = document.documentElement;
  const label = document.getElementById("themeLabel");
  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    label.textContent = theme === "dark" ? "Light" : "Dark";
  };

  const saved = localStorage.getItem("byjati-minimal-theme");
  if (saved === "dark" || saved === "light") {
    apply(saved);
  } else {
    apply("light");
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    localStorage.setItem("byjati-minimal-theme", next);
  });
}

function initScrollUi() {
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav a"));

  window.addEventListener(
    "scroll",
    () => header.classList.toggle("scrolled", window.scrollY > 8),
    { passive: true }
  );

  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.02 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderIdentity();
  initHeroSlider();
  renderFilters();
  renderWorks();
  renderWorkflow();
  renderLists();
  renderSkills();
  renderContacts();
  initLightbox();
  initScrollUi();
});
