function processAttendance() {
    let table = document.getElementById("attendanceTable");

    for (let i = 1; i < table.rows.length; i++) {
        let row = table.rows[i];

        let absences = 0;
        let participation = 0;

        // Sessions S1-S6 = columns 2 to 7
        for (let c = 2; c <= 7; c++) {
            if (row.cells[c].textContent.trim() === "") absences++;
        }

        // Participation P1-P6 = columns 8 to 13
        for (let c = 8; c <= 13; c++) {
            if (row.cells[c].textContent.trim() === "✓") participation++;
        }

        // Write results
        row.cells[14].textContent = absences + " Abs";
        row.cells[15].textContent = participation + " Par";

        // Message + row color
        let msg = "";
        if (absences < 3) {
            msg = "Good attendance – Excellent participation";
            row.classList.add("green");
        } else if (absences <= 4) {
            msg = "Warning – attendance low – You need to participate more";
            row.classList.add("yellow");
        } else {
            msg = "Excluded – too many absences – You need to participate more";
            row.classList.add("red");
        }

        row.cells[16].textContent = msg;
    }
}

window.onload = processAttendance;