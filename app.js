Storage.init();

let currentFilter = "all";

const sidebar = document.getElementById("sidebar");
const pageTitle = document.getElementById("pageTitle");
document.getElementById("currentDate").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  year: "numeric",
  month: "short",
  day: "numeric",
});

// Grade & GPA Calculator (Bangladesh 5.00 Scale)
function getSubjectGrade(mark) {
  if (mark >= 80) return { grade: "A+", gp: 5.0 };
  if (mark >= 70) return { grade: "A", gp: 4.0 };
  if (mark >= 60) return { grade: "A-", gp: 3.5 };
  if (mark >= 50) return { grade: "B", gp: 3.0 };
  if (mark >= 40) return { grade: "C", gp: 2.0 };
  if (mark >= 33) return { grade: "D", gp: 1.0 };
  return { grade: "F", gp: 0.0 };
}

function calculateResultSummary(r) {
  const marks = [r.bangla, r.english, r.math, r.science, r.ict].map(Number);
  const total = marks.reduce((a, b) => a + b, 0);
  const failed = marks.some((m) => m < 33);
  const gpList = marks.map((m) => getSubjectGrade(m).gp);
  const gpa = failed ? 0.0 : gpList.reduce((a, b) => a + b, 0) / gpList.length;

  let grade = "F";
  if (!failed) {
    if (gpa === 5.0) grade = "A+";
    else if (gpa >= 4.0) grade = "A";
    else if (gpa >= 3.5) grade = "A-";
    else if (gpa >= 3.0) grade = "B";
    else if (gpa >= 2.0) grade = "C";
    else grade = "D";
  }

  return {
    total,
    gpa: gpa.toFixed(2),
    grade,
    status: failed ? "Failed" : "Passed",
  };
}

// Toast
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Modals
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

// Sidebar Navigation
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
    const section = item.dataset.section;
    document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
    document.getElementById(`section-${section}`).classList.add("active");
    pageTitle.textContent = item.querySelector("span").textContent;
    sidebar.classList.remove("open");
  });
});

document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.add("open"));
document.getElementById("closeSidebar").addEventListener("click", () => sidebar.classList.remove("open"));

// Render All
function renderAll() {
  renderDashboard();
  renderStudents();
  renderResults();
  populateMarksheetSelect();
}

