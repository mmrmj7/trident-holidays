const AGENCY_WHATSAPP = "918005792310";

const DESTINATIONS = {
  goa: {
    title: "Goa Coastal Escape",
    duration: "4 Days / 3 Nights",
    price: "From ₹12,999 / person",
    image: "assets/goa.jpg",
    summary:
      "Unwind along golden sands with boutique seaside accommodation, guided North & South Goa sightseeing, and optional sunset cruises.",
    highlights: [
      "Day 1: Arrival, hotel check-in & sunset leisure at Calangute/Baga",
      "Day 2: Fort Aguada, Anjuna, Vagator & beachside cafes",
      "Day 3: Old Goa churches, Miramar Beach & Mandovi river cruise",
      "Day 4: Souvenir shopping & airport/station drop",
    ],
  },
  kashmir: {
    title: "Kashmir Valley Magic",
    duration: "5 Days / 4 Nights",
    price: "From ₹18,499 / person",
    image: "assets/kashmir.jpg",
    summary:
      "Experience paradise on earth with a stay on Dal Lake, snow-framed rides in Gulmarg, and peaceful pine valleys in Pahalgam.",
    highlights: [
      "Day 1: Srinagar arrival, Mughal Gardens & Dal Lake shikara ride",
      "Day 2: Gulmarg day trip with Gondola cable car option",
      "Day 3: Drive to Pahalgam via saffron fields & river banks",
      "Day 4: Betaab Valley & Aru Valley sightseeing, return to Srinagar",
      "Day 5: Breakfast & departure transfer",
    ],
  },
  kerala: {
    title: "Kerala Backwaters",
    duration: "5 Days / 4 Nights",
    price: "From ₹16,999 / person",
    image: "assets/kerala.jpg",
    summary:
      "Drift through palm-fringed canals on a traditional houseboat and breathe in fresh mist across Munnar's rolling tea plantations.",
    highlights: [
      "Day 1: Cochin arrival & scenic drive to Munnar waterfalls",
      "Day 2: Tea Museum, Mattupetty Dam & Eravikulam viewpoints",
      "Day 3: Thekkady spice gardens & Periyar lake cruise option",
      "Day 4: Alleppey backwater houseboat stay with local meals",
      "Day 5: Morning disembark & departure transfer",
    ],
  },
  jaipur: {
    title: "Royal Jaipur & Rajasthan",
    duration: "4 Days / 3 Nights",
    price: "From ₹11,499 / person",
    image: "assets/jaipur.jpg",
    summary:
      "Step into royal heritage with hilltop forts, mirror-lined palaces, colorful bazaars, and warm Rajasthani hospitality.",
    highlights: [
      "Day 1: Arrival, Hawa Mahal photo stop & evening bazaar walk",
      "Day 2: Amber Fort, Jal Mahal, City Palace & Jantar Mantar",
      "Day 3: Nahargarh sunset view & cultural dinner experience",
      "Day 4: Leisure breakfast & departure transfer",
    ],
  },
  manali: {
    title: "Manali & Solang Valley",
    duration: "5 Days / 4 Nights",
    price: "From ₹13,999 / person",
    image: "assets/manali.jpg",
    summary:
      "Crisp mountain air, cedar forests, snowy passes through the Atal Tunnel, and lively evenings along Mall Road.",
    highlights: [
      "Day 1: Manali arrival, Hadimba Temple & Mall Road stroll",
      "Day 2: Solang Valley adventure activities & mountain vistas",
      "Day 3: Atal Tunnel & Sissu scenic excursion",
      "Day 4: Kullu riverside stop & Naggar Castle visit",
      "Day 5: Checkout & return journey",
    ],
  },
  andaman: {
    title: "Andaman Island Bliss",
    duration: "6 Days / 5 Nights",
    price: "From ₹24,999 / person",
    image: "assets/andaman.jpg",
    summary:
      "Crystal-clear lagoons, coral reefs, white-sand shorelines, and relaxed ferry hops across Port Blair, Havelock, and Neil Island.",
    highlights: [
      "Day 1: Port Blair arrival, Cellular Jail & Sound & Light Show",
      "Day 2: Ferry to Havelock Island & sunset at Radhanagar Beach",
      "Day 3: Elephant Beach snorkeling & coral reef activities",
      "Day 4: Neil Island transfer — Bharatpur & Natural Bridge",
      "Day 5: Return ferry to Port Blair & local shopping",
      "Day 6: Airport departure transfer",
    ],
  },
};

