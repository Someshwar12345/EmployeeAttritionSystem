const loginView = document.getElementById("loginView");
const registerView = document.getElementById("registerView");
const appView = document.getElementById("appView");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const logoutBtn = document.getElementById("logoutBtn");
const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

const initialEmployees = [
  { id: 1, name: "Alice Johnson", department: "Engineering", salary: 95000, experience: 5, risk: "Low" },
  { id: 2, name: "Brian Smith", department: "HR", salary: 72000, experience: 3, risk: "Medium" },
  { id: 3, name: "Cynthia Lee", department: "Sales", salary: 88000, experience: 7, risk: "High" },
];

const state = {
  loggedIn: false,
  activeSection: "dashboard",
  employees: JSON.parse(localStorage.getItem("attritionEmployees") || "null") || initialEmployees,
  uploadStatus: "Validation status: Waiting for file.",
  selectedPredictionId: null,
  riskScore: null,
};

function saveEmployees() {
  localStorage.setItem("attritionEmployees", JSON.stringify(state.employees));
}

function showLogin() {
  loginView.classList.remove("hidden");
  registerView.classList.add("hidden");
  appView.classList.add("hidden");
}

function showRegister() {
  loginView.classList.add("hidden");
  registerView.classList.remove("hidden");
  appView.classList.add("hidden");
}

function showApp() {
  loginView.classList.add("hidden");
  registerView.classList.add("hidden");
  appView.classList.remove("hidden");
}

function setActiveSection(section) {
  state.activeSection = section;
  navButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.section === section));
  pages.forEach((page) => page.classList.toggle("active", page.id === section));
}

function renderDashboard() {
  const totalEmployees = state.employees.length;
  const highRisk = state.employees.filter((e) => e.risk === "High").length;
  const attritionRate = Math.round((highRisk / Math.max(totalEmployees, 1)) * 100);
  document.getElementById("totalEmployees").textContent = totalEmployees;
  document.getElementById("highRiskEmployees").textContent = highRisk;
  document.getElementById("attritionRate").textContent = `${attritionRate}%`;
  document.getElementById("predictionSummary").textContent = `${highRisk} employees flagged as high risk`;
  renderDashboardCharts();
}

function renderDashboardCharts() {
  const riskContainer = document.getElementById("riskChart");
  const departmentContainer = document.getElementById("departmentChart");
  const trendContainer = document.getElementById("trendChart");

  if (riskContainer) {
    riskContainer.innerHTML = "";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 220 220");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "220");
    const data = [70, 20, 10];
    const colors = ["#22c55e", "#f59e0b", "#ef4444"];
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const base = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    base.setAttribute("cx", "110");
    base.setAttribute("cy", "110");
    base.setAttribute("r", radius);
    base.setAttribute("fill", "none");
    base.setAttribute("stroke", "#233449");
    base.setAttribute("stroke-width", "26");
    svg.appendChild(base);
    data.forEach((value, index) => {
      const segment = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      const dash = (value / 100) * circumference;
      segment.setAttribute("cx", "110");
      segment.setAttribute("cy", "110");
      segment.setAttribute("r", radius);
      segment.setAttribute("fill", "none");
      segment.setAttribute("stroke", colors[index]);
      segment.setAttribute("stroke-width", "26");
      segment.setAttribute("stroke-linecap", "round");
      segment.setAttribute("stroke-dasharray", `${dash} ${circumference - dash}`);
      segment.setAttribute("stroke-dashoffset", -offset);
      offset += dash;
      svg.appendChild(segment);
    });
    const center = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    center.setAttribute("cx", "110");
    center.setAttribute("cy", "110");
    center.setAttribute("r", "42");
    center.setAttribute("fill", "#0f172a");
    svg.appendChild(center);
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", "110");
    text.setAttribute("y", "106");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", "#f8fafc");
    text.setAttribute("font-size", "24");
    text.setAttribute("font-weight", "700");
    text.textContent = "82%";
    svg.appendChild(text);
    riskContainer.appendChild(svg);
  }

  if (departmentContainer) {
    departmentContainer.innerHTML = "";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 420 220");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "220");
    const labels = ["Engineering", "Sales", "HR", "Marketing"];
    const values = [78, 64, 58, 49];
    const max = Math.max(...values);
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", "40");
    line.setAttribute("x2", "380");
    line.setAttribute("y1", "180");
    line.setAttribute("y2", "180");
    line.setAttribute("stroke", "#233449");
    svg.appendChild(line);
    labels.forEach((label, index) => {
      const barHeight = (values[index] / max) * 120;
      const x = 70 + index * 90;
      const y = 180 - barHeight;
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", x);
      rect.setAttribute("y", y);
      rect.setAttribute("width", "48");
      rect.setAttribute("height", barHeight);
      rect.setAttribute("rx", "8");
      rect.setAttribute("fill", index % 2 === 0 ? "#38bdf8" : "#22c55e");
      svg.appendChild(rect);
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", x + 24);
      text.setAttribute("y", "200");
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("fill", "#94a3b8");
      text.setAttribute("font-size", "11");
      text.textContent = label;
      svg.appendChild(text);
    });
    departmentContainer.appendChild(svg);
  }

  if (trendContainer) {
    trendContainer.innerHTML = "";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 650 220");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "220");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    const values = [3, 4, 2, 5, 6, 4];
    const width = 650;
    const height = 220;
    const padding = 30;
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const points = values.map((value, index) => {
      const x = padding + (index * (width - 2 * padding)) / (values.length - 1);
      const y = height - padding - ((value - minValue) / (maxValue - minValue || 1)) * (height - 2 * padding);
      return `${x},${y}`;
    }).join(" ");
    const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "#38bdf8");
    line.setAttribute("stroke-width", "3");
    line.setAttribute("points", points);
    svg.appendChild(line);
    values.forEach((value, index) => {
      const x = padding + (index * (width - 2 * padding)) / (values.length - 1);
      const y = height - padding - ((value - minValue) / (maxValue - minValue || 1)) * (height - 2 * padding);
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", x);
      circle.setAttribute("cy", y);
      circle.setAttribute("r", "5");
      circle.setAttribute("fill", "#22c55e");
      svg.appendChild(circle);
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", x);
      label.setAttribute("y", height - 8);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("fill", "#94a3b8");
      label.setAttribute("font-size", "11");
      label.textContent = months[index];
      svg.appendChild(label);
    });
    trendContainer.appendChild(svg);
  }
}

function renderEmployees() {
  const searchValue = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const rows = state.employees.filter((employee) => {
    return (
      employee.name.toLowerCase().includes(searchValue) ||
      employee.department.toLowerCase().includes(searchValue)
    );
  });

  const body = document.getElementById("employeeTableBody");
  body.innerHTML = rows.map((employee) => `
    <tr>
      <td>${employee.name}</td>
      <td>${employee.department}</td>
      <td>${employee.risk}</td>
    </tr>
  `).join("");
}

function renderPredictionOptions() {
  const select = document.getElementById("predictionEmployee");
  select.innerHTML = state.employees.map((employee) => `
    <option value="${employee.id}" ${employee.id === state.selectedPredictionId ? "selected" : ""}>${employee.name}</option>
  `).join("");
  if (!state.selectedPredictionId && state.employees.length) {
    state.selectedPredictionId = state.employees[0].id;
  }
  if (select.value) {
    select.value = state.selectedPredictionId;
  }
}

