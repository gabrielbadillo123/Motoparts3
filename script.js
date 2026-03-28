// Mobile Navigation Toggle
const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
const mobileNav = document.querySelector(".mobile-nav")

mobileMenuBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("active")
  const icon = mobileMenuBtn.querySelector("i")

  if (mobileNav.classList.contains("active")) {
    icon.classList.remove("fa-bars")
    icon.classList.add("fa-times")
  } else {
    icon.classList.remove("fa-times")
    icon.classList.add("fa-bars")
  }
})

// Close mobile menu when clicking on a link
const mobileNavLinks = document.querySelectorAll(".mobile-nav a")
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("active")
    const icon = mobileMenuBtn.querySelector("i")
    icon.classList.remove("fa-times")
    icon.classList.add("fa-bars")
  })
})

// Shopping Cart Functionality
let cartCount = 0
const cartCountElement = document.querySelector(".cart-count")
const addToCartButtons = document.querySelectorAll(".add-to-cart")

addToCartButtons.forEach((button, index) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()

    const productCard = button.closest(".product-card")
    const productName = productCard.querySelector("h3").textContent
    const productPrice = productCard.querySelector(".current-price").textContent
    const productImage = productCard.querySelector("img").src

    // Create cart item
    const cartItem = {
      id: `product-${index}`,
      name: productName,
      price: productPrice,
      image: productImage,
      quantity: 1,
    }

    // Check if item already exists in cart
    const existingItem = cartItems.find((item) => item.id === cartItem.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      cartItems.push(cartItem)
    }

    cartCount++
    cartCountElement.textContent = cartCount

    // Add animation feedback
    button.style.transform = "scale(0.95)"
    button.textContent = "¡Agregado!"

    setTimeout(() => {
      button.style.transform = "scale(1)"
      button.textContent = "Agregar al Carrito"
    }, 1000)

    showNotification(`${productName} agregado al carrito`, "success")
  })
})

let cartItems = []

// Cart Button Functionality - Show cart modal
const cartBtn = document.querySelector(".cart-btn")

cartBtn.addEventListener("click", () => {
  showCartModal()
})

function showCartModal() {
  // Remove existing modal if any
  const existingModal = document.querySelector(".cart-modal")
  if (existingModal) {
    existingModal.remove()
  }

  const modal = document.createElement("div")
  modal.className = "cart-modal"
  modal.innerHTML = `
    <div class="cart-modal-content">
      <div class="cart-header">
        <h3><i class="fas fa-shopping-cart"></i> Carrito de Compras</h3>
        <button class="close-modal"><i class="fas fa-times"></i></button>
      </div>
      <div class="cart-body">
        ${
          cartItems.length === 0
            ? '<p class="empty-cart">Tu carrito está vacío</p>'
            : cartItems
                .map(
                  (item) => `
            <div class="cart-item">
              <img src="${item.image}" alt="${item.name}">
              <div class="item-details">
                <h4>${item.name}</h4>
                <p class="item-price">${item.price}</p>
                <div class="quantity-controls">
                  <button class="qty-btn minus" data-id="${item.id}">-</button>
                  <span class="quantity">${item.quantity}</span>
                  <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
              </div>
              <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          `,
                )
                .join("")
        }
      </div>
      ${
        cartItems.length > 0
          ? `
        <div class="cart-footer">
          <div class="cart-total">
            <strong>Total: $${calculateCartTotal()}</strong>
          </div>
          <div class="cart-actions">
            <button class="btn btn-secondary clear-cart">Vaciar Carrito</button>
            <button class="btn btn-primary checkout">Proceder al Pago</button>
          </div>
        </div>
      `
          : ""
      }
    </div>
  `

  document.body.appendChild(modal)

  // Add modal styles
  const modalStyles = `
    .cart-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
      animation: fadeIn 0.3s ease;
    }
    .cart-modal-content {
      background: white;
      border-radius: 12px;
      max-width: 600px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }
    .cart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border-bottom: 1px solid #e5e7eb;
    }
    .cart-header h3 {
      margin: 0;
      color: #059669;
    }
    .close-modal {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: #6b7280;
    }
    .cart-body {
      padding: 20px;
    }
    .empty-cart {
      text-align: center;
      color: #6b7280;
      padding: 40px 20px;
    }
    .cart-item {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 15px 0;
      border-bottom: 1px solid #f3f4f6;
    }
    .cart-item img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 8px;
    }
    .item-details {
      flex: 1;
    }
    .item-details h4 {
      margin: 0 0 5px 0;
      font-size: 14px;
    }
    .item-price {
      color: #059669;
      font-weight: 600;
      margin: 0 0 10px 0;
    }
    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .qty-btn {
      width: 30px;
      height: 30px;
      border: 1px solid #d1d5db;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .qty-btn:hover {
      background: #f9fafb;
    }
    .quantity {
      font-weight: 600;
      min-width: 20px;
      text-align: center;
    }
    .remove-item {
      background: none;
      border: none;
      color: #ef4444;
      cursor: pointer;
      padding: 5px;
    }
    .cart-footer {
      padding: 20px;
      border-top: 1px solid #e5e7eb;
    }
    .cart-total {
      text-align: center;
      margin-bottom: 15px;
      font-size: 18px;
    }
    .cart-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `

  if (!document.querySelector("#cart-modal-styles")) {
    const styleSheet = document.createElement("style")
    styleSheet.id = "cart-modal-styles"
    styleSheet.textContent = modalStyles
    document.head.appendChild(styleSheet)
  }

  // Modal event listeners
  modal.querySelector(".close-modal").addEventListener("click", () => {
    modal.remove()
  })

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove()
    }
  })

  // Quantity controls
  modal.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const itemId = e.target.dataset.id
      const isPlus = e.target.classList.contains("plus")
      updateCartItemQuantity(itemId, isPlus)
      showCartModal() // Refresh modal
    })
  })

  // Remove item buttons
  modal.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const itemId = e.target.closest(".remove-item").dataset.id
      removeCartItem(itemId)
      showCartModal() // Refresh modal
    })
  })

  // Clear cart button
  const clearCartBtn = modal.querySelector(".clear-cart")
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cartItems = []
      cartCount = 0
      cartCountElement.textContent = cartCount
      showNotification("Carrito vaciado", "info")
      showCartModal() // Refresh modal
    })
  }

  // Checkout button
  const checkoutBtn = modal.querySelector(".checkout")
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      modal.remove()
      showCheckoutForm()
    })
  }
}