function renderDashboard() {
  const students = Storage.getStudents();
  const results = Storage.getResults();

  let passed = 0;
  let failed = 0;
  let gpaSum = 0;

  const enriched = results.map((r) => {
    const calc = calculateResultSummary(r);
    if (calc.status === "Passed") passed++;
    else failed++;
    gpaSum += parseFloat(calc.gpa);
    return { ...r, ...calc };
  });

  document.getElementById("statTotalStudents").textContent = students.length;
  document.getElementById("statPassed").textContent = passed;
  document.getElementById("statFailed").textContent = failed;
  document.getElementById("statAvgGpa").textContent = results.length ? (gpaSum / results.length).toFixed(2) : "0.00";

  enriched.sort((a, b) => b.total - a.total);
  const tbody = document.getElementById("topResultsTable");
  tbody.innerHTML = "";
  enriched.slice(0, 5).forEach((r) => {
    const st = students.find((s) => s.id === r.studentId);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${st ? st.roll : "-"}</strong></td>
      <td>${st ? st.name : "Deleted Student"}</td>
      <td>${st ? st.className : "-"}</td>
      <td>${r.total} / 500</td>
      <td><strong>${r.gpa}</strong></td>
      <td><span class="badge badge-grade">${r.grade}</span></td>
      <td><span class="badge ${r.status === "Passed" ? "badge-pass" : "badge-fail"}">${r.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// Students CRUD
function renderStudents() {
  const students = Storage.getStudents();
  const query = document.getElementById("studentSearch").value.toLowerCase();
  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) ||
      s.roll.toLowerCase().includes(query) ||
      s.className.toLowerCase().includes(query)
  );

  const tbody = document.getElementById("studentsTableBody");
  tbody.innerHTML = "";
  filtered.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${s.roll}</strong></td>
      <td>${s.name}</td>
      <td>${s.className}</td>
      <td>${s.section}</td>
      <td>${s.guardian}</td>
      <td class="action-btns">
        <button class="btn btn-sm btn-secondary" onclick="editStudent(${s.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${s.id})"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("studentSearch").addEventListener("input", renderStudents);

document.getElementById("openAddStudentModal").addEventListener("click", () => {
  document.getElementById("studentModalTitle").textContent = "Add Student";
  document.getElementById("studentForm").reset();
  document.getElementById("studentEditId").value = "";
  openModal("studentModal");
});

document.getElementById("studentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const students = Storage.getStudents();
  const id = document.getElementById("studentEditId").value;
  const roll = document.getElementById("studentRoll").value.trim();
  const name = document.getElementById("studentName").value.trim();
  const className = document.getElementById("studentClass").value;
  const section = document.getElementById("studentSection").value.trim();
  const guardian = document.getElementById("studentGuardian").value.trim();

  if (id) {
    const idx = students.findIndex((s) => s.id === Number(id));
    if (idx !== -1) {
      students[idx] = { ...students[idx], roll, name, className, section, guardian };
      showToast("Student updated!");
    }
  } else {
    const newId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    students.push({ id: newId, roll, name, className, section, guardian });
    showToast("Student added!");
  }

  Storage.saveStudents(students);
  closeModal("studentModal");
  renderAll();
});

window.editStudent = function (id) {
  const s = Storage.getStudents().find((item) => item.id === id);
  if (!s) return;
  document.getElementById("studentModalTitle").textContent = "Edit Student";
  document.getElementById("studentEditId").value = s.id;
  document.getElementById("studentRoll").value = s.roll;
  document.getElementById("studentName").value = s.name;
  document.getElementById("studentClass").value = s.className;
  document.getElementById("studentSection").value = s.section;
  document.getElementById("studentGuardian").value = s.guardian;
  openModal("studentModal");
};

window.deleteStudent = function (id) {
  if (!confirm("Delete this student?")) return;
  Storage.saveStudents(Storage.getStudents().filter((s) => s.id !== id));
  showToast("Student deleted.");
  renderAll();
};

// Results CRUD
function renderResults() {
  const students = Storage.getStudents();
  const results = Storage.getResults();
  const query = document.getElementById("resultSearch").value.toLowerCase();

  const tbody = document.getElementById("resultsTableBody");
  tbody.innerHTML = "";

  results.forEach((r) => {
    const st = students.find((s) => s.id === r.studentId);
    const calc = calculateResultSummary(r);
    const nameMatch = st ? st.name.toLowerCase().includes(query) || st.roll.toLowerCase().includes(query) : false;
    if (query && !nameMatch) return;
    if (currentFilter !== "all" && calc.status !== currentFilter) return;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${st ? st.roll : "-"}</strong></td>
      <td>${st ? st.name : "Deleted Student"}</td>
      <td>${r.bangla}</td>
      <td>${r.english}</td>
      <td>${r.math}</td>
      <td>${r.science}</td>
      <td>${r.ict}</td>
      <td><strong>${calc.total}</strong></td>
      <td>${calc.gpa}</td>
      <td><span class="badge badge-grade">${calc.grade}</span></td>
      <td><span class="badge ${calc.status === "Passed" ? "badge-pass" : "badge-fail"}">${calc.status}</span></td>
      <td class="action-btns">
        <button class="btn btn-sm btn-secondary" onclick="editResult(${r.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-sm btn-danger" onclick="deleteResult(${r.id})"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("resultSearch").addEventListener("input", renderResults);

document.querySelectorAll(".btn-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderResults();
  });
});

function openResultDialog() {
  const students = Storage.getStudents();
  const select = document.getElementById("resultStudentSelect");
  select.innerHTML = students.map((s) => `<option value="${s.id}">${s.name} (Roll: ${s.roll})</option>`).join("");
  document.getElementById("resultModalTitle").textContent = "Add Student Result";
  document.getElementById("resultForm").reset();
  document.getElementById("resultEditId").value = "";
  openModal("resultModal");
}

document.getElementById("openAddResultModal").addEventListener("click", openResultDialog);
document.getElementById("quickAddResultBtn").addEventListener("click", openResultDialog);

document.getElementById("resultForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const results = Storage.getResults();
  const id = document.getElementById("resultEditId").value;
  const studentId = Number(document.getElementById("resultStudentSelect").value);
  const exam = document.getElementById("resultExam").value.trim();
  const bangla = Number(document.getElementById("markBangla").value);
  const english = Number(document.getElementById("markEnglish").value);
  const math = Number(document.getElementById("markMath").value);
  const science = Number(document.getElementById("markScience").value);
  const ict = Number(document.getElementById("markIct").value);

  if (id) {
    const idx = results.findIndex((r) => r.id === Number(id));
    if (idx !== -1) {
      results[idx] = { ...results[idx], studentId, exam, bangla, english, math, science, ict };
      showToast("Result updated!");
    }
  } else {
    const newId = results.length ? Math.max(...results.map((r) => r.id)) + 1 : 1;
    results.push({ id: newId, studentId, exam, bangla, english, math, science, ict });
    showToast("Result saved!");
  }

  Storage.saveResults(results);
  closeModal("resultModal");
  renderAll();
});

window.editResult = function (id) {
  const r = Storage.getResults().find((item) => item.id === id);
  if (!r) return;
  const students = Storage.getStudents();
  document.getElementById("resultStudentSelect").innerHTML = students
    .map((s) => `<option value="${s.id}">${s.name} (Roll: ${s.roll})</option>`)
    .join("");

  document.getElementById("resultModalTitle").textContent = "Edit Result";
  document.getElementById("resultEditId").value = r.id;
  document.getElementById("resultStudentSelect").value = r.studentId;
  document.getElementById("resultExam").value = r.exam;
  document.getElementById("markBangla").value = r.bangla;
  document.getElementById("markEnglish").value = r.english;
  document.getElementById("markMath").value = r.math;
  document.getElementById("markScience").value = r.science;
  document.getElementById("markIct").value = r.ict;
  openModal("resultModal");
};

window.deleteResult = function (id) {
  if (!confirm("Delete this result record?")) return;
  Storage.saveResults(Storage.getResults().filter((r) => r.id !== id));
  showToast("Result deleted.");
  renderAll();
};

// Marksheet
function populateMarksheetSelect() {
  const students = Storage.getStudents();
  const results = Storage.getResults();
  const select = document.getElementById("marksheetSelect");
  select.innerHTML = results
    .map((r) => {
      const st = students.find((s) => s.id === r.studentId);
      return `<option value="${r.id}">${st ? st.name : "Unknown"} (Roll: ${st ? st.roll : "-"}) - ${r.exam}</option>`;
    })
    .join("");
  renderMarksheet();
}

function renderMarksheet() {
  const resultId = Number(document.getElementById("marksheetSelect").value);
  const view = document.getElementById("marksheetView");
  const r = Storage.getResults().find((item) => item.id === resultId);
  if (!r) {
    view.innerHTML = `<p style="text-align:center; color:var(--text-muted);">No result selected.</p>`;
    return;
  }
  const st = Storage.getStudents().find((s) => s.id === r.studentId) || {};
  const calc = calculateResultSummary(r);

  const subjects = [
    { name: "Bangla", mark: r.bangla },
    { name: "English", mark: r.english },
    { name: "Mathematics", mark: r.math },
    { name: "Science", mark: r.science },
    { name: "ICT", mark: r.ict },
  ];

  view.innerHTML = `
    <div class="ms-header">
      <h2>ResultHub Academic Marksheet</h2>
      <p>${r.exam} | Official Grade Sheet</p>
    </div>
    <div class="ms-info">
      <div><strong>Student Name:</strong> ${st.name || "N/A"}</div>
      <div><strong>Roll Number:</strong> ${st.roll || "N/A"}</div>
      <div><strong>Class:</strong> ${st.className || "N/A"}</div>
      <div><strong>Section:</strong> ${st.section || "N/A"}</div>
      <div><strong>Guardian:</strong> ${st.guardian || "N/A"}</div>
      <div><strong>Status:</strong> <span class="badge ${calc.status === "Passed" ? "badge-pass" : "badge-fail"}">${calc.status}</span></div>
    </div>
    <table class="data-table" style="min-width: 100%;">
      <thead>
        <tr>
          <th>Subject</th>
          <th>Full Marks</th>
          <th>Obtained Marks</th>
          <th>Letter Grade</th>
          <th>Grade Point</th>
        </tr>
      </thead>
      <tbody>
        ${subjects
          .map((sub) => {
            const g = getSubjectGrade(sub.mark);
            return `
              <tr>
                <td><strong>${sub.name}</strong></td>
                <td>100</td>
                <td>${sub.mark}</td>
                <td>${g.grade}</td>
                <td>${g.gp.toFixed(2)}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
    <div class="ms-summary">
      <span>Total Marks: ${calc.total} / 500</span>
      <span>GPA: ${calc.gpa}</span>
      <span>Final Grade: ${calc.grade}</span>
      <span>Result: ${calc.status}</span>
    </div>
    <div class="ms-footer">
      <div class="ms-sign">Class Teacher</div>
      <div class="ms-sign">Headmaster / Principal</div>
    </div>
  `;
}

document.getElementById("marksheetSelect").addEventListener("change", renderMarksheet);
document.getElementById("printMarksheetBtn").addEventListener("click", () => window.print());

// Reset Data
document.getElementById("resetDataBtn").addEventListener("click", () => {
  if (!confirm("Reset all data to sample defaults?")) return;
  Storage.resetAll();
  showToast("Sample data restored!");
  renderAll();
});

renderAll();
