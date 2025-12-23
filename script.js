const box = document.querySelector(".gallery-box");
const slides = [...document.querySelectorAll(".gallery-box span")];
const dotsContainer = document.getElementById("dots");

let index = 0;
const angle = 360 / slides.length;
let autoPlay;

/* Create Dots */
slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className = "dot";
  dot.onclick = () => goToSlide(i);
  dotsContainer.appendChild(dot);
});

/* Core Update */
function update() {
  box.style.transform = `rotateY(${-index * angle}deg)`;

  slides.forEach((slide, i) =>
    slide.classList.toggle("active", i === index)
  );

  [...dotsContainer.children].forEach((dot, i) =>
    dot.classList.toggle("active", i === index)
  );
}

/* Controls */
function next() {
  index = (index + 1) % slides.length;
  update();
}

function prev() {
  index = (index - 1 + slides.length) % slides.length;
  update();
}

function goToSlide(i) {
  index = i;
  update();
  resetAutoPlay();
}

/* Auto Play */
function startAutoPlay() {
  autoPlay = setInterval(next, 2300);
}

function resetAutoPlay() {
  clearInterval(autoPlay);
  startAutoPlay();
}

/* Events */
document.getElementById("next").onclick = () => { next(); resetAutoPlay(); };
document.getElementById("prev").onclick = () => { prev(); resetAutoPlay(); };

box.addEventListener("mouseenter", () => clearInterval(autoPlay));
box.addEventListener("mouseleave", startAutoPlay);

/* Keyboard Support */
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

/* Visibility Pause */
document.addEventListener("visibilitychange", () => {
  document.hidden ? clearInterval(autoPlay) : startAutoPlay();
});

/* --- Touch Swipe Support (Add this block) --- */
let touchStartX = 0;
let touchEndX = 0;

box.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
  clearInterval(autoPlay); // Swipe karte waqt auto-play pause karein
}, { passive: true });

box.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleGesture();
  startAutoPlay(); // Swipe khatam hone par auto-play dobara shuru karein
}, { passive: true });

function handleGesture() {
  const swipeThreshold = 50; // Kitna pixel swipe karne par change ho
  if (touchStartX - touchEndX > swipeThreshold) {
    next(); // Left swipe -> Next slide
    resetAutoPlay();
  } 
  if (touchEndX - touchStartX > swipeThreshold) {
    prev(); // Right swipe -> Previous slide
    resetAutoPlay();
  }
}
/* ------------------------------------------- */
/* Init */
update();
startAutoPlay();
