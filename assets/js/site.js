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