function calculateCartTotal() {
  return cartItems
    .reduce((total, item) => {
      const price = Number.parseFloat(item.price.replace("$", "").replace(".", ""))
      return total + price * item.quantity
    }, 0)
    .toLocaleString()
}

function updateCartItemQuantity(itemId, increase) {
  const item = cartItems.find((item) => item.id === itemId)
  if (item) {
    if (increase) {
      item.quantity++
      cartCount++
    } else if (item.quantity > 1) {
      item.quantity--
      cartCount--
    }
    cartCountElement.textContent = cartCount
  }
}

function removeCartItem(itemId) {
  const itemIndex = cartItems.findIndex((item) => item.id === itemId)
  if (itemIndex > -1) {
    cartCount -= cartItems[itemIndex].quantity
    cartItems.splice(itemIndex, 1)
    cartCountElement.textContent = cartCount
    showNotification("Producto eliminado del carrito", "info")
  }
}

// Newsletter Form
const newsletterForm = document.querySelector(".newsletter-form")
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault()
  const email = e.target.querySelector('input[type="email"]').value

  if (email) {
    showNotification("¡Gracias por suscribirte!", "success")
    e.target.reset()
  }
})

// Search Functionality
const searchInput = document.querySelector(".search-box input")
const searchButton = document.querySelector(".search-box button")

searchButton.addEventListener("click", () => {
  const query = searchInput.value.trim()
  if (query) {
    showNotification(`Buscando: ${query}`, "info")
    // Here you would implement actual search functionality
  }
})

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchButton.click()
  }
})

// Smooth Scrolling for Navigation Links
const navLinks = document.querySelectorAll('a[href^="#"]')
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const targetId = link.getAttribute("href")
    const targetSection = document.querySelector(targetId)

    if (targetSection) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = targetSection.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Scroll Animation for Elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Add fade-in class to elements and observe them
const animatedElements = document.querySelectorAll(".category-card, .product-card, .trust-item")
animatedElements.forEach((el) => {
  el.classList.add("fade-in")
  observer.observe(el)
})

// Header Scroll Effect
let lastScrollTop = 0
const header = document.querySelector(".header")

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  if (scrollTop > lastScrollTop && scrollTop > 100) {
    // Scrolling down
    header.style.transform = "translateY(-100%)"
  } else {
    // Scrolling up
    header.style.transform = "translateY(0)"
  }

  lastScrollTop = scrollTop
})

