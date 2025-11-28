document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // Clear errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("successMsg").textContent = "";

    let id = document.getElementById("studentId").value.trim();
    let last = document.getElementById("lastName").value.trim();
    let first = document.getElementById("firstName").value.trim();
    let email = document.getElementById("email").value.trim();

    // Validation ----------
    if (id === "" || !/^[0-9]+$/.test(id)) {
        document.getElementById("idError").textContent = "ID must contain only numbers.";
        valid = false;
    }

    if (last === "" || !/^[A-Za-z]+$/.test(last)) {
        document.getElementById("lastError").textContent = "Last name must contain only letters.";
        valid = false;
    }

    if (first === "" || !/^[A-Za-z]+$/.test(first)) {
        document.getElementById("firstError").textContent = "First name must contain only letters.";
        valid = false;
    }

    if (email === "" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        document.getElementById("emailError").textContent = "Invalid email format.";
        valid = false;
    }

    if (!valid) return;

    // ---------------- ADD TO TABLE ----------------
    let table = document.getElementById("attendanceTable");
    let row = table.insertRow(-1);

    row.insertCell(0).textContent = id;
    row.insertCell(1).textContent = last;
    row.insertCell(2).textContent = first;

    // Empty attendance + participation columns
    for (let i = 0; i < 12; i++) {
        row.insertCell(3 + i).textContent = "";
    }

    // Absences + participation default 0
    row.insertCell(15).textContent = "0";
    row.insertCell(16).textContent = "0";

    // Success message
    document.getElementById("successMsg").textContent =
        "Student added successfully!";

    // Clear form
    document.getElementById("studentForm").reset();
});
