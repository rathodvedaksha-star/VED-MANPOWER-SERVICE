
// ========================================
// VED MANPOWER SERVICE - WEBSITE SETTINGS
// ========================================

// Add your WhatsApp number here.
// Use country code 91 followed by your 10-digit number.
// Example format: 919876543210
// Do not include + or spaces.

const WHATSAPP_NUMBER = "917259988360"; // Replace with your WhatsApp number

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  menuToggle.textContent = navMenu.classList.contains("active")
    ? "✕"
    : "☰";
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// ========================================
// SET CURRENT YEAR
// ========================================

document.getElementById("year").textContent =
  new Date().getFullYear();

// ========================================
// PREVENT PAST WORK DATES
// ========================================

const workDate = document.getElementById("workDate");

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

workDate.min = localToday;

// ========================================
// BOOKING FORM - WHATSAPP
// ========================================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const service = document.getElementById("serviceType").value;
  const workers = document.getElementById("workerCount").value;
  const date = document.getElementById("workDate").value;
  const location = document.getElementById("workLocation").value.trim();
  const hours = document.getElementById("workHours").value.trim();
  const details = document.getElementById("extraDetails").value.trim();

  if (!name || !phone || !service || !workers || !date || !location) {
    alert("Please fill in all required fields.");
    return;
  }

  if (!/^[0-9+\s-]{10,15}$/.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  if (Number(workers) < 1) {
    alert("Please enter a valid number of workers.");
    return;
  }

  if (!WHATSAPP_NUMBER || !/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert(
      "The WhatsApp number has not been added yet. Please contact us by email at rathodvedaksha@gmail.com."
    );
    return;
  }

  const message = `
Hello Ved Manpower Service,

I would like to enquire about manpower.

Name: ${name}
Phone: ${phone}
Service Required: ${service}
Number of Workers: ${workers}
Work Date: ${date}
Work Location: ${location}
Working Hours: ${hours || "Not specified"}

Additional Details:
${details || "None"}

Please contact me to discuss availability and charges.

Thank you.
  `;

  const whatsappURL =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
