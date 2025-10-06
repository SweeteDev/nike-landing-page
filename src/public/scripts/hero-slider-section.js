// Hero Section Elements
const slides = document.querySelectorAll(".slides > div");
const slidesContainer = document.querySelector(".slides");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const circle = document.querySelector("#progress-circle circle");

// indicator dots
const dots = document.querySelectorAll(".dots > div");

// for progress circle
const radius = circle.r.baseVal.value;
const circumference = 2 * Math.PI * radius;
circle.style.strokeDasharray = circumference;
circle.style.strokeDashoffset = circumference;

// variables
let currentIndex = 0;
const slideCount = slides.length;
const intervalTime = 5000;
let startTime = null;
let animationFrameId = null;
let autoSlideInterval = null;

// show slides
function showSlide(index) {
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  updateDots(index);
  resetTimer();
}

// update dots (active indicator)
function updateDots(index) {
  dots.forEach((dot, i) => {
    if (i === index) {
      dot.classList.add("bg-white");
      dot.classList.remove("bg-gray-400");
    } else {
      dot.classList.remove("bg-white");
      dot.classList.add("bg-gray-400");
    }
  });
}

// circle animation
function animateCircle(timestamp) {
  if (!startTime) startTime = timestamp;
  const elapsed = timestamp - startTime;
  const progress = Math.min(elapsed / intervalTime, 1);
  const offset = circumference * (1 - progress);
  circle.style.strokeDashoffset = offset;

  if (progress < 1) {
    animationFrameId = requestAnimationFrame(animateCircle);
  }
}

// start timer
function startTimer() {
  cancelAnimationFrame(animationFrameId);
  startTime = null;
  animationFrameId = requestAnimationFrame(animateCircle);

  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(() => {
    nextSlide();
  }, intervalTime);
}

// reset timer
function resetTimer() {
  startTimer();
}

// prev and next slide
function nextSlide() {
  currentIndex = (currentIndex + 1) % slideCount;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slideCount) % slideCount;
  showSlide(currentIndex);
}

// buttons
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// first start
showSlide(currentIndex);
startTimer();
