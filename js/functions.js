function displayRecords() {
    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    for (let student of students) {

        let status;

        if (student.grade >= 60) {
            status = "Passed";
        } else {
            status = "Failed";
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>${student.grade}%</td>
            <td>${status}</td>
            <td>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;
        
row.querySelector(".delete-btn")
    .addEventListener("click", () => deleteRecord(student.id));
    row.querySelector(".edit-btn")
    .addEventListener("click", () => updateRecord(student.id));
        table.appendChild(row);
    }
}

displayRecords();
function addRecord(event) {
    event.preventDefault();

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const course = document.getElementById("studentCourse").value;
    const grade = Number(document.getElementById("studentGrade").value);

    if (id === "" || name === "" || email === "" || course === "") {
        alert("Please complete all fields.");
        return;
    }

    if (students.some(student => student.id === id)) {
        alert("Student ID already exists.");
        return;
    }

    if (grade < 0 || grade > 100) {
        alert("Grade must be between 0 and 100.");
        return;
    }

    const newStudent = {
        id: id,
        name: name,
        email: email,
        course: course,
        grade: grade
    };

    students.push(newStudent);
    saveRecords();

    displayRecords();
    

    document.getElementById("studentForm").reset();

    alert("Student added successfully!");
}

document.getElementById("studentForm")
    .addEventListener("submit", addRecord);
    function deleteRecord(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmed) {

        students = students.filter(
            student => student.id !== id
        );
saveRecords();
        displayRecords();

        alert("Student deleted successfully!");
    }
}
function updateRecord(id) {

    const student = students.find(
        student => student.id === id
    );

    const newName = prompt("Enter student name:", student.name);

    if (newName === null) {
        return;
    }

    const newGrade = prompt("Enter new grade:", student.grade);

    if (newGrade === null) {
        return;
    }

    if (newName.trim() === "" ||
        newGrade.trim() === "" ||
        !Number.isFinite(Number(newGrade)) ||
        Number(newGrade) < 0 ||
        Number(newGrade) > 100) {

        alert("Please enter valid information.");
        return;
    }

    student.name = newName.trim();
    student.grade = Number(newGrade);
saveRecords();
    displayRecords();

    alert("Student updated successfully!");
}
function filterStudents() {
    const selectedStatus = document.getElementById("statusFilter").value;
    const rows = document.querySelectorAll("#studentTable tr");

    for (let row of rows) {
        const status = row.cells[5].textContent.toLowerCase().trim();

        if (selectedStatus === "all" || status === selectedStatus) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
}

document.getElementById("statusFilter")
    .addEventListener("change", searchRecords);
    function searchRecords() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const statusFilter = document.getElementById("statusFilter").value;
    const rows = document.querySelectorAll("#studentTable tr");

    let found = false;

    for (let row of rows) {
        const text = row.textContent.toLowerCase();
        const status = row.cells[5].textContent.toLowerCase().trim();

        if (text.includes(search) &&
            (statusFilter === "all" || status === statusFilter)) {
            row.style.display = "";
            found = true;
        } else {
            row.style.display = "none";
        }
    }

    document.getElementById("noResults").style.display =
        found ? "none" : "block";
}

document.getElementById("searchInput")
    .addEventListener("input", searchRecords);
    function sortStudents() {
    const order = document.getElementById("gradeSort").value;

    if (order === "highest") {
        students.sort((a, b) => b.grade - a.grade);
    } else if (order === "lowest") {
        students.sort((a, b) => a.grade - b.grade);
    } else {
        students.sort((a, b) => a.id.localeCompare(b.id));
    }

    displayRecords();
    searchRecords();
}

document.getElementById("gradeSort")
    .addEventListener("change", sortStudents);