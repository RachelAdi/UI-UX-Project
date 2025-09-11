// const images = document.querySelectorAll(".gallery-items img");
// const lightbox = document.getElementById("lightbox");
// const lightboxImg = document.getElementById("lightbox-img");
// const closeBtn = document.querySelector(".close");
// const prevBtn = document.querySelector(".prev");
// const nextBtn = document.querySelector(".next");

// let currentIndex = 0;

// // פתיחת לייטבוקס בלחיצה
// images.forEach((img, index) => {
//   img.addEventListener("click", () => {
//     currentIndex = index;
//     lightbox.style.display = "block";
//     lightboxImg.src = img.src;
//   });
// });

// // סגירה
// closeBtn.addEventListener("click", () => {
//   lightbox.style.display = "none";
// });

// // חצים
// prevBtn.addEventListener("click", () => {
//   currentIndex = (currentIndex - 1 + images.length) % images.length;
//   lightboxImg.src = images[currentIndex].src;
// });

// nextBtn.addEventListener("click", () => {
//   currentIndex = (currentIndex + 1) % images.length;
//   lightboxImg.src = images[currentIndex].src;
// });

// // סגירה עם קליק מחוץ לתמונה
// lightbox.addEventListener("click", (e) => {
//   if (e.target === lightbox) {
//     lightbox.style.display = "none";
//   }
// });

// // שליטה מהמקלדת
// document.addEventListener("keydown", (e) => {
//   if (lightbox.style.display === "block") {
//     if (e.key === "ArrowRight") {
//       currentIndex = (currentIndex + 1) % images.length;
//       lightboxImg.src = images[currentIndex].src;
//     } else if (e.key === "ArrowLeft") {
//       currentIndex = (currentIndex - 1 + images.length) % images.length;
//       lightboxImg.src = images[currentIndex].src;
//     } else if (e.key === "Escape") {
//       lightbox.style.display = "none";
//     }
//   }
// });

const images = document.querySelectorAll(".gallery-items img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// פתיחת לייטבוקס בלחיצה
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
  });
});

// סגירה
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// חצים
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex].src;
});

// סגירה עם קליק מחוץ לתמונה
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// שליטה מהמקלדת
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "block") {
    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % images.length;
      lightboxImg.src = images[currentIndex].src;
    } else if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      lightboxImg.src = images[currentIndex].src;
    } else if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  }
});
