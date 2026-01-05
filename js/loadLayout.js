// Load Header and Footer dynamically
document.addEventListener("DOMContentLoaded", () => {
  // Determine if we're in root or pages directory
  const isInPagesDir = window.location.pathname.includes("/pages/")
  const prefix = isInPagesDir ? "../" : ""

  const header = `
    <header class="header">
      <div class="header-container">
        <a href="${prefix}index.html" class="logo">
          Restaurant <span>4 Dara</span>
        </a>
        <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">
          ☰
        </button>
        <nav>
          <ul class="nav-menu" id="navMenu">
            <!-- Add from=nav parameter to Home link to prevent redirect loop -->
            <li><a href="${prefix}index.html?from=nav">Home</a></li>
            
            <li class="dropdown">
              <a href="${prefix}pages/about.html" class="dropdown-toggle">About</a>
              <ul class="dropdown-menu">
                <li><a href="${prefix}pages/about.html#history" class="dropdown-link" data-tab="history">History</a></li>
                <li><a href="${prefix}pages/about.html#vision" class="dropdown-link" data-tab="vision">Visi / Mission / Objectives</a></li>
                <li><a href="${prefix}pages/about.html#org-chart" class="dropdown-link" data-tab="organization">Organization Chart</a></li>
              </ul>
            </li>
            
            <li class="dropdown">
              <a href="${prefix}pages/menu.html" class="dropdown-toggle">Menu</a>
              <ul class="dropdown-menu">
                <!-- Updated menu categories to Rice Dishes, Noodles, Beverages -->
                <li><a href="${prefix}pages/menu.html#rice" class="dropdown-link">Rice Dishes</a></li>
                <li><a href="${prefix}pages/menu.html#noodles" class="dropdown-link">Noodles</a></li>
                <li><a href="${prefix}pages/menu.html#beverages" class="dropdown-link">Beverages</a></li>
                <!-- Added Signature Flavours link to menu dropdown -->
                <li><a href="${prefix}pages/promo.html" class="dropdown-link">Signature Flavours</a></li>
              </ul>
            </li>
            
            <li class="dropdown">
              <a href="${prefix}pages/order.html" class="dropdown-toggle">Order</a>
              <ul class="dropdown-menu">
                <li><a href="${prefix}pages/order.html" class="dropdown-link">Order Form</a></li>
                <li><a href="${prefix}pages/feedback.html" class="dropdown-link">Feedback</a></li>
                <li><a href="${prefix}pages/contact.html" class="dropdown-link">Contact Us</a></li>
              </ul>
            </li>
            
            <li><a href="${prefix}pages/faq.html">FAQ</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `

  // Create Footer
  const footer = `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>Restaurant 4 Dara</h3>
          <p>Experience authentic traditional Malaysian cuisine crafted with passion and served with heritage.</p>
          <div class="social-links">
            <a href="https://www.facebook.com" target="_blank" class="social-icon" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com" target="_blank" class="social-icon" aria-label="Instagram">📷</a>
            <a href="https://www.tiktok.com" target="_blank" class="social-icon" aria-label="TikTok">🎵</a>
            <a href="https://wa.me/60123456789" target="_blank" class="social-icon" aria-label="WhatsApp">📱</a>
          </div>
        </div>
        
        <div class="footer-section">
          <h3>Quick Links</h3>
          <p><a href="${prefix}pages/menu.html">Menu</a></p>
          <p><a href="${prefix}pages/about.html">About Us</a></p>
          <p><a href="${prefix}pages/order.html">Order & Reservation</a></p>
          <p><a href="${prefix}pages/faq.html">FAQ</a></p>
        </div>
        
        <div class="footer-section">
          <h3>Contact</h3>
          <p>📍 123 Jalan Makan, Taman Heritage<br>50000 Kuala Lumpur</p>
          <p>📞 <a href="tel:+60123456789">+60 12-345 6789</a></p>
          <p>📧 info@restaurant4dara.com</p>
        </div>
        
        <div class="footer-section">
          <h3>Hours</h3>
          <p><strong>Mon - Fri</strong><br>11:00 AM - 9:00 PM</p>
          <p><strong>Sat - Sun</strong><br>10:00 AM - 10:00 PM</p>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2025 Restaurant 4 Dara. All rights reserved. | Developed for IMD318 Project</p>
      </div>
    </footer>
  `

  // Insert Header and Footer
  const headerPlaceholder = document.getElementById("header-placeholder")
  const footerPlaceholder = document.getElementById("footer-placeholder")

  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = header
  }

  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = footer
  }

  const menuToggle = document.getElementById("menuToggle")
  const navMenu = document.getElementById("navMenu")

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")
    })

    const dropdownLinks = navMenu.querySelectorAll(".dropdown-link")
    dropdownLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href")
        const hash = href.split("#")[1]

        // Close mobile menu
        navMenu.classList.remove("active")

        // Close all dropdowns
        const dropdowns = navMenu.querySelectorAll(".dropdown")
        dropdowns.forEach((d) => d.classList.remove("active"))

        // If we're on the same page and there's a hash, smooth scroll
        if (hash && window.location.pathname === link.pathname) {
          e.preventDefault()
          const targetElement = document.getElementById(hash)
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" })
            // Update URL without triggering page reload
            history.pushState(null, null, `#${hash}`)
          }
        }
      })
    })

    // Close menu when clicking on regular links
    const navLinks = navMenu.querySelectorAll("a:not(.dropdown-link)")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active")
      })
    })

    // Mobile dropdown toggle
    const dropdowns = navMenu.querySelectorAll(".dropdown")
    dropdowns.forEach((dropdown) => {
      const toggle = dropdown.querySelector(".dropdown-toggle")
      if (toggle) {
        toggle.addEventListener("click", (e) => {
          if (window.innerWidth <= 768) {
            e.preventDefault()
            dropdown.classList.toggle("active")
          }
        })
      }
    })
  }

  // Highlight active page in navigation
  const currentPage = window.location.pathname
  const navLinks = document.querySelectorAll(".nav-menu a")

  navLinks.forEach((link) => {
    const linkPath = link.getAttribute("href")
    const linkPathWithoutQuery = linkPath.split("?")[0]
    if (
      currentPage.includes(linkPathWithoutQuery) ||
      (currentPage === "/" && linkPathWithoutQuery.includes("index.html"))
    ) {
      link.classList.add("active")
    }
  })

  if (window.location.hash) {
    setTimeout(() => {
      const hash = window.location.hash.substring(1)
      const targetElement = document.getElementById(hash)
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 300)
  }
})
