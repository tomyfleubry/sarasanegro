const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopMotion = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
const heroMosaic = document.querySelector(".hero-mosaic");
const salonIntro = document.querySelector(".salon-intro");
const salonStage = salonIntro.querySelector(".salon-stage");
const salonMark = salonIntro.querySelector(".salon-mark svg");
const salonAperture = salonIntro.querySelector("#salon-aperture path");
const salonEnter = salonIntro.querySelector(".salon-enter");

// Centro y dimensiones de la contraforma de la O en el SVG del nombre.
const salonArtwork = { width: 4115, height: 961, x: 3927, y: 484.5, rx: 104, ry: 237.5 };
let salonFrame = 0;
let salonGeometry;
let lastSalonProgress = -1;

function updateSalonIntro() {
  salonFrame = 0;
  const { header, travel, width, height, unit, x, y, focusX, focusY, fill } = salonGeometry;
  const distance = header - salonIntro.getBoundingClientRect().top;
  const progress = Math.max(0, Math.min(1, (distance - 1) / (travel * 0.86)));
  if (progress === lastSalonProgress) return;
  lastSalonProgress = progress;

  const pan = progress * progress * (3 - 2 * progress);
  const centerX = x + (focusX - x) * pan;
  const centerY = y + (focusY - y) * pan;
  const zoom = fill ** progress;
  const opacity = Math.max(0, Math.min(1, (0.92 - progress) / 0.16));
  const viewScale = unit * zoom;

  salonMark.setAttribute("viewBox", [
    salonArtwork.x - centerX / viewScale,
    salonArtwork.y - centerY / viewScale,
    width / viewScale,
    height / viewScale,
  ].join(" "));
  // La foto se extiende una fracción de píxel por debajo del trazo de la O.
  const apertureScale = viewScale + 0.45 / salonArtwork.rx;
  salonAperture.setAttribute("transform", `translate(${centerX} ${centerY}) scale(${apertureScale})`);
  salonStage.style.setProperty("--salon-word-opacity", opacity);
  salonStage.style.setProperty("--salon-photo-scale", 1 + (1 - progress) * 0.12);
}

function measureSalonIntro() {
  const width = salonStage.clientWidth;
  const height = salonStage.clientHeight;
  const unit = Math.min(width * 0.91, 1490) / salonArtwork.width;
  const rx = salonArtwork.rx * unit;
  const ry = salonArtwork.ry * unit;
  const focusX = width * (width / height > 1.5 ? 0.68 : 0.55);
  const focusY = height * 0.46;

  salonGeometry = {
    header: parseFloat(getComputedStyle(salonStage).top),
    travel: salonIntro.offsetHeight - height,
    width,
    height,
    unit,
    x: width * 0.5 + (salonArtwork.x - salonArtwork.width / 2) * unit,
    y: height * 0.44 + (salonArtwork.y - salonArtwork.height / 2) * unit,
    focusX,
    focusY,
    fill: 1.03 * Math.hypot(
      Math.max(focusX, width - focusX) / rx,
      Math.max(focusY, height - focusY) / ry,
    ),
  };
  lastSalonProgress = -1;
  updateSalonIntro();
}

function requestSalonIntro() {
  if (!salonFrame) salonFrame = window.requestAnimationFrame(updateSalonIntro);
}

function syncSalonIntro() {
  const active = !reduceMotion.matches && CSS.supports("clip-path", "url(#salon-aperture)");
  salonIntro.toggleAttribute("data-salon-motion", active);

  if (active) {
    measureSalonIntro();
    window.addEventListener("scroll", requestSalonIntro, { passive: true });
    window.addEventListener("resize", measureSalonIntro);
    return;
  }

  window.removeEventListener("scroll", requestSalonIntro);
  window.removeEventListener("resize", measureSalonIntro);
  window.cancelAnimationFrame(salonFrame);
  salonFrame = 0;
  salonGeometry = undefined;
  salonMark.setAttribute("viewBox", `0 0 ${salonArtwork.width} ${salonArtwork.height}`);
}

