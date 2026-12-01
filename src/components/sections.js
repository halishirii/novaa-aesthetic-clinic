import { clinicConfig } from "../data/clinic.js";
import { serviceCategories, servicesData } from "../data/services.js";
import { doctorsData } from "../data/doctors.js";
import { galleryCases } from "../data/gallery.js";
import { filterServicesByCategory } from "../utils/filters.js";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";
import { renderServiceCardArt, renderDoctorArt } from "./artwork.js";
import { galleryPhotos } from "../data/gallery.js";

const heroSlides = [
  { id: "hero-1", alt: "مراقبت تخصصی پوست با دستگاه در کلینیک استارفیس" },
  { id: "hero-2", alt: "زیبایی، اعتماد به نفس و درخشش پوست در کلینیک استارفیس" }
];

export function renderHeroSection() {
  const heroWa = buildWhatsAppUrl(clinicConfig.whatsappNumber, {
    service: "دریافت مشاوره و نوبت کلینیک استارفیس"
  });

  const statsHtml = clinicConfig.stats
    .map(
      (st) => `
      <div class="trust-item">
        <strong>${st.value}</strong>
        <span>${st.label}</span>
      </div>
    `
    )
    .join("");

  const slidesHtml = heroSlides
    .map(
      (sl, i) => `
      <figure class="sf-slide${i === 0 ? " is-active" : ""}" data-hero-slide aria-hidden="${i === 0 ? "false" : "true"}">
        <picture>
          <source media="(max-width: 700px)" srcset="./public/images/hero/${sl.id}-m.webp" />
          <img src="./public/images/hero/${sl.id}.webp" width="1672" height="941" alt="${sl.alt}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
        </picture>
      </figure>`
    )
    .join("");

  const dotsHtml = heroSlides
    .map(
      (sl, i) => `<button type="button" class="sf-dot${i === 0 ? " is-active" : ""}" data-hero-dot="${i}" aria-label="اسلاید ${i + 1}"><span></span></button>`
    )
    .join("");

  const petals = Array.from({ length: 8 }, (_, i) => `<i class="sf-petal p${i + 1}"></i>`).join("");

  return `
    <section id="home" class="sf-hero" aria-roledescription="carousel" aria-label="معرفی ${clinicConfig.brandName}">
      <div class="sf-stage" data-hero-stage>
        ${slidesHtml}
        <div class="sf-sheen" aria-hidden="true"></div>
        <div class="sf-petals" aria-hidden="true">${petals}</div>
        <div class="sf-dots">
          <button type="button" class="sf-arrow sf-arrow-prev" data-hero-prev aria-label="اسلاید قبلی">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
          <div class="sf-dot-list" role="tablist" aria-label="انتخاب اسلاید">${dotsHtml}</div>
          <button type="button" class="sf-arrow sf-arrow-next" data-hero-next aria-label="اسلاید بعدی">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        </div>
      </div>

      <div class="container">
        <div class="sf-action-bar">
          <div class="sf-action-text">
            <h1>زیبایی طبیعی، با مراقبتی تخصصی</h1>
            <p>تجربه‌ای متفاوت از مراقبت پوست و زیبایی، متناسب با نیاز شما.</p>
          </div>
          <div class="sf-action-buttons">
            <a href="#consultation" class="btn btn-primary btn-cta"><span class="cta-spark" aria-hidden="true">✦</span><span class="cta-label">رزرو و مشاهده نوبت</span></a>
            <a href="#services" class="btn btn-secondary">مشاهده خدمات</a>
            <a href="${heroWa}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">مشاوره سریع واتساپ</a>
          </div>
        </div>
        <div class="trust-strip sf-trust">
          ${statsHtml}
        </div>
      </div>
    </section>
  `;
}

