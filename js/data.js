let students = [
    {
        id: "S101",
        name: "Simran Kaur",
        email: "simran@example.com",
        course: "Mobile Applications",
        grade: 85
    },
    {
        id: "S102",
        name: "Jessica Smith",
        email: "jessica@example.com",
        course: "Early Childhood Education",
        grade: 92
    },
    {
        id: "S103",
        name: "Daniel Brown",
        email: "daniel@example.com",
        course: "Computer Science",
        grade: 55
    }
];
const savedStudents = localStorage.getItem("students");

if (savedStudents !== null) {
    students = JSON.parse(savedStudents);
}

function saveRecords() {
    localStorage.setItem("students", JSON.stringify(students));
}