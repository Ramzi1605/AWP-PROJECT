document.getElementById("studentForm").addEventListener("submit", function(e) {

    let valid = true;

    // Clear previous errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    let id = document.getElementById("studentId").value.trim();
    let last = document.getElementById("lastName").value.trim();
    let first = document.getElementById("firstName").value.trim();
    let email = document.getElementById("email").value.trim();

    // Student ID
    if (id === "" || !/^[0-9]+$/.test(id)) {
        document.getElementById("idError").textContent = "ID must contain only numbers.";
        valid = false;
    }

    // Last Name
    if (last === "" || !/^[A-Za-z]+$/.test(last)) {
        document.getElementById("lastError").textContent = "Last Name must contain only letters.";
        valid = false;
    }

    // First Name
    if (first === "" || !/^[A-Za-z]+$/.test(first)) {
        document.getElementById("firstError").textContent = "First Name must contain only letters.";
        valid = false;
    }

    // Email
    if (email === "" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        document.getElementById("emailError").textContent = "Invalid email format.";
        valid = false;
    }

    if (!valid) {
        e.preventDefault(); // prevent submit
    }

});
