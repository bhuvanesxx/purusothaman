const technologyGrid = document.getElementById("technologyGrid");
const assignmentSection = document.getElementById("assignmentSection");
const assignmentList = document.getElementById("assignmentList");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const backButton = document.getElementById("backButton");

let selectedTechnologyId = null;
let searchTerm = "";

function getTaskCount(technology) {
  return (technology.days || []).reduce((total, day) => total + (day.tasks || []).length, 0);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function safePath(path) {
  // Paths should be relative links inside this project, not javascript: URLs.
  const value = String(path || "").trim();
  if (!value || /^(?:javascript|data):/i.test(value)) return "#";
  return value;
}

function updateStats() {
  document.getElementById("technologyCount").textContent = assignmentData.length;
  document.getElementById("taskCount").textContent =
    assignmentData.reduce((total, tech) => total + getTaskCount(tech), 0);
}

function renderTechnologies() {
  const filtered = assignmentData.filter((tech) => {
    const haystack = [
      tech.name, tech.short, tech.description,
      ...(tech.days || []).flatMap(day => [
        day.name,
        ...(day.tasks || []).flatMap(task => [task.title, task.note])
      ])
    ].join(" ").toLowerCase();
    return haystack.includes(searchTerm);
  });

  technologyGrid.innerHTML = filtered.map((tech) => `
    <button class="tech-card" type="button" data-tech-id="${escapeHtml(tech.id)}"
      style="--accent:${escapeHtml(tech.color || "#315eea")}" aria-label="Open ${escapeHtml(tech.name)} assignments">
      <span class="tech-top">
        <span class="tech-icon">${escapeHtml(tech.icon || tech.name.slice(0, 1))}</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </span>
      <h3>${escapeHtml(tech.name)}</h3>
      <p>${escapeHtml(tech.short || tech.description || "")}</p>
      <span class="card-bottom">
        <span>${getTaskCount(tech)} assignment${getTaskCount(tech) === 1 ? "" : "s"}</span>
        <span>View tasks →</span>
      </span>
    </button>
  `).join("");

  technologyGrid.querySelectorAll("[data-tech-id]").forEach((button) => {
    button.addEventListener("click", () => openTechnology(button.dataset.techId));
  });

  technologyGrid.classList.toggle("hidden", Boolean(selectedTechnologyId));
  emptyState.classList.toggle("hidden", Boolean(selectedTechnologyId) || filtered.length > 0);
}

function openTechnology(id) {
  selectedTechnologyId = id;
  const tech = assignmentData.find((item) => item.id === id);
  if (!tech) return;

  document.getElementById("selectedTitle").textContent = `${tech.name} Assignments`;
  document.getElementById("selectedDescription").textContent =
    tech.description || `All your ${tech.name} tasks in one place.`;

  const matchingDays = (tech.days || []).map((day, index) => ({
    ...day,
    tasks: (day.tasks || []).filter((task) => {
      const text = `${day.name} ${task.title || ""} ${task.note || ""}`.toLowerCase();
      return text.includes(searchTerm);
    }),
    originalIndex: index
  })).filter((day) => day.tasks.length > 0);

  const totalTasks = matchingDays.reduce((total, day) => total + day.tasks.length, 0);
  document.getElementById("selectedCount").textContent =
    `${totalTasks} task${totalTasks === 1 ? "" : "s"}`;

  assignmentList.innerHTML = matchingDays.map((day) => `
    <article class="day-group">
      <div class="day-heading">
        <h3>${escapeHtml(day.name || `Day ${day.originalIndex + 1}`)}</h3>
        <span>${day.tasks.length} task${day.tasks.length === 1 ? "" : "s"}</span>
      </div>
      <div class="task-list">
        ${day.tasks.map((task) => `
          <a class="task-link" href="${escapeHtml(safePath(task.path))}">
            <span class="task-symbol" aria-hidden="true">↗</span>
            <span class="task-main">
              <strong>${escapeHtml(task.title || "Untitled task")}</strong>
              ${task.note ? `<small>${escapeHtml(task.note)}</small>` : ""}
            </span>
            <span class="arrow" aria-hidden="true">›</span>
          </a>
        `).join("")}
      </div>
    </article>
  `).join("");

  technologyGrid.classList.add("hidden");
  assignmentSection.classList.remove("hidden");
  emptyState.classList.toggle("hidden", totalTasks > 0);
  document.getElementById("selectedEyebrow").textContent = tech.folder || "ASSIGNMENTS";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showTechnologies() {
  selectedTechnologyId = null;
  assignmentSection.classList.add("hidden");
  technologyGrid.classList.remove("hidden");
  renderTechnologies();
}

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  if (selectedTechnologyId) openTechnology(selectedTechnologyId);
  else renderTechnologies();
});

backButton.addEventListener("click", showTechnologies);

updateStats();
renderTechnologies();
