// Terator landing page: sticky nav border, scroll reveal, highlights carousel.
(function () {
  "use strict";

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Hairline under the sticky nav once the global nav has scrolled away.
  const nav = document.getElementById("localNav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Fade elements up as they enter the viewport.
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Highlights carousel: paddles scroll by one card and disable at the ends.
  const gallery = document.getElementById("gallery");
  const prev = document.getElementById("galleryPrev");
  const next = document.getElementById("galleryNext");
  if (gallery && prev && next) {
    const step = () => {
      const card = gallery.querySelector(".gallery-card");
      return card ? card.getBoundingClientRect().width + 20 : 320;
    };
    const update = () => {
      const max = gallery.scrollWidth - gallery.clientWidth - 2;
      prev.disabled = gallery.scrollLeft <= 2;
      next.disabled = gallery.scrollLeft >= max;
    };
    prev.addEventListener("click", () => gallery.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => gallery.scrollBy({ left: step(), behavior: "smooth" }));
    gallery.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
