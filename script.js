document.addEventListener("DOMContentLoaded", () => {
  /* ================= HAMBURGER SMART CLOSE ================= */

  const nav = document.querySelector(".navbar-collapse");
  const searchBox = document.querySelector(".search-box");
  const searchBtn = document.querySelector(".search-btn");
  const joinBtn = document.querySelector(".nav-right .btn");
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const collapse =
        bootstrap.Collapse.getInstance(nav) || new bootstrap.Collapse(nav);

      collapse.hide();
    });
  });

  document.addEventListener("click", (e) => {
    if (!nav?.classList.contains("show")) return;

    for (const link of navLinks) {
      if (link.contains(e.target)) return;
    }

    if (
      searchBox?.contains(e.target) ||
      searchBtn?.contains(e.target) ||
      joinBtn?.contains(e.target)
    )
      return;

    const collapse =
      bootstrap.Collapse.getInstance(nav) || new bootstrap.Collapse(nav);

    collapse.hide();
  });

  /* ================= HERO TYPING EFFECT ================= */

  const texts = [
    { white: "Belajar Bahasa ", yellow: "Inggris" },
    { white: "Lebih Cepat & ", yellow: "Profesional" },
  ];

  const typing = document.getElementById("typing");

  let line = 0;
  let char = 0;
  let deleting = false;
  let waiting = false;

  function typeEffect() {
    if (!typing) return;

    if (waiting) {
      setTimeout(() => (waiting = false), 3000);
      return;
    }

    let html = "";

    for (let i = 0; i < line; i++) {
      html +=
        texts[i].white +
        `<span class="hero-yellow">${texts[i].yellow}</span><br>`;
    }

    const currentWhite = texts[line].white;
    const currentYellow = texts[line].yellow;
    const fullText = currentWhite + currentYellow;

    const typed = fullText.substring(0, char);

    const whitePart = typed.substring(0, currentWhite.length);
    const yellowPart = typed.substring(currentWhite.length);

    typing.innerHTML =
      html + whitePart + `<span class="hero-yellow">${yellowPart}</span>`;

    if (!deleting) {
      char++;

      if (char > fullText.length) {
        if (line === texts.length - 1) {
          waiting = true;
          setTimeout(() => {
            char = 0;
            line = 0;
            deleting = false;
          }, 3000);
          return;
        } else {
          line++;
          char = 0;
        }
      }
    } else {
      char--;

      if (char === 0) {
        deleting = false;
        line = 0;
      }
    }

    setTimeout(typeEffect, deleting ? 50 : 80);
  }

  typeEffect();
});

/* ================= SPEAKING MODAL ================= */

const modal = document.getElementById("practiceModal");
const modalTitle = document.getElementById("practiceTitle");

function openPractice(title) {
  modal?.style && (modal.style.display = "flex");
  modalTitle && (modalTitle.innerText = title);
}

function closePractice() {
  modal?.style && (modal.style.display = "none");
}

modal?.addEventListener("click", (e) => {
  if (e.target === modal) closePractice();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePractice();
});

/* ================= TUTORS SCROLL REVEAL ================= */

const tutorCards = document.querySelectorAll(".tutor-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 },
);

tutorCards.forEach((card) => observer.observe(card));

/* ================= TUTOR PROFILE MODAL ================= */

const tutorModal = document.createElement("div");
tutorModal.className = "practice-modal";
tutorModal.innerHTML = `
<div class="practice-box">
  <h4 id="tutorName"></h4>
  <p id="tutorRole"></p>
  <p id="tutorDesc"></p>
  <button class="btn btn-warning rounded-pill mt-3" onclick="closeTutor()">Tutup</button>
</div>`;
document.body.appendChild(tutorModal);

function openTutor(name, role, desc) {
  tutorModal.style.display = "flex";
  document.getElementById("tutorName").innerText = name;
  document.getElementById("tutorRole").innerText = role;
  document.getElementById("tutorDesc").innerText = desc;
}

function closeTutor() {
  tutorModal.style.display = "none";
}

tutorModal.addEventListener("click", (e) => {
  if (e.target === tutorModal) closeTutor();
});

/* ================= PREMIUM TESTIMONIAL SLIDER ================= */

/* ================= INFINITE TESTIMONIAL ================= */

const track = document.querySelector(".testimonial-track");

if (track) {
  const cards = [...track.children];

  // clone first cards
  cards.forEach((card) => {
    track.appendChild(card.cloneNode(true));
  });

  let index = 0;

  setInterval(() => {
    const cardWidth = cards[0].offsetWidth + 32;
    index++;

    track.style.transition = "transform .8s cubic-bezier(.4,0,.2,1)";
    track.style.transform = `translateX(-${index * cardWidth}px)`;

    // reset instant
    if (index >= cards.length) {
      setTimeout(() => {
        track.style.transition = "none";
        track.style.transform = "translateX(0)";
        index = 0;
      }, 900);
    }
  }, 4000);
}

/* ================= STUDENT COUNTER ================= */

const counters = document.querySelectorAll(".student-number");

counters.forEach((counter) => {
  const update = () => {
    const target = +counter.dataset.target;
    const current = +counter.innerText;

    const increment = Math.ceil(target / 120);

    if (current < target) {
      counter.innerText = current + increment;
      setTimeout(update, 20);
    } else {
      counter.innerText = target;
    }
  };

  update();
});

/* CLASSROOM IMAGE FULLSCREEN */

window.addEventListener("DOMContentLoaded", () => {
  const imgs = document.querySelectorAll(".classroom-img");
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImg = document.getElementById("lightboxImg");

  imgs.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.style.display = "flex";
    });
  });

  lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  });
});

/* FORCE FEATHER ICONS */

document.addEventListener("DOMContentLoaded", () => {
  if (window.feather) {
    feather.replace();
  }
});