// Notification System
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Styles for notification
  Object.assign(notification.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "15px 20px",
    borderRadius: "8px",
    color: "white",
    fontWeight: "600",
    zIndex: "9999",
    transform: "translateX(100%)",
    transition: "transform 0.3s ease",
    maxWidth: "300px",
  })

  // Set background color based on type
  switch (type) {
    case "success":
      notification.style.backgroundColor = "#10b981"
      break
    case "error":
      notification.style.backgroundColor = "#ef4444"
      break
    case "warning":
      notification.style.backgroundColor = "#f59e0b"
      break
    default:
      notification.style.backgroundColor = "#3b82f6"
  }

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

// Product Rating Stars Interaction
const productCards = document.querySelectorAll(".product-card")
productCards.forEach((card) => {
  const stars = card.querySelectorAll(".stars i")
  stars.forEach((star, index) => {
    star.addEventListener("mouseenter", () => {
      stars.forEach((s, i) => {
        if (i <= index) {
          s.style.color = "#f59e0b"
        } else {
          s.style.color = "#d1d5db"
        }
      })
    })

    star.addEventListener("mouseleave", () => {
      // Reset to original rating
      stars.forEach((s) => {
        s.style.color = "#f59e0b"
      })
    })
  })
})

// Category Cards Hover Effect
const categoryCards = document.querySelectorAll(".category-card")
categoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const categoryName = card.querySelector("h3").textContent
    showNotification(`Navegando a categoría: ${categoryName}`, "info")
    // Here you would implement navigation to category page
  })
})

