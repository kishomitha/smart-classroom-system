const students = [
  { name: "Student 1", present: false },
  { name: "Student 2", present: false },
  { name: "Student 3", present: false },
  { name: "Student 4", present: false },
  { name: "Student 5", present: false }
];

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("loginMsg");

  if (username === "admin" && password === "1234") {
    msg.textContent = "Login successful!";
    msg.style.color = "green";
    document.getElementById("dashboard").classList.remove("hidden");
    loadStudents();
    loadAssignments();
  } else {
    msg.textContent = "Invalid username or password";
    msg.style.color = "red";
  }
}

function loadStudents() {
  const studentList = document.getElementById("studentList");
  studentList.innerHTML = "";

  students.forEach((student, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${student.name}
      <button onclick="markAttendance(${index}, true)">Present</button>
      <button onclick="markAttendance(${index}, false)">Absent</button>
      <span> - ${student.present ? "Present" : "Absent"}</span>
    `;
    studentList.appendChild(li);
  });

  updateCounts();
}

function markAttendance(index, status) {
  students[index].present = status;
  loadStudents();
}

function updateCounts() {
  const presentCount = students.filter(s => s.present).length;
  const absentCount = students.length - presentCount;

  document.getElementById("presentCount").textContent = presentCount;
  document.getElementById("absentCount").textContent = absentCount;
  document.getElementById("totalStudents").textContent = students.length;
}

function addAssignment() {
  const input = document.getElementById("assignmentInput");
  const assignment = input.value.trim();

  if (assignment !== "") {
    let assignments = JSON.parse(localStorage.getItem("assignments")) || [];
    assignments.push(assignment);
    localStorage.setItem("assignments", JSON.stringify(assignments));
    input.value = "";
    loadAssignments();
  }
}

function loadAssignments() {
  const list = document.getElementById("assignmentList");
  list.innerHTML = "";

  let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

  assignments.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function toggleDevice(device) {
  const status = document.getElementById("deviceStatus");
  status.textContent = device + " toggled successfully!";
}