document.documentElement.classList.add("js");

// French is the source language, written directly in index.html.
const translations = {
  en: {
    "meta.title": "Marceau Hay - UX/UI Designer & Web Designer",
    banner: "Open for projects",
    role: "UX/UI designer &amp; web developer",
    "bio.1": "I sketch interfaces, then code them down to the last pixel. From Figma draft to live site, with WordPress or custom code.",
    "bio.2": 'More about <a class="link" href="#parcours">my background</a> and <a class="link" href="#services">my services</a>.',
    "bio.ai": "Ask an AI about me",
    "bio.reach": "Reach me via",
    "bio.or": "· or find me on",
    "bio.place": "Based in Angers, available for freelance work in France and remotely.",
    "h.projects": "projects",
    "p.oswald": "Web studio in Angers: website design and maintenance.",
    "p.oswald.cat": "Web studio",
    "h.services": "services",
    "s.audit": "UX / website audit",
    "s.audit.d": "Clarity, structure, conversion and concrete recommendations.",
    "s.design": "UX/UI &amp; web design",
    "s.design.d": "Wireframes, interfaces, landing pages and visual systems.",
    "s.build": "Design + development",
    "s.build.d": "From visual direction to launch-ready responsive builds.",
    "s.product": "Product &amp; positioning",
    "s.product.d": "Offer structure, messaging and conversion logic.",
    "h.background": "background",
    "b.master": "Master's in UX/UI design",
    "b.master.d": "User research, interface systems, product",
    "b.master.when": "In progress",
    "b.bachelor": "Bachelor's in web design",
    "b.bachelor.d": "Website design and development",
    "b.bachelor.when": "Completed",
    "b.alt": "Work-study",
    "b.alt.d": "Web projects in real conditions",
    "b.alt.when": "2023 – 2027",
    "b.free": "Freelance",
    "b.free.d": "Clients across sectors, independent products",
    "b.free.when": "France · remote",
    "h.skills": "skills",
    "h.music": "music",
    "h.films": "movies / series",
    "f.last": "Last watched",
    "f.t.sw3": "Star Wars: Episode III – Revenge of the Sith",
    "f.t.sop": "The Sopranos",
    "f.t.jackal": "The Day of the Jackal",
    "f.n.sw3": "Movie · 2005",
    "f.n.sop": "Series · 1999–2007",
    "f.n.jackal": "Series · 2024",
    "m.last": "Last played",
    "m.cumbia": "Mexican cumbia",
    "k.ui": "UI design",
    "k.systems": "Interface systems",
    "k.responsive": "Responsive",
    "k.api": "API integration",
    "k.seo": "SEO basics",
    "k.maint": "Web maintenance",
    "f.q1": "What kind of projects do you work on?",
    "f.a1": "UX/UI design, landing pages, showcase websites, e-commerce and digital products.",
    "f.q2": "Can you design and build the same project?",
    "f.a2": "Yes. Depending on scope, I work from structure and mockups through to WordPress, Elementor or custom HTML/CSS.",
    "f.q3": "Do you work with freelance clients?",
    "f.a3": "Yes: local businesses, independent founders, agencies and collaborators who need clear, polished execution.",
    "f.q4": "Where are you based?",
    "f.a4": "In Angers, France. I work remotely on projects in France and abroad.",
    "c.text": "A project, a redesign or just an idea to clarify? Send me the context, I reply quickly.",
    "c.mail": "Send an email",
    "c.copy": "Copy address",
    "c.copied": "Copied",
    "ft.legal": "Legal notice",
    "ft.privacy": "Privacy",
    "nav.home": "Home",
  },
  es: {
    "meta.title": "Marceau Hay - Diseñador UX/UI & Diseñador Web",
    banner: "Disponible para proyectos",
    role: "Diseñador UX/UI y desarrollador web",
    "bio.1": "Dibujo interfaces y luego las programo hasta el último píxel. Del boceto en Figma al sitio publicado, con WordPress o código a medida.",
    "bio.2": 'Más sobre <a class="link" href="#parcours">mi trayectoria</a> y <a class="link" href="#services">mis servicios</a>.',
    "bio.ai": "Pregunta a una IA sobre mí",
    "bio.reach": "Escríbeme por",
    "bio.or": "· o encuéntrame en",
    "bio.place": "Con base en Angers, disponible como freelance en Francia y en remoto.",
    "h.projects": "proyectos",
    "p.oswald": "Estudio web en Angers: creación y mantenimiento de sitios.",
    "p.oswald.cat": "Estudio web",
    "h.services": "servicios",
    "s.audit": "Auditoría UX / web",
    "s.audit.d": "Claridad, estructura, conversión y recomendaciones concretas.",
    "s.design": "Diseño UX/UI y web",
    "s.design.d": "Wireframes, interfaces, landing pages y sistemas visuales.",
    "s.build": "Diseño + desarrollo",
    "s.build.d": "De la dirección visual a una integración responsive lista para lanzar.",
    "s.product": "Producto y posicionamiento",
    "s.product.d": "Estructura de la oferta, mensaje y lógica de conversión.",
    "h.background": "trayectoria",
    "b.master": "Máster en diseño UX/UI",
    "b.master.d": "Investigación de usuarios, sistemas de interfaz, producto",
    "b.master.when": "En curso",
    "b.bachelor": "Grado en diseño web",
    "b.bachelor.d": "Diseño y desarrollo de sitios",
    "b.bachelor.when": "Obtenido",
    "b.alt": "Formación en alternancia",
    "b.alt.d": "Proyectos web en condiciones reales",
    "b.alt.when": "2023 – 2027",
    "b.free": "Freelance",
    "b.free.d": "Clientes de varios sectores, productos propios",
    "b.free.when": "Francia · en remoto",
    "h.skills": "habilidades",
    "h.music": "música",
    "h.films": "películas / series",
    "f.last": "Último visionado",
    "f.t.sw3": "Star Wars: Episodio III – La venganza de los Sith",
    "f.t.sop": "Los Soprano",
    "f.t.jackal": "El día del chacal",
    "f.n.sw3": "Película · 2005",
    "f.n.sop": "Serie · 1999–2007",
    "f.n.jackal": "Serie · 2024",
    "m.last": "Última escucha",
    "m.cumbia": "Cumbia mexicana",
    "k.ui": "Diseño UI",
    "k.systems": "Sistemas de interfaz",
    "k.responsive": "Responsive",
    "k.api": "Integración de API",
    "k.seo": "SEO básico",
    "k.maint": "Mantenimiento web",
    "f.q1": "¿En qué tipo de proyectos trabajas?",
    "f.a1": "Diseño UX/UI, landing pages, sitios escaparate, e-commerce y productos digitales.",
    "f.q2": "¿Puedes diseñar y desarrollar el mismo proyecto?",
    "f.a2": "Sí. Según el alcance, trabajo desde la estructura y las maquetas hasta la integración en WordPress, Elementor o HTML/CSS a medida.",
    "f.q3": "¿Trabajas con clientes freelance?",
    "f.a3": "Sí: comercios locales, fundadores independientes, agencias y colaboradores que necesitan una ejecución clara y cuidada.",
    "f.q4": "¿Dónde estás?",
    "f.a4": "En Angers, Francia. Colaboro en remoto en proyectos en Francia y en el extranjero.",
    "c.text": "¿Un proyecto, un rediseño o una idea por aclarar? Envíame el contexto, respondo rápido.",
    "c.mail": "Enviar un email",
    "c.copy": "Copiar dirección",
    "c.copied": "Copiado",
    "ft.legal": "Aviso legal",
    "ft.privacy": "Privacidad",
    "nav.home": "Inicio",
  },
};

