// Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle");
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light";
if (currentTheme === "dark") {
  html.classList.add("dark");
}

darkModeToggle.addEventListener("click", () => {
  html.classList.toggle("dark");
  const theme = html.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuOverlay = document.getElementById("mobileMenuOverlay");
const hamburgerIcon = document.getElementById("hamburgerIcon");
const closeIcon = document.getElementById("closeIcon");

function openMobileMenu() {
  mobileMenu.classList.remove("hidden");
  hamburgerIcon.classList.add("hidden");
  closeIcon.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
  mobileMenu.classList.add("hidden");
  hamburgerIcon.classList.remove("hidden");
  closeIcon.classList.add("hidden");
  document.body.style.overflow = "";
}

mobileMenuToggle.addEventListener("click", () => {
  if (mobileMenu.classList.contains("hidden")) {
    openMobileMenu();
  } else {
    closeMobileMenu();
  }
});

mobileMenuOverlay.addEventListener("click", closeMobileMenu);

// Mobile Accordion
const accordionTriggers = document.querySelectorAll(".accordion-trigger");

accordionTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const content = trigger.nextElementSibling;
    const icon = trigger.querySelector(".accordion-icon");

    // Close other accordions
    accordionTriggers.forEach((otherTrigger) => {
      if (otherTrigger !== trigger) {
        const otherContent = otherTrigger.nextElementSibling;
        const otherIcon = otherTrigger.querySelector(".accordion-icon");
        otherContent.classList.add("hidden");
        otherIcon.style.transform = "rotate(0deg)";
      }
    });

    // Toggle current accordion
    if (content.classList.contains("hidden")) {
      content.classList.remove("hidden");
      icon.style.transform = "rotate(180deg)";
    } else {
      content.classList.add("hidden");
      icon.style.transform = "rotate(0deg)";
    }
  });
});

// Prevent FOUC (Flash of Unstyled Content)
window.addEventListener("load", () => {
  document.body.classList.remove("no-transition");
});
