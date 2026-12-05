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

document.querySelectorAll("[data-review-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-review-track]");
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  const firstCard = track?.querySelector(".review-card");

  if (!track || !previous || !next || !firstCard) {
    return;
  }

  const updateControls = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= maxScroll - 1;
  };

  const scrollByCard = (direction) => {
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    track.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior
    });
  };

  previous.addEventListener("click", () => scrollByCard(-1));
  next.addEventListener("click", () => scrollByCard(1));
  track.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", updateControls);
  carousel.dataset.enhanced = "true";
  updateControls();
});
