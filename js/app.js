// Page Navigation
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link")
  const pages = document.querySelectorAll(".page")
  const menuToggle = document.getElementById("menuToggle")
  const navMenu = document.getElementById("navMenu")

  // Function to show a specific page
  function showPage(pageId) {
    pages.forEach((page) => {
      page.classList.remove("active")
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
    })

    const targetPage = document.getElementById(pageId)
    if (targetPage) {
      targetPage.classList.add("active")
    }

    const activeLink = document.querySelector(`a[href="#${pageId}"]`)
    if (activeLink) {
      activeLink.classList.add("active")
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" })

    // Close mobile menu
    if (navMenu) {
      navMenu.classList.remove("active")
    }
  }

  // Handle navigation clicks
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const pageId = link.getAttribute("href").substring(1)
      showPage(pageId)
      // Update URL without page reload
      window.history.pushState({ page: pageId }, "", `#${pageId}`)
    })
  })

  // Handle browser back/forward buttons
  window.addEventListener("popstate", (e) => {
    const pageId = window.location.hash.substring(1) || "home"
    showPage(pageId)
  })

  // Handle logo click
  const logo = document.querySelector(".logo")
  if (logo) {
    logo.addEventListener("click", (e) => {
      e.preventDefault()
      showPage("home")
      window.history.pushState({ page: "home" }, "", "#home")
    })
  }

  // Mobile menu toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")
    })
  }

  // Show initial page based on URL hash
  const initialPage = window.location.hash.substring(1) || "home"
  showPage(initialPage)

  // Initialize forms and interactive elements
  initFeedbackForm()
  initFAQ()
  initFeedbackMarquee()
  initMenuDisplay()
})

// Feedback Form Functionality
function initFeedbackForm() {
  const feedbackForm = document.getElementById("feedbackForm")
  const ratingButtons = document.querySelectorAll(".wf-rating-btn")
  const ratingValue = document.getElementById("ratingValue")

  if (!feedbackForm) return

  ratingButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault()
      const rating = button.getAttribute("data-rating")
      ratingValue.value = rating

      // Update button display
      ratingButtons.forEach((btn) => {
        btn.classList.remove("active")
      })
      button.classList.add("active")

      // Remove error if exists
      ratingValue.classList.remove("error")
      const errorDiv = ratingValue.nextElementSibling
      if (errorDiv && errorDiv.classList.contains("form-error")) {
        errorDiv.style.display = "none"
      }
    })
  })

  // Form submission
  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Validate rating
    if (!ratingValue.value) {
      ratingValue.classList.add("error")
      const errorDiv = ratingValue.nextElementSibling
      if (errorDiv && errorDiv.classList.contains("form-error")) {
        errorDiv.style.display = "block"
      }
      return
    }

    // Validate form
    if (validateForm(feedbackForm)) {
      // Show success message
      feedbackForm.style.display = "none"
      document.getElementById("feedbackSuccess").style.display = "block"
    }
  })
}

// FAQ Accordion Functionality
function initFAQ() {
  const faqQuestions = document.querySelectorAll(".faq-question")

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const isActive = question.classList.contains("active")
      const answer = question.nextElementSibling

      // Close all other FAQs
      faqQuestions.forEach((q) => {
        q.classList.remove("active")
        q.nextElementSibling.style.maxHeight = null
      })

      // Toggle current FAQ
      if (!isActive) {
        question.classList.add("active")
        answer.style.maxHeight = answer.scrollHeight + "px"
      }
    })
  })
}

// Form Validation Helper
function validateForm(form) {
  let isValid = true
  const inputs = form.querySelectorAll(".form-input, .form-select, .form-textarea")

  inputs.forEach((input) => {
    // Remove previous errors
    input.classList.remove("error")
    const errorDiv = input.nextElementSibling
    if (errorDiv && errorDiv.classList.contains("form-error")) {
      errorDiv.style.display = "none"
    }

    // Check if required field is empty
    if (input.hasAttribute("required") && !input.value.trim()) {
      input.classList.add("error")
      if (errorDiv && errorDiv.classList.contains("form-error")) {
        errorDiv.style.display = "block"
      }
      isValid = false
    }

    // Validate email
    if (input.type === "email" && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(input.value)) {
        input.classList.add("error")
        if (errorDiv && errorDiv.classList.contains("form-error")) {
          errorDiv.textContent = "Please enter a valid email address"
          errorDiv.style.display = "block"
        }
        isValid = false
      }
    }

    // Validate phone
    if (input.type === "tel" && input.value.trim()) {
      const phoneRegex = /^[0-9+\s-()]+$/
      if (!phoneRegex.test(input.value) || input.value.length < 10) {
        input.classList.add("error")
        if (errorDiv && errorDiv.classList.contains("form-error")) {
          errorDiv.textContent = "Please enter a valid phone number"
          errorDiv.style.display = "block"
        }
        isValid = false
      }
    }
  })

  return isValid
}

