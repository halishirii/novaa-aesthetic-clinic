import { clinicConfig } from "../data/clinic.js";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";

export function renderNavbar(activeSection = "home") {
  const navItems = [
    { id: "home", label: "صفحه اصلی", href: "#home" },
    { id: "services", label: "خدمات تخصصی", href: "#services" },
    { id: "doctors", label: "پزشکان و متخصصان", href: "#doctors" },
    { id: "gallery", label: "گالری و اطلاع‌رسانی", href: "#gallery" },
    { id: "consultation", label: "مشاوره و نوبت", href: "#consultation" }
  ];

  const linksHtml = navItems
    .map(
      (item) =>
        `<li><a href="${item.href}" class="${activeSection === item.id ? "active" : ""}">${item.label}</a></li>`
    )
    .join("");

  const mobileLinksHtml = navItems
    .map((item) => `<a href="${item.href}" data-close-drawer="true">${item.label}</a>`)
    .join("");

  const quickWaUrl = buildWhatsAppUrl(clinicConfig.whatsappNumber, {
    service: "مشاوره عمومی کلینیک"
  });

  return `
    <header class="site-header">
      <div class="container navbar">
        <a href="#home" class="brand-mark">
          <span class="brand-name">${clinicConfig.brandName}</span>
          <span class="brand-tagline">${clinicConfig.brandEn}</span>
        </a>

        <ul class="nav-links">
          ${linksHtml}
        </ul>

        <div class="nav-actions">
          <button type="button" id="themeToggleBtn" class="icon-btn" aria-label="تغییر حالت شب و روز" title="تغییر حالت شب و روز">
            🌓
          </button>
          <a href="${quickWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
            واتساپ
          </a>
          <a href="#consultation" class="btn btn-primary btn-cta">
            <span class="cta-spark" aria-hidden="true">✦</span>
            <span class="cta-label">درخواست مشاوره</span>
          </a>
          <button type="button" id="menuToggleBtn" class="icon-btn menu-toggle" aria-label="باز کردن منو" aria-expanded="false">
            ☰
          </button>
        </div>
      </div>

      <nav id="mobileDrawer" class="mobile-drawer" aria-label="منوی موبایل">
        ${mobileLinksHtml}
        <div class="drawer-cta">
          <a href="#consultation" class="btn btn-primary btn-cta" data-close-drawer="true"><span class="cta-spark" aria-hidden="true">✦</span><span class="cta-label">درخواست مشاوره</span></a>
          <a href="${quickWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">واتساپ</a>
        </div>
      </nav>
    </header>
  `;
}

export function renderFooter() {
  const waUrl = buildWhatsAppUrl(clinicConfig.whatsappNumber, {
    service: "تماس از بخش فوتر سایت"
  });

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-name" style="margin-bottom:8px">${clinicConfig.brandName}</div>
            <p class="section-subtitle">${clinicConfig.tagline}</p>
            <p class="section-subtitle" style="margin-top:10px;font-size:0.86rem">${clinicConfig.privacyNote}</p>
          </div>

          <div>
            <h3 style="margin:0 0 10px;font-size:1rem">دسترسی سریع</h3>
            <ul style="list-style:none;padding:0;margin:0;display:grid;gap:8px;font-size:0.92rem;color:var(--text-secondary)">
              <li><a href="#services">معرفی خدمات کلینیک</a></li>
              <li><a href="#doctors">معرفی پزشکان و متخصصان</a></li>
              <li><a href="#gallery">نمونه نتایج و ضوابط اطلاع‌رسانی</a></li>
              <li><a href="#consultation">فرم ثبت درخواست مشاوره و نوبت</a></li>
            </ul>
          </div>

          <div>
            <h3 style="margin:0 0 10px;font-size:1rem">اطلاعات تماس و پذیرش</h3>
            <p style="margin:0 0 6px;font-size:0.9rem;color:var(--text-secondary)">نشانی: ${clinicConfig.cityArea}</p>
            <p style="margin:0 0 6px;font-size:0.9rem;color:var(--text-secondary)">ساعات کاری: ${clinicConfig.workingHours}</p>
            <p style="margin:0 0 12px;font-size:0.9rem;color:var(--text-secondary)">تلفن پذیرش: <span dir="ltr">${clinicConfig.phoneDisplay}</span></p>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              گفتگو در واتساپ
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ۱۴۰۵ ${clinicConfig.brandName} — تمامی حقوق محفوظ است.</span>
          <span>ویترین معرفی خدمات و جذب مراجعه‌کننده (قابل انتشار در GitHub Pages)</span>
        </div>
      </div>
    </footer>
  `;
}

export function renderWhatsAppFab() {
  const waUrl = buildWhatsAppUrl(clinicConfig.whatsappNumber, {
    service: "مشاوره سریع در واتساپ"
  });
  return `
    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="whatsapp-fab" aria-label="ارتباط مستقیم با واتساپ کلینیک">
      <span>💬</span>
      <span>مشاوره واتساپ</span>
    </a>
  `;
}

export function renderServiceModal() {
  return `
    <div id="serviceModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalServiceTitle">
      <div class="modal-panel">
        <div class="modal-top">
          <div>
            <span id="modalServiceCategory" class="tag"></span>
            <h3 id="modalServiceTitle" style="margin:6px 0 0;font-size:1.35rem"></h3>
          </div>
          <button type="button" id="closeModalBtn" class="icon-btn" aria-label="بستن پنجره">✕</button>
        </div>

        <p id="modalServiceDetails" style="margin:0 0 12px;color:var(--text-secondary)"></p>

        <div class="spec-grid">
          <div class="spec-box">
            <span>مدت تقریبی جلسه</span>
            <strong id="modalDuration"></strong>
          </div>
          <div class="spec-box">
            <span>دوره نقاهت</span>
            <strong id="modalDowntime"></strong>
          </div>
          <div class="spec-box">
            <span>تعداد جلسات پیشنهادی</span>
            <strong id="modalSessions"></strong>
          </div>
        </div>

        <div class="compliance-banner" style="margin-bottom:16px">
          <strong>مراقبت‌های پس از درمان:</strong>
          <span id="modalCareTips"></span>
        </div>

        <h4 style="margin:0 0 8px">پرسش‌های پرتکرار این خدمت</h4>
        <div id="modalFaqList" class="faq-list"></div>

        <div class="form-actions" style="margin-top:20px">
          <button type="button" id="modalBookBtn" class="btn btn-primary">
            درخواست مشاوره برای این خدمت
          </button>
          <a id="modalWaBtn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
            ارسال این خدمت به واتساپ
          </a>
        </div>
      </div>
    </div>
  `;
}
