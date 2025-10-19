const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (navToggle && navList) {
  const menuLinks = () => Array.from(navList.querySelectorAll('a'));
  const firstFocusable = () => menuLinks()[0] || navToggle;
  const lastFocusable = () => menuLinks()[menuLinks().length - 1] || navToggle;

  const openMenu = () => {
    navList.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    setTimeout(() => firstFocusable().focus(), 0);
  };
  const closeMenu = () => {
    navList.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.focus();
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Basic focus trap and Escape to close
  navList.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }
    if (e.key === 'Tab' && navList.classList.contains('open')) {
      const first = firstFocusable();
      const last = lastFocusable();
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", event => {
    const targetId = anchor.getAttribute("href").slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    event.preventDefault();
    targetEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });

    document.querySelectorAll(".nav-list a").forEach(link => link.classList.remove("active"));
    anchor.classList.add("active");

    if (navList && navList.classList.contains('open') && navToggle) {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });
});

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name") || "there";
    alert(`Thanks, ${name}! Your message was sent.`);
    form.reset();
  });
}


