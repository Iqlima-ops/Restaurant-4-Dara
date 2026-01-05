// Promotional Page - Swipeable Carousel (Tealive-Style)

document.addEventListener("DOMContentLoaded", () => {
  initCarousel()
  initScrollAnimations()
})

// ========== CAROUSEL FUNCTIONALITY ==========
function initCarousel() {
  const track = document.querySelector(".carousel-track")
  const slides = Array.from(document.querySelectorAll(".carousel-slide"))
  const leftArrow = document.querySelector(".carousel-arrow-left")
  const rightArrow = document.querySelector(".carousel-arrow-right")
  const dots = Array.from(document.querySelectorAll(".pagination-dot"))

  let currentIndex = 0
  let autoPlayInterval
  let touchStartX = 0
  let touchEndX = 0

  // Move to specific slide
  function goToSlide(index) {
    // Ensure index is within bounds
    if (index < 0) index = slides.length - 1
    if (index >= slides.length) index = 0

    currentIndex = index

    // Move track
    const slideWidth = slides[0].getBoundingClientRect().width
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`

    // Update active states
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex)
    })

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex)
    })

    // Restart autoplay
    resetAutoPlay()
  }

  // Next slide
  function nextSlide() {
    goToSlide(currentIndex + 1)
  }

  // Previous slide
  function prevSlide() {
    goToSlide(currentIndex - 1)
  }

  // Auto-play functionality
  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000) // Change slide every 5 seconds
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval)
  }

  function resetAutoPlay() {
    stopAutoPlay()
    startAutoPlay()
  }

  // Arrow button event listeners
  leftArrow.addEventListener("click", prevSlide)
  rightArrow.addEventListener("click", nextSlide)

  // Pagination dots event listeners
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToSlide(index)
    })
  })

  // Touch/swipe support for mobile
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX
    stopAutoPlay()
  })

  track.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX
    handleSwipe()
    startAutoPlay()
  })

  function handleSwipe() {
    const swipeThreshold = 50 // Minimum distance for a swipe

    if (touchStartX - touchEndX > swipeThreshold) {
      // Swipe left - go to next slide
      nextSlide()
    } else if (touchEndX - touchStartX > swipeThreshold) {
      // Swipe right - go to previous slide
      prevSlide()
    }
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      prevSlide()
    } else if (e.key === "ArrowRight") {
      nextSlide()
    }
  })

  // Pause autoplay when user hovers over carousel
  const carouselContainer = document.querySelector(".carousel-container")
  carouselContainer.addEventListener("mouseenter", stopAutoPlay)
  carouselContainer.addEventListener("mouseleave", startAutoPlay)

  // Handle window resize
  let resizeTimeout
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout)
    resizeTimeout = setTimeout(() => {
      goToSlide(currentIndex) // Recalculate positions
    }, 200)
  })

  // Start autoplay
  startAutoPlay()

  // Initialize first slide as active
  goToSlide(0)
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
      }
    })
  }, observerOptions)

  // Observe all fade-in elements
  const animatedElements = document.querySelectorAll(".fade-in-up")
  animatedElements.forEach((element) => {
    observer.observe(element)
  })
}