// Extra strings a page may add (e.g. services-i18n.js on the service pages).
if (window.SITE_I18N) {
  Object.keys(window.SITE_I18N).forEach((lang) => {
    translations[lang] = { ...translations[lang], ...window.SITE_I18N[lang] };
  });
}

// "Last played": one track picked at random on every page load
const lastPlayed = document.querySelector("[data-track]");
if (lastPlayed) {
  const tracks = [
    { id: "2223049637", title: "Keep Your Eyes Peeled", artist: "ULTRA SUNN", cover: "assets/cover-sunn.webp", note: "Single · 2020" },
    { id: "687691", title: "Tonta", artist: "Grupo Mojado", cover: "assets/cover-mojado.webp", noteKey: "m.cumbia", note: "Cumbia mexicaine" },
    { id: "1227051852", title: "More Than Ever", artist: "Blvck Ceiling", cover: "assets/cover-ceiling.webp", note: "Forever Dawn · 2020" },
    { id: "2414389015", title: "Luxury", artist: "Azealia Banks", cover: "assets/cover-banks.webp", note: "Broke with Expensive Taste · 2014" },
    { id: "3317674101", title: "Valle Kosovare", artist: "Shpat Kasapi", cover: "assets/cover-kasapi.webp", note: "Single · 2020" },
  ];
  const pick = tracks[Math.floor(Math.random() * tracks.length)];
  lastPlayed.href = `https://www.deezer.com/track/${pick.id}`;
  lastPlayed.querySelector("[data-track-cover]").src = pick.cover;
  lastPlayed.querySelector("[data-track-title]").textContent = pick.title;
  lastPlayed.querySelector("[data-track-artist]").textContent = pick.artist;
  const note = lastPlayed.querySelector("[data-track-note]");
  note.textContent = pick.note;
  if (pick.noteKey) note.dataset.i18n = pick.noteKey;
  else note.removeAttribute("data-i18n");
}

