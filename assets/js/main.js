let projectsSwiperInstance = null;

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.initProjectsSwiper = function initProjectsSwiper() {
  if (typeof Swiper === "undefined") return;

  const container = document.querySelector(".projects__swiper");
  if (!container) return;

  if (projectsSwiperInstance && typeof projectsSwiperInstance.destroy === "function") {
    projectsSwiperInstance.destroy(true, true);
  }

  // Recommendations carousel: no autoplay so people have time to read the quotes
  projectsSwiperInstance = new Swiper(".projects__swiper", {
    loop: false,
    rewind: true,
    spaceBetween: 24,
    breakpoints: {
      768: {
        spaceBetween: 40,
      },
    },
    slidesPerView: "auto",
    grabCursor: true,
    speed: 600,
    pagination: {
      el: ".projects .swiper-pagination",
      clickable: true,
    },
  });
};

function initSplitText() {
  const engineer = document.querySelector(".home__profession-1");
  const animeLib = window.anime || window.animejs;

  if (!engineer || !animeLib || !animeLib.splitText || !animeLib.animate) return;
  if (prefersReducedMotion()) return; // leave "Engineer" static for these visitors

  const { animate, splitText, stagger } = animeLib;
  const { chars } = splitText(engineer, { chars: true });

  animate(chars, {
    y: [{ to: ["100%", "0%"] }, { to: "-100%", delay: 4000, ease: "in(3)" }],
    duration: 900,
    ease: "out(3)",
    delay: stagger(80),
    loop: true,
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById("contact-btn");
  const copyEmailNode = document.getElementById("contact-email");
  if (!copyBtn || !copyEmailNode || !navigator.clipboard) return;

  const copyEmail = copyEmailNode.textContent;
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(copyEmail).then(() => {
      copyBtn.innerHTML = 'Email copied <i class="ri-check-line"></i>';

      setTimeout(() => {
        copyBtn.innerHTML = 'Copy email <i class="ri-file-copy-line"></i>';
        const span = document.createElement("span");
        span.className = "contact__email";
        span.id = "contact-email";
        span.textContent = copyEmail;
        copyBtn.appendChild(span);
      }, 2000);
    });
  });
}

function setFooterYear() {
  const textYear = document.getElementById("footer-year");
  if (textYear) {
    textYear.textContent = new Date().getFullYear();
  }
}

// Highlight only the section that is currently under the fixed header
function scrollActive() {
  const headerOffset = (document.getElementById("header")?.offsetHeight || 0) + 40;
  const probe = window.scrollY + headerOffset;
  let current = null;

  document.querySelectorAll("main section[id]").forEach((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= probe) current = section.id;
  });

  document.querySelectorAll('.nav__menu a[href^="#"]').forEach((link) => {
    link.classList.toggle("active-link", link.getAttribute("href") === `#${current}`);
  });
}

function initCursor() {
  const cursor = document.querySelector(".cursor");
  if (!cursor) return;

  if (prefersReducedMotion() || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)) {
    cursor.style.display = "none";
    return;
  }

  let mouseX = 0;
  let mouseY = 0;

  const cursorMove = () => {
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
    cursor.style.transform = "translate(-50%, -50%)";
    requestAnimationFrame(cursorMove);
  };

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  document.querySelectorAll("a, button, img, input, textarea, select").forEach((item) => {
    item.addEventListener("mouseover", () => {
      cursor.classList.add("hide-cursor");
    });

    item.addEventListener("mouseleave", () => {
      cursor.classList.remove("hide-cursor");
    });
  });

  cursorMove();
}

function initScrollReveal() {
  if (typeof ScrollReveal === "undefined" || prefersReducedMotion()) return;

  const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 2000,
    delay: 300,
  });

  sr.reveal(
    ".home__image, .projects__container, .work__container, .testimonials__container, .contact__container"
  );
  sr.reveal(".home__data", { delay: 900, origin: "bottom" });
  sr.reveal(".home__info", { delay: 1200, origin: "bottom" });
  sr.reveal(".home__social, .home__cv", { delay: 1500 });
  sr.reveal(".about__data", { origin: "left" });
  sr.reveal(".about__image", { origin: "right" });
}

document.addEventListener("DOMContentLoaded", () => {
  initSplitText();
  window.initProjectsSwiper();
  initCopyEmail();
  setFooterYear();
  scrollActive();
  initCursor();
  initScrollReveal();
});

window.addEventListener("scroll", scrollActive);