export function renderServicesSection(selectedCategory = "all") {
  const pillsHtml = serviceCategories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-pill ${selectedCategory === cat.id ? "active" : ""}"
        data-category-filter="${cat.id}"
      >
        ${cat.label}
      </button>
    `
    )
    .join("");

  const filtered = filterServicesByCategory(servicesData, selectedCategory);

  const cardsHtml = filtered
    .map(
      (srv) => `
      <article class="card">
        <div>
          ${renderServiceCardArt(srv.category, srv.title)}
          <div class="card-body">
            <div class="card-meta">
              <span class="tag">${srv.categoryLabel}</span>
              <span>⏱ ${srv.duration}</span>
            </div>
            <h3 class="card-title">${srv.title}</h3>
            <p class="card-text">${srv.shortDesc}</p>
          </div>
        </div>
        <div class="card-footer">
          <button type="button" class="btn btn-secondary btn-sm" data-open-service="${srv.id}">
            جزئیات و پرسش‌ها
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-select-service="${srv.title}">
            درخواست مشاوره
          </button>
        </div>
      </article>
    `
    )
    .join("");

  return `
    <section id="services" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">خدمات تخصصی</span>
            <h2 class="section-title">صفحه و پرونده اختصاصی هر خدمت</h2>
            <p class="section-subtitle">
              برای هر خدمت، مدت جلسه، دوره نقاهت، مراقبت‌های لازم و پرسش‌های متداول به صورت شفاف در دسترس است تا پیش از رزرو تصمیم آگاهانه بگیرید.
            </p>
          </div>
        </div>

        <div class="filter-bar" role="tablist" aria-label="فیلتر دسته‌بندی خدمات">
          ${pillsHtml}
        </div>

        <div class="cards-grid cols-3">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

export function renderDoctorsSection() {
  const cardsHtml = doctorsData
    .map((doc) => {
      const waDocUrl = buildWhatsAppUrl(clinicConfig.whatsappNumber, {
        service: "مشاوره با پزشک کلینیک",
        doctor: doc.name
      });

      return `
        <article class="card">
          <div>
            ${renderDoctorArt(doc.name, doc.accentTone, doc.id)}
            <div class="card-body">
              <div class="card-meta">
                <span class="tag">${doc.specialty}</span>
                <span>${doc.experience}</span>
              </div>
              <h3 class="card-title">${doc.name}</h3>
              <p style="margin:0 0 8px;font-size:0.84rem;color:var(--accent-primary);font-weight:700">${doc.councilCode}</p>
              <p class="card-text" style="margin-bottom:10px">${doc.bio}</p>
              <p style="margin:0;font-size:0.86rem;color:var(--text-muted)"><strong>حوزه تمرکز:</strong> ${doc.focus}</p>
            </div>
          </div>
          <div class="card-footer">
            <button type="button" class="btn btn-primary btn-sm" data-select-doctor="${doc.name}">
              رزرو مشاوره با پزشک
            </button>
            <a href="${waDocUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              واتساپ
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="doctors" class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">تیم پزشکی</span>
            <h2 class="section-title">معرفی پزشکان و متخصصان</h2>
            <p class="section-subtitle">
              ارزیابی اولیه و انتخاب پروتکل‌ها توسط پزشکان و متخصصان مرتبط انجام می‌شود.
            </p>
          </div>
        </div>

        <div class="cards-grid cols-3">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;
}

export function renderGallerySection() {
  const itemsHtml = galleryCases
    .map(
      (item) => `
      <article class="card">
        <div class="card-body">
          <div class="card-meta">
            <span class="tag">${item.serviceTag}</span>
            <span>${item.timeframe}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>

          <div class="gallery-comparison">
            <div class="stage-box stage-before">
              <span class="stage-label">وضعیت پیش از ارزیابی</span>
              <p style="margin:0;font-size:0.86rem">${item.beforeSummary}</p>
            </div>
            <div class="stage-box stage-after">
              <span class="stage-label">روند گزارش‌شده</span>
              <p style="margin:0;font-size:0.86rem">${item.afterSummary}</p>
            </div>
          </div>

          <p style="margin:0;font-size:0.82rem;color:var(--text-muted)">${item.note}</p>
        </div>
        <div class="card-footer">
          <button type="button" class="btn btn-secondary btn-sm" data-select-service="${item.serviceTag}">
            مشاوره درباره این مورد
          </button>
        </div>
      </article>
    `
    )
    .join("");

  const photosHtml = galleryPhotos
    .map(
      (ph, i) => `
      <button type="button" class="gp-item gp-${i + 1}" data-gallery-open="${i}" aria-label="مشاهده تصویر: ${ph.title}">
        <img src="./public/images/gallery/${ph.file}" width="1376" height="768" alt="${ph.alt}" loading="lazy" decoding="async" />
        <span class="gp-caption"><strong>${ph.title}</strong><small>${ph.caption}</small></span>
        <span class="gp-zoom" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>`
    )
    .join("");

  return `
    <section id="gallery" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">گالری و اطلاع‌رسانی</span>
            <h2 class="section-title">نمونه نتایج با رعایت الزامات تبلیغات پزشکی</h2>
            <p class="section-subtitle">
              نمایش شفاف روندها همراه با بازه زمانی و توضیح تفاوت‌های فردی، بدون اغراق یا ادعای غیرواقعی.
            </p>
          </div>
        </div>

        <div class="gp-grid">
          ${photosHtml}
        </div>
        <p class="gp-note">تصاویر بالا برای معرفی فضای کلینیک و روند ارائه خدمات است و نمایانگر نتیجه قطعی هیچ درمانی نیست.</p>

        <div class="compliance-banner">
          <strong>تذکر اطلاع‌رسانی پزشکی:</strong> ${clinicConfig.medicalDisclaimer}
        </div>

        <div class="cards-grid">
          ${itemsHtml}
        </div>
      </div>
    </section>
  `;
}

export function renderConsultationSection() {
  const serviceOptions = servicesData
    .map((s) => `<option value="${s.title}">${s.title}</option>`)
    .join("");

  const doctorOptions = doctorsData
    .map((d) => `<option value="${d.name}">${d.name} (${d.specialty})</option>`)
    .join("");

  return `
    <section id="consultation" class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">شروع سریع</span>
            <h2 class="section-title">فرم درخواست مشاوره و نوبت</h2>
            <p class="section-subtitle">
              اطلاعات تماس خود را ثبت کنید تا تیم پذیرش با شما تماس بگیرد یا مستقیماً پیام آماده را در واتساپ ارسال نمایید.
            </p>
          </div>
        </div>

        <div class="consultation-grid">
          <form id="consultationForm" class="form-card" novalidate>
            <div class="form-row two-col">
              <div class="field">
                <label for="clientName">نام و نام خانوادگی *</label>
                <input id="clientName" name="name" type="text" placeholder="مثلاً: سارا رضایی" required />
              </div>
              <div class="field">
                <label for="clientPhone">شماره تماس (موبایل) *</label>
                <input id="clientPhone" name="phone" type="tel" placeholder="۰۹۱۲..." required />
              </div>
            </div>

            <div class="form-row two-col">
              <div class="field">
                <label for="clientService">خدمت موردنظر</label>
                <select id="clientService" name="service">
                  <option value="مشاوره عمومی پوست و زیبایی">مشاوره عمومی پوست و زیبایی</option>
                  ${serviceOptions}
                </select>
              </div>
              <div class="field">
                <label for="clientDoctor">پزشک یا متخصص مدنظر (اختیاری)</label>
                <select id="clientDoctor" name="doctor">
                  <option value="">فرقی ندارد / پیشنهاد کلینیک</option>
                  ${doctorOptions}
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="field">
                <label for="preferredTime">زمان ترجیحی تماس یا نوبت</label>
                <input id="preferredTime" name="preferredTime" type="text" placeholder="مثلاً: عصر روزهای زوج یا تماس پس از ساعت ۱۷" />
              </div>
              <div class="field">
                <label for="clientNotes">توضیح کوتاه (اختیاری)</label>
                <textarea id="clientNotes" name="notes" rows="3" placeholder="پرسش یا دغدغه خود را به صورت خلاصه بنویسید..."></textarea>
              </div>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">ثبت درخواست مشاوره</button>
              <button type="button" id="sendFormWhatsAppBtn" class="btn btn-whatsapp">ارسال مستقیم به واتساپ</button>
            </div>

            <div id="formStatusBox" class="status-box" role="status" aria-live="polite"></div>
          </form>

          <aside class="form-card">
            <span class="tag">راهنمای تبدیل و پذیرش</span>
            <h3 style="margin:10px 0 8px;font-size:1.18rem">چرا فرم + واتساپ کنار هم قرار گرفته‌اند؟</h3>
            <p style="margin:0 0 14px;font-size:0.92rem;color:var(--text-secondary)">
              برخی مراجعه‌کنندگان ترجیح می‌دهند درخواست خود را ثبت کنند تا پذیرش تماس بگیرد، و برخی بلافاصله در واتساپ پیام می‌دهند. این فرم هر دو مسیر را بدون اتلاف وقت پشتیبانی می‌کند.
            </p>
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;font-size:0.88rem;color:var(--text-secondary)">
              <p style="margin:0 0 8px"><strong>نشانی:</strong> ${clinicConfig.cityArea}</p>
              <p style="margin:0 0 8px"><strong>ساعات پاسخگویی:</strong> ${clinicConfig.workingHours}</p>
              <p style="margin:0"><strong>تلفن:</strong> <span dir="ltr">${clinicConfig.phoneDisplay}</span></p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}