salonEnter.addEventListener("click", (event) => {
  if (!salonGeometry || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const start = window.scrollY + salonIntro.getBoundingClientRect().top - salonGeometry.header;
  const target = start + salonGeometry.travel * 0.90;
  if (window.scrollY >= target - 3) return;

  event.preventDefault();
  window.scrollTo({ top: target, behavior: "smooth" });
});

reduceMotion.addEventListener("change", syncSalonIntro);
syncSalonIntro();

let driftFrame = 0;

function updateHeroDrift() {
  driftFrame = 0;
  const offset = heroMosaic.closest(".hero").getBoundingClientRect().top;
  const distance = Math.min(16, Math.max(0, -offset) * 0.032);
  heroMosaic.style.setProperty("--hero-drift", `${distance}px`);
}

function requestHeroDrift() {
  if (!driftFrame) driftFrame = window.requestAnimationFrame(updateHeroDrift);
}

function syncHeroDrift() {
  if (desktopMotion.matches) {
    window.addEventListener("scroll", requestHeroDrift, { passive: true });
    requestHeroDrift();
    return;
  }

  window.removeEventListener("scroll", requestHeroDrift);
  window.cancelAnimationFrame(driftFrame);
  driftFrame = 0;
  heroMosaic.style.removeProperty("--hero-drift");
}

desktopMotion.addEventListener("change", syncHeroDrift);
syncHeroDrift();

const sequence = document.querySelector("[data-dining-sequence]");
const sequenceFrames = sequence.querySelector(".sequence-frames");
const sequenceSlides = [...sequenceFrames.children];
const sequenceMotion = window.matchMedia(
  "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
);
let sequenceFrame = 0;
let currentSlide = 0;

function updateSequence() {
  sequenceFrame = 0;
  const track = sequence.getBoundingClientRect();
  const frame = sequenceFrames.getBoundingClientRect();
  const pinnedTop = parseFloat(getComputedStyle(sequenceFrames).top);
  const travel = track.height - frame.height;
  if (travel <= 0 || !Number.isFinite(pinnedTop)) return;

  const progress = (pinnedTop - track.top) / travel;
  const nextSlide = Math.max(0, Math.min(sequenceSlides.length - 1, Math.floor(progress * sequenceSlides.length)));

  if (nextSlide === currentSlide) return;

  sequenceSlides[currentSlide].classList.remove("is-current");
  sequenceSlides[nextSlide].classList.add("is-current");
  currentSlide = nextSlide;
}

function requestSequence() {
  if (!sequenceFrame) sequenceFrame = window.requestAnimationFrame(updateSequence);
}

function syncSequence() {
  sequence.toggleAttribute("data-scroll-active", sequenceMotion.matches);

  if (sequenceMotion.matches) {
    window.addEventListener("scroll", requestSequence, { passive: true });
    window.addEventListener("resize", requestSequence);
    requestSequence();
    return;
  }

  window.removeEventListener("scroll", requestSequence);
  window.removeEventListener("resize", requestSequence);
  window.cancelAnimationFrame(sequenceFrame);
  sequenceFrame = 0;
}

sequenceMotion.addEventListener("change", syncSequence);
syncSequence();

const gallery = document.querySelector(".gallery");
const controls = document.querySelector(".gallery-controls");
const prev = controls.querySelector("[data-gallery-prev]");
const next = controls.querySelector("[data-gallery-next]");

function updateGalleryControls() {
  const maxScroll = gallery.scrollWidth - gallery.clientWidth;
  prev.setAttribute("aria-disabled", String(gallery.scrollLeft <= 2));
  next.setAttribute("aria-disabled", String(gallery.scrollLeft >= maxScroll - 2));
}

function slideGallery(direction, button) {
  if (button.getAttribute("aria-disabled") === "true") return;

  const first = gallery.children[0];
  const second = gallery.children[1];
  const stride = second.offsetLeft - first.offsetLeft;

  gallery.scrollBy({
    left: direction * stride,
    behavior: reduceMotion.matches ? "instant" : "smooth",
  });
}

prev.addEventListener("click", () => slideGallery(-1, prev));
next.addEventListener("click", () => slideGallery(1, next));
gallery.addEventListener("scroll", updateGalleryControls, { passive: true });
window.addEventListener("resize", updateGalleryControls);
updateGalleryControls();
controls.hidden = false;