function renderReports() {
  const container = document.getElementById("reportBars");
  const values = state.employees.map((employee) => employee.salary);
  const max = Math.max(...values, 1);
  const width = 520;
  const height = 240;
  const padding = 30;

  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
    const y = height - padding - (value / max) * (height - padding * 2);
    return `${x},${y}`;
  }).join(" ");

  const labels = state.employees.map((employee, index) => {
    const x = padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
    return `<text x="${x}" y="${height - 8}" text-anchor="middle" class="line-label">${employee.name}</text>`;
  }).join("");

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="line-chart" role="img" aria-label="Salary trend line chart">
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" class="axis" />
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" class="axis" />
      <polyline points="${points}" class="line-path" />
      ${values.map((value, index) => {
        const x = padding + (index * (width - padding * 2)) / Math.max(values.length - 1, 1);
        const y = height - padding - (value / max) * (height - padding * 2);
        return `<circle cx="${x}" cy="${y}" r="5" class="line-point" />`;
      }).join("")}
      ${labels}
    </svg>
  `;
}

function renderAll() {
  renderDashboard();
  renderEmployees();
  renderPredictionOptions();
  renderReports();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const users = JSON.parse(localStorage.getItem("attritionUsers") || "[]");
  const matchedUser = users.find((user) => user.username === username && user.password === password);
  if (matchedUser || (username === "admin" && password === "password")) {
    state.loggedIn = true;
    showApp();
    setActiveSection("dashboard");
    renderAll();
  } else {
    alert("Invalid username or password");
  }
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("registerName").value.trim();
  const username = document.getElementById("registerUsername").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  const users = JSON.parse(localStorage.getItem("attritionUsers") || "[]");
  if (!name || !username || !password) {
    alert("Please fill in all fields");
    return;
  }
  if (users.some((user) => user.username === username)) {
    alert("Username already exists");
    return;
  }
  users.push({ name, username, password });
  localStorage.setItem("attritionUsers", JSON.stringify(users));
  alert("Registration successful. You can now login.");
  registerForm.reset();
  showLogin();
});

logoutBtn.addEventListener("click", () => {
  state.loggedIn = false;
  showLogin();
});

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => setActiveSection(btn.dataset.section));
});

document.getElementById("employeeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const employee = {
    id: Date.now(),
    name: document.getElementById("employeeName").value.trim(),
    department: document.getElementById("employeeDepartment").value.trim(),
    salary: Number(document.getElementById("employeeSalary").value),
    experience: Number(document.getElementById("employeeExperience").value),
    risk: document.getElementById("employeeRisk").value,
  };
  state.employees.push(employee);
  saveEmployees();
  renderAll();
  event.target.reset();
});

document.getElementById("searchInput").addEventListener("input", renderEmployees);

document.getElementById("uploadBtn").addEventListener("click", () => {
  const fileInput = document.getElementById("datasetInput");
  if (!fileInput.files.length) {
    state.uploadStatus = "Validation status: Please select a CSV file first.";
  } else {
    state.uploadStatus = `Validation status: ${fileInput.files[0].name} uploaded successfully.`;
  }
  document.getElementById("uploadStatus").textContent = state.uploadStatus;
});

document.getElementById("predictBtn").addEventListener("click", () => {
  const selectedId = Number(document.getElementById("predictionEmployee").value);
  const employee = state.employees.find((item) => item.id === selectedId);
  if (!employee) return;
  state.selectedPredictionId = selectedId;
  const score = Math.min(98, 45 + employee.experience * 4 + (employee.risk === "High" ? 20 : 0));
  state.riskScore = score;
  document.getElementById("riskScore").textContent = `${score}%`;
  document.getElementById("riskMessage").textContent = `${employee.name} is ${score >= 70 ? "high risk" : "moderate risk"} for attrition.`;
});

document.getElementById("predictionEmployee").addEventListener("change", (event) => {
  state.selectedPredictionId = Number(event.target.value);
});

document.getElementById("forgotLink").addEventListener("click", (event) => {
  event.preventDefault();
  alert("Please contact the system administrator to reset your password.");
});

document.getElementById("showRegisterLink").addEventListener("click", (event) => {
  event.preventDefault();
  showRegister();
});

document.getElementById("backToLoginLink").addEventListener("click", (event) => {
  event.preventDefault();
  showLogin();
});

renderAll();
showLogin();
