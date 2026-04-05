const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navbarLinks = document.querySelector(".navbar nav");
const footerTextEl = document.querySelector("footer p")

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("footer .year").textContent = new Date().getFullYear();
})

window.addEventListener("scroll", function () {
  if (window.scrollY > 150) {
    navbar.classList.add("shrink");
  } else if (window.scrollY < 50) {
    navbar.classList.remove("shrink");
  }
});

function toggleMenu() {
  navbarLinks.classList.toggle("active");
  updateMenuToggle()
}

function closeMenu() {
  navbarLinks.classList.remove("active");
  updateMenuToggle()
}

function updateMenuToggle() {
  const isActive = navbarLinks.classList.contains("active")
  menuToggle.innerHTML = isActive ? `<i class="bi bi-x"></i>` : `<i class="bi bi-list"></i>`
}

Array.from(navbarLinks.children).forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu()
  });
});