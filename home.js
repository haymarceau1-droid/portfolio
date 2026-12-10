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
    "p.ifeap": "UX/UI refit, WordPress development and Dendreo integration.",
    "p.ifeap.cat": "Training organization",
    "p.templiers": "Showcase website for an artisan, focused on craft.",
    "p.templiers.cat": "Artisan showcase site",
    "p.templiers.stack": "UI · Web integration",
    "p.noria": "Refit of a WooCommerce perfume store.",
    "p.noria.cat": "Perfume e-commerce",
    "p.talaria": "Landing page and mobile app for planning group trips.",
    "p.talaria.cat": "Collaborative travel product",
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
    "b.alt.when": "3 years",
    "b.free": "Freelance",
    "b.free.d": "Clients across sectors, independent products",
    "b.free.when": "France · remote",
    "h.skills": "skills",
    "k.ui": "UI design",
    "k.systems": "Interface systems",
    "k.responsive": "Responsive",
    "k.api": "API integration",
    "k.seo": "SEO basics",
    "k.ai": "AI-assisted IDEs",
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
    "p.ifeap": "Rediseño UX/UI, desarrollo WordPress e integración con Dendreo.",
    "p.ifeap.cat": "Centro de formación",
    "p.templiers": "Sitio escaparate para un artesano, centrado en el oficio.",
    "p.templiers.cat": "Sitio de artesano",
    "p.templiers.stack": "UI · Integración web",
    "p.noria": "Rediseño de una tienda WooCommerce de perfumes.",
    "p.noria.cat": "E-commerce de perfumería",
    "p.talaria": "Landing page y app móvil para organizar viajes en grupo.",
    "p.talaria.cat": "Producto de viaje colaborativo",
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
    "b.alt.when": "3 años",
    "b.free": "Freelance",
    "b.free.d": "Clientes de varios sectores, productos propios",
    "b.free.when": "Francia · en remoto",
    "h.skills": "habilidades",
    "k.ui": "Diseño UI",
    "k.systems": "Sistemas de interfaz",
    "k.responsive": "Responsive",
    "k.api": "Integración de API",
    "k.seo": "SEO básico",
    "k.ai": "IDE con IA",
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
  },
};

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
  document.title = lang === "fr" ? frenchTitle : dictionary["meta.title"] || frenchTitle;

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
if (storedLang !== "fr" && translations[storedLang]) applyLanguage(storedLang);

// Avatar: drawing by default, photo on click
const avatar = document.querySelector("[data-avatar]");
if (avatar) {
  avatar.addEventListener("click", () => {
    const pressed = avatar.getAttribute("aria-pressed") === "true";
    avatar.setAttribute("aria-pressed", String(!pressed));
  });
}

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
