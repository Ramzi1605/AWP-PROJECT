document.getElementById("reportBtn").addEventListener("click", function () {

    let table = document.getElementById("attendanceTable");
    let totalStudents = table.rows.length - 1;

    let present = 0;
    let participation = 0;

    for (let i = 1; i < table.rows.length; i++) {
        let row = table.rows[i];

        // Count ✓ in S1..S6
        for (let c = 1; c <= 6; c++) {
            if (row.cells[c].textContent.trim() === "✓") present++;
        }

        // Count ✓ in P1..P6
        for (let c = 7; c <= 12; c++) {
            if (row.cells[c].textContent.trim() === "✓") participation++;
        }
    }

    // Show numeric results
    document.getElementById("totalStudents").textContent =
        "Total Students: " + totalStudents;

    document.getElementById("presentCount").textContent =
        "Total Presences: " + present;

    document.getElementById("participationCount").textContent =
        "Total Participations: " + participation;

    document.getElementById("reportSection").style.display = "block";

    // ------------------ CHART ------------------
    let ctx = document.getElementById("attendanceChart");

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["Students", "Presence", "Participation"],
            datasets: [{
                label: "Attendance Statistics",
                data: [totalStudents, present, participation]
            }]
        }
    });
});