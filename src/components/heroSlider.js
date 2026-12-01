// Hero slider: CSS-driven autoplay (progress-dot animation end advances the slide),
// pointer parallax, touch swipe, keyboard + hover pause handled in CSS.
export function initHeroSlider() {
  const root = document.querySelector(".sf-hero");
  if (!root) return;
  const stage = root.querySelector("[data-hero-stage]");
  const slides = Array.from(root.querySelectorAll("[data-hero-slide]"));
  const dots = Array.from(root.querySelectorAll("[data-hero-dot]"));
  if (slides.length < 2) return;

  let index = 0;

  function go(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle("is-active", i === index);
      s.setAttribute("aria-hidden", String(i !== index));
    });
    dots.forEach((d, i) => {
      d.classList.remove("is-active");
      if (i === index) {
        void d.offsetWidth; // restart progress animation
        d.classList.add("is-active");
      }
      d.setAttribute("aria-selected", String(i === index));
    });
  }

  dots.forEach((d) => {
    d.addEventListener("click", () => go(Number(d.getAttribute("data-hero-dot"))));
    d.addEventListener("animationend", (e) => {
      if (e.animationName === "sfProgress" && d.classList.contains("is-active")) go(index + 1);
    });
  });
  root.querySelector("[data-hero-next]")?.addEventListener("click", () => go(index + 1));
  root.querySelector("[data-hero-prev]")?.addEventListener("click", () => go(index - 1));

  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(index + 1);
    if (e.key === "ArrowRight") go(index - 1);
  });

  // swipe
  let startX = null;
  stage.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
  });
  stage.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? index + 1 : index - 1);
  });
  stage.addEventListener("pointercancel", () => (startX = null));

  // subtle pointer parallax (desktop only)
  if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty("--px", `${(-x * 14).toFixed(1)}px`);
      stage.style.setProperty("--py", `${(-y * 8).toFixed(1)}px`);
    });
    stage.addEventListener("pointerleave", () => {
      stage.style.setProperty("--px", "0px");
      stage.style.setProperty("--py", "0px");
    });
  }
}

// Lightbox for the photo gallery
export function initGalleryLightbox(photos) {
  const items = Array.from(document.querySelectorAll("[data-gallery-open]"));
  if (!items.length) return;

  let box = document.getElementById("gpLightbox");
  if (!box) {
    box = document.createElement("div");
    box.id = "gpLightbox";
    box.className = "gp-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "نمایش تصویر");
    box.innerHTML = `
      <button type="button" class="gp-lb-close" aria-label="بستن">✕</button>
      <button type="button" class="gp-lb-nav gp-lb-prev" aria-label="تصویر قبلی">›</button>
      <figure class="gp-lb-fig">
        <img alt="" />
        <figcaption><strong></strong><span></span></figcaption>
      </figure>
      <button type="button" class="gp-lb-nav gp-lb-next" aria-label="تصویر بعدی">‹</button>`;
    document.body.appendChild(box);
  }
  const img = box.querySelector("img");
  const title = box.querySelector("figcaption strong");
  const cap = box.querySelector("figcaption span");
  let cur = 0;
  let lastFocus = null;

  function show(i) {
    cur = (i + photos.length) % photos.length;
    const ph = photos[cur];
    img.src = `./public/images/gallery/${ph.file}`;
    img.alt = ph.alt;
    title.textContent = ph.title;
    cap.textContent = ph.caption;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    box.querySelector(".gp-lb-close").focus();
  }
  function close() {
    box.classList.remove("open");
    document.body.style.overflow = "";
    lastFocus?.focus?.();
  }

  items.forEach((el) => el.addEventListener("click", () => open(Number(el.getAttribute("data-gallery-open")))));
  box.querySelector(".gp-lb-close").onclick = close;
  box.querySelector(".gp-lb-next").onclick = () => show(cur + 1);
  box.querySelector(".gp-lb-prev").onclick = () => show(cur - 1);
  box.onclick = (e) => {
    if (e.target === box) close();
  };
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur + 1);
    if (e.key === "ArrowRight") show(cur - 1);
  });
}
