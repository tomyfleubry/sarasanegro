const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopMotion = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
const heroMosaic = document.querySelector(".hero-mosaic");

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

if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const imageFrame = document.querySelector("[data-photo-reveal]");
  const revealObserver = new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) {
      entry.target.setAttribute("data-revealed", "");
      observer.disconnect();
    }
  }, { threshold: 0.24 });

  imageFrame.setAttribute("data-reveal-ready", "");
  revealObserver.observe(imageFrame);
}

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