// Last watched: one film or series picked at random on every page load
const lastWatched = document.querySelector("[data-film]");
if (lastWatched) {
  const films = [
    { id: "tt0121766", poster: "sw3", title: "Star Wars : Épisode III – La Revanche des Sith", titleKey: "f.t.sw3", note: "Film · 2005", noteKey: "f.n.sw3" },
    { id: "tt0141842", poster: "sop", title: "Les Soprano", titleKey: "f.t.sop", note: "Série · 1999–2007", noteKey: "f.n.sop" },
    { id: "tt24053860", poster: "jackal", title: "The Day of the Jackal", titleKey: "f.t.jackal", note: "Série · 2024", noteKey: "f.n.jackal" },
  ];
  const film = films[Math.floor(Math.random() * films.length)];
  lastWatched.href = `https://www.imdb.com/title/${film.id}/`;
  lastWatched.querySelector("[data-film-cover]").src = `assets/poster-${film.poster}.webp`;
  const filmTitle = lastWatched.querySelector("[data-film-title]");
  filmTitle.textContent = film.title;
  filmTitle.dataset.i18n = film.titleKey;
  const filmNote = lastWatched.querySelector("[data-film-note]");
  filmNote.textContent = film.note;
  filmNote.dataset.i18n = film.noteKey;
}

const i18nNodes = document.querySelectorAll("[data-i18n]");
const langButtons = document.querySelectorAll("[data-lang]");
const frenchSource = new Map();
const frenchTitle = document.title;
i18nNodes.forEach((node) => frenchSource.set(node, node.innerHTML));
translations.fr = { "c.copied": "Copiée" };

const storage = {
  get(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage unavailable */
    }
  },
};

const t = (key) => {
  const lang = document.documentElement.lang;
  return translations[lang]?.[key];
};

const applyLanguage = (lang) => {
  const dictionary = translations[lang] || {};
  document.documentElement.lang = lang;
  const titleKey = document.body.dataset.titleKey;
  const translatedTitle = titleKey
    ? dictionary[titleKey] && `${dictionary[titleKey]} - Marceau Hay`
    : dictionary["meta.title"];
  document.title = lang === "fr" ? frenchTitle : translatedTitle || frenchTitle;

  i18nNodes.forEach((node) => {
    const value = lang === "fr" ? frenchSource.get(node) : dictionary[node.dataset.i18n];
    if (value) node.innerHTML = value;
  });

  langButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });

  // Shared key with the other pages of the site.
  storage.set("portfolio-language", lang);
};

langButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

