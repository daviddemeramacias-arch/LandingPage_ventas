/* ============================================================
   Ventas y Locales — Configuración centralizada
   Cambia estos valores para reutilizar la plantilla en 2 minutos.
   ============================================================ */
const CONFIG = {
  businessName: "Ventas y Locales",
  whatsappNumber: "573001234567", // Formato internacional sin '+' ni espacios (número de ejemplo)
  defaultMessage: "Hola, vi la página de Ventas y Locales y quiero una demo para mi negocio."
};

/* Mensajes prellenados por plan */
const PLAN_MESSAGES = {
  "Básico": "Hola, me interesa el plan Básico de Ventas y Locales. ¿Cómo puedo empezar?",
  "Pro": "Hola, me interesa el plan Pro de Ventas y Locales. ¿Cómo puedo empezar?",
  "Delivery 360": "Hola, me interesa el plan Delivery 360 de Ventas y Locales. ¿Cómo puedo empezar?"
};

/* ===== Utilidades de WhatsApp ===== */
function buildWhatsAppUrl(message = CONFIG.defaultMessage) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function initWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#")) {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        window.open(buildWhatsAppUrl(link.dataset.message || CONFIG.defaultMessage), "_blank", "noopener");
      });
    } else {
      link.href = buildWhatsAppUrl(link.dataset.message || CONFIG.defaultMessage);
      link.target = "_blank";
      link.rel = "noopener";
    }
  });

  document.querySelectorAll("[data-plan]").forEach((link) => {
    const plan = link.dataset.plan;
    const message = PLAN_MESSAGES[plan] || `Hola, me interesa el plan ${plan} de Ventas y Locales.`;
    link.href = buildWhatsAppUrl(message);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

/* ===== Header con borde al hacer scroll ===== */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ===== Menú móvil ===== */
function initMobileMenu() {
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (!navToggle || !nav) return;

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  navToggle.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", (event) => {
    if (nav.classList.contains("open") && !nav.contains(event.target) && !navToggle.contains(event.target)) {
      setMenu(false);
    }
  });
}

/* ===== Precios: alternar mensual / anual ===== */
function initBillingToggle() {
  const billingButtons = document.querySelectorAll("[data-billing]");
  const amounts = document.querySelectorAll(".plan-price .amount");
  const notes = document.querySelectorAll(".plan-note");
  if (!billingButtons.length) return;

  const formatPrice = (value) => "$" + value.toLocaleString("en-US", { maximumFractionDigits: 2 });

  const setBilling = (mode) => {
    billingButtons.forEach((btn) => {
      const active = btn.dataset.billing === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    amounts.forEach((el) => {
      const monthly = Number(el.dataset.monthly);
      const annual = Number(el.dataset.annual);
      el.textContent = formatPrice(mode === "annual" ? annual : monthly);
    });
    notes.forEach((el) => {
      el.textContent = mode === "annual"
        ? "Facturado anualmente. Ahorras 20 %."
        : "Facturado mes a mes. Cancela cuando quieras.";
    });
  };

  billingButtons.forEach((btn) => btn.addEventListener("click", () => setBilling(btn.dataset.billing)));
  setBilling("monthly");
}

/* ===== Contadores animados en estadísticas ===== */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const format = (value) =>
      prefix +
      value.toLocaleString("es-CO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
      suffix;

    if (reduceMotion) {
      el.textContent = format(target);
      return;
    }
    const duration = 1300;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = format(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => observer.observe(el));
}

/* ===== Aparición de elementos al hacer scroll ===== */
function initReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach((el) => el.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
}

/* ===== Formulario de demo: envía la solicitud a WhatsApp ===== */
function initDemoForm() {
  const form = document.getElementById("demoForm");
  const success = document.getElementById("formSuccess");
  if (!form || !success) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = form.elements.nombre.value.trim();
    const correo = form.elements.correo.value.trim();
    const ciudad = form.elements.ciudad.value.trim();
    const negocio = form.elements.negocio.value;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const message =
      `Hola, soy ${nombre} (${negocio} en ${ciudad}). Quiero agendar una demo de ${CONFIG.businessName}. ` +
      `Mi correo es ${correo}.`;

    window.open(buildWhatsAppUrl(message), "_blank", "noopener");

    const firstName = nombre.split(" ")[0];
    success.querySelector("span").textContent =
      `¡Gracias, ${firstName}! Abrimos WhatsApp con tu solicitud lista para enviar.`;
    success.classList.add("show");
    form.reset();
  });
}

/* ===== Año actual en el footer ===== */
function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ===== Inicio ===== */
document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileMenu();
  initWhatsAppLinks();
  initBillingToggle();
  initCounters();
  initReveal();
  initDemoForm();
  initYear();
});
