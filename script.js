// Global Variables
let currentUser = null
let chatbotOpen = false
let currentEventId = null

// Sample Events Data
const eventsData = [
  {
    id: 1,
    title: "AI & Machine Learning Workshop",
    date: "2024-12-15",
    time: "10:00 AM",
    location: "CS Lab 101",
    attendees: 45,
    maxAttendees: 50,
    price: "FREE",
    category: "Workshop",
    description: "Learn the fundamentals of AI and ML with hands-on projects and real-world applications.",
    instructor: "Dr. Sarah Johnson",
  },
  {
    id: 2,
    title: "Hackathon 2024",
    date: "2024-12-20",
    time: "9:00 AM",
    location: "Main Auditorium",
    attendees: 120,
    maxAttendees: 150,
    price: "$25",
    category: "Competition",
    description: "48-hour coding competition with amazing prizes and networking opportunities.",
    prizes: "$5000 in total prizes",
  },
  {
    id: 3,
    title: "Tech Talk: Future of Web Development",
    date: "2024-12-18",
    time: "2:00 PM",
    location: "Conference Room A",
    attendees: 30,
    maxAttendees: 40,
    price: "FREE",
    category: "Seminar",
    description: "Industry experts discuss the latest trends and technologies in web development.",
    speaker: "John Smith, Senior Developer at Google",
  },
  {
    id: 4,
    title: "Cultural Night 2024",
    date: "2024-12-22",
    time: "6:00 PM",
    location: "University Grounds",
    attendees: 200,
    maxAttendees: 300,
    price: "$15",
    category: "Cultural",
    description: "An evening of music, dance, and cultural performances by students from various departments.",
    highlights: "Live performances, food stalls, and cultural exhibitions",
  },
]

// Chatbot Responses
const chatbotResponses = {
  greetings: [
    "Hello! How can I help you with CEC events today?",
    "Hi there! I'm here to assist you with event information and registration.",
    "Welcome! What would you like to know about our upcoming events?",
  ],
  events: [
    "We have several exciting events coming up! Would you like to see the full list or are you looking for something specific?",
    "Our upcoming events include workshops, hackathons, tech talks, and cultural events. Which type interests you most?",
    "You can view all our events by clicking 'View Events' or I can help you find specific events. What are you looking for?",
  ],
  registration: [
    "To register for an event, simply click the 'Register' button on any event card. I'll guide you through the process!",
    "Registration is easy! Just select the event you're interested in and fill out the registration form.",
    "You can register for events directly through our portal. Would you like me to help you find a specific event?",
  ],
  help: [
    "I can help you with event information, registration, schedules, and general questions about CEC activities.",
    "Feel free to ask me about upcoming events, how to register, event details, or anything else related to CEC!",
    "I'm here to assist with all your CEC event needs. What specific information are you looking for?",
  ],
  default: [
    "I'm not sure I understand. Could you please rephrase your question?",
    "That's an interesting question! Could you be more specific so I can help you better?",
    "I'd love to help! Could you tell me more about what you're looking for?",
  ],
}

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  loadEvents()
  initializeChatbot()
  checkUserSession()
})

// Event Management Functions
function loadEvents() {
  const eventsGrid = document.getElementById("eventsGrid")
  eventsGrid.innerHTML = ""

  eventsData.forEach((event) => {
    const eventCard = createEventCard(event)
    eventsGrid.appendChild(eventCard)
  })
}

function createEventCard(event) {
  const card = document.createElement("div")
  card.className = "event-card"
  card.innerHTML = `
        <div class="event-badge ${event.price === "FREE" ? "free" : ""}">${event.price}</div>
        <h3 class="event-title">${event.title}</h3>
        <div class="event-details">
            <div class="event-detail">
                <i class="fas fa-calendar"></i>
                <span>${formatDate(event.date)}</span>
            </div>
            <div class="event-detail">
                <i class="fas fa-clock"></i>
                <span>${event.time}</span>
            </div>
            <div class="event-detail">
                <i class="fas fa-map-marker-alt"></i>
                <span>${event.location}</span>
            </div>
            <div class="event-detail">
                <i class="fas fa-users"></i>
                <span>${event.attendees}/${event.maxAttendees} registered</span>
            </div>
        </div>
        <p class="event-description">${event.description}</p>
        <div class="event-actions">
            <button class="btn-primary" onclick="registerForEvent(${event.id})">Register</button>
            <button class="btn-secondary" onclick="viewEventDetails(${event.id})">View Details</button>
        </div>
    `
  return card
}