const storedLang = storage.get("portfolio-language", "fr");
// Pages without a language switch (legal pages) stay in French.
if (langButtons.length && storedLang !== "fr" && translations[storedLang]) applyLanguage(storedLang);

// Copy email address
const copyButton = document.querySelector("[data-copy-email]");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const label = copyButton.querySelector("[data-copy-label]");
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copyEmail);
    } catch {
      window.location.href = `mailto:${copyButton.dataset.copyEmail}`;
      return;
    }
    const previous = label.innerHTML;
    label.textContent = `${t("c.copied") || "Copiée"} ✓`;
    setTimeout(() => {
      label.innerHTML = previous;
    }, 1600);
  });
}

// Reveal sections on scroll
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// ASCII banner: a playlist of clips redrawn as coloured characters.
// Each clip plays once (slowed down), then the next one starts; the photo of Angers comes last and stays.
const asciiBanner = document.querySelector("[data-ascii-banner]");
if (asciiBanner) {
  const canvas = asciiBanner.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const RAMP = " .,:;-=+*#%@";
  const GLYPHS = "!$&?/\\|()[]{}<>~^0123456789";
  const WATERLINE = 0.76; // share of the photo's height where the river starts
  const CLIP_SPEED = 0.5; // GIFs play at half speed, once each
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Sprite sheets of the GIFs: frame count, grid columns, frame size, cumulative frame end times (ms)
  const CLIPS = [{"src":"assets/clip-1.webp","frames":59,"cols":10,"fw":240,"fh":187,"ends":[50,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,850,900,950,1000,1050,1100,1150,1200,1250,1300,1350,1400,1450,1500,1550,1600,1650,1700,1750,1800,1850,1900,1950,2000,2050,2100,2150,2200,2250,2300,2350,2400,2450,2500,2550,2600,2650,2700,2750,2800,2850,2900,2950],"focusY":0.52},{"src":"assets/clip-2.webp","frames":20,"cols":10,"fw":240,"fh":143,"ends":[90,180,270,360,450,540,630,720,810,900,990,1150,1240,1330,1420,1510,1600,1690,1780,1870],"focusY":0.58},{"src":"assets/clip-3.webp","frames":20,"cols":10,"fw":240,"fh":135,"ends":[100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600,1700,1800,1900,2000],"focusY":0.5},{"src":"assets/clip-4.webp","frames":20,"cols":10,"fw":240,"fh":102,"ends":[100,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600,1700,1800,1900,2000],"focusY":0.5},{"src":"assets/clip-5.webp","frames":44,"cols":10,"fw":240,"fh":129,"ends":[60,120,180,240,300,360,420,480,540,600,660,720,780,840,900,960,1020,1080,1140,1200,1260,1320,1380,1440,1500,1560,1620,1680,1740,1800,1860,1920,1980,2040,2100,2160,2220,2280,2340,2400,2460,2520,2580,2640],"focusY":0.45},{"src":"assets/clip-6.webp","frames":18,"cols":10,"fw":240,"fh":99,"ends":[80,160,240,320,400,480,560,640,720,800,880,960,1040,1120,1200,1280,1360,1440],"focusY":0.5},{"src":"assets/clip-7.webp","frames":14,"cols":10,"fw":240,"fh":190,"ends":[50,100,150,200,250,300,350,400,450,500,550,600,650,700],"focusY":0.3},{"src":"assets/clip-8.webp","frames":84,"cols":10,"fw":240,"fh":130,"ends":[50,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,850,900,950,1000,1050,1100,1150,1200,1250,1300,1350,1400,1450,1500,1550,1600,1650,1700,1750,1800,1850,1900,1950,2000,2050,2100,2150,2200,2250,2300,2350,2400,2450,2500,2550,2600,2650,2700,2750,2800,2850,2900,2950,3000,3050,3100,3150,3200,3250,3300,3350,3400,3450,3500,3550,3600,3650,3700,3750,3800,3850,3900,3950,4000,4050,4100,4150,4200],"focusY":0.5}];
  // Random order on every visit; the Angers photo always comes last
  for (let i = CLIPS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [CLIPS[i], CLIPS[j]] = [CLIPS[j], CLIPS[i]];
  }
  const PHOTO = CLIPS.length; // index of the final, still-animated photo

  const images = {};
  const loadImage = (src) => {
    if (!images[src]) {
      images[src] = new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
    }
    return images[src];
  };

  let grid = null;
  let cols = 0;
  let rows = 0;
  let cellW = 0;
  let cellH = 0;
  let bannerW = 0;
  let bannerH = 0;
  let cur = null; // clip being shown
  let next = null; // next clip, decoded in advance
  let curIndex = 0;
  let startTime = 0;
  let running = false;
  let visible = true;
  let pointer = null;
  let lastFrame = 0;
  let generation = 0; // bumped on resize so stale decodes are dropped

  const setupCanvas = () => {
    const rect = asciiBanner.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bannerW = Math.round(rect.width);
    bannerH = Math.round(rect.height);
    canvas.width = bannerW * dpr;
    canvas.height = bannerH * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const fontSize = bannerW < 420 ? 5.5 : 6.5;
    cellW = fontSize * 0.62;
    cellH = fontSize * 1.05;
    cols = Math.ceil(bannerW / cellW);
    rows = Math.ceil(bannerH / cellH);
    ctx.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";

    grid = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid.push({ delay: Math.random() * 0.6 + (c / cols) * 0.5, seed: Math.random() * 1000 });
      }
    }
  };

  // Turn clip `index` (or the final photo) into pixel data fitted to the banner
  const prepare = async (index) => {
    const isPhoto = index >= PHOTO;
    const clip = isPhoto ? null : CLIPS[index];
    const image = await loadImage(isPhoto ? asciiBanner.dataset.src : clip.src);
    const k = isPhoto ? 1 : 0.5; // GIF frames are kept at half the banner size
    const w = bannerW;
    const h = bannerH;
    const srcW = isPhoto ? image.naturalWidth : clip.fw;
    const srcH = isPhoto ? image.naturalHeight : clip.fh;
    const focusY = isPhoto ? parseFloat(asciiBanner.dataset.focusY || "0.5") : clip.focusY;
    const scale = Math.max(w / srcW, h / srcH);
    const dw = srcW * scale;
    const dh = srcH * scale;
    const dx = (w - dw) / 2;
    const dy = Math.min(0, Math.max(h - dh, h / 2 - dh * focusY));

    const off = document.createElement("canvas");
    off.width = Math.round(w * k);
    off.height = Math.round(h * k);
    const octx = off.getContext("2d", { willReadFrequently: true });
    const item = { isPhoto, clip, image, k, box: { dx, dy, dw, dh }, frames: null, photoLayer: null };

    if (isPhoto) {
      octx.drawImage(image, dx, dy, dw, dh);
      item.frames = [octx.getImageData(0, 0, off.width, off.height)];
      item.photoLayer = off;
    } else {
      item.frames = [];
      for (let i = 0; i < clip.frames; i++) {
        octx.clearRect(0, 0, off.width, off.height);
        octx.drawImage(
          image,
          (i % clip.cols) * clip.fw, Math.floor(i / clip.cols) * clip.fh, clip.fw, clip.fh,
          dx * k, dy * k, dw * k, dh * k
        );
        item.frames.push(octx.getImageData(0, 0, off.width, off.height));
        if (i % 12 === 11) await new Promise((resolve) => setTimeout(resolve)); // stay responsive
      }
      const cycle = clip.ends[clip.ends.length - 1];
      item.cycle = cycle;
      item.total = cycle / CLIP_SPEED;
    }

    // Auto-levels: stretch the visible luminance range to the full ramp
    const data = item.frames[0].data;
    const lums = [];
    for (let i = 0; i < data.length; i += 16) {
      lums.push((0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255);
    }
    lums.sort((a, b) => a - b);
    item.lumLow = lums[Math.floor(lums.length * 0.03)];
    item.lumHigh = Math.max(item.lumLow + 0.05, lums[Math.floor(lums.length * 0.97)]);
    // Only the photo has a river to ripple
    item.waterRow = isPhoto ? Math.floor((dy + dh * WATERLINE) / cellH) : rows + 1;
    item.pixels = item.frames[0];
    return item;
  };

  const prepareNext = () => {
    if (curIndex >= PHOTO) return;
    const wanted = curIndex + 1;
    const gen = generation;
    prepare(wanted)
      .then((item) => {
        if (gen === generation) next = { index: wanted, item };
      })
      .catch(() => {});
  };

  const sample = (x, y) => {
    const px = Math.max(0, Math.min(cur.pixels.width - 1, Math.round(x * cur.k)));
    const py = Math.max(0, Math.min(cur.pixels.height - 1, Math.round(y * cur.k)));
    const i = (py * cur.pixels.width + px) * 4;
    return [cur.pixels.data[i], cur.pixels.data[i + 1], cur.pixels.data[i + 2]];
  };

  const draw = (now) => {
    if (!grid || !cur) return;
    let t = (now - startTime) / 1000;

    // Clip finished and the next one is ready: move on
    if (!cur.isPhoto && !reduceMotion && t * 1000 >= cur.total && next) {
      cur = next.item;
      curIndex = next.index;
      asciiBanner.dataset.clip = String(curIndex);
      next = null;
      startTime = now;
      t = 0;
      prepareNext();
    }

    ctx.fillStyle = "#07080c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Current GIF frame (looping on the clip's own timing)
    let frameIndex = 0;
    if (!cur.isPhoto && !reduceMotion) {
      const tm = Math.min(cur.cycle - 1, Math.max(0, t) * 1000 * CLIP_SPEED); // plays once, then holds the last frame
      frameIndex = cur.clip.ends.findIndex((end) => end > tm);
      if (frameIndex < 0) frameIndex = 0;
    }
    cur.pixels = cur.frames[frameIndex];

    // The picture itself, very faint, gives the characters their shapes back
    ctx.globalAlpha = 0.16 * Math.min(1, reduceMotion ? 1 : Math.max(0, t) / 1.2);
    if (cur.isPhoto) {
      ctx.drawImage(cur.photoLayer, 0, 0);
    } else {
      const clip = cur.clip;
      ctx.drawImage(
        cur.image,
        (frameIndex % clip.cols) * clip.fw, Math.floor(frameIndex / clip.cols) * clip.fh, clip.fw, clip.fh,
        cur.box.dx, cur.box.dy, cur.box.dw, cur.box.dh
      );
    }
    ctx.globalAlpha = 1;

    const { waterRow, lumLow, lumHigh } = cur;
    const gamma = cur.isPhoto ? 0.75 : 1.3;
    for (let r = 0; r < rows; r++) {
      const inWater = r >= waterRow;
      const depth = inWater ? (r - waterRow + 1) / Math.max(1, rows - waterRow) : 0;
      for (let c = 0; c < cols; c++) {
        const cell = grid[r * cols + c];
        let sx = c * cellW + cellW / 2;
        let sy = r * cellH + cellH / 2;

        if (inWater && !reduceMotion) {
          // Ripples get wider the further from the bridge
          sx += Math.sin(r * 0.9 + t * 2.2) * (1.5 + depth * 5) + Math.sin(c * 0.25 + t * 1.3) * depth * 2;
          sy += Math.sin(c * 0.4 + t * 1.7) * depth * 1.5;
        }

        let [red, green, blue] = sample(sx, sy);
        let lum = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
        lum = Math.min(1, Math.max(0, (lum - lumLow) / (lumHigh - lumLow)));

        if (inWater && !reduceMotion) {
          const glint = Math.sin(c * 0.7 + r * 1.3 + t * 3 + cell.seed) * 0.5 + 0.5;
          lum = Math.min(1, lum * (0.85 + glint * 0.3));
        }

        // A slow diagonal light sweep crossing the picture every few seconds
        if (!reduceMotion) {
          const sweep = ((t * 0.18) % 1.6) - 0.3;
          const pos = (c / cols) * 0.8 + (r / rows) * 0.2;
          const band = Math.max(0, 1 - Math.abs(pos - sweep) / 0.06);
          lum = Math.min(1, lum + band * 0.25);
        }

        if (pointer) {
          const d = Math.hypot(sx - pointer.x, sy - pointer.y);
          const boost = Math.max(0, 1 - d / 70);
          lum = Math.min(1, lum + boost * 0.35);
          red += (255 - red) * boost * 0.4;
          green += (255 - green) * boost * 0.4;
          blue += (255 - blue) * boost * 0.4;
        }

        // Intro: random glyphs settle into the picture
        const progress = reduceMotion ? 1 : Math.min(1, Math.max(0, (t - cell.delay) / 0.35));
        if (progress <= 0) continue;

        let ch;
        if (progress < 1) {
          ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          ch = RAMP[Math.min(RAMP.length - 1, Math.floor(Math.pow(lum, gamma) * RAMP.length))];
          // A few characters keep flickering, like film grain
          if (!reduceMotion && Math.sin(t * 7 + cell.seed) > 0.995) {
            ch = RAMP[Math.max(1, RAMP.indexOf(ch) - 1)];
          }
        }
        if (ch === " ") continue;

        // Keep the hue, but push brightness so characters stay readable on black
        const peak = Math.max(red, green, blue, 1);
        const level = 90 + lum * 165;
        const alpha = progress < 1 ? 0.5 * progress : 1;
        ctx.fillStyle = `rgba(${(red / peak) * level | 0}, ${(green / peak) * level | 0}, ${(blue / peak) * level | 0}, ${alpha})`;
        ctx.fillText(ch, c * cellW, r * cellH);
      }
    }
  };

  const loop = (now) => {
    if (!running) return;
    if (now - lastFrame >= 1000 / 24) {
      lastFrame = now;
      draw(now);
    }
    requestAnimationFrame(loop);
  };

  const setRunning = (on) => {
    const shouldRun = on && visible && !document.hidden && !reduceMotion;
    if (shouldRun && !running) {
      running = true;
      requestAnimationFrame(loop);
    } else if (!shouldRun) {
      running = false;
    }
  };

  const begin = async (index) => {
    generation += 1;
    next = null;
    setupCanvas();
    try {
      cur = await prepare(index);
    } catch {
      return;
    }
    curIndex = index;
    asciiBanner.dataset.clip = String(index);
    startTime = performance.now();
    if (reduceMotion) {
      draw(startTime);
    } else {
      setRunning(true);
      prepareNext();
    }
  };

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  // With reduced motion there is no playlist: just the still photo of Angers
  fontsReady.then(() => begin(reduceMotion ? PHOTO : 0));

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!cur) return;
      const keep = curIndex;
      begin(keep);
    }, 150);
  });

  asciiBanner.addEventListener("pointermove", (event) => {
    const rect = asciiBanner.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  });
  asciiBanner.addEventListener("pointerleave", () => {
    pointer = null;
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      setRunning(true);
    }).observe(asciiBanner);
  }
  document.addEventListener("visibilitychange", () => setRunning(true));
}

