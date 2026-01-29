document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".about-slider .slide");
  const dots = document.querySelectorAll(".slider-dots .dot");

  let current = 0;

  function goToSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");

    current = index;

    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function nextSlide() {
    const next = (current + 1) % slides.length;
    goToSlide(next);
  }

  let interval = setInterval(nextSlide, 3000);

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      clearInterval(interval);
      goToSlide(Number(dot.dataset.index));
      interval = setInterval(nextSlide, 3000);
    });
  });
});
