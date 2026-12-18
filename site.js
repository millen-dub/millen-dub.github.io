// Review ids: add ?review to the address to show R1, L1, S1...
if (location.search.includes("review")) document.body.classList.add("review");

// Loops load and play only when on screen. With reduced motion on, they show controls instead.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("video[data-loop]").forEach((video) => {
  if (reduceMotion) {
    video.controls = true;
    video.preload = "metadata";
    video.src = video.dataset.src;
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    if (entry.isIntersecting) {
      if (!video.getAttribute("src")) video.src = video.dataset.src;
      video.play().catch(() => { video.controls = true; });
    } else {
      video.pause();
    }
  }, { rootMargin: "200px" });
  observer.observe(video);
});

// Cover slideshow: fade to the next printed part photo every few seconds. With reduced motion on, it stays on the first.
const SLIDE_MS = 4000;
const slides = document.querySelectorAll(".slides .slide");
if (slides.length > 1 && !reduceMotion) {
  let current = 0;
  setInterval(() => {
    if (document.hidden) return;
    slides[current].classList.remove("on");
    current = (current + 1) % slides.length;
    slides[current].classList.add("on");
  }, SLIDE_MS);
}
