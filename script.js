// =====================================
// SMART CAMPUS - NOTICES
// =====================================

const notices = [
  {
    day: "08",
    month: "JAN",
    category: "Academic",
    title: "Semester examination information",
    description: "Sample notice: add the verified examination schedule and instructions here."
  },
  {
    day: "12",
    month: "JAN",
    category: "Events",
    title: "Student technology activity",
    description: "Sample notice: publish confirmed event details, venue and registration information here."
  },
  {
    day: "18",
    month: "JAN",
    category: "General",
    title: "Student information update",
    description: "Sample notice: add an official student announcement here."
  },
  {
    day: "24",
    month: "JAN",
    category: "Academic",
    title: "Library and learning resources",
    description: "Sample notice: add verified library timings or resource updates here."
  }
];

const noticeList = document.getElementById("noticeList");
const searchInput = document.getElementById("noticeSearch");
const filterSelect = document.getElementById("noticeFilter");

function renderNotices() {
  if (!noticeList || !searchInput || !filterSelect) return;

  const searchTerm = searchInput.value.toLowerCase().trim();
  const category = filterSelect.value;

  const filtered = notices.filter(notice => {
    const text = `${notice.title} ${notice.description} ${notice.category}`.toLowerCase();

    return text.includes(searchTerm) &&
      (category === "all" || notice.category === category);
  });

  if (filtered.length === 0) {
    noticeList.innerHTML =
      '<p class="empty-state">No matching notices found.</p>';
    return;
  }

  noticeList.innerHTML = filtered.map(notice => `
    <article class="notice-item">
      <div class="notice-date">
        <strong>${notice.day}</strong>
        <span>${notice.month}</span>
      </div>
      <div>
        <span class="notice-category">
          ${notice.category.toUpperCase()}
        </span>
        <h3>${notice.title}</h3>
        <p>${notice.description}</p>
      </div>
      <span class="notice-tag">Sample notice</span>
    </article>
  `).join("");
}

if (searchInput) {
  searchInput.addEventListener("input", renderNotices);
}

if (filterSelect) {
  filterSelect.addEventListener("change", renderNotices);
}

renderNotices();


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("visitorName");
    const formMessage = document.getElementById("formMessage");

    if (!name || !formMessage) return;

    formMessage.textContent =
      `Thank you, ${name.value.trim()}! This demo form does not send messages.`;

    contactForm.reset();
  });

}
