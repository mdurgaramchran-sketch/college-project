let student = null;

let totalClasses = 0;
let presentClasses = 0;
let absentClasses = 0;

function showPage(page) {

    let pages = [
        "home", "register", "login",
        "dashboard", "attendance", "results"
    ];

    pages.forEach(function(id) {
        document.getElementById(id).hidden = true;
    });

    document.getElementById(page).hidden = false;
}

function registerStudent(event) {

    event.preventDefault();

    student = {
        name: document.getElementById("regname").value,
        roll: document.getElementById("regroll").value,
        email: document.getElementById("regemail").value,
        course: document.getElementById("regcourse").value,
        password: document.getElementById("regpass").value
    };

    document.getElementById("regmessage").textContent =
        "Registration Successful!";

    event.target.reset();
}

function loginStudent(event) {

    event.preventDefault();

    let roll = document.getElementById("loginroll").value;
    let pass = document.getElementById("loginpass").value;

    if (student && roll === student.roll &&
        pass === student.password) {

        document.getElementById("welcome").textContent =
            "Welcome " + student.name;

        document.getElementById("profile").textContent =
            "Name: " + student.name +
            " | Roll: " + student.roll +
            " | Email: " + student.email +
            " | Course: " + student.course;

        document.getElementById("loginmessage").textContent = "";

        showPage("dashboard");

    } else {

        document.getElementById("loginmessage").textContent =
            "Invalid details. Register first or check your login.";
    }
}

function logout() {
    showPage("home");
}

function markAttendance() {

    let name = document.getElementById("attName").value.trim();
    let roll = document.getElementById("attRoll").value.trim();
    let status = document.getElementById("attStatus").value;

    if (name === "" || roll === "") {
        alert("Please enter student details!");
        return;
    }

    totalClasses++;

    if (status === "Present") {
        presentClasses++;
    } else {
        absentClasses++;
    }

    let percentage =
        (presentClasses / totalClasses) * 100;

    document.getElementById("total").textContent =
        "Total Classes: " + totalClasses;

    document.getElementById("present").textContent =
        "Present: " + presentClasses;

    document.getElementById("absent").textContent =
        "Absent: " + absentClasses;

    document.getElementById("percentage").textContent =
        "Attendance: " + percentage.toFixed(2) + "%";

    let record = document.createElement("p");
    record.textContent = name + " - " + roll + " - " + status;

    document.getElementById("records").appendChild(record);

    document.getElementById("attName").value = "";
    document.getElementById("attRoll").value = "";
}

function showResult() {

    let name = document.getElementById("examName").value.trim();
    let roll = document.getElementById("examRoll").value.trim();
    let marksInput = document.getElementById("marks").value;

    if (name === "" || roll === "" || marksInput === "") {
        alert("Please enter all details!");
        return;
    }

    let marks = Number(marksInput);

    if (marks < 0 || marks > 100) {
        alert("Enter marks between 0 and 100!");
        return;
    }

    document.getElementById("student").textContent =
        "Student Name: " + name;

    document.getElementById("rollno").textContent =
        "Roll Number: " + roll;

    document.getElementById("mark").textContent =
        "Marks: " + marks + "/100";

    let grade;

    if (marks >= 90) {
        grade = "A Grade";
    } else if (marks >= 75) {
        grade = "B Grade";
    } else if (marks >= 60) {
        grade = "C Grade";
    } else if (marks >= 35) {
        grade = "D Grade";
    } else {
        grade = "Fail";
    }

    document.getElementById("grade").textContent =
        "Grade: " + grade;

    document.getElementById("resultStatus").textContent =
        marks >= 35 ? "PASS" : "FAIL";
}

showPage("home");