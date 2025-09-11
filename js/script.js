// const burger = document.querySelector(".burger");
// const navLinks = document.getElementById("nav-links");

// burger.addEventListener("click", () => {
//   navLinks.classList.toggle("show");

//   // אנימציה לכניסת הקישורים
//   navLinks.querySelectorAll("li").forEach((link, index) => {
//     if (link.style.animation) {
//       link.style.animation = "";
//     } else {
//       link.style.animation = `navLinkFade 0.5s ease forwards ${
//         index / 7 + 0.3
//       }s`;
//     }
//   });
// });

// // ANIMATION CSS
// const style = document.createElement("style");
// style.innerHTML = `
// @keyframes navLinkFade {
//   from { opacity: 0; transform: translateX(50px);}
//   to { opacity: 1; transform: translateX(0);}
// }`;
// document.head.appendChild(style);
const burger = document.querySelector(".burger");
const navLinks = document.getElementById("nav-links");
const navItems = navLinks.querySelectorAll("li");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  burger.classList.toggle("toggle");

  navItems.forEach((link, index) => {
    if (link.style.animation) {
      link.style.animation = "";
    } else {
      link.style.animation = `navLinkFade 0.5s ease forwards ${
        index / 7 + 0.3
      }s`;
    }
  });
});
