document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".about-tab")
  const tabContents = document.querySelectorAll(".about-tab-content")

  function activateTab(tabName) {
    tabs.forEach((t) => t.classList.remove("active"))
    tabContents.forEach((content) => content.classList.remove("active"))

    const targetTab = document.querySelector(`.about-tab[data-tab="${tabName}"]`)
    const targetContent = document.getElementById(tabName)

    if (targetTab && targetContent) {
      targetTab.classList.add("active")
      targetContent.classList.add("active")
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const targetTab = this.getAttribute("data-tab")
      activateTab(targetTab)
    })
  })

  if (window.location.hash) {
    const hash = window.location.hash.substring(1)
    // Map hash values to tab names
    const hashToTab = {
      history: "history",
      vision: "vision",
      "org-chart": "organization",
    }
    const tabName = hashToTab[hash]
    if (tabName) {
      setTimeout(() => activateTab(tabName), 100)
    }
  }
})