// Reset Order Form
function resetOrderForm() {
  const orderForm = document.getElementById("orderForm")
  const orderSuccess = document.getElementById("orderSuccess")
  const orderItemsList = document.getElementById("orderItemsList")
  const orderItemsUl = document.getElementById("orderItems")

  if (!orderForm || !orderSuccess) return

  orderForm.reset()
  orderForm.style.display = "block"
  orderSuccess.style.display = "none"

  document.getElementById("totalPrice").value = "0.00"

  // Clear order items
  orderItemsList.style.display = "none"
  orderItemsUl.innerHTML = ""

  // Clear all errors
  const inputs = orderForm.querySelectorAll(".form-input, .form-select, .form-textarea")
  inputs.forEach((input) => {
    input.classList.remove("error")
  })
}

// Reset Feedback Form
function resetFeedbackForm() {
  const feedbackForm = document.getElementById("feedbackForm")
  const feedbackSuccess = document.getElementById("feedbackSuccess")
  const ratingButtons = document.querySelectorAll(".wf-rating-btn")

  feedbackForm.reset()
  feedbackForm.style.display = "block"
  feedbackSuccess.style.display = "none"

  ratingButtons.forEach((button) => {
    button.classList.remove("active")
  })

  document.getElementById("ratingValue").value = ""

  // Clear all errors
  const inputs = feedbackForm.querySelectorAll(".form-input, .form-select, .form-textarea")
  inputs.forEach((input) => {
    input.classList.remove("error")
  })
}

// Customer Feedback Marquee Functionality
function initFeedbackMarquee() {
  const marqueeContent = document.getElementById("marqueeContent")

  if (!marqueeContent) return

  // Customer feedback messages array - Easy to update
  const feedbackMessages = [
    {
      stars: 5,
      text: "The Beef Rendang is absolutely amazing! Best Malaysian food I've had in years. Will definitely come back!",
      author: "Sarah Ahmad",
    },
    {
      stars: 5,
      text: "Authentic taste that reminds me of my grandmother's cooking. The Nasi Lemak is perfection!",
      author: "Rajesh Kumar",
    },
    {
      stars: 4,
      text: "Great atmosphere and friendly service. The Laksa is delicious and very reasonably priced.",
      author: "Emily Tan",
    },
    {
      stars: 5,
      text: "Finally found a restaurant that serves real traditional Malaysian food. The spices are perfectly balanced!",
      author: "Michael Wong",
    },
    {
      stars: 5,
      text: "Outstanding food quality and generous portions. My family loves dining here every weekend!",
      author: "Aisha Rahman",
    },
    {
      stars: 4,
      text: "The Char Kuey Teow brings back childhood memories. Highly recommend this place!",
      author: "David Lim",
    },
    {
      stars: 5,
      text: "Best restaurant in Kuantan! The staff is wonderful and the food is consistently excellent.",
      author: "Nurul Huda",
    },
    {
      stars: 5,
      text: "Love the traditional recipes and home-cooked feel. Worth every ringgit!",
      author: "James Lee",
    },
  ]

  // Create feedback items HTML
  function createFeedbackHTML(feedback) {
    const stars = "★".repeat(feedback.stars) + "☆".repeat(5 - feedback.stars)
    return `
      <div class="feedback-item">
        <div class="feedback-stars">${stars}</div>
        <p class="feedback-text">"${feedback.text}"</p>
        <div class="feedback-author">— ${feedback.author}</div>
      </div>
    `
  }

  // Duplicate the feedback array to create seamless loop
  const allFeedback = [...feedbackMessages, ...feedbackMessages]

  // Populate marquee with feedback items
  marqueeContent.innerHTML = allFeedback.map(createFeedbackHTML).join("")
}

function initMenuDisplay() {
  // Implementation for dynamic menu display
}

// Function to get all menu items
function getAllMenuItems() {
  return [
    { name: "Nasi Lemak", price: 12.0 },
    { name: "Nasi Goreng Kampung", price: 10.0 },
    { name: "Nasi Ayam", price: 11.0 },
    { name: "Nasi Rendang Daging", price: 18.0 },
    { name: "Nasi Ayam Percik", price: 15.0 },
    { name: "Nasi Sambal Udang", price: 20.0 },
    { name: "Laksa", price: 15.0 },
    { name: "Mee Goreng", price: 12.0 },
    { name: "Char Kuey Teow", price: 13.0 },
    { name: "Teh Tarik", price: 3.5 },
    { name: "Kopi O", price: 3.0 },
    { name: "Air Bandung", price: 4.0 },
  ]
}
