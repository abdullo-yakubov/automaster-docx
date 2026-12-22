// ===== Мобильное меню =====
const burger = document.getElementById("burger");
const nav    = document.getElementById("nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.classList.toggle("active");
    burger.setAttribute("aria-expanded", isOpen);
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    });
  });
  // Закрытие при клике вне меню
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      nav.classList.remove("open");
      burger.classList.remove("active");
    }
  });
}

// ===== Анимации при прокрутке =====
const animatedElements = document.querySelectorAll(
  '.subject-card, .about-card, .timeline-item, .prize-card, .section-title, .stat-item'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

animatedElements.forEach((el, i) => {
  el.classList.add("fade-in");
  el.style.transitionDelay = `${i * 0.08}s`;
  observer.observe(el);
});

// ===== Валидация формы регистрации =====
const form = document.getElementById("registrationForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const fields = this.querySelectorAll("[required]");
    let isValid = true;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    fields.forEach(field => {
      field.classList.remove("error");
      const next = field.nextElementSibling;
      if (next && next.classList.contains("field-error")) next.remove();
    });

    fields.forEach(field => {
      let err = "";
      if (!field.value.trim()) {
        err = "Ин майдонро пур кунед";
      } else if (field.type === "email" && !emailRe.test(field.value)) {
        err = "Почтаи дурустро ворид кунед";
      }
      if (err) {
        isValid = false;
        field.classList.add("error");
        const span = document.createElement("span");
        span.className = "field-error";
        span.textContent = err;
        field.insertAdjacentElement("afterend", span);
      }
    });

    if (isValid) {
      showNotification("✅ Аризаи шумо қабул шуд! Ба зудӣ бо шумо тамос мегирем.", "success");
      this.reset();
    }
  });
}

function showNotification(message, type) {
  const note = document.createElement("div");
  note.className = `notification notification--${type}`;
  note.textContent = message;
  document.body.appendChild(note);
  setTimeout(() => { note.classList.add("show"); }, 50);
  setTimeout(() => {
    note.classList.remove("show");
    setTimeout(() => note.remove(), 400);
  }, 4000);
}
