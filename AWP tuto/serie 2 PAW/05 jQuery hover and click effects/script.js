$(document).ready(function () {

    // ----------- HOVER EFFECT -----------
    $("#attendanceTable tr").hover(
        function () {
            // ignore header row
            if ($(this).index() !== 0) {
                $(this).addClass("hoverRow");
            }
        },
        function () {
            $(this).removeClass("hoverRow");
        }
    );

    // ----------- CLICK EVENT -----------
    $("#attendanceTable tr").click(function () {

        if ($(this).index() === 0) return; // ignore header row

        let last = $(this).find("td:eq(0)").text().trim();
        let first = $(this).find("td:eq(1)").text().trim();

        // calcul abs S1..S6
        let absences = 0;
        for (let i = 2; i <= 7; i++) {
            let cell = $(this).find("td:eq(" + i + ")").text().trim();
            if (cell === "") absences++;
        }

        alert("Student: " + first + " " + last +
              "\nAbsences: " + absences);
    });

});