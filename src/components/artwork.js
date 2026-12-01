const IMG_BASE = "./public/images";

export function renderHeroClinicArt() {
  return `
    <div class="clinic-art-frame photo">
      <img src="${IMG_BASE}/hero-banner.webp" width="1600" height="1200" alt="محصولات مراقبت پوست در فضای مدرن کلینیک زیبایی استارفیس" fetchpriority="high" decoding="async" />
    </div>
  `;
}

export function renderServiceCardArt(categoryId, title) {
  const known = ["skin", "laser", "hair", "contour"];
  const id = known.includes(categoryId) ? categoryId : "skin";
  return `
    <div class="clinic-art-frame compact photo">
      <img src="${IMG_BASE}/service-${id}.webp" width="1200" height="750" alt="${title}" loading="lazy" decoding="async" />
    </div>
  `;
}

export function renderDoctorArt(name, tone, id) {
  return `
    <div class="clinic-art-frame compact photo" style="background:${tone}22">
      <img src="${IMG_BASE}/${id}.webp" width="1000" height="625" alt="تصویرسازی ${name}" loading="lazy" decoding="async" />
    </div>
  `;
}
