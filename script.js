$(document).ready(function () {
  // ------------------------------
  // 1️⃣ Cache key elements
  // ------------------------------
  // $track = the row of slides that will move left/right
  const $track = $(".slides-track");

  // $slides = all individual testimonial slides
  const $slides = $(".slides");

  // Total number of slides
  const totalSlides = $slides.length;

  // Current slide index (starts at first slide)
  let currentIndex = 0;

  // How many slides are visible at once (responsive)
  let slidesPerView;

  // Interval ID for auto-slide
  let autoSlide;

  // ------------------------------
  // 2️⃣ Function to set slidesPerView based on screen width
  // ------------------------------
  function setConfig() {
    const w = $(window).width(); // get current window width

    if (w >= 1024) slidesPerView = 3; // Desktop: show 3 slides
    else if (w >= 768) slidesPerView = 2; // Tablet: show 2 slides
    else slidesPerView = 1; // Mobile: show 1 slide
  }

  // ------------------------------
  // 3️⃣ Function to move to the next slide
  // ------------------------------
  function slideNext() {
    // Step 1: Move index forward
    currentIndex++;

    // Step 2: If we reach the last visible group, loop back to start
    if (currentIndex > totalSlides - slidesPerView) {
      currentIndex = 0;
    }

    // Step 3: Calculate exact pixel position of the current slide
    // .position().left = distance from the track's left edge
    const targetLeft = $slides.eq(currentIndex).position().left;

    // Step 4: Move the track using CSS transform
    // Negative value because we slide left
    $track.css("transform", `translateX(${-targetLeft}px)`);
  }

  // ------------------------------
  // 4️⃣ Start auto-sliding
  // ------------------------------
  function startAuto() {
    // Every 3 seconds, slideNext() will run
    autoSlide = setInterval(slideNext, 3000);
  }

  // ------------------------------
  // 5️⃣ Stop auto-sliding (for hover)
  // ------------------------------
  function stopAuto() {
    clearInterval(autoSlide);
  }

  // ------------------------------
  // 6️⃣ Pause carousel when user hovers, resume on leave
  // ------------------------------
  $("#sliders").hover(
    stopAuto, // mouse enter → stop
    startAuto // mouse leave → resume
  );

  // ------------------------------
  // 7️⃣ Recalculate slidesPerView if window is resized
  // ------------------------------
  $(window).resize(setConfig);

  // ------------------------------
  // 8️⃣ Initialize everything
  // ------------------------------
  setConfig(); // Set slidesPerView according to current screen
  startAuto(); // Start the auto-slide
});

$(document).ready(function () {
  let index = 0;
  const images = $("#slider img");

  // hide all images first
  images.hide();

  // show the first one
  $(images[0]).show();

  setInterval(function () {
    $(images[index]).fadeOut(600); // hide current

    index = (index + 1) % images.length; // move to next (loop)

    $(images[index]).fadeIn(600); // show next
  }, 3000); // every 3 seconds
});

//memu
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobile-menu-btn"); // button
  const menu = document.getElementById("mobile-link"); // ul menu
  const hamburger = document.getElementById("hamburger"); // bars
  const close = document.getElementById("close"); // x

  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("hidden"); // show/hide menu
    hamburger.classList.toggle("hidden"); // swap icons
    close.classList.toggle("hidden"); // swap icons
  });
});
