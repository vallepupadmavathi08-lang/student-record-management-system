
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents(data = students) {

    studentList.innerHTML = "";

    data.forEach((student) => {

        const index = students.findIndex(
            s => s.id === student.id
        );

        const row = document.createElement("tr");

        [
            student.roll,
            student.name,
            student.course,
            student.email,
            student.phone
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editStudent(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteStudent(index);

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);

        row.appendChild(actionCell);
        studentList.appendChild(row);
    });

    document.getElementById("total").textContent =
        "Total Students: " + students.length;
}

// Add or Update Student
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const editIndex = document.getElementById("editIndex").value;

    const student = {
        id: editIndex !== ""
            ? students[Number(editIndex)].id
            : Date.now(),

        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        course: document.getElementById("course").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim()
    };

    // Check duplicate roll number
    const duplicate = students.some((s, i) =>
        s.roll.toLowerCase() === student.roll.toLowerCase() &&
        i !== Number(editIndex)
    );

    if (duplicate) {
        alert("Roll number already exists!");
        return;
    }

    if (editIndex !== "") {
        students[Number(editIndex)] = student;
        alert("Student updated successfully!");
    } else {
        students.push(student);
        alert("Student added successfully!");
    }

    saveData();
    displayStudents();
    form.reset();

    document.getElementById("editIndex").value = "";
    document.getElementById("submitBtn").textContent = "Add Student";
});

// Edit Student
function editStudent(index) {

    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("course").value = student.course;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;

    document.getElementById("editIndex").value = index;

    document.getElementById("submitBtn").textContent =
        "Update Student";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete Student
function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        saveData();
        displayStudents();

        alert("Student deleted successfully!");
    }
}

// Search Student
search.addEventListener("input", function() {

    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.roll.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

// Initial Display
displayStudents();
