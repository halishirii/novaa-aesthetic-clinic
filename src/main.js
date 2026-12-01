import { clinicConfig } from "./data/clinic.js";
import { servicesData } from "./data/services.js";
import { renderNavbar, renderFooter, renderWhatsAppFab, renderServiceModal } from "./components/layout.js";
import {
  renderHeroSection,
  renderServicesSection,
  renderDoctorsSection,
  renderGallerySection,
  renderConsultationSection
} from "./components/sections.js";
import { buildWhatsAppUrl } from "./utils/whatsapp.js";
import { galleryPhotos } from "./data/gallery.js";
import { initHeroSlider, initGalleryLightbox } from "./components/heroSlider.js";

const STORAGE_THEME_KEY = "starface_theme";
const STORAGE_LEADS_KEY = "starface_consultation_leads";

let activeCategory = "all";
let currentModalService = null;

function applyTheme(theme) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", resolved);
  localStorage.setItem(STORAGE_THEME_KEY, resolved);
}

function getFormPayload() {
  const form = document.getElementById("consultationForm");
  if (!form) {
    return {};
  }
  const data = new FormData(form);
  return {
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    service: String(data.get("service") || "").trim(),
    doctor: String(data.get("doctor") || "").trim(),
    preferredTime: String(data.get("preferredTime") || "").trim(),
    notes: String(data.get("notes") || "").trim()
  };
}

function selectServiceAndScroll(serviceTitle, doctorName = "") {
  const serviceSelect = document.getElementById("clientService");
  const doctorSelect = document.getElementById("clientDoctor");
  if (serviceSelect && serviceTitle) {
    const exists = Array.from(serviceSelect.options).some((opt) => opt.value === serviceTitle);
    if (!exists) {
      const opt = document.createElement("option");
      opt.value = serviceTitle;
      opt.textContent = serviceTitle;
      serviceSelect.appendChild(opt);
    }
    serviceSelect.value = serviceTitle;
  }
  if (doctorSelect && doctorName) {
    doctorSelect.value = doctorName;
  }
  document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" });
}

function openServiceModal(serviceId) {
  const srv = servicesData.find((item) => item.id === serviceId);
  if (!srv) return;
  currentModalService = srv;

  const modal = document.getElementById("serviceModal");
  document.getElementById("modalServiceCategory").textContent = srv.categoryLabel;
  document.getElementById("modalServiceTitle").textContent = srv.title;
  document.getElementById("modalServiceDetails").textContent = srv.details;
  document.getElementById("modalDuration").textContent = srv.duration;
  document.getElementById("modalDowntime").textContent = srv.downtime;
  document.getElementById("modalSessions").textContent = srv.sessions;
  document.getElementById("modalCareTips").textContent = srv.careTips;

  const faqContainer = document.getElementById("modalFaqList");
  faqContainer.innerHTML = (srv.faqs || [])
    .map(
      (f) => `
      <details>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>
    `
    )
    .join("");

  const waBtn = document.getElementById("modalWaBtn");
  waBtn.href = buildWhatsAppUrl(clinicConfig.whatsappNumber, {
    service: srv.title,
    notes: "درخواست اطلاعات بیشتر و مشاوره درباره این خدمت"
  });

  modal.classList.add("open");
}

function closeServiceModal() {
  document.getElementById("serviceModal")?.classList.remove("open");
  currentModalService = null;
}

function mountApp() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    ${renderNavbar("home")}
    <main>
      ${renderHeroSection()}
      <div id="servicesMount">${renderServicesSection(activeCategory)}</div>
      ${renderDoctorsSection()}
      ${renderGallerySection()}
      ${renderConsultationSection()}
    </main>
    ${renderFooter()}
    ${renderWhatsAppFab()}
    ${renderServiceModal()}
  `;

  bindEvents();
}

function reRenderServicesOnly() {
  const mount = document.getElementById("servicesMount");
  if (mount) {
    mount.innerHTML = renderServicesSection(activeCategory);
    bindServiceActions();
  }
}

function bindServiceActions() {
  document.querySelectorAll("[data-category-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category-filter") || "all";
      reRenderServicesOnly();
    });
  });

  document.querySelectorAll("[data-open-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-service");
      openServiceModal(id);
    });
  });

  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.getAttribute("data-select-service") || "";
      selectServiceAndScroll(title);
    });
  });
}

function bindEvents() {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || "light";
  applyTheme(savedTheme);

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  const menuBtn = document.getElementById("menuToggleBtn");
  const drawer = document.getElementById("mobileDrawer");
  menuBtn?.addEventListener("click", () => {
    const isOpen = drawer?.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  drawer?.querySelectorAll("[data-close-drawer]").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  bindServiceActions();
  initHeroSlider();
  initGalleryLightbox(galleryPhotos);

  document.querySelectorAll("[data-select-doctor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const docName = btn.getAttribute("data-select-doctor") || "";
      selectServiceAndScroll("", docName);
    });
  });

  document.getElementById("closeModalBtn")?.addEventListener("click", closeServiceModal);
  document.getElementById("serviceModal")?.addEventListener("click", (e) => {
    if (e.target.id === "serviceModal") {
      closeServiceModal();
    }
  });

  document.getElementById("modalBookBtn")?.addEventListener("click", () => {
    const title = currentModalService?.title || "";
    closeServiceModal();
    selectServiceAndScroll(title);
  });

  const form = document.getElementById("consultationForm");
  const statusBox = document.getElementById("formStatusBox");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = getFormPayload();
    if (!payload.name || !payload.phone) {
      if (statusBox) {
        statusBox.className = "status-box visible";
        statusBox.textContent = "لطفاً نام و نام خانوادگی و شماره تماس خود را وارد کنید.";
      }
      return;
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_LEADS_KEY) || "[]");
    existing.push({ ...payload, createdAt: new Date().toISOString() });
    localStorage.setItem(STORAGE_LEADS_KEY, JSON.stringify(existing));

    if (statusBox) {
      statusBox.className = "status-box visible";
      statusBox.textContent = `درخواست مشاوره شما برای «${payload.service}» ثبت شد. می‌توانید همین پیام را در واتساپ نیز ارسال کنید.`;
    }
  });

  document.getElementById("sendFormWhatsAppBtn")?.addEventListener("click", () => {
    const payload = getFormPayload();
    const url = buildWhatsAppUrl(clinicConfig.whatsappNumber, payload);
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", mountApp);
