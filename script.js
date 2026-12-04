const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const menuIcon = document.getElementById("menuIcon");
const mainNav = document.getElementById("mainNav");
const siteLogo = document.getElementById("siteLogo");
const footerLogo = document.getElementById("footerLogo");

// Dark / Light Theme Toggle Function
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");

  themeIcon.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
  siteLogo.src = isLight ? "light.png" : "dark.png";
  footerLogo.src = isLight ? "light.png" : "dark.png";
});

// Mobile Hamburger Menu Toggle Function
mobileMenuBtn.addEventListener("click", () => {
  mainNav.classList.toggle("open");
  const isOpen = mainNav.classList.contains("open");
  menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

// Close mobile menu on link click
document.querySelectorAll("nav.main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuIcon.className = "fa-solid fa-bars";
  });
});

// Active Navigation Highlight on Scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav.main-nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});
