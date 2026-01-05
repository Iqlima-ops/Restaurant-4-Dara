// FAQ Accordion Functionality
document.addEventListener("DOMContentLoaded", () => {
  const faqQuestions = document.querySelectorAll(".faq-question")

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const faqItem = this.parentElement
      const answer = faqItem.querySelector(".faq-answer")
      const isActive = this.classList.contains("active")

      // Close all other FAQ items
      faqQuestions.forEach((q) => {
        q.classList.remove("active")
        q.parentElement.querySelector(".faq-answer").style.maxHeight = null
      })

      // Toggle current item
      if (!isActive) {
        this.classList.add("active")
        answer.style.maxHeight = answer.scrollHeight + "px"
      }
    })
  })
})
