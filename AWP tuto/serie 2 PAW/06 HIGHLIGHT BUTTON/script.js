$(document).ready(function () {

    $("#highlightBtn").click(function () {

        $("#studentsTable tr").each(function (index) {

            if (index === 0) return;

            let average = parseFloat($(this).find("td:eq(2)").text());

            if (average >= 14) {
                $(this).addClass("excellent");
            }
        });

    });

});