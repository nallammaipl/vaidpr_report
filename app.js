const USERS = [
  { id: "INT001", name: "Aarav Mehta", role: "Intern", department: "Web Development", email: "aarav@company.com", joined: "2026-05-01" },
  { id: "HR001", name: "Priya Sharma", role: "HR", department: "Human Resources", email: "priya@company.com", joined: "2025-11-14" }
];

const REPORTS = [
  { id: "RPT-001", intern: "Aarav Mehta", title: "Final Internship Report", date: "2026-07-18", status: "Pending", comments: "-", size: "2.6 MB" },
  { id: "RPT-002", intern: "Aarav Mehta", title: "Week 3 Learning Summary", date: "2026-07-16", status: "Approved", comments: "Clear work and structured updates.", size: "1.1 MB" },
  { id: "RPT-003", intern: "Aarav Mehta", title: "Design Implementation Report", date: "2026-07-14", status: "Changes Requested", comments: "Please add screenshots and conclusion.", size: "3.4 MB" },
  { id: "RPT-004", intern: "Aarav Mehta", title: "Project Hand-off Draft", date: "2026-07-10", status: "Rejected", comments: "Missing reference section.", size: "2.0 MB" }
];

const ACTIVITY = [
  { time: "2026-07-18 11:32", text: "Aarav Mehta submitted Final Internship Report." },
  { time: "2026-07-17 14:05", text: "HR requested changes for Design Implementation Report." },
  { time: "2026-07-16 16:40", text: "HR approved Week 3 Learning Summary." }
];

function normalize(value){
  return value.toString().trim().toLowerCase();
}

function bindLogin(){
  const form = document.querySelector("[data-login-form]");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const role = document.querySelector("#role").value;
    const target = role === "HR" ? "hr.html" : "intern.html";
    window.location.href = target;
  });
}

function bindUploadValidation(){
  const form = document.querySelector("[data-upload-form]");
  const feedback = document.querySelector("[data-upload-feedback]");
  if(!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const file = document.querySelector("#reportFile")?.files?.[0];
    const maxSizeMB = Number(document.querySelector("#maxSize")?.value || 5);
    if(!file){
      feedback.textContent = "Please choose a PDF report first.";
      feedback.className = "helper";
      return;
    }
    if(file.type !== "application/pdf"){
      feedback.textContent = "Only PDF files are allowed.";
      feedback.className = "helper";
      return;
    }
    if(file.size > maxSizeMB * 1024 * 1024){
      feedback.textContent = `File is too large. Max allowed size is ${maxSizeMB} MB.`;
      feedback.className = "helper";
      return;
    }
    feedback.textContent = "Validation passed. This form is ready for PHP submission.";
    feedback.className = "helper";
    form.reset();
  });
}

function renderReports(){
  const table = document.querySelector("[data-report-table]");
  if(!table) return;
  const tbody = table.querySelector("tbody");
  const search = document.querySelector("#search");
  const statusFilter = document.querySelector("#statusFilter");
  const sortFilter = document.querySelector("#sortFilter");

  function draw(){
    const q = normalize(search?.value || "");
    const status = normalize(statusFilter?.value || "");
    const rows = REPORTS.filter(r => {
      const matchesQuery = !q || [r.id, r.title, r.intern, r.date].some(v => normalize(v).includes(q));
      const matchesStatus = !status || normalize(r.status) === status;
      return matchesQuery && matchesStatus;
    }).sort((a,b) => {
      if(sortFilter?.value === "date-new") return b.date.localeCompare(a.date);
      if(sortFilter?.value === "date-old") return a.date.localeCompare(b.date);
      return a.intern.localeCompare(b.intern);
    });

    tbody.innerHTML = rows.map(row => `
      <tr>
        <td>${row.id}</td>
        <td>${row.intern}</td>
        <td>${row.title}</td>
        <td>${row.date}</td>
        <td><span class="status ${row.status.toLowerCase().replace(/\s+/g,'')}">${row.status}</span></td>
        <td>${row.comments}</td>
        <td>
          <div class="mini-actions">
            <a class="ghost-link" href="#">View</a>
            <a class="ghost-link" href="#">Download</a>
          </div>
        </td>
      </tr>
    `).join("");
  }

  search?.addEventListener("input", draw);
  statusFilter?.addEventListener("change", draw);
  sortFilter?.addEventListener("change", draw);
  draw();
}

function renderProfile(){
  const el = document.querySelector("[data-profile]");
  if(!el) return;
  const user = USERS[0];
  el.innerHTML = `
    <img class="avatar" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80" alt="Profile photo">
    <div>
      <h3 style="margin:0 0 8px">${user.name}</h3>
      <p style="margin:0 0 6px;color:var(--muted)">${user.role} ID: ${user.id}</p>
      <p style="margin:0;color:var(--muted)">${user.department}</p>
    </div>
  `;
}

function renderActivity(){
  const list = document.querySelector("[data-activity]");
  if(!list) return;
  list.innerHTML = ACTIVITY.map(item => `
    <div class="log-item">
      <div>${item.text}</div>
      <div class="helper">${item.time}</div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  bindLogin();
  bindUploadValidation();
  renderReports();
  renderProfile();
  renderActivity();
});
