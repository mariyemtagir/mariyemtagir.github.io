const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

if (menuIcon && navbar) {
  menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });
}

if (document.querySelector(".multiple-text")) {
  new Typed(".multiple-text", {
    strings: [
      "Computer Science Student",
      "Front-End Developer",
      "Aspiring Software Engineer"
    ],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
  });
}