// Sidebar toggle (mobile)
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

if (menuToggle && sidebar) {
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("is-open");
  });
}

// Smooth scroll + active link

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const targetId = link.getAttribute("data-target");
    const targetSection = document.getElementById(targetId);
    if (!targetSection) return;

    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      sidebar.classList.remove("is-open");
    }

    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Highlight active section while scrolling
const makeActive = (id) => {
  navLinks.forEach((link) => {
    const targetId = link.getAttribute("data-target");
    link.classList.toggle("active", targetId === id);
  });
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          makeActive(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -60% 0px",
      threshold: 0.2,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

// Simple theme toggle placeholder (you can expand later)
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("theme-light");
    // You can extend: change CSS variables, save to localStorage, etc.
  });
}