// Profile picture: every 5 seconds the portrait turns into ASCII, holds a moment, then turns back
const avatarEl = document.querySelector(".avatar");
const avatarImg = avatarEl && avatarEl.querySelector("img");
if (avatarEl && avatarImg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const overlay = document.createElement("canvas");
  overlay.className = "avatar-ascii";
  overlay.setAttribute("aria-hidden", "true");
  avatarEl.appendChild(overlay);
  const octx = overlay.getContext("2d");
  const RAMP_A = " .,:;-=+*#%@";
  const GLYPHS_A = "!$&?/|()[]{}<>~^01";
  const DRAWING_MS = 8000; // the drawing stays visible this long between two effects
  const IN_S = 0.9; // time for the picture to become ASCII
  const HOLD_UNTIL_S = 2.0; // when it starts turning back
  const END_S = 3.2;
  let size = 0;
  let src = null;
  let cellsA = null;
  let colsA = 0;
  let rowsA = 0;
  let cw = 0;
  let ch = 0;

  const prepareAvatar = () => {
    size = Math.round(avatarEl.clientWidth);
    if (!size || !avatarImg.complete || !avatarImg.naturalWidth) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    overlay.width = size * dpr;
    overlay.height = size * dpr;
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const c2 = off.getContext("2d", { willReadFrequently: true });
    c2.drawImage(avatarImg, 0, 0, size, size);
    try {
      src = c2.getImageData(0, 0, size, size);
    } catch {
      return false; // opened from file://: pixels are not readable
    }
    const fontPx = 3.6;
    cw = fontPx * 0.62;
    ch = fontPx * 1.05;
    colsA = Math.ceil(size / cw);
    rowsA = Math.ceil(size / ch);
    octx.font = `${fontPx}px "JetBrains Mono", ui-monospace, monospace`;
    octx.textBaseline = "top";
    cellsA = [];
    for (let r = 0; r < rowsA; r++) {
      for (let c = 0; c < colsA; c++) {
        const px = Math.min(size - 1, Math.floor(c * cw + cw / 2));
        const py = Math.min(size - 1, Math.floor(r * ch + ch / 2));
        const i = (py * size + px) * 4;
        // Average a small neighbourhood so thin pencil lines still register
        let sum = 0;
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const x = Math.min(size - 1, Math.max(0, px + dx));
            const y = Math.min(size - 1, Math.max(0, py + dy));
            const k = (y * size + x) * 4;
            sum += (0.2126 * src.data[k] + 0.7152 * src.data[k + 1] + 0.0722 * src.data[k + 2]) / 255;
            n += 1;
          }
        }
        const lum = sum / n;
        // Dark strokes of the drawing become dense bright characters, white paper stays empty
        const ink = Math.pow(Math.min(1, Math.max(0, (0.97 - lum) / 0.7)), 0.8);
        const glyph = RAMP_A[Math.min(RAMP_A.length - 1, Math.floor(ink * RAMP_A.length))];
        cellsA.push({
          glyph,
          ink,
          delay: ((c / colsA) * 0.5 + (r / rowsA) * 0.5) * 0.5 + Math.random() * 0.2,
          out: Math.random() * 0.4 + (1 - r / rowsA) * 0.2,
        });
      }
    }
    return true;
  };

  const transform = () => {
    if (document.hidden || !prepareAvatar()) {
      setTimeout(transform, DRAWING_MS);
      return;
    }
    const start = performance.now();
    const frame = (now) => {
      const t = (now - start) / 1000;
      octx.clearRect(0, 0, size, size);
      for (let r = 0; r < rowsA; r++) {
        for (let c = 0; c < colsA; c++) {
          const cell = cellsA[r * colsA + c];
          // 0 = original drawing, 1 = ASCII
          const arrive = Math.min(1, Math.max(0, (t - cell.delay) / 0.3));
          const leave = Math.min(1, Math.max(0, (t - HOLD_UNTIL_S - cell.out) / 0.3));
          const on = arrive * (1 - leave);
          if (on <= 0) continue;
          const x = c * cw;
          const y = r * ch;
          octx.fillStyle = `rgba(7, 8, 12, ${on})`;
          octx.fillRect(x, y, cw + 0.4, ch + 0.4);
          const settled = arrive >= 1 && leave <= 0;
          let glyph = cell.glyph;
          let level = 90 + cell.ink * 165;
          if (!settled) {
            glyph = GLYPHS_A[Math.floor(Math.random() * GLYPHS_A.length)];
            level = 150;
          }
          if (glyph === " ") continue;
          octx.fillStyle = `rgba(${level | 0}, ${level | 0}, ${level | 0}, ${on})`;
          octx.fillText(glyph, x, y);
        }
      }
      if (t < HOLD_UNTIL_S + 0.6 + 0.3 + 0.1) {
        requestAnimationFrame(frame);
      } else {
        octx.clearRect(0, 0, size, size);
        setTimeout(transform, DRAWING_MS);
      }
    };
    requestAnimationFrame(frame);
  };

  const startAvatar = () => {
    setTimeout(transform, DRAWING_MS);
  };
  if (avatarImg.complete) startAvatar();
  else avatarImg.addEventListener("load", startAvatar, { once: true });
}
