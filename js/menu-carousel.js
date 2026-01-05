;(() => {
  // Wait for DOM and menu data to be ready
  function initCarousel() {
    const carousel = document.getElementById("menuCarousel")
    const prevBtn = document.getElementById("carouselPrev")
    const nextBtn = document.getElementById("carouselNext")

    if (!carousel) {
      console.log("[v0] Carousel element not found, retrying...")
      setTimeout(initCarousel, 100)
      return
    }

    // Access global MENU_DATA from window
    const MENU_DATA = window.MENU_DATA

    if (!MENU_DATA) {
      console.log("[v0] Menu data not ready, retrying...")
      setTimeout(initCarousel, 100)
      return
    }

    // Select featured items from each category (4 rice, 3 noodles, 3 beverages)
    const featuredItems = [
      ...MENU_DATA.riceDishes.slice(0, 4).map((item) => ({ ...item, category: "rice" })),
      ...MENU_DATA.noodles.slice(0, 3).map((item) => ({ ...item, category: "noodles" })),
      ...MENU_DATA.beverages.slice(0, 3).map((item) => ({ ...item, category: "beverage" })),
    ]

    // Render carousel items
    renderCarouselItems(carousel, featuredItems)

    // Setup navigation
    setupCarouselNavigation(carousel, prevBtn, nextBtn)
  }

  function renderCarouselItems(carousel, items) {
    carousel.innerHTML = items
      .map((item) => {
        const categoryLabel = getCategoryLabel(item.category)
        return `
        <div class="carousel-card">
          <div class="carousel-card-image-wrapper">
            <img 
              src="public/images/${item.image}" 
              alt="${item.name}"
              class="carousel-card-image"
              onerror="this.src='public/images/nasi-20lemak.jpeg'"
            >
            <span class="carousel-card-category">${categoryLabel}</span>
          </div>
          <div class="carousel-card-content">
            <h3 class="carousel-card-title">${item.name}</h3>
            <p class="carousel-card-description">${item.description}</p>
            <p class="carousel-card-price">RM ${item.price.toFixed(2)}</p>
          </div>
        </div>
      `
      })
      .join("")
  }

  function getCategoryLabel(category) {
    const labels = {
      rice: "Rice Dish",
      noodles: "Noodles",
      beverage: "Beverage",
    }
    return labels[category] || "Special"
  }

  function setupCarouselNavigation(carousel, prevBtn, nextBtn) {
    const scrollAmount = 340 // Card width + gap

    // Previous button
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        carousel.scrollBy({
          left: -scrollAmount,
          behavior: "smooth",
        })
      })
    }

    // Next button
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        carousel.scrollBy({
          left: scrollAmount,
          behavior: "smooth",
        })
      })
    }

    // Update button visibility based on scroll position
    function updateNavButtons() {
      const scrollLeft = carousel.scrollLeft
      const maxScroll = carousel.scrollWidth - carousel.clientWidth

      if (prevBtn) {
        prevBtn.style.opacity = scrollLeft <= 0 ? "0.5" : "1"
        prevBtn.style.pointerEvents = scrollLeft <= 0 ? "none" : "auto"
      }

      if (nextBtn) {
        nextBtn.style.opacity = scrollLeft >= maxScroll - 5 ? "0.5" : "1"
        nextBtn.style.pointerEvents = scrollLeft >= maxScroll - 5 ? "none" : "auto"
      }
    }

    carousel.addEventListener("scroll", updateNavButtons)
    updateNavButtons()

    // Touch/swipe support for mobile
    let isDown = false
    let startX
    let scrollLeftStart

    carousel.addEventListener("mousedown", (e) => {
      isDown = true
      carousel.style.cursor = "grabbing"
      startX = e.pageX - carousel.offsetLeft
      scrollLeftStart = carousel.scrollLeft
    })

    carousel.addEventListener("mouseleave", () => {
      isDown = false
      carousel.style.cursor = "grab"
    })

    carousel.addEventListener("mouseup", () => {
      isDown = false
      carousel.style.cursor = "grab"
    })

    carousel.addEventListener("mousemove", (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - carousel.offsetLeft
      const walk = (x - startX) * 2
      carousel.scrollLeft = scrollLeftStart - walk
    })
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCarousel)
  } else {
    initCarousel()
  }
})()
