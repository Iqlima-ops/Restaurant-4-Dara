// Back to Top Button Functionality
;(() => {
  // Wait for DOM to be fully loaded
  document.addEventListener("DOMContentLoaded", () => {
    // Get the back to top button
    const backToTopButton = document.getElementById("backToTop")

    if (!backToTopButton) {
      console.error("[v0] Back to top button not found in DOM")
      return
    }

    // Show button after scrolling down 300px
    const scrollThreshold = 300

    // Handle scroll event
    function handleScroll() {
      if (window.pageYOffset > scrollThreshold) {
        backToTopButton.classList.add("visible")
      } else {
        backToTopButton.classList.remove("visible")
      }
    }

    // Smooth scroll to top function
    function scrollToTop(e) {
      e.preventDefault()

      // Use smooth scroll behavior
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }

    // Add scroll event listener with throttling for better performance
    let scrollTimeout
    window.addEventListener("scroll", () => {
      if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout)
      }
      scrollTimeout = window.requestAnimationFrame(handleScroll)
    })

    // Add click event listener
    backToTopButton.addEventListener("click", scrollToTop)

    // Initial check in case page is already scrolled
    handleScroll()
  })
})()
