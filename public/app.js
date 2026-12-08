const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".slide-dot"));
const currentNumber = document.querySelector("#current-number");
let activeIndex = 0;

function showSlide(index) {
  activeIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeIndex;
    slide.hidden = !isActive;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });

  dots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeIndex;
    dot.classList.toggle("is-active", isActive);
    if (isActive) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });

  currentNumber.textContent = String(activeIndex + 1).padStart(2, "0");
}

document.querySelectorAll(".arrow-button").forEach((button) => {
  button.addEventListener("click", () => {
    showSlide(activeIndex + Number(button.dataset.direction));
  });
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => showSlide(Number(dot.dataset.goTo)));
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
