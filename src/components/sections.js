import { clinicConfig } from "../data/clinic.js";
import { serviceCategories, servicesData } from "../data/services.js";
import { doctorsData } from "../data/doctors.js";
import { galleryCases } from "../data/gallery.js";
import { filterServicesByCategory } from "../utils/filters.js";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";
import { renderHeroClinicArt, renderServiceCardArt, renderDoctorArt } from "./artwork.js";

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

  return `
    <section id="home" class="hero">
      <div class="container hero-grid">
        <div>
          <span class="eyebrow">✦ ${clinicConfig.brandName}</span>
          <h1 class="hero-title">زیبایی طبیعی، علمی و متناسب با چهره شما</h1>
          <p class="hero-desc">
            در ${clinicConfig.brandName} تمرکز ما بر ارزیابی تخصصی پوست، مو و لیزر، توضیح شفاف روند درمان و همراهی مطمئن مراجعه‌کنندگان است؛ از اولین مشاوره تا پیگیری پس از جلسه.
          </p>

          <div class="hero-cta-row">
            <a href="#consultation" class="btn btn-primary btn-cta"><span class="cta-spark" aria-hidden="true">✦</span><span class="cta-label">رزرو مشاوره و نوبت</span></a>
            <a href="#services" class="btn btn-secondary">مشاهده خدمات</a>
            <a href="${heroWa}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">مشاوره سریع واتساپ</a>
          </div>

          <div class="trust-strip">
            ${statsHtml}
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-photo-stage">
            <img class="hero-photo hero-photo-home" src="https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?auto=format&fit=crop&w=1800&q=85" alt="مراقبت تخصصی پوست در کلینیک زیبایی" fetchpriority="high" />
            <span class="hero-photo-shimmer" aria-hidden="true"></span>
          </div>
          <div class="hero-badge-card">
            <div>
              <strong style="display:block;font-size:0.92rem">ارزیابی تخصصی پیش از شروع هر درمان</strong>
              <span style="font-size:0.8rem;color:#536068">${clinicConfig.cityArea}</span>
            </div>
            <a href="#consultation" class="btn btn-primary btn-sm">ثبت نوبت</a>
          </div>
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
        <div class="editorial-banner services-banner">
          <img src="https://images.unsplash.com/photo-1761718209793-cb6d348831e0?auto=format&fit=crop&w=1800&q=85" alt="مراقبت و پاکسازی تخصصی پوست" loading="lazy" />
          <div class="editorial-banner-copy">
            <span class="eyebrow">STARFACE · SKINCARE</span>
            <h2>مراقبت تخصصی، با نگاهی دقیق به زیبایی طبیعی</h2>
            <p>خدمات متناسب با نیاز پوست شما، از ارزیابی تا مراقبت حرفه‌ای.</p>
          </div>
        </div>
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

  return `
    <section id="gallery" class="section section-alt">
      <div class="container">
        <div class="editorial-banner gallery-banner">
          <img src="https://images.unsplash.com/photo-1761819920857-7edc5e808fd3?auto=format&fit=crop&w=1800&q=85" alt="نمای نزدیک مراقبت زیبایی و جوان‌سازی پوست" loading="lazy" />
          <div class="editorial-banner-copy">
            <span class="eyebrow">STARFACE · GALLERY</span>
            <h2>زیبایی طبیعی، در مسیر مراقبت آگاهانه</h2>
            <p>نگاهی به خدمات، مراقبت‌ها و محتوای آموزشی استارفیس.</p>
          </div>
        </div>
        <div class="section-header">
          <div>
            <span class="eyebrow">گالری و اطلاع‌رسانی</span>
            <h2 class="section-title">نمونه نتایج با رعایت الزامات تبلیغات پزشکی</h2>
            <p class="section-subtitle">
              نمایش شفاف روندها همراه با بازه زمانی و توضیح تفاوت‌های فردی، بدون اغراق یا ادعای غیرواقعی.
            </p>
          </div>
        </div>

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
