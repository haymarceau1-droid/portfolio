document.documentElement.classList.add("js");

// French is the source language, written directly in index.html.
const translations = {
  en: {
    "meta.title": "Marceau Hay - UX/UI Designer & Web Designer",
    banner: "Open for projects",
    role: "UX/UI designer &amp; web developer",
    "bio.1": "I design and build clear, useful and lasting websites and interfaces. Mostly Figma, WordPress and custom code.",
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
    "bio.1": "Diseño y desarrollo sitios e interfaces web claros, útiles y duraderos. Sobre todo Figma, WordPress y código a medida.",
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

// ASCII banner: a photo redrawn as coloured characters, with rippling water
const asciiBanner = document.querySelector("[data-ascii-banner]");
if (asciiBanner) {
  const canvas = asciiBanner.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const RAMP = " .,:;-=+*#%@";
  const GLYPHS = "!$&?/\\|()[]{}<>~^0123456789";
  const WATERLINE = 0.76; // share of the photo's height where the river starts
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Half of the visits show the sailing GIF (as a sprite sheet), the others the photo of Angers
  const GIF = { src: "assets/banner-sailing.webp", frames: 59, cols: 10, fw: 240, fh: 187, fps: 20, focusY: 0.52 };
  const gifMode = Math.random() < 0.5;
  const focusY = gifMode ? GIF.focusY : parseFloat(asciiBanner.dataset.focusY || "0.5");
  asciiBanner.dataset.mode = gifMode ? "gif" : "photo";
  const sampleScale = gifMode ? 0.5 : 1; // GIF frames are kept at half the banner size
  let gifFrames = null;
  let gifBox = null;

  const image = new Image();
  let pixels = null;
  let grid = null;
  let cols = 0;
  let rows = 0;
  let cellW = 0;
  let cellH = 0;
  let waterRow = 0;
  let startTime = 0;
  let running = false;
  let visible = true;
  let pointer = null;
  let lastFrame = 0;
  let photoLayer = null;
  let lumLow = 0;
  let lumHigh = 1;

  const sample = (x, y) => {
    const px = Math.max(0, Math.min(pixels.width - 1, Math.round(x * sampleScale)));
    const py = Math.max(0, Math.min(pixels.height - 1, Math.round(y * sampleScale)));
    const i = (py * pixels.width + px) * 4;
    return [pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]];
  };

  const layout = () => {
    const rect = asciiBanner.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const fontSize = w < 420 ? 5.5 : 6.5;
    cellW = fontSize * 0.62;
    cellH = fontSize * 1.05;
    cols = Math.ceil(w / cellW);
    rows = Math.ceil(h / cellH);
    ctx.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";

    // Draw the picture "cover"-fitted into an offscreen canvas
    const srcW = gifMode ? GIF.fw : image.naturalWidth;
    const srcH = gifMode ? GIF.fh : image.naturalHeight;
    const scale = Math.max(w / srcW, h / srcH);
    const dw = srcW * scale;
    const dh = srcH * scale;
    const dx = (w - dw) / 2;
    const dy = Math.min(0, Math.max(h - dh, h / 2 - dh * focusY));
    const off = document.createElement("canvas");
    off.width = Math.round(w * sampleScale);
    off.height = Math.round(h * sampleScale);
    const octx = off.getContext("2d", { willReadFrequently: true });

    if (gifMode) {
      gifBox = { dx, dy, dw, dh };
      gifFrames = [];
      for (let i = 0; i < GIF.frames; i++) {
        octx.clearRect(0, 0, off.width, off.height);
        octx.drawImage(
          image,
          (i % GIF.cols) * GIF.fw, Math.floor(i / GIF.cols) * GIF.fh, GIF.fw, GIF.fh,
          dx * sampleScale, dy * sampleScale, dw * sampleScale, dh * sampleScale
        );
        gifFrames.push(octx.getImageData(0, 0, off.width, off.height));
      }
      pixels = gifFrames[0];
      photoLayer = null;
    } else {
      octx.drawImage(image, dx, dy, dw, dh);
      pixels = octx.getImageData(0, 0, off.width, off.height);
      photoLayer = off;
    }

    // Auto-levels: stretch the visible luminance range to the full ramp
    const lums = [];
    for (let i = 0; i < pixels.data.length; i += 16) {
      lums.push((0.2126 * pixels.data[i] + 0.7152 * pixels.data[i + 1] + 0.0722 * pixels.data[i + 2]) / 255);
    }
    lums.sort((a, b) => a - b);
    lumLow = lums[Math.floor(lums.length * 0.03)];
    lumHigh = Math.max(lumLow + 0.05, lums[Math.floor(lums.length * 0.97)]);
    // The sailing clip has no river to ripple
    waterRow = gifMode ? rows + 1 : Math.floor((dy + dh * WATERLINE) / cellH);

    grid = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid.push({ delay: Math.random() * 0.6 + (c / cols) * 0.5, seed: Math.random() * 1000 });
      }
    }
  };

  const draw = (now) => {
    if (!grid) return;
    const t = (now - startTime) / 1000;
    ctx.fillStyle = "#07080c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // The photo itself, very faint, gives the characters their shapes back
    const frameIndex = gifMode && !reduceMotion ? Math.floor(Math.max(0, t) * GIF.fps) % GIF.frames : 0;
    ctx.globalAlpha = 0.16 * Math.min(1, reduceMotion ? 1 : t / 1.2);
    if (gifMode) {
      pixels = gifFrames[frameIndex];
      ctx.drawImage(
        image,
        (frameIndex % GIF.cols) * GIF.fw, Math.floor(frameIndex / GIF.cols) * GIF.fh, GIF.fw, GIF.fh,
        gifBox.dx, gifBox.dy, gifBox.dw, gifBox.dh
      );
    } else {
      ctx.drawImage(photoLayer, 0, 0);
    }
    ctx.globalAlpha = 1;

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
          ch = RAMP[Math.min(RAMP.length - 1, Math.floor(Math.pow(lum, gifMode ? 1.3 : 0.75) * RAMP.length))];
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

  const start = () => {
    layout();
    startTime = performance.now();
    if (reduceMotion) {
      draw(startTime);
    } else {
      setRunning(true);
    }
  };

  image.addEventListener("load", () => {
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(start);
  });
  image.src = gifMode ? GIF.src : asciiBanner.dataset.src;

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!image.complete) return;
      layout();
      if (reduceMotion) draw(performance.now());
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