function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" }
  return new Date(dateString).toLocaleDateString("en-US", options)
}

function registerForEvent(eventId) {
  currentEventId = eventId
  const event = eventsData.find((e) => e.id === eventId)

  if (event.attendees >= event.maxAttendees) {
    showToast("Sorry, this event is fully booked!", "error")
    return
  }

  document.getElementById("eventModalTitle").textContent = `Register for ${event.title}`
  document.getElementById("eventModalContent").innerHTML = `
        <div class="event-details">
            <p><strong>Date:</strong> ${formatDate(event.date)}</p>
            <p><strong>Time:</strong> ${event.time}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <p><strong>Price:</strong> ${event.price}</p>
            <p><strong>Available Spots:</strong> ${event.maxAttendees - event.attendees}</p>
        </div>
    `

  showModal("eventModal")
}

function viewEventDetails(eventId) {
  const event = eventsData.find((e) => e.id === eventId)

  let detailsHTML = `
        <h3>${event.title}</h3>
        <div class="event-details">
            <p><strong>Date:</strong> ${formatDate(event.date)}</p>
            <p><strong>Time:</strong> ${event.time}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <p><strong>Category:</strong> ${event.category}</p>
            <p><strong>Price:</strong> ${event.price}</p>
            <p><strong>Registered:</strong> ${event.attendees}/${event.maxAttendees}</p>
        </div>
        <p><strong>Description:</strong> ${event.description}</p>
    `

  if (event.instructor) {
    detailsHTML += `<p><strong>Instructor:</strong> ${event.instructor}</p>`
  }
  if (event.speaker) {
    detailsHTML += `<p><strong>Speaker:</strong> ${event.speaker}</p>`
  }
  if (event.prizes) {
    detailsHTML += `<p><strong>Prizes:</strong> ${event.prizes}</p>`
  }
  if (event.highlights) {
    detailsHTML += `<p><strong>Highlights:</strong> ${event.highlights}</p>`
  }

  document.getElementById("eventModalTitle").textContent = "Event Details"
  document.getElementById("eventModalContent").innerHTML = detailsHTML

  // Hide the registration form for details view
  const form = document.querySelector("#eventModal form")
  form.style.display = "none"

  showModal("eventModal")
}

function handleEventRegistration(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const registrationData = {
    eventId: currentEventId,
    name: formData.get("name") || event.target.querySelector('input[placeholder="Full Name"]').value,
    email: formData.get("email") || event.target.querySelector('input[placeholder="Email"]').value,
    phone: formData.get("phone") || event.target.querySelector('input[placeholder="Phone Number"]').value,
    department: formData.get("department") || event.target.querySelector("select").value,
  }

  // Simulate registration process
  setTimeout(() => {
    // Update event attendees count
    const eventIndex = eventsData.findIndex((e) => e.id === currentEventId)
    if (eventIndex !== -1) {
      eventsData[eventIndex].attendees++
      loadEvents() // Refresh events display
    }

    showToast("Registration successful! You will receive a confirmation email shortly.", "success")
    closeModal("eventModal")

    // Reset form
    event.target.reset()
  }, 1000)
}

// Authentication Functions
function showLogin() {
  closeModal("signupModal")
  showModal("loginModal")
}

function showSignup() {
  closeModal("loginModal")
  showModal("signupModal")
}

function handleLogin(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const email = formData.get("email") || event.target.querySelector('input[type="email"]').value
  const password = formData.get("password") || event.target.querySelector('input[type="password"]').value

  // Check for admin credentials
  if (email === "event@gmail.com" && password === "1234") {
    // Admin login
    setTimeout(() => {
      currentUser = {
        email: email,
        name: "Admin",
        isAdmin: true,
      }

      localStorage.setItem("cecUser", JSON.stringify(currentUser))
      updateUIForLoggedInUser()
      showToast("Welcome back, Admin! You now have access to the dashboard.", "success")
      closeModal("loginModal")

      // Show admin dashboard after successful login
      setTimeout(() => {
        showAdminDashboard()
      }, 1000)

      // Reset form
      event.target.reset()
    }, 1000)
  } else {
    // Regular user login
    setTimeout(() => {
      currentUser = {
        email: email,
        name: email.split("@")[0],
        isAdmin: false,
      }

      localStorage.setItem("cecUser", JSON.stringify(currentUser))
      updateUIForLoggedInUser()
      showToast(`Welcome back, ${currentUser.name}!`, "success")
      closeModal("loginModal")

      // Reset form
      event.target.reset()
    }, 1000)
  }
}

function handleSignup(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const name = formData.get("name") || event.target.querySelector('input[placeholder="Full Name"]').value
  const email = formData.get("email") || event.target.querySelector('input[type="email"]').value
  const password = formData.get("password") || event.target.querySelector('input[type="password"]').value
  const confirmPassword =
    formData.get("confirmPassword") || event.target.querySelector('input[placeholder="Confirm Password"]').value

  if (password !== confirmPassword) {
    showToast("Passwords do not match!", "error")
    return
  }

  // Simulate signup process
  setTimeout(() => {
    currentUser = {
      email: email,
      name: name,
    }

    localStorage.setItem("cecUser", JSON.stringify(currentUser))
    updateUIForLoggedInUser()
    showToast(`Welcome to CEC, ${currentUser.name}!`, "success")
    closeModal("signupModal")

    // Reset form
    event.target.reset()
  }, 1000)
}

function logout() {
  currentUser = null
  localStorage.removeItem("cecUser")
  updateUIForLoggedOutUser()
  showToast("You have been logged out successfully.", "success")
}

function checkUserSession() {
  const savedUser = localStorage.getItem("cecUser")
  if (savedUser) {
    currentUser = JSON.parse(savedUser)
    updateUIForLoggedInUser()
  } else {
    updateUIForLoggedOutUser()
  }
}

function updateUIForLoggedInUser() {
  const nav = document.querySelector(".nav")

  if (currentUser.isAdmin) {
    nav.innerHTML = `
      <button class="btn-admin-dashboard" onclick="showAdminDashboard()">Admin Dashboard</button>
      <button class="btn-logout" onclick="logout()">Logout</button>
    `
    setTimeout(() => {
      const adminBtn = document.querySelector(".btn-admin-dashboard")
      if (adminBtn) {
        adminBtn.addEventListener("click", (e) => {
          e.preventDefault()
          console.log("[v0] Admin dashboard button clicked via event listener")
          showAdminDashboard()
        })
      }
    }, 100)
  } else {
    nav.innerHTML = `
      <span class="user-welcome">Welcome, ${currentUser.name}</span>
      <button class="btn-logout" onclick="logout()">Logout</button>
    `
  }
}

function updateUIForLoggedOutUser() {
  const nav = document.querySelector(".nav")
  nav.innerHTML = `
    <button class="btn-login" onclick="showLogin()">Login</button>
    <button class="btn-signup" onclick="showSignup()">Sign Up</button>
  `
}

// Chatbot Functions
function initializeChatbot() {
  const chatbotMessages = document.getElementById("chatbotMessages")
  chatbotMessages.innerHTML = `
        <div class="message bot-message">
            <p>Hello! I'm here to help you with event information and registration. How can I assist you today?</p>
        </div>
    `
}

function toggleChatbot() {
  const chatbotWindow = document.getElementById("chatbotWindow")
  chatbotOpen = !chatbotOpen

  if (chatbotOpen) {
    chatbotWindow.style.display = "flex"
    document.getElementById("chatbotInput").focus()
  } else {
    chatbotWindow.style.display = "none"
  }
}

function handleChatbotKeypress(event) {
  if (event.key === "Enter") {
    sendChatbotMessage()
  }
}

function sendChatbotMessage() {
  const input = document.getElementById("chatbotInput")
  const message = input.value.trim()

  if (!message) return

  // Add user message
  addChatbotMessage(message, "user")
  input.value = ""

  // Generate bot response
  setTimeout(() => {
    const response = generateChatbotResponse(message)
    addChatbotMessage(response, "bot")
  }, 1000)
}

function addChatbotMessage(message, sender) {
  const messagesContainer = document.getElementById("chatbotMessages")
  const messageDiv = document.createElement("div")
  messageDiv.className = `message ${sender}-message`
  messageDiv.innerHTML = `<p>${message}</p>`

  messagesContainer.appendChild(messageDiv)
  messagesContainer.scrollTop = messagesContainer.scrollHeight
}