// Dynamic footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Sticky header shadow
const siteHeader = document.getElementById("siteHeader");
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 24);
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Destination category filters
const filterBtns = document.querySelectorAll(".filter-btn");
const destCards = document.querySelectorAll(".dest-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    destCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Scroll to inquiry form and prefill
const inqDest = document.getElementById("inqDest");
const inqDate = document.getElementById("inqDate");
const inqGuests = document.getElementById("inqGuests");
const inqName = document.getElementById("inqName");
const contactSection = document.getElementById("contact");

function prefillInquiry({ destination = "", date = "", guests = "" }) {
  if (destination) inqDest.value = destination;
  if (date) inqDate.value = date;
  if (guests) inqGuests.value = guests;
  contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => inqName.focus(), 450);
}

document.querySelectorAll("[data-inquire]").forEach((btn) => {
  btn.addEventListener("click", () => {
    prefillInquiry({ destination: btn.dataset.inquire });
  });
});

// Hero quick planner bar
const plannerForm = document.getElementById("plannerForm");
plannerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  prefillInquiry({
    destination: document.getElementById("planDest").value.trim(),
    date: document.getElementById("planDate").value,
    guests: document.getElementById("planGuests").value,
  });
});

// Set minimum date to today on date inputs
const today = new Date().toISOString().split("T")[0];
document.querySelectorAll('input[type="date"]').forEach((input) => {
  input.min = today;
});

// Itinerary Modal
const modal = document.getElementById("itineraryModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalDuration = document.getElementById("modalDuration");
const modalPrice = document.getElementById("modalPrice");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalHighlights = document.getElementById("modalHighlights");
const modalInquireBtn = document.getElementById("modalInquireBtn");

let activeDestinationTitle = "";

function openModal(id) {
  const data = DESTINATIONS[id];
  if (!data) return;
  activeDestinationTitle = data.title;
  modalImg.src = data.image;
  modalImg.alt = data.title;
  modalDuration.textContent = data.duration;
  modalPrice.textContent = data.price;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;
  modalHighlights.innerHTML = data.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-view-details]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.viewDetails));
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

modalInquireBtn.addEventListener("click", () => {
  closeModal();
  prefillInquiry({ destination: activeDestinationTitle });
});

// Inquiry Form handling & WhatsApp handoff
const inquiryForm = document.getElementById("inquiryForm");
const formFeedback = document.getElementById("formFeedback");
const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");

function getValidatedFormData() {
  const name = inqName.value.trim();
  const phone = document.getElementById("inqPhone").value.trim();
  const destination = inqDest.value.trim();
  const date = inqDate.value;
  const guests = inqGuests.value;
  const message = document.getElementById("inqMsg").value.trim();

  if (!name || !phone || !destination) {
    formFeedback.textContent = "Please fill in your name, phone number, and destination.";
    formFeedback.className = "form-feedback error";
    return null;
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) {
    formFeedback.textContent = "Please enter a valid 10-digit phone number.";
    formFeedback.className = "form-feedback error";
    return null;
  }

  return { name, phone, destination, date, guests, message };
}

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = getValidatedFormData();
  if (!data) return;

  formFeedback.textContent = `Thank you, ${data.name}! Your inquiry for ${data.destination} is ready. For instant confirmation, call Tridect Holidays at 8005792310 or tap "Send via WhatsApp".`;
  formFeedback.className = "form-feedback success";
});

sendWhatsappBtn.addEventListener("click", () => {
  const data = getValidatedFormData();
  if (!data) return;

  const lines = [
    "Hello Tridect Holidays,",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Destination: ${data.destination}`,
    `Travelers: ${data.guests}`,
  ];
  if (data.date) lines.push(`Preferred Date: ${data.date}`);
  if (data.message) lines.push(`Notes: ${data.message}`);

  const url = `https://wa.me/${AGENCY_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");

  formFeedback.textContent = "Opening WhatsApp with your trip inquiry...";
  formFeedback.className = "form-feedback success";
});