// Ejemplo de productos por categoría
const productsByCategory = {
    Motor: [
        { name: "Pistón Honda CB", price: "$39.990" },
        { name: "Válvula Yamaha FZ", price: "$19.990" },
        { name: "Anillos Suzuki GS", price: "$24.990" },
        { name: "Cilindro Bajaj Pulsar", price: "$89.990" },
        { name: "Biela Kawasaki Z", price: "$59.990" },
        { name: "Cigüeñal Honda XR", price: "$129.990" },
        { name: "Empaques Motor Yamaha", price: "$14.990" },
        { name: "Kit de Arrastre Suzuki", price: "$99.990" },
        { name: "Tapa de Válvulas Bajaj", price: "$29.990" },
        { name: "Tensor de Cadena Honda", price: "$22.990" },
        { name: "Camisa de Cilindro Yamaha", price: "$34.990" },
        { name: "Retenedor de Aceite Suzuki", price: "$9.990" },
        { name: "Balancines Kawasaki", price: "$44.990" },
        { name: "Kit de Empaques Bajaj", price: "$17.990" },
        { name: "Kit de Pistón Honda", price: "$49.990" },
        { name: "Kit de Válvulas Yamaha", price: "$39.990" },
        { name: "Kit de Biela Suzuki", price: "$69.990" },
        { name: "Kit de Cilindro Bajaj", price: "$109.990" },
        { name: "Kit de Cigüeñal Honda", price: "$139.990" },
        { name: "Kit de Balancines Yamaha", price: "$54.990" },
        { name: "Kit de Retenedores Suzuki", price: "$19.990" },
        { name: "Kit de Camisas Kawasaki", price: "$49.990" },
        { name: "Kit de Tensores Bajaj", price: "$27.990" },
        { name: "Kit de Tapa de Válvulas Honda", price: "$34.990" },
        { name: "Kit de Empaques Motor Yamaha", price: "$24.990" },
        { name: "Kit de Arrastre Suzuki GS", price: "$109.990" },
        { name: "Kit de Pistón Bajaj Pulsar", price: "$59.990" },
        { name: "Kit de Válvula Kawasaki Z", price: "$29.990" },
        { name: "Kit de Anillos Honda XR", price: "$19.990" },
        { name: "Kit de Cilindro Yamaha FZ", price: "$99.990" },
        { name: "Kit de Biela Suzuki GS", price: "$79.990" },
        { name: "Kit de Cigüeñal Bajaj Pulsar", price: "$149.990" },
        { name: "Kit de Balancines Honda CB", price: "$64.990" },
        { name: "Kit de Retenedores Yamaha FZ", price: "$29.990" },
        { name: "Kit de Camisas Suzuki GS", price: "$59.990" },
        { name: "Kit de Tensores Kawasaki Z", price: "$37.990" },
        { name: "Kit de Tapa de Válvulas Bajaj Pulsar", price: "$44.990" },
        { name: "Kit de Empaques Motor Suzuki GS", price: "$34.990" },
        { name: "Kit de Arrastre Honda XR", price: "$119.990" },
        { name: "Kit de Pistón Yamaha FZ", price: "$69.990" }
    ],
    Frenos: [
        { name: "Pastillas Brembo", price: "$45.990" },
        { name: "Disco de freno Suzuki", price: "$59.990" },
        { name: "Líquido de frenos Motul", price: "$19.990" },
        { name: "Caliper Honda CB", price: "$89.990" },
        { name: "Kit de frenos Yamaha", price: "$99.990" },
        { name: "Pastillas de freno Honda CB", price: "$45.990" },
        { name: "Disco de freno Yamaha FZ", price: "$54.990" },
        { name: "Líquido de frenos Castrol", price: "$17.990" },
        { name: "Caliper Suzuki GS", price: "$79.990" },
        { name: "Kit de frenos Bajaj", price: "$89.990" },
        { name: "Pastillas de freno Kawasaki Z", price: "$49.990" },
        { name: "Disco de freno Bajaj Pulsar", price: "$64.990" },
        { name: "Líquido de frenos Shell", price: "$15.990" },
        { name: "Caliper Yamaha FZ", price: "$69.990" },
        { name: "Kit de frenos Suzuki GS", price: "$109.990" },
        { name: "Pastillas de freno Bajaj Pulsar", price: "$39.990" },
        { name: "Disco de freno Honda XR", price: "$69.990" },
        { name: "Líquido de frenos Mobil", price: "$16.990" },
        { name: "Caliper Kawasaki Z", price: "$99.990" },
        { name: "Kit de frenos Honda XR", price: "$119.990" },
        { name: "Pastillas de freno Suzuki GS", price: "$44.990" },
        { name: "Disco de freno Kawasaki Z", price: "$74.990" },
        { name: "Líquido de frenos ELF", price: "$18.990" },
        { name: "Caliper Bajaj Pulsar", price: "$89.990" },
        { name: "Kit de frenos Kawasaki Z", price: "$129.990" },
        { name: "Pastillas de freno Honda XR", price: "$49.990" },
        { name: "Disco de freno Suzuki GS", price: "$79.990" },
        { name: "Líquido de frenos Repsol", price: "$14.990" },
        { name: "Caliper Honda XR", price: "$109.990" },
        { name: "Kit de frenos Suzuki GSX", price: "$139.990" },
        { name: "Pastillas de freno Yamaha FZ", price: "$54.990" },
        { name: "Disco de freno Bajaj Pulsar NS", price: "$84.990" },
        { name: "Líquido de frenos Total", price: "$13.990" },
        { name: "Caliper Suzuki GSX", price: "$119.990" },
        { name: "Kit de frenos Bajaj Pulsar NS", price: "$149.990" },
        { name: "Pastillas de freno Suzuki GSX", price: "$59.990" },
        { name: "Disco de freno Honda CB", price: "$89.990" },
        { name: "Líquido de frenos Valvoline", price: "$12.990" },
        { name: "Caliper Yamaha FZ", price: "$79.990" },
        { name: "Kit de frenos Honda CB", price: "$159.990" }
    ],
    Eléctrico: [
        { name: "Batería 12V 7Ah Gel", price: "$125.990" },
        { name: "Regulador de voltaje Honda", price: "$39.990" },
        { name: "Bobina de encendido Yamaha", price: "$29.990" },
        { name: "Relé de arranque Suzuki", price: "$19.990" },
        { name: "Estator Bajaj Pulsar", price: "$49.990" },
        { name: "Rectificador Kawasaki Z", price: "$59.990" },
        { name: "Fusible Honda CB", price: "$4.990" },
        { name: "Cables de bujía Yamaha", price: "$9.990" },
        { name: "Interruptor de freno Suzuki", price: "$7.990" },
        { name: "Batería 12V 9Ah AGM", price: "$139.990" },
        { name: "Regulador de voltaje Yamaha", price: "$44.990" },
        { name: "Bobina de encendido Suzuki", price: "$34.990" },
        { name: "Relé de arranque Bajaj Pulsar", price: "$24.990" },
        { name: "Estator Honda CB", price: "$54.990" },
        { name: "Rectificador Yamaha FZ", price: "$64.990" },
        { name: "Fusible Suzuki GS", price: "$5.990" },
        { name: "Cables de bujía Bajaj Pulsar", price: "$11.990" },
        { name: "Interruptor de freno Kawasaki Z", price: "$8.990" },
        { name: "Batería 12V 5Ah Gel", price: "$99.990" },
        { name: "Regulador de voltaje Suzuki", price: "$49.990" },
        { name: "Bobina de encendido Bajaj Pulsar", price: "$39.990" },
        { name: "Relé de arranque Honda CB", price: "$29.990" },
        { name: "Estator Suzuki GS", price: "$59.990" },
        { name: "Rectificador Bajaj Pulsar", price: "$69.990" },
        { name: "Fusible Kawasaki Z", price: "$6.990" },
        { name: "Cables de bujía Honda CB", price: "$12.990" },
        { name: "Interruptor de freno Yamaha FZ", price: "$9.990" },
        { name: "Batería 12V 4Ah AGM", price: "$89.990" },
        { name: "Regulador de voltaje Bajaj Pulsar", price: "$54.990" },
        { name: "Bobina de encendido Honda CB", price: "$44.990" },
        { name: "Relé de arranque Yamaha FZ", price: "$34.990" },
        { name: "Estator Kawasaki Z", price: "$69.990" },
        { name: "Rectificador Honda CB", price: "$74.990" },
        { name: "Fusible Bajaj Pulsar", price: "$7.990" },
        { name: "Cables de bujía Suzuki GS", price: "$13.990" },
        { name: "Interruptor de freno Bajaj Pulsar", price: "$10.990" },
        { name: "Batería 12V 6Ah Gel", price: "$109.990" },
        { name: "Regulador de voltaje Kawasaki Z", price: "$59.990" },
        { name: "Bobina de encendido Suzuki GS", price: "$49.990" },
        { name: "Relé de arranque Kawasaki Z", price: "$39.990" }
    ],
    Carrocería: [
        { name: "Carenado Honda CB", price: "$89.990" },
        { name: "Espejo retrovisor Yamaha", price: "$19.990" },
        { name: "Guardabarros Suzuki GS", price: "$29.990" },
        { name: "Parrilla Bajaj Pulsar", price: "$49.990" },
        { name: "Soporte de matrícula Kawasaki Z", price: "$24.990" },
        { name: "Carenado Yamaha FZ", price: "$99.990" },
        { name: "Espejo retrovisor Suzuki", price: "$21.990" },
        { name: "Guardabarros Bajaj Pulsar", price: "$34.990" },
        { name: "Parrilla Honda CB", price: "$54.990" },
        { name: "Soporte de matrícula Suzuki GS", price: "$27.990" },
        { name: "Carenado Suzuki GS", price: "$109.990" },
        { name: "Espejo retrovisor Bajaj Pulsar", price: "$23.990" },
        { name: "Guardabarros Honda CB", price: "$39.990" },
        { name: "Parrilla Yamaha FZ", price: "$59.990" },
        { name: "Soporte de matrícula Bajaj Pulsar", price: "$29.990" },
        { name: "Carenado Kawasaki Z", price: "$119.990" },
        { name: "Espejo retrovisor Honda CB", price: "$25.990" },
        { name: "Guardabarros Yamaha FZ", price: "$44.990" },
        { name: "Parrilla Suzuki GS", price: "$64.990" },
        { name: "Soporte de matrícula Honda CB", price: "$32.990" },
        { name: "Carenado Bajaj Pulsar", price: "$129.990" },
        { name: "Espejo retrovisor Kawasaki Z", price: "$27.990" },
        { name: "Guardabarros Kawasaki Z", price: "$49.990" },
        { name: "Parrilla Bajaj Pulsar NS", price: "$69.990" },
        { name: "Soporte de matrícula Yamaha FZ", price: "$34.990" },
        { name: "Carenado Suzuki GSX", price: "$139.990" },
        { name: "Espejo retrovisor Suzuki GSX", price: "$29.990" },
        { name: "Guardabarros Suzuki GSX", price: "$54.990" },
        { name: "Parrilla Suzuki GSX", price: "$74.990" },
        { name: "Soporte de matrícula Suzuki GSX", price: "$37.990" },
        { name: "Carenado Honda XR", price: "$149.990" },
        { name: "Espejo retrovisor Honda XR", price: "$31.990" },
        { name: "Guardabarros Honda XR", price: "$59.990" },
        { name: "Parrilla Honda XR", price: "$79.990" },
        { name: "Soporte de matrícula Honda XR", price: "$42.990" },
        { name: "Carenado Yamaha FZ-S", price: "$159.990" },
        { name: "Espejo retrovisor Yamaha FZ-S", price: "$33.990" },
        { name: "Guardabarros Yamaha FZ-S", price: "$64.990" },
        { name: "Parrilla Yamaha FZ-S", price: "$84.990" },
        { name: "Soporte de matrícula Yamaha FZ-S", price: "$47.990" }
    ],
    Lubricantes: [
        { name: "Aceite Motul 5100", price: "$39.990" },
        { name: "Filtro de aceite Honda", price: "$14.990" },
        { name: "Aditivo Liqui Moly", price: "$24.990" },
        { name: "Aceite Castrol Power1", price: "$34.990" },
        { name: "Filtro de aceite Yamaha", price: "$16.990" },
        { name: "Aditivo STP", price: "$19.990" },
        { name: "Aceite Shell Advance", price: "$29.990" },
        { name: "Filtro de aceite Suzuki", price: "$18.990" },
        { name: "Aditivo Bardahl", price: "$21.990" },
        { name: "Aceite Mobil Super", price: "$32.990" },
        { name: "Filtro de aceite Bajaj", price: "$15.990" },
        { name: "Aditivo Wynn's", price: "$22.990" },
        { name: "Aceite Repsol Moto", price: "$27.990" },
        { name: "Filtro de aceite Kawasaki", price: "$17.990" },
        { name: "Aditivo Valvoline", price: "$23.990" },
        { name: "Aceite ELF Moto", price: "$31.990" },
        { name: "Filtro de aceite Motul", price: "$19.990" },
        { name: "Aditivo Total", price: "$20.990" },
        { name: "Aceite Yamalube", price: "$28.990" },
        { name: "Filtro de aceite Castrol", price: "$16.990" },
        { name: "Aditivo Castrol", price: "$18.990" },
        { name: "Aceite Honda Genuine", price: "$33.990" },
        { name: "Filtro de aceite ELF", price: "$15.990" },
        { name: "Aditivo Honda", price: "$19.990" },
        { name: "Aceite Suzuki Genuine", price: "$30.990" },
        { name: "Filtro de aceite Repsol", price: "$17.990" },
        { name: "Aditivo Suzuki", price: "$21.990" },
        { name: "Aceite Bajaj Genuine", price: "$26.990" },
        { name: "Filtro de aceite Bardahl", price: "$18.990" },
        { name: "Aditivo Bajaj", price: "$20.990" },
        { name: "Aceite Kawasaki Genuine", price: "$35.990" },
        { name: "Filtro de aceite Valvoline", price: "$16.990" },
        { name: "Aditivo Kawasaki", price: "$22.990" },
        { name: "Aceite Wynn's Moto", price: "$29.990" },
        { name: "Filtro de aceite Total", price: "$15.990" },
        { name: "Aditivo Motul", price: "$19.990" },
        { name: "Aceite Liqui Moly Moto", price: "$36.990" },
        { name: "Filtro de aceite Yamalube", price: "$17.990" },
        { name: "Aditivo Yamalube", price: "$20.990" },
        { name: "Aceite STP Moto", price: "$25.990" }
    ],
    Herramientas: [
        { name: "Llave combinada 10mm", price: "$9.990" },
        { name: "Destornillador plano", price: "$7.990" },
        { name: "Equipo de herramientas Honda", price: "$39.990" },
        { name: "Llave ajustable 8''", price: "$14.990" },
        { name: "Destornillador estrella", price: "$8.990" },
        { name: "Equipo de herramientas Yamaha", price: "$44.990" },
        { name: "Llave combinada 12mm", price: "$10.990" },
        { name: "Destornillador de precisión", price: "$6.990" },
        { name: "Equipo de herramientas Suzuki", price: "$49.990" },
        { name: "Llave combinada 14mm", price: "$11.990" },
        { name: "Destornillador eléctrico", price: "$19.990" },
        { name: "Equipo de herramientas Bajaj", price: "$54.990" },
        { name: "Llave combinada 17mm", price: "$12.990" },
        { name: "Destornillador magnético", price: "$9.990" },
        { name: "Equipo de herramientas Kawasaki", price: "$59.990" },
        { name: "Llave combinada 19mm", price: "$13.990" },
        { name: "Destornillador corto", price: "$7.990" },
        { name: "Equipo de herramientas Honda XR", price: "$64.990" },
        { name: "Llave combinada 22mm", price: "$14.990" },
        { name: "Destornillador largo", price: "$8.990" },
        { name: "Equipo de herramientas Yamaha FZ", price: "$69.990" },
        { name: "Llave combinada 24mm", price: "$15.990" },
        { name: "Destornillador de impacto", price: "$19.990" },
        { name: "Equipo de herramientas Suzuki GS", price: "$74.990" },
        { name: "Llave combinada 27mm", price: "$16.990" },
        { name: "Destornillador hexagonal", price: "$9.990" },
        { name: "Equipo de herramientas Bajaj Pulsar", price: "$79.990" },
        { name: "Llave combinada 30mm", price: "$17.990" },
        { name: "Destornillador torx", price: "$8.990" },
        { name: "Equipo de herramientas Kawasaki Z", price: "$84.990" },
        { name: "Llave combinada 32mm", price: "$18.990" },
        { name: "Destornillador cruz", price: "$9.990" },
        { name: "Equipo de herramientas Honda CB", price: "$89.990" },
        { name: "Llave combinada 36mm", price: "$19.990" },
        { name: "Destornillador punta plana", price: "$7.990" },
        { name: "Equipo de herramientas Yamaha FZ-S", price: "$94.990" },
        { name: "Llave combinada 40mm", price: "$20.990" },
        { name: "Destornillador punta estrella", price: "$8.990" },
        { name: "Equipo de herramientas Suzuki GSX", price: "$99.990" },
        { name: "Llave combinada 42mm", price: "$21.990" }
    ]
};

document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        showCategoryModal(category);
    });
});

function showCategoryModal(category) {
    const modal = document.getElementById('categoryModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalProducts = document.getElementById('modalProducts');
    modalTitle.textContent = `Artículos de ${category}`;
    modalProducts.innerHTML = productsByCategory[category]
        ? productsByCategory[category].map(p => `<div><strong>${p.name}</strong> - ${p.price}</div>`).join('')
        : '<p>No hay productos disponibles.</p>';
    modal.style.display = 'block';
}

// Cerrar modal
document.querySelector('.modal .close').onclick = function() {
    document.getElementById('categoryModal').style.display = 'none';
};

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('categoryModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

// Hero Buttons Functionality
const heroButtons = document.querySelectorAll(".hero-buttons .btn")
heroButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()
    if (button.textContent.includes("Ver Productos")) {
      // Scroll to products section
      document.querySelector("#productos").scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      showNotification("Navegando a productos destacados", "info")
    } else if (button.textContent.includes("Catálogo PDF")) {
      // Simulate PDF download
      showNotification("Descargando catálogo PDF...", "success")
      setTimeout(() => {
        showNotification("Catálogo descargado exitosamente", "success")
      }, 2000)
    }
  })
})

// Checkout Form
function showCheckoutForm() {
  const modal = document.createElement("div")
  modal.className = "checkout-modal"
  modal.innerHTML = `
    <div class="checkout-modal-content">
      <div class="checkout-header">
        <h3><i class="fas fa-credit-card"></i> Finalizar Compra</h3>
        <button class="close-modal"><i class="fas fa-times"></i></button>
      </div>
      <form class="checkout-form">
        <div class="form-section">
          <h4>Información Personal</h4>
          <div class="form-row">
            <input type="text" placeholder="Nombre completo" required>
            <input type="email" placeholder="Correo electrónico" required>
          </div>
          <div class="form-row">
            <input type="tel" placeholder="Teléfono" required>
            <input type="text" placeholder="Documento de identidad" required>
          </div>
        </div>
        
        <div class="form-section">
          <h4>Dirección de Entrega</h4>
          <input type="text" placeholder="Dirección completa" required>
          <div class="form-row">
            <input type="text" placeholder="Ciudad" required>
            <input type="text" placeholder="Código postal" required>
          </div>
        </div>
        
        <div class="form-section">
          <h4>Método de Pago</h4>
          <div class="payment-methods">
            <label class="payment-option">
              <input type="radio" name="payment" value="card" checked>
              <span><i class="fas fa-credit-card"></i> Tarjeta de Crédito/Débito</span>
            </label>
            <label class="payment-option">
              <input type="radio" name="payment" value="pse">
              <span><i class="fas fa-university"></i> PSE</span>
            </label>
            <label class="payment-option">
              <input type="radio" name="payment" value="cash">
              <span><i class="fas fa-money-bill"></i> Pago Contraentrega</span>
            </label>
          </div>
        </div>
        
        <div class="checkout-summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>$${calculateCartTotal()}</span>
          </div>
          <div class="summary-row">
            <span>Envío:</span>
            <span>$15.000</span>
          </div>
          <div class="summary-row total">
            <span>Total:</span>
            <span>$${(Number.parseFloat(calculateCartTotal().replace(".", "")) + 15000).toLocaleString()}</span>
          </div>
        </div>
        
        <button type="submit" class="btn btn-primary btn-large">
          <i class="fas fa-lock"></i> Confirmar Pedido
        </button>
      </form>
    </div>
  `

  document.body.appendChild(modal)

  // Add checkout styles
  const checkoutStyles = `
    .checkout-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
      animation: fadeIn 0.3s ease;
      overflow-y: auto;
      padding: 20px;
    }
    .checkout-modal-content {
      background: white;
      border-radius: 12px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }
    .checkout-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
      border-bottom: 1px solid #e5e7eb;
    }
    .checkout-form {
      padding: 20px;
    }
    .form-section {
      margin-bottom: 25px;
    }
    .form-section h4 {
      margin: 0 0 15px 0;
      color: #374151;
      font-size: 16px;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 15px;
    }
    .checkout-form input {
      width: 100%;
      padding: 12px;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 14px;
    }
    .checkout-form input:focus {
      outline: none;
      border-color: #059669;
      box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
    }
    .payment-methods {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .payment-option {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .payment-option:hover {
      border-color: #059669;
      background: #f0fdf4;
    }
    .payment-option input[type="radio"] {
      width: auto;
    }
    .checkout-summary {
      background: #f9fafb;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
    }
    .summary-row.total {
      font-weight: 700;
      font-size: 18px;
      color: #059669;
      border-top: 1px solid #d1d5db;
      padding-top: 10px;
      margin-top: 15px;
    }
    .btn-large {
      width: 100%;
      padding: 15px;
      font-size: 16px;
      font-weight: 600;
    }
    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `

  if (!document.querySelector("#checkout-modal-styles")) {
    const styleSheet = document.createElement("style")
    styleSheet.id = "checkout-modal-styles"
    styleSheet.textContent = checkoutStyles
    document.head.appendChild(styleSheet)
  }

  // Modal event listeners
  modal.querySelector(".close-modal").addEventListener("click", () => {
    modal.remove()
  })

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove()
    }
  })

  // Form submission
  modal.querySelector(".checkout-form").addEventListener("submit", (e) => {
    e.preventDefault()
    modal.remove()

    // Simulate order processing
    showNotification("Procesando pedido...", "info")

    setTimeout(() => {
      showNotification("¡Pedido confirmado! Recibirás un email de confirmación.", "success")
      // Clear cart
      cartItems = []
      cartCount = 0
      cartCountElement.textContent = cartCount
    }, 2000)
  })
}

