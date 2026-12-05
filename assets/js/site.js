const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const message = [...formData.entries()]
      .filter(([, value]) => value.trim())
      .map(([name, value]) => `${name}: ${value}`)
      .join("\n");
    const subject = encodeURIComponent("Flower wall rental inquiry");
    const body = encodeURIComponent(message);

    window.location.href = `mailto:floralwallsofflorida@gmail.com?subject=${subject}&body=${body}`;
  });
}

if (typeof Glide !== "undefined") {
  document.querySelectorAll(".review-carousel, .wall-carousel").forEach((carousel) => {
    const previous = carousel.querySelector('[data-glide-dir="<"]');
    const next = carousel.querySelector('[data-glide-dir=">"]');
    const slideCount = carousel.querySelectorAll(".glide__slide").length;
    const isReviewCarousel = carousel.classList.contains("review-carousel");

    if (!previous || !next || slideCount === 0) {
      return;
    }

    const glide = new Glide(`#${carousel.id}`, {
      type: "slider",
      perView: isReviewCarousel ? 3 : 1,
      gap: 16,
      bound: true,
      autoplay: isReviewCarousel ? false : 5000,
      peek: isReviewCarousel ? 0 : { before: 32, after: 32 },
      animationDuration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400,
      breakpoints: isReviewCarousel ? {
        800: { perView: 2 },
        540: { perView: 1 }
      } : {}
    });

    const updateControls = () => {
      const maxIndex = Math.max(slideCount - glide.settings.perView, 0);
      previous.disabled = glide.index <= 0;
      next.disabled = glide.index >= maxIndex;
    };

    glide.on(["mount.after", "run.after", "resize"], updateControls);
    glide.mount();
    carousel.dataset.enhanced = "true";
    updateControls();
  });
}
