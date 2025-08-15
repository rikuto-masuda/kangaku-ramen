// Announcement management system
class AnnouncementManager {
  constructor() {
    this.init()
  }

  init() {
    this.loadAnnouncement()
    this.bindEvents()
  }

  bindEvents() {
    const adminToggle = document.getElementById("admin-toggle")
    const saveButton = document.getElementById("save-announcement")
    const cancelButton = document.getElementById("cancel-edit")
    const adminPanel = document.getElementById("admin-panel")

    adminToggle.addEventListener("click", (e) => {
      e.preventDefault()
      this.toggleAdminPanel()
    })

    saveButton.addEventListener("click", () => {
      this.saveAnnouncement()
    })

    cancelButton.addEventListener("click", () => {
      this.cancelEdit()
    })

    // Mobile menu toggle
    const menuToggle = document.querySelector(".menu-toggle")
    const nav = document.querySelector(".nav")

    menuToggle.addEventListener("click", () => {
      nav.style.display = nav.style.display === "block" ? "none" : "block"
    })

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute("href"))
        if (target) {
          const headerHeight = document.querySelector(".header").offsetHeight
          const targetPosition = target.offsetTop - headerHeight

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          })
        }
      })
    })
  }

  loadAnnouncement() {
    const savedAnnouncement = localStorage.getItem("ramen-announcement")
    const announcementContent = document.getElementById("announcement-content")

    if (savedAnnouncement) {
      announcementContent.innerHTML = `<p>${this.escapeHtml(savedAnnouncement)}</p>`
    }
  }

  toggleAdminPanel() {
    const adminPanel = document.getElementById("admin-panel")
    const input = document.getElementById("announcement-input")
    const currentContent = document.getElementById("announcement-content").textContent.trim()

    if (adminPanel.classList.contains("hidden")) {
      adminPanel.classList.remove("hidden")
      input.value = currentContent
      input.focus()
    } else {
      adminPanel.classList.add("hidden")
    }
  }

  saveAnnouncement() {
    const input = document.getElementById("announcement-input")
    const content = input.value.trim()

    if (content === "") {
      alert("お知らせ内容を入力してください。")
      return
    }

    if (content.length > 200) {
      alert("お知らせは200文字以内で入力してください。")
      return
    }

    // Save to localStorage
    localStorage.setItem("ramen-announcement", content)

    // Update display
    const announcementContent = document.getElementById("announcement-content")
    announcementContent.innerHTML = `<p>${this.escapeHtml(content)}</p>`

    // Hide admin panel
    document.getElementById("admin-panel").classList.add("hidden")

    // Show success message
    this.showMessage("お知らせを更新しました！", "success")
  }

  cancelEdit() {
    const adminPanel = document.getElementById("admin-panel")
    const input = document.getElementById("announcement-input")

    adminPanel.classList.add("hidden")
    input.value = ""
  }

  escapeHtml(text) {
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
  }

  showMessage(message, type = "info") {
    // Create message element
    const messageEl = document.createElement("div")
    messageEl.className = `message message-${type}`
    messageEl.textContent = message
    messageEl.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === "success" ? "#4caf50" : "#2196f3"};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideIn 0.3s ease;
        `

    // Add animation styles
    const style = document.createElement("style")
    style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `
    document.head.appendChild(style)

    document.body.appendChild(messageEl)

    // Remove message after 3 seconds
    setTimeout(() => {
      messageEl.remove()
      style.remove()
    }, 3000)
  }
}

// Scroll animations
class ScrollAnimations {
  constructor() {
    this.init()
  }

  init() {
    this.observeElements()
  }

  observeElements() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    // Observe elements for animation
    document.querySelectorAll(".strength-item, .menu-item, .kodawari-item, .info-item").forEach((el) => {
      el.style.opacity = "0"
      el.style.transform = "translateY(30px)"
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
      observer.observe(el)
    })
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new AnnouncementManager()
  new ScrollAnimations()

  // Add loading animation
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  }, 100)
})

// Handle window resize for responsive navigation
window.addEventListener("resize", () => {
  const nav = document.querySelector(".nav")
  if (window.innerWidth > 768) {
    nav.style.display = "flex"
  } else {
    nav.style.display = "none"
  }
})