// Social Media Links Functionality
const socialLinks = document.querySelectorAll(".social-links a")
socialLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const platform = link.querySelector("i").classList[1].split("-")[1]
    showNotification(`Abriendo ${platform.charAt(0).toUpperCase() + platform.slice(1)}...`, "info")
    // In a real app, you would open the actual social media links
  })
})

// Footer Links Functionality
const footerLinks = document.querySelectorAll(".footer a")
footerLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    if (link.getAttribute("href") === "#") {
      e.preventDefault()
      const linkText = link.textContent
      showNotification(`Navegando a: ${linkText}`, "info")
    }
  })
})

// Contact Info Click Functionality
const contactInfo = document.querySelectorAll(".contact-info p")
contactInfo.forEach((info) => {
  info.addEventListener("click", () => {
    const text = info.textContent
    if (text.includes("+57")) {
      showNotification("Copiado al portapapeles: " + text, "success")
      navigator.clipboard.writeText(text.replace(/[^\d+]/g, ""))
    } else if (text.includes("@")) {
      showNotification("Abriendo cliente de correo...", "info")
      window.location.href = "mailto:info@motopartes.com"
    } else if (text.includes("Bogotá")) {
      showNotification("Abriendo ubicación en Google Maps...", "info")
    }
  })

  info.style.cursor = "pointer"
  info.style.transition = "color 0.2s"
  info.addEventListener("mouseenter", () => {
    info.style.color = "#059669"
  })
  info.addEventListener("mouseleave", () => {
    info.style.color = ""
  })
})

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  // Add loading animation
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  }, 100)

  // Initialize cart count
  cartCountElement.textContent = cartCount

  console.log("MotoPartes website loaded successfully!")
})

// Modal styles
const modalStyles = `
.modal {
    display: none;
    position: fixed;
    z-index: 9999;
    left: 0; top: 0;
    width: 100%; height: 100%;
    overflow: auto;
    background: rgba(0,0,0,0.6);
}

.modal-content {
    background: #fff;
    margin: 10% auto;
    padding: 30px;
    border-radius: 8px;
    max-width: 400px;
    position: relative;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
}

.close {
    position: absolute;
    top: 10px; right: 20px;
    font-size: 2rem;
    color: #333;
    cursor: pointer;
}
`

if (!document.querySelector("#modal-styles")) {
  const styleSheet = document.createElement("style")
  styleSheet.id = "modal-styles"
  styleSheet.textContent = modalStyles
  document.head.appendChild(styleSheet)
}
