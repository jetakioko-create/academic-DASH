
"use strict";
/* Array of student objects */
let students = [];

// Track current top student object for highlight (Part D)
let topStudent = null;

// ─── DOM REFERENCES ─────────────────────────────────────────
const form        = document.getElementById('studentForm');
const nameInp     = document.getElementById('fullName');
const regInp      = document.getElementById('regNo');
const catInp      = document.getElementById('catMarks');
const examInp     = document.getElementById('examMarks');
const errorDiv    = document.getElementById('formError');
const tableBody   = document.getElementById('tableBody');
const searchInput = document.getElementById('searchInput');


  //  — LIVE DIGITAL CLOCK using setInterval()
function updateClock() {
  const now = new Date();
  const h   = String(now.getHours()).padStart(2, '0');
  const m   = String(now.getMinutes()).padStart(2, '0');
  const s   = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('clock-time').textContent = `${h}:${m}:${s}`;
  document.getElementById('clock-date').textContent =
    now.toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
}

updateClock();
setInterval(updateClock, 1000); 

  //  ANIMATED TICKER BANNER using setInterval()

function updateTicker() {
  const total  = students.length;
  const passes = students.filter(s => s.grade !== 'F').length;
  const fails  = total - passes;
  const avg    = total > 0 ? (students.reduce((a, s) => a + s.total, 0) / total).toFixed(1) : '—';
  const top    = topStudent ? `🏆 Top: ${topStudent.name} (${topStudent.total}/100)` : '';
  document.getElementById('ticker').textContent =
    ` Total Students: ${total}   |   Students Passed: ${passes}   |    Students Failed: ${fails}   |  
      Average: ${avg}   |   ${top}   `.repeat(1);
}

updateTicker();
setInterval(updateTicker, 5000); // refresh ticker every 5 seconds

  // PART B — GRADE CALCULATION

function calculateGrade(total) {
  if (total >= 70) return 'A';
  if (total >= 60) return 'B';
  if (total >= 50) return 'C';
  if (total >= 40) return 'D';
  return 'F';
}


   //PART   B — CREATE STUDENT OBJECT
  
function createStudent(name, regNo, cat, exam) {
  const catNum  = Number(cat);
  const examNum = Number(exam);

   // total calculation
  const total   = catNum + examNum; 

  //  grade calculation
  const grade   = calculateGrade(total);     
  return {
    id:    Date.now() + Math.random().toString(36).substr(2, 6), // unique id for delete
    name:  name.trim(),
    regNo: regNo.trim(),
    cat:   catNum,
    exam:  examNum,
    total,
    grade
  };
}
  // PART A — FORM VALIDATION
  
function validateForm(name, regNo, cat, exam) {
  errorDiv.textContent = '';

  // Check empty fields
  if (!name || !regNo || cat === '' || exam === '') {
    errorDiv.textContent = ' All fields are required.';
    return false;
  }

  const catNum  = Number(cat);
  const examNum = Number(exam);

  // CAT range check (strict ===)
  if (isNaN(catNum) || catNum < 0 || catNum > 30) {
    errorDiv.textContent = ' CAT marks must be between 0 and 30.';
    return false;
  }

  // Exam range check
  if (isNaN(examNum) || examNum < 0 || examNum > 70) {
    errorDiv.textContent = ' Exam marks must be between 0 and 70.';
    return false;
  }

  return true;
}


  // REFRESH DASHBOARD STATS

function refreshStats() {
  const total  = students.length;
  const passes = students.filter(s => s.grade !== 'F').length;
  const fails  = total - passes;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-pass').textContent  = passes;
  document.getElementById('stat-fail').textContent  = fails;

  if (total > 0) {
    const avg = (students.reduce((a, s) => a + s.total, 0) / total).toFixed(1);
    document.getElementById('stat-avg').textContent = avg;

    // Find top student (highest total, first on tie)
    topStudent = students.reduce((max, s) => (s.total > max.total ? s : max), students[0]);
    document.getElementById('stat-top-score').textContent = topStudent.total;
    document.getElementById('stat-top-name').textContent  = topStudent.name;
  } else {
    document.getElementById('stat-avg').textContent      = '—';
    document.getElementById('stat-top-score').textContent = '—';
    document.getElementById('stat-top-name').textContent  = 'top performer';
    topStudent = null;
  }
}

// DYNAMIC DOM TABLE

