"use strict";

// ---- Event data (edit this list to change the events shown on the page) ----
const EVENTS = [
  { title: "Spring Open Tournament", date: "2027-03-14", type: "tournament", text: "18-hole stroke play open to all members and guests." },
  { title: "Junior Golf Clinic", date: "2027-03-21", type: "lesson", text: "A fun introduction to golf for ages 7 to 14." },
  { title: "Sunset Social Round", date: "2027-04-02", type: "social", text: "Nine relaxed holes followed by dinner on the terrace." },
  { title: "Beginner Group Lessons", date: "2027-04-10", type: "lesson", text: "Four-week course covering grip, swing and putting." },
  { title: "Club Championship", date: "2027-05-08", type: "tournament", text: "Two-day championship for the Bay View Cup." },
  { title: "Family Fun Day", date: "2027-05-22", type: "social", text: "Mini golf, games and food for the whole family." },
];

const eventList = document.getElementById("eventList");
const filters = document.getElementById("filters");

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function renderEvents(filter) {
  eventList.innerHTML = "";
  const list = EVENTS
    .filter(e => filter === "all" || e.type === filter)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (list.length === 0) {
    eventList.textContent = "No events found.";
    return;
  }

  list.forEach(e => {
    const card = document.createElement("article");
    card.className = "card";

    const date = document.createElement("span");
    date.className = "event-date";
    date.textContent = formatDate(e.date);

    const title = document.createElement("h3");
    title.textContent = e.title;

    const text = document.createElement("p");
    text.textContent = e.text;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = e.type;

    card.append(date, title, text, tag);
    eventList.appendChild(card);
  });
}

filters.addEventListener("click", ev => {
  const btn = ev.target.closest(".chip");
  if (!btn) return;
  filters.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderEvents(btn.dataset.filter);
});

// ---- Mobile navigation ----
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", ev => {
  if (ev.target.tagName === "A") {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// ---- Contact form validation ----
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
}

function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let ok = true;

  setError("name", "");
  setError("email", "");
  setError("message", "");

  if (name.length < 2) { setError("name", "Please enter your name."); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Please enter a valid email address."); ok = false; }
  if (message.length < 10) { setError("message", "Message should be at least 10 characters."); ok = false; }
  return ok;
}

form.addEventListener("submit", ev => {
  ev.preventDefault();
  formStatus.textContent = "";
  if (validateForm()) {
    // Demo only: a real site would send this to a server.
    formStatus.textContent = "Thank you! Your message has been received.";
    form.reset();
  }
});

// ---- Init ----
document.getElementById("year").textContent = new Date().getFullYear();
renderEvents("all");
