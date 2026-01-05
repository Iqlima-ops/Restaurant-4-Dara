// Feedback Form with Star Rating
document.addEventListener("DOMContentLoaded", () => {
  const feedbackForm = document.getElementById("feedbackForm")
  const stars = document.querySelectorAll(".star")
  const ratingValue = document.getElementById("ratingValue")
  const ratingError = document.getElementById("ratingError")
  const successMessage = document.getElementById("feedbackSuccessMessage")

  let selectedRating = 0

  // Star rating functionality
  stars.forEach((star) => {
    star.addEventListener("click", function () {
      selectedRating = Number.parseInt(this.getAttribute("data-value"))
      ratingValue.value = selectedRating
      ratingError.style.display = "none"

      // Update star display
      stars.forEach((s, index) => {
        if (index < selectedRating) {
          s.classList.add("active")
        } else {
          s.classList.remove("active")
        }
      })
    })

    // Hover effect
    star.addEventListener("mouseenter", function () {
      const hoverValue = Number.parseInt(this.getAttribute("data-value"))
      stars.forEach((s, index) => {
        if (index < hoverValue) {
          s.style.color = "var(--color-accent)"
        } else {
          s.style.color = "#E0E0E0"
        }
      })
    })
  })

  // Reset hover effect
  const ratingContainer = document.getElementById("rating")
  ratingContainer.addEventListener("mouseleave", () => {
    stars.forEach((s, index) => {
      if (index < selectedRating) {
        s.style.color = "var(--color-accent)"
      } else {
        s.style.color = "#E0E0E0"
      }
    })
  })

  // Form validation
  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault()

    let isValid = true

    // Check if rating is selected
    if (!ratingValue.value) {
      ratingError.style.display = "block"
      isValid = false
    }

    // Validate required fields
    const requiredInputs = feedbackForm.querySelectorAll("input[required], select[required], textarea[required]")
    requiredInputs.forEach((input) => {
      if (!input.value.trim() && input.type !== "radio") {
        input.classList.add("error")
        isValid = false
      } else {
        input.classList.remove("error")
      }
    })

    // Validate radio buttons
    const recommendRadios = feedbackForm.querySelectorAll('input[name="recommend"]')
    const isRecommendChecked = Array.from(recommendRadios).some((radio) => radio.checked)
    if (!isRecommendChecked) {
      isValid = false
      const recommendError = recommendRadios[0].closest(".form-group").querySelector(".form-error")
      if (recommendError) {
        recommendError.style.display = "block"
      }
    }

    if (isValid) {
      // In a real application, this would send data to a server
      console.log("[v0] Feedback submitted successfully")
      console.log("[v0] Rating:", ratingValue.value)
      console.log("[v0] Comments:", document.getElementById("comments").value)

      // Show success message
      feedbackForm.style.display = "none"
      successMessage.style.display = "block"

      // Reset form after 3 seconds
      setTimeout(() => {
        feedbackForm.reset()
        feedbackForm.style.display = "block"
        successMessage.style.display = "none"
        selectedRating = 0
        stars.forEach((s) => s.classList.remove("active"))
      }, 3000)
    }
  })

  // Remove error class on input
  const allInputs = feedbackForm.querySelectorAll("input, select, textarea")
  allInputs.forEach((input) => {
    input.addEventListener("input", function () {
      this.classList.remove("error")
    })
  })

  // Remove error on radio button selection
  const recommendRadios = feedbackForm.querySelectorAll('input[name="recommend"]')
  recommendRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      const errorMsg = this.closest(".form-group").querySelector(".form-error")
      if (errorMsg) {
        errorMsg.style.display = "none"
      }
    })
  })

  // Set max date to today for visit date
  const visitDate = document.getElementById("visitDate")
  const today = new Date().toISOString().split("T")[0]
  visitDate.setAttribute("max", today)
})