function renderTable() {
  tableBody.innerHTML = ''; 

  // Filter by search input
  const term     = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(term) ||
    s.regNo.toLowerCase().includes(term)
  );

  // Show empty state if no results
  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="8" class="empty-state">📭 No student records found.</td>`;
    tableBody.appendChild(tr);
    return;
  }

  // Build each row using DOM methods
  filtered.forEach((student, index) => {
    const tr = document.createElement('tr');

    // Part D: Highlight top student row
    if (topStudent && student.id === topStudent.id) {
      tr.classList.add('top-row');
    }

    // Row number
    const tdNum = document.createElement('td');
    tdNum.textContent = index + 1;
    tdNum.style.color = 'var(--muted)';

    // Full Name (with crown for top student)
    const tdName = document.createElement('td');
    tdName.textContent = student.name;
    tdName.style.fontWeight = '600';
    if (topStudent && student.id === topStudent.id) {
      tdName.textContent += ' 🏆';
    }

    // Reg number
    const tdReg = document.createElement('td');
    tdReg.textContent = student.regNo;
    tdReg.style.color = 'var(--muted)';

    // CAT marks
    const tdCat = document.createElement('td');
    tdCat.textContent = student.cat;

    // Exam marks
    const tdExam = document.createElement('td');
    tdExam.textContent = student.exam;

    // Total marks
    const tdTotal = document.createElement('td');
    tdTotal.textContent  = student.total;
    tdTotal.style.fontFamily = 'var(--mono)';
    tdTotal.style.fontWeight = '700';

    // Grade badge
    const tdGrade = document.createElement('td');
    const badge   = document.createElement('span');
    badge.textContent = student.grade;
    badge.className   = `grade-badge grade-${student.grade}`;
    tdGrade.appendChild(badge);

    // Part D: Delete button
    const tdAction = document.createElement('td');
    const delBtn   = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className   = 'delete-btn';
    delBtn.setAttribute('data-id', student.id); // store id for deletion
    tdAction.appendChild(delBtn);

    // Append all cells to row
    tr.appendChild(tdNum);
    tr.appendChild(tdName);
    tr.appendChild(tdReg);
    tr.appendChild(tdCat);
    tr.appendChild(tdExam);
    tr.appendChild(tdTotal);
    tr.appendChild(tdGrade);
    tr.appendChild(tdAction);

    tableBody.appendChild(tr);
  });
}

// Full update: stats + table + ticker
function fullUpdate() {
  refreshStats();
  renderTable();
  updateTicker();
}


   // FORM SUBMIT
form.addEventListener('submit', function(e) {
  e.preventDefault(); 

  const name  = nameInp.value.trim();
  const regNo = regInp.value.trim();
  const cat   = catInp.value;
  const exam  = examInp.value;

  // Validate first
  if (!validateForm(name, regNo, cat, exam)) return;

  // Create and store student object
  const student = createStudent(name, regNo, cat, exam);
  students.push(student);

  // Clear form
  form.reset();
  errorDiv.textContent = '';

  // Update everything
  fullUpdate();
  showToast();
});

 
// DELETE STUDENT 

tableBody.addEventListener('click', function(e) {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.getAttribute('data-id');
    if (id && confirm('Remove this student record?')) {
      students = students.filter(s => s.id !== id); // remove by unique id
      fullUpdate();
    }
  }
});

// SORT BY TOTAL MARKS (descending)
document.getElementById('sortBtn').addEventListener('click', function() {
  students.sort((a, b) => b.total - a.total);
  fullUpdate();
});

// SEARCH FILTER
searchInput.addEventListener('input', renderTable);

document.getElementById('clearSearch').addEventListener('click', function() {
  searchInput.value = '';
  renderTable();
});

// PRINT 
document.getElementById('printBtn').addEventListener('click', function() {
  window.print();
});

//  TOAST HELPER
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ============================================================
   SAMPLE DATA (remove before final submission)
============================================================ */
(function loadSampleData() {
  const samples = [
    { name: 'Jessica Mwikali',   reg: 'E37-10026-2024', cat: 28, exam: 68 },
    { name: 'Brian Kiprono',  reg: 'E37-10027-2024', cat: 14, exam: 30 },
    { name: 'Cynthia Akinyi', reg: 'E37-10028-2024', cat: 22, exam: 45 },
    { name: 'Daniel Omondi',  reg: 'E37-10029-2024', cat: 30, exam: 70 },
    { name: 'Eunice Wanjiku', reg: 'E37-10030-2024', cat: 9,  exam: 28 },
  ];
  samples.forEach(({ name, reg, cat, exam }) => {
    students.push(createStudent(name, reg, cat, exam));
  });
  fullUpdate();
})();

