document.addEventListener("DOMContentLoaded", () => {
  // render lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");

  function openMenu() {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("flex");
    menuIcon.classList.add("hidden");
    closeIcon.classList.remove("hidden");
  }

  function closeMenu() {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");
    menuIcon.classList.remove("hidden");
    closeIcon.classList.add("hidden");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("flex");
    isOpen ? closeMenu() : openMenu();
  });

  // smooth scroll for every nav trigger (desktop + mobile + hero button)
  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-scroll-to");
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      closeMenu();
    });
  });

  // scroll-triggered reveal
  const revealEls = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealEls.forEach((el) => observer.observe(el));
});
