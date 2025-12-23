const gradePoints = { EX:10, A:9, B:8, C:7, D:6, P:5, F:0 };

function calculateSGPA(sem) {
  let sum = 0, credits = 0;
  sem.subjects.forEach(s => {
    sum += gradePoints[s.grade] * s.credits;
    credits += s.credits;
  });
  return credits ? (sum / credits).toFixed(2) : "0.00";
}

function calculateCGPA(student, upto) {
  let sum = 0, credits = 0;
  for (let i = 1; i <= upto; i++) {
    if (!student.semesters[i]) continue;
    student.semesters[i].subjects.forEach(s => {
      sum += gradePoints[s.grade] * s.credits;
      credits += s.credits;
    });
  }
  return credits ? (sum / credits).toFixed(2) : "0.00";
}

function renderSidebar() {
  const nav = document.getElementById("sem-nav");
  nav.innerHTML = "";

  Object.keys(student.semesters).forEach((semNo, idx) => {
    const li = document.createElement("li");
    li.className = "list-group-item" + (idx === 0 ? " active" : "");
    li.textContent = "Semester " + semNo;

    li.onclick = () => {
      document.getElementById("sem-" + semNo)
        .scrollIntoView({ behavior: "smooth" });

      document.querySelectorAll("#sem-nav .list-group-item")
        .forEach(x => x.classList.remove("active"));

      li.classList.add("active");
    };

    nav.appendChild(li);
  });
}

function renderContent() {
  const container = document.getElementById("content");
  container.innerHTML = "";

  Object.keys(student.semesters).forEach(semNo => {
    const sem = student.semesters[semNo];
    const sgpa = calculateSGPA(sem);
    const cgpa = calculateCGPA(student, semNo);

    let html = `
      <div class="erp-panel" id="sem-${semNo}">
        <h4>Curricula and Performance Details of Semester ${semNo}</h4>

        <table class="table table-bordered table-condensed table-hover">
          <thead>
            <tr>
              <th>Subno</th>
              <th>Subject Name</th>
              <th>Credit</th>
              <th>Grade</th>
              <th style="text-align:center;">Subject Status</th>
            </tr>
          </thead>
          <tbody>
    `;

    sem.subjects.forEach(s => {
      const status =
        s.grade === "F"
          ? `<span class="status-fail">
               <span class="glyphicon glyphicon-remove"></span>
             </span>`
          : `<span class="status-pass">
               <span class="glyphicon glyphicon-ok"></span>
             </span>`;

      html += `
        <tr>
          <td>${s.code}</td>
          <td>${s.name}</td>
          <td>${s.credits}</td>
          <td><b>${s.grade}</b></td>
          <td style="text-align:center;">${status}</td>
        </tr>
      `;
    });

    html += `
          </tbody>
        </table>

        <div class="summary-box">
          SGPA : ${sgpa} &nbsp;&nbsp; | &nbsp;&nbsp; CGPA : ${cgpa}
        </div>
      </div>
    `;

    container.innerHTML += html;
  });
}

renderSidebar();
renderContent();
