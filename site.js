const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopMotion = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
const heroMosaic = document.querySelector(".hero-mosaic");

if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const foodFrame = heroMosaic.querySelector(".hero-shot-food");
  const foodPhoto = foodFrame.querySelector("img");
  const plateObserver = new IntersectionObserver(([entry], observer) => {
    if (entry.intersectionRatio < 0.35) return;

    observer.disconnect();
    const turnPlate = () => {
      if (foodPhoto.naturalWidth) foodPhoto.classList.add("plate-arriving");
    };
    if (foodPhoto.complete) {
      turnPlate();
    } else {
      foodPhoto.addEventListener("load", turnPlate, { once: true });
    }
  }, { threshold: 0.35 });

  plateObserver.observe(foodFrame);
}

let driftFrame = 0;

function updateHeroDrift() {
  driftFrame = 0;
  const distance = Math.min(16, Math.max(0, window.scrollY) * 0.032);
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
