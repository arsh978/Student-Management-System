function updateDashboard() {
    let total = students.length;
    let totalGrades = 0;
    let passed = 0;
    let failed = 0;

    for (let student of students) {
        totalGrades += Number(student.grade);

        if (student.grade >= 60) {
            passed++;
        } else {
            failed++;
        }
    }

    let average = total > 0 ? totalGrades / total : 0;

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("averageGrade").textContent = average.toFixed(2) + "%";

    document.getElementById("passedStudents").textContent = passed;

    document.getElementById("failedStudents").textContent = failed;
}

updateDashboard();