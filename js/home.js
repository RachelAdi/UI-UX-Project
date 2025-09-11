// ======= SLIDER =======
// ======= SLIDER =======
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");

// יוצרים DOTS אוטומטית לפי מספר התמונות
slides.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);

  dot.addEventListener("click", () => {
    showSlide(i);
    resetInterval();
  });
});

let currentSlide = 0;
let slideInterval = setInterval(nextSlide, 4000);

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  const dots = dotsContainer.querySelectorAll("span");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 3000);
}

// ======= SIDE BANNERS =======
const sideBanners = document.querySelectorAll(".side-banner");

sideBanners.forEach((banner) => {
  banner.style.opacity = "0";
  banner.style.transform = "translateY(-50px)";
  banner.style.transition = "all 0.8s ease";
});

// מופיעים בהדרגה אחרי טעינת העמוד
window.addEventListener("load", () => {
  sideBanners.forEach((banner, i) => {
    setTimeout(() => {
      banner.style.opacity = "1";
      banner.style.transform = "translateY(0)";
    }, 1000 * i); // הפרש של 0.3 שניות בין כל באנר
  });
});

// ======= SLIDER PAUSE ON HOVER =======
const slider = document.querySelector(".hero-slider");
slider.addEventListener("mouseenter", () => clearInterval(slideInterval));
slider.addEventListener(
  "mouseleave",
  () => (slideInterval = setInterval(nextSlide, 4000))
);
