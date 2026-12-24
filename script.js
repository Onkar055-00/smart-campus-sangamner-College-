const notices = [
  {day:"08", month:"JAN", category:"Academic", title:"Semester examination information", description:"Sample notice: add the verified examination schedule and instructions here."},
  {day:"12", month:"JAN", category:"Events", title:"Student technology activity", description:"Sample notice: publish confirmed event details, venue and registration information here."},
  {day:"18", month:"JAN", category:"General", title:"Student information update", description:"Sample notice: add an official student announcement here."},
  {day:"24", month:"JAN", category:"Academic", title:"Library and learning resources", description:"Sample notice: add verified library timings or resource updates here."}
];

const noticeList = document.getElementById("noticeList");
const searchInput = document.getElementById("noticeSearch");
const filterSelect = document.getElementById("noticeFilter");

function renderNotices() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const category = filterSelect.value;
  const filtered = notices.filter(notice => {
    const matchesSearch = `${notice.title} ${notice.description} ${notice.category}`.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || notice.category === category;
    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    noticeList.innerHTML = '<p class="empty-state">No matching notices found. Try another search.</p>';
    return;
  }

  noticeList.innerHTML = filtered.map(notice => `
    <article class="notice-item">
      <div class="notice-date"><strong>${notice.day}</strong><span>${notice.month}</span></div>
      <div>
        <span class="notice-category">${notice.category.toUpperCase()}</span>
        <h3>${notice.title}</h3>
        <p>${notice.description}</p>
      </div>
      <span class="notice-tag">Sample notice</span>
    </article>
  `).join("");
}

searchInput.addEventListener("input", renderNotices);
filterSelect.addEventListener("change", renderNotices);
renderNotices();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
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

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  document.getElementById("formMessage").textContent =
    `Thank you, ${name}! This demo form is working, but it does not send messages.`;
  event.target.reset();
});
function sendMessage() {

  const input = document.getElementById("userQuestion");
  const messages = document.getElementById("chatMessages");

  const question = input.value.trim().toLowerCase();

  if (!question) return;

  const user = document.createElement("div");
  user.className = "user-message";
  user.textContent = input.value;

  messages.appendChild(user);

  let answer = "Sorry, I don't have that information yet.";

  if (question.includes("department")) {
    answer = "Sangamner College offers different academic departments. Visit the Departments section to explore them.";
  }

  else if (question.includes("library")) {
    answer = "Explore the Central Library section for library information and resources.";
  }

  else if (question.includes("exam") || question.includes("result")) {
    answer = "Visit Exam Corner for examination and result information.";
  }

  else if (question.includes("computer") || question.includes("bcs")) {
    answer = "Explore the Computer Science Department for computing-related academic information.";
  }

  else if (question.includes("contact")) {
    answer = "Visit the Contact section for contact and feedback information.";
  }

  const bot = document.createElement("div");
  bot.className = "bot-message";
  bot.textContent = answer;

  messages.appendChild(bot);

  messages.scrollTop = messages.scrollHeight;

  input.value = "";
}

document.getElementById("userQuestion")
  .addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  });