function generateChatbotResponse(userMessage) {
  const message = userMessage.toLowerCase()

  // Check for greetings
  if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
    return getRandomResponse(chatbotResponses.greetings)
  }

  // Check for event-related queries
  if (message.includes("event") || message.includes("workshop") || message.includes("hackathon")) {
    return getRandomResponse(chatbotResponses.events)
  }

  // Check for registration queries
  if (message.includes("register") || message.includes("sign up") || message.includes("join")) {
    return getRandomResponse(chatbotResponses.registration)
  }

  // Check for help queries
  if (message.includes("help") || message.includes("assist") || message.includes("support")) {
    return getRandomResponse(chatbotResponses.help)
  }

  // Check for specific event information
  if (message.includes("ai") || message.includes("machine learning")) {
    return "Our AI & Machine Learning Workshop is on December 15th at 10:00 AM in CS Lab 101. It's free and covers fundamentals with hands-on projects!"
  }

  if (message.includes("hackathon")) {
    return "Hackathon 2024 is happening on December 20th starting at 9:00 AM in the Main Auditorium. It's a 48-hour competition with $5000 in prizes!"
  }

  if (message.includes("cultural") || message.includes("night")) {
    return "Cultural Night 2024 is on December 22nd at 6:00 PM at the University Grounds. Tickets are $15 and include live performances and food!"
  }

  // Check for date/time queries
  if (message.includes("when") || message.includes("date") || message.includes("time")) {
    return "We have events throughout December! Check out our events section for specific dates and times, or ask me about a particular event."
  }

  // Check for location queries
  if (message.includes("where") || message.includes("location")) {
    return "Our events are held at various locations including CS Lab 101, Main Auditorium, Conference Room A, and University Grounds. Which event are you interested in?"
  }

  // Check for pricing queries
  if (message.includes("price") || message.includes("cost") || message.includes("free")) {
    return "We have both free and paid events! Many workshops and tech talks are free, while competitions and cultural events may have a small fee. Check individual event details for pricing."
  }

  // Default response
  return getRandomResponse(chatbotResponses.default)
}

function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)]
}

// Utility Functions
function showModal(modalId) {
  document.getElementById(modalId).style.display = "block"

  // Show the form again if it was hidden
  const form = document.querySelector(`#${modalId} form`)
  if (form) {
    form.style.display = "flex"
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none"
}

function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toastContainer")
  const toast = document.createElement("div")
  toast.className = `toast ${type}`
  toast.textContent = message

  toastContainer.appendChild(toast)

  // Remove toast after 5 seconds
  setTimeout(() => {
    toast.remove()
  }, 5000)
}

function scrollToEvents() {
  document.getElementById("events").scrollIntoView({
    behavior: "smooth",
  })
}

function showAdminDashboard() {
  console.log("[v0] showAdminDashboard called")
  console.log("[v0] currentUser:", currentUser)

  if (!currentUser || !currentUser.isAdmin) {
    console.log("[v0] Access denied - not admin")
    showToast("Access denied. Admin privileges required.", "error")
    return
  }

  console.log("[v0] Opening admin modal")
  const adminModal = document.getElementById("adminModal")
  if (adminModal) {
    console.log("[v0] Admin modal found, displaying...")
    adminModal.style.display = "block"
  } else {
    console.log("[v0] Admin modal not found!")
    showToast("Admin dashboard not available.", "error")
  }
}

function handleCreateEvent(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const eventName = event.target.querySelector('input[placeholder*="Coding Hackathon"]').value
  const department = event.target.querySelector("select").value
  const date = event.target.querySelector('input[type="date"]').value
  const time = event.target.querySelector('input[type="time"]').value
  const price = event.target.querySelector('input[placeholder*="0 for FREE"]').value
  const location = event.target.querySelector('input[placeholder*="Main Auditorium"]').value
  const description = event.target.querySelector("textarea").value

  // Create new event object
  const newEvent = {
    id: eventsData.length + 1,
    title: eventName,
    date: date,
    time: formatTime(time),
    location: location,
    attendees: 0,
    maxAttendees: 100, // Default max attendees
    price: price === "0" || price.toLowerCase() === "free" ? "FREE" : `₹${price}`,
    category: "Workshop", // Default category
    description: description,
    department: department,
  }

  // Add to events data
  eventsData.push(newEvent)

  // Reload events display
  loadEvents()

  // Show success message and close modal
  showToast("Event created successfully!", "success")
  closeModal("adminModal")

  // Reset form
  event.target.reset()
}

function formatTime(timeString) {
  const [hours, minutes] = timeString.split(":")
  const hour = Number.parseInt(hours)
  const ampm = hour >= 12 ? "PM" : "AM"
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

// Close modals when clicking outside
window.onclick = (event) => {
  const modals = document.querySelectorAll(".modal")
  modals.forEach((modal) => {
    if (event.target === modal) {
      modal.style.display = "none"
    }
  })
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      })
    }
  })
})

// Add scroll animations
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallax = document.querySelector(".hero")
  const speed = scrolled * 0.5

  if (parallax) {
    parallax.style.transform = `translateY(${speed}px)`
  }
})
