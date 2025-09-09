let students = [];

function addStudent() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const grade = document.getElementById("grade").value;

  if (name === "" || age === "" || grade === "") {
    alert("Please fill all fields!");
    return;
  }

  const student = { name, age, grade };
  students.push(student);

  displayStudents();

  // Clear form
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("grade").value = "";
}

function displayStudents() {
  const list = document.getElementById("studentList");
  list.innerHTML = "";

  if (students.length === 0) {
    list.innerHTML = "<li>No students added yet!</li>";
    return;
  }

  students.forEach((student, index) => {
    const li = document.createElement("li");
    li.classList.add("studentCard");

    li.innerHTML = `
      <div class="studentinfo">
        <strong>${student.name}</strong>
        <span>Age: ${student.age}</span>
        <span>Grade: ${student.grade}</span>
      </div>
      <div class="studentact">
        <button class="editbtn" onclick="editStudent(${index})">Edit</button>
        <button class="deletebtn" onclick="deleteStudent(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  displayStudents();
}

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("age").value = student.age;
  document.getElementById("grade").value = student.grade;
  students.splice(index, 1); // remove temporarily until re-added
  displayStudents();
}
function deleteStudent(index) {
  students.splice(index, 1);
  displayStudents();
}

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("age").value = student.age;
  document.getElementById("grade").value = student.grade;

  editIndex = index;

  // Show Update button, hide Add button
  document.getElementById("addBtn").style.display = "none";
  document.getElementById("updateBtn").style.display = "inline-block";
}

function updateStudent() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const grade = document.getElementById("grade").value;

  if (name === "" || age === "" || grade === "") {
    alert("Please fill all fields!");
    return;
  }

  students[editIndex] = { name, age, grade };
  displayStudents();
  clearForm();

  // Reset buttons
  document.getElementById("addBtn").style.display = "inline-block";
  document.getElementById("updateBtn").style.display = "none";
  editIndex = -1;
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("grade").value = "";
}