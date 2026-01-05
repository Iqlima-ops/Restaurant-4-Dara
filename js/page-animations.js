// Page Animations JavaScript - Interactive animations for all pages except Home

;(() => {
  // Initialize animations when DOM is loaded
  document.addEventListener("DOMContentLoaded", () => {
    // Don't run on home page
    if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
      return
    }

    initScrollReveal()
    initParallaxEffect()
    initInteractiveElements()
    initPageSpecificAnimations()
  })

  // Scroll Reveal Animation
  function initScrollReveal() {
    const revealElements = document.querySelectorAll(
      ".scroll-reveal, .menu-card, .contact-card, .faq-item, .contact-info-item",
    )

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            entry.target.classList.add("animate-fadeInUp")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    revealElements.forEach((el) => {
      el.classList.add("scroll-reveal")
      revealObserver.observe(el)
    })
  }

  // Parallax Scroll Effect
  function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll(".section-title")

    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset

      parallaxElements.forEach((el) => {
        const speed = 0.5
        const yPos = -(scrolled * speed)
        el.style.transform = `translateY(${yPos}px)`
      })
    })
  }

  // Interactive Element Animations
  function initInteractiveElements() {
    // Stagger animation for cards
    const cards = document.querySelectorAll(".menu-card, .contact-card")
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`
    })

    // Button ripple effect
    const buttons = document.querySelectorAll(".btn")
    buttons.forEach((button) => {
      button.addEventListener("click", function (e) {
        const ripple = document.createElement("span")
        const rect = this.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height)
        const x = e.clientX - rect.left - size / 2
        const y = e.clientY - rect.top - size / 2

        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          left: ${x}px;
          top: ${y}px;
          pointer-events: none;
          animation: ripple 0.6s ease-out;
        `

        this.appendChild(ripple)
        setTimeout(() => ripple.remove(), 600)
      })
    })

    // Add ripple keyframe
    if (!document.getElementById("ripple-style")) {
      const style = document.createElement("style")
      style.id = "ripple-style"
      style.textContent = `
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(style)
    }

    // Form input focus animations
    const formInputs = document.querySelectorAll(".form-input, .form-textarea, select")
    formInputs.forEach((input) => {
      input.addEventListener("focus", function () {
        this.parentElement.classList.add("animate-pulse")
      })

      input.addEventListener("blur", function () {
        this.parentElement.classList.remove("animate-pulse")
      })
    })
  }

  // Page-Specific Animations
  function initPageSpecificAnimations() {
    const currentPage = window.location.pathname

    // About Page - Animate tabs
    if (currentPage.includes("about.html")) {
      animateAboutPage()
    }

    // Menu Page - Stagger menu items
    if (currentPage.includes("menu.html")) {
      animateMenuPage()
    }

    // Order Page - Animate form sections
    if (currentPage.includes("order.html")) {
      animateOrderPage()
    }

    // Contact Page - Animate contact elements
    if (currentPage.includes("contact.html")) {
      animateContactPage()
    }

    // Feedback Page - Animate rating buttons
    if (currentPage.includes("feedback.html")) {
      animateFeedbackPage()
    }

    // FAQ Page - Enhanced accordion animations
    if (currentPage.includes("faq.html")) {
      animateFAQPage()
    }
  }

  // About Page Animations
  function animateAboutPage() {
    const tabs = document.querySelectorAll(".about-tab")
    tabs.forEach((tab, index) => {
      setTimeout(() => {
        tab.classList.add("animate-slideInLeft")
      }, index * 100)
    })

    const conceptCards = document.querySelectorAll(".contact-card")
    conceptCards.forEach((card, index) => {
      card.classList.add("animate-scaleIn")
      card.style.animationDelay = `${index * 0.15}s`
    })
  }

  // Menu Page Animations
  function animateMenuPage() {
    const menuSections = document.querySelectorAll('[id^="menu-page-"]')

    menuSections.forEach((section) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const cards = entry.target.querySelectorAll(".menu-card")
              cards.forEach((card, index) => {
                setTimeout(() => {
                  // Alternate between different animation styles for variety
                  const animationType = index % 3
                  if (animationType === 0) {
                    card.classList.add("animate-flipInX")
                  } else if (animationType === 1) {
                    card.classList.add("animate-flipInY")
                  } else {
                    card.classList.add("animate-zoomBounce")
                  }
                  card.style.opacity = "1"
                }, index * 100)
              })
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.1 },
      )

      observer.observe(section)
    })
  }

  // Order Page Animations
  function animateOrderPage() {
    const formGroups = document.querySelectorAll(".form-group")
    formGroups.forEach((group, index) => {
      group.classList.add("animate-fadeInUp")
      group.style.animationDelay = `${index * 0.05}s`
    })

    // Animate add to order success
    const addItemBtn = document.getElementById("addItemBtn")
    if (addItemBtn) {
      addItemBtn.addEventListener("click", function () {
        this.classList.add("animate-pulse")
        setTimeout(() => this.classList.remove("animate-pulse"), 600)
      })
    }
  }

  // Contact Page Animations
  function animateContactPage() {
    const contactItems = document.querySelectorAll(".contact-info-item")
    contactItems.forEach((item, index) => {
      item.classList.add("animate-fadeInLeft")
      item.style.animationDelay = `${index * 0.15}s`
    })

    const socialSquares = document.querySelectorAll(".wf-social-square")
    socialSquares.forEach((square, index) => {
      square.classList.add("animate-scaleIn")
      square.style.animationDelay = `${0.5 + index * 0.1}s`
    })

    // Map container animation
    const mapContainer = document.querySelector(".contact-map")
    if (mapContainer) {
      mapContainer.classList.add("animate-fadeInUp")
      mapContainer.style.animationDelay = "0.8s"
    }
  }

  // Feedback Page Animations
  function animateFeedbackPage() {
    const ratingButtons = document.querySelectorAll(".wf-rating-btn")
    ratingButtons.forEach((btn, index) => {
      btn.classList.add("animate-scaleIn")
      btn.style.animationDelay = `${index * 0.08}s`

      // Add hover bounce effect
      btn.addEventListener("mouseenter", function () {
        this.classList.add("animate-bounce")
      })

      btn.addEventListener("mouseleave", function () {
        this.classList.remove("animate-bounce")
      })
    })
  }

  // FAQ Page Animations
  function animateFAQPage() {
    const faqItems = document.querySelectorAll(".faq-item")
    faqItems.forEach((item, index) => {
      item.classList.add("animate-fadeInUp")
      item.style.animationDelay = `${index * 0.08}s`
    })

    // Enhanced FAQ toggle animation
    const faqQuestions = document.querySelectorAll(".faq-question")
    faqQuestions.forEach((question) => {
      question.addEventListener("click", function () {
        this.classList.add("animate-pulse")
        setTimeout(() => this.classList.remove("animate-pulse"), 300)
      })
    })
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Logo hover animation
  const logoImages = document.querySelectorAll(".wf-logo-image")
  logoImages.forEach((logo) => {
    logo.addEventListener("mouseenter", function () {
      this.classList.add("animate-float")
    })

    logo.addEventListener("mouseleave", function () {
      this.classList.remove("animate-float")
    })
  })
})()
