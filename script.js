// navbar ===========================
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  //  Scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Hamburger toggle
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});

// video-container ===========================================
const video = document.getElementById("myVideo");
const playBtn = document.getElementById("playBtn");

function updateButton() {
  if (video.paused) {
    playBtn.classList.remove("hidden");
  } else {
    playBtn.classList.add("hidden");
  }
}

video.addEventListener("click", () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

playBtn.addEventListener("click", () => {
  video.play();
});

video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
updateButton();

// carousel button ===========================================
const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");
let currentIndex = 0;
let totalSlides = dots.length;

function showSlide(index) {
  slides.style.transform = `translateX(-${index * 100}%)`; // ✅ fixed
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
  currentIndex = index;
}

setInterval(() => {
  let nextIndex = (currentIndex + 1) % totalSlides;
  showSlide(nextIndex);
}, 5000);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});

// successful modal button ====================================
const form = document.querySelector(".form-section");
const modal = document.getElementById("successModal");
const closeBtn = document.getElementById("closeBtn");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (form.checkValidity()) {
      modal.style.display = "flex";
    }
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
    form.reset();
  });
}

window.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
