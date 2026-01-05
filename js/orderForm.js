// Order Form Validation and Handling
document.addEventListener("DOMContentLoaded", () => {
  window.orderCart = []
  window.totalPrice = 0
  let currentOrderType = "dine-in" // Default to Dine In

  const dishSelect = document.getElementById("dishSelect")
  const addItemBtn = document.getElementById("addItemBtn")
  const orderItemsList = document.getElementById("orderItemsList")
  const orderItems = document.getElementById("orderItems")
  const totalPriceInput = document.getElementById("totalPrice")
  const quantityInput = document.getElementById("quantity")
  const submitBtn = document.getElementById("submitBtn")

  const orderTypeRadios = document.querySelectorAll('input[name="orderType"]')

  const deliveryAddressGroup = document.getElementById("deliveryAddressGroup")
  const reservationDateGroup = document.getElementById("reservationDateGroup")
  const reservationTimeGroup = document.getElementById("reservationTimeGroup")
  const numberOfPaxGroup = document.getElementById("numberOfPaxGroup")
  const dishSelectGroup = document.getElementById("dishSelectGroup")
  const quantityGroup = document.getElementById("quantityGroup")
  const paymentMethodGroup = document.getElementById("paymentMethodGroup")
  const totalPriceGroup = document.getElementById("totalPriceGroup")

  function updateFormForOrderType(orderType) {
    currentOrderType = orderType
    console.log("[v0] Order type changed to:", orderType)

    // Reset cart when switching order types
    window.orderCart = []
    window.totalPrice = 0
    if (totalPriceInput) totalPriceInput.value = "0.00"
    if (orderItems) orderItems.innerHTML = ""
    if (orderItemsList) orderItemsList.style.display = "none"

    // Hide all conditional fields first
    if (deliveryAddressGroup) deliveryAddressGroup.style.display = "none"
    if (reservationDateGroup) reservationDateGroup.style.display = "none"
    if (reservationTimeGroup) reservationTimeGroup.style.display = "none"
    if (numberOfPaxGroup) numberOfPaxGroup.style.display = "none"

    if (orderType === "dine-in") {
      // Dine In: Show dish selection, hide delivery address and reservation fields
      if (dishSelectGroup) dishSelectGroup.style.display = "block"
      if (quantityGroup) quantityGroup.style.display = "block"
      if (addItemBtn) addItemBtn.style.display = "block"
      if (paymentMethodGroup) paymentMethodGroup.style.display = "block"
      if (totalPriceGroup) totalPriceGroup.style.display = "block"
      if (submitBtn) submitBtn.textContent = "Place Order"
    } else if (orderType === "delivery") {
      // Delivery: Show delivery address and dish selection
      if (deliveryAddressGroup) deliveryAddressGroup.style.display = "block"
      if (dishSelectGroup) dishSelectGroup.style.display = "block"
      if (quantityGroup) quantityGroup.style.display = "block"
      if (addItemBtn) addItemBtn.style.display = "block"
      if (paymentMethodGroup) paymentMethodGroup.style.display = "block"
      if (totalPriceGroup) totalPriceGroup.style.display = "block"
      if (submitBtn) submitBtn.textContent = "Place Order"
    } else if (orderType === "reservation") {
      // Reservation: Show reservation fields, hide dish selection
      if (reservationDateGroup) reservationDateGroup.style.display = "block"
      if (reservationTimeGroup) reservationTimeGroup.style.display = "block"
      if (numberOfPaxGroup) numberOfPaxGroup.style.display = "block"
      if (dishSelectGroup) dishSelectGroup.style.display = "none"
      if (quantityGroup) quantityGroup.style.display = "none"
      if (addItemBtn) addItemBtn.style.display = "none"
      if (paymentMethodGroup) paymentMethodGroup.style.display = "none"
      if (totalPriceGroup) totalPriceGroup.style.display = "none"
      if (orderItemsList) orderItemsList.style.display = "none"
      if (submitBtn) submitBtn.textContent = "Submit Reservation"
    }
  }

  orderTypeRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      updateFormForOrderType(e.target.value)
    })
  })

  updateFormForOrderType("dine-in")

  function showNotification(message, type = "success") {
    const notification = document.createElement("div")
    notification.className = `order-notification ${type}`
    notification.textContent = message
    notification.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      background: ${type === "success" ? "#8B1538" : "#d32f2f"};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      z-index: 10000;
      font-weight: 600;
      animation: slideIn 0.3s ease-out;
    `

    const style = document.createElement("style")
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
      }
    `
    if (!document.querySelector("style[data-notification-style]")) {
      style.setAttribute("data-notification-style", "true")
      document.head.appendChild(style)
    }

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease-out"
      setTimeout(() => notification.remove(), 300)
    }, 3000)
  }

  const MENU_DATA = window.MENU_DATA

  function showFieldError(field, message) {
    if (!field) return
    field.classList.add("error")
    const errorMsg = field.parentElement.querySelector(".form-error")
    if (errorMsg) {
      errorMsg.textContent = message
      errorMsg.style.display = "block"
    }
  }

  function hideFieldError(field) {
    if (!field) return
    field.classList.remove("error")
    const errorMsg = field.parentElement.querySelector(".form-error")
    if (errorMsg) {
      errorMsg.style.display = "none"
    }
  }

  function populateMenuDropdown() {
    if (!dishSelect) {
      console.error("[v0] dishSelect element not found")
      return
    }

    if (typeof window.MENU_DATA === "undefined") {
      console.error("[v0] window.MENU_DATA is not defined - menu-data.js may not be loaded")
      return
    }

    const MENU_DATA = window.MENU_DATA

    dishSelect.innerHTML = '<option value="">-- Select a dish --</option>'

    if (MENU_DATA.riceDishes && Array.isArray(MENU_DATA.riceDishes) && MENU_DATA.riceDishes.length > 0) {
      const riceGroup = document.createElement("optgroup")
      riceGroup.label = `Rice Dishes (${MENU_DATA.riceDishes.length})`

      MENU_DATA.riceDishes.forEach((item) => {
        const option = document.createElement("option")
        option.value = item.price
        option.setAttribute("data-name", item.name)
        option.setAttribute("data-category", "Rice Dishes")
        option.textContent = `${item.name} - RM ${item.price.toFixed(2)}`
        riceGroup.appendChild(option)
      })

      dishSelect.appendChild(riceGroup)
    }

    if (MENU_DATA.noodles && Array.isArray(MENU_DATA.noodles) && MENU_DATA.noodles.length > 0) {
      const noodlesGroup = document.createElement("optgroup")
      noodlesGroup.label = `Noodles (${MENU_DATA.noodles.length})`

      MENU_DATA.noodles.forEach((item) => {
        const option = document.createElement("option")
        option.value = item.price
        option.setAttribute("data-name", item.name)
        option.setAttribute("data-category", "Noodles")
        option.textContent = `${item.name} - RM ${item.price.toFixed(2)}`
        noodlesGroup.appendChild(option)
      })

      dishSelect.appendChild(noodlesGroup)
    }

    if (MENU_DATA.beverages && Array.isArray(MENU_DATA.beverages) && MENU_DATA.beverages.length > 0) {
      const beveragesGroup = document.createElement("optgroup")
      beveragesGroup.label = `Beverages (${MENU_DATA.beverages.length})`

      MENU_DATA.beverages.forEach((item) => {
        const option = document.createElement("option")
        option.value = item.price
        option.setAttribute("data-name", item.name)
        option.setAttribute("data-category", "Beverages")
        option.textContent = `${item.name} - RM ${item.price.toFixed(2)}`
        beveragesGroup.appendChild(option)
      })

      dishSelect.appendChild(beveragesGroup)
    }
  }

  populateMenuDropdown()

  if (addItemBtn) {
    addItemBtn.addEventListener("click", () => {
      if (currentOrderType === "reservation") {
        return
      }

      if (dishSelect.selectedIndex === 0) {
        showNotification("Please select a dish", "error")
        dishSelect.focus()
        return
      }

      const selectedOption = dishSelect.options[dishSelect.selectedIndex]
      const dishName = selectedOption.getAttribute("data-name")
      const dishPrice = Number.parseFloat(selectedOption.value)
      const quantity = Number.parseInt(quantityInput.value) || 1

      if (quantity < 1 || quantity > 50) {
        showNotification("Quantity must be between 1 and 50", "error")
        quantityInput.focus()
        return
      }

      const itemTotal = dishPrice * quantity

      window.orderCart.push({
        name: dishName,
        price: dishPrice,
        quantity: quantity,
        total: itemTotal,
      })

      window.totalPrice += itemTotal
      totalPriceInput.value = window.totalPrice.toFixed(2)

      const li = document.createElement("li")
      li.style.cssText =
        "padding: 0.5rem; margin-bottom: 0.5rem; background: #f5f5f5; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;"
      li.innerHTML = `
        <span>${dishName} x${quantity}</span>
        <span style="font-weight: bold;">RM ${itemTotal.toFixed(2)}</span>
      `
      orderItems.appendChild(li)

      orderItemsList.style.display = "block"

      dishSelect.selectedIndex = 0
      quantityInput.value = 1

      showNotification("Order added")
    })
  }

  const orderForm = document.getElementById("orderForm")
  const orderSuccess = document.getElementById("orderSuccess")

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const fullName = document.getElementById("fullName")
      const deliveryAddress = document.getElementById("deliveryAddress")
      const phone = document.getElementById("phone")
      const paymentMethod = document.getElementById("paymentMethod")
      const reservationDate = document.getElementById("reservationDate")
      const reservationTime = document.getElementById("reservationTime")
      const numberOfPax = document.getElementById("numberOfPax")

      let isValid = true
      let firstErrorField = null

      if (currentOrderType === "reservation") {
        // Reservation validation
        if (!fullName.value.trim()) {
          isValid = false
          if (!firstErrorField) firstErrorField = fullName
        }

        if (!phone.value.trim()) {
          isValid = false
          if (!firstErrorField) firstErrorField = phone
        } else {
          const phonePattern = /^01[0-9]-?[0-9]{7,8}$/
          if (!phonePattern.test(phone.value.replace(/\s/g, ""))) {
            isValid = false
            if (!firstErrorField) firstErrorField = phone
          }
        }

        if (!reservationDate.value) {
          isValid = false
          if (!firstErrorField) firstErrorField = reservationDate
        }

        if (!reservationTime.value) {
          isValid = false
          if (!firstErrorField) firstErrorField = reservationTime
        }

        if (!numberOfPax.value || Number.parseInt(numberOfPax.value) < 1) {
          isValid = false
          if (!firstErrorField) firstErrorField = numberOfPax
          showFieldError(numberOfPax, "Please enter number of guests (minimum 1)")
        }

        if (!isValid && firstErrorField) {
          firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" })
          firstErrorField.focus()
          return false
        }

        showNotification("Reservation has been successfully made")

        setTimeout(() => {
          orderForm.style.display = "none"
          orderSuccess.style.display = "block"
          orderSuccess.scrollIntoView({ behavior: "smooth" })
        }, 1000)
      } else {
        // Dine In or Delivery validation
        if (window.orderCart.length === 0) {
          showNotification("Please add at least one item to your order", "error")
          dishSelect.scrollIntoView({ behavior: "smooth", block: "center" })
          dishSelect.focus()
          return false
        }

        if (!fullName.value.trim()) {
          isValid = false
          if (!firstErrorField) firstErrorField = fullName
        }

        if (currentOrderType === "delivery" && !deliveryAddress.value.trim()) {
          isValid = false
          if (!firstErrorField) firstErrorField = deliveryAddress
        }

        if (!phone.value.trim()) {
          isValid = false
          if (!firstErrorField) firstErrorField = phone
        } else {
          const phonePattern = /^01[0-9]-?[0-9]{7,8}$/
          if (!phonePattern.test(phone.value.replace(/\s/g, ""))) {
            isValid = false
            if (!firstErrorField) firstErrorField = phone
          }
        }

        if (!paymentMethod.value || paymentMethod.value === "") {
          isValid = false
          if (!firstErrorField) firstErrorField = paymentMethod
        }

        if (!isValid && firstErrorField) {
          firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" })
          firstErrorField.focus()
          return false
        }

        showNotification("Order has been sent to the kitchen")

        setTimeout(() => {
          orderForm.style.display = "none"
          orderSuccess.style.display = "block"
          orderSuccess.scrollIntoView({ behavior: "smooth" })
        }, 1000)
      }
    })
  }
})

// Reset order form function
function resetOrderForm() {
  const orderForm = document.getElementById("orderForm")
  const orderSuccess = document.getElementById("orderSuccess")
  const orderItemsList = document.getElementById("orderItemsList")
  const orderItems = document.getElementById("orderItems")
  const totalPriceInput = document.getElementById("totalPrice")

  if (orderForm) orderForm.reset()
  if (orderItems) orderItems.innerHTML = ""
  if (orderItemsList) orderItemsList.style.display = "none"
  if (totalPriceInput) totalPriceInput.value = "0.00"

  if (orderForm) orderForm.style.display = "block"
  if (orderSuccess) orderSuccess.style.display = "none"

  window.orderCart = []
  window.totalPrice = 0

  const dineInRadio = document.querySelector('input[name="orderType"][value="dine-in"]')
  if (dineInRadio) {
    dineInRadio.checked = true
    // Trigger the change event to update form
    dineInRadio.dispatchEvent(new Event("change"))
  }
}
