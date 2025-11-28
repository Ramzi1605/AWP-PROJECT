<?php

$file = "students.json";

if (!file_exists($file)) {
    die("No students found.");
}

$students = json_decode(file_get_contents($file), true);
$date = date("Y-m-d");
$attendanceFile = "attendance_$date.json";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    if (file_exists($attendanceFile)) {
        die("Attendance for today has already been taken.");
    }

    $attendance = [];

    foreach ($_POST["status"] as $id => $status) {
        $attendance[] = [
            "student_id" => $id,
            "status" => $status
        ];
    }

    file_put_contents($attendanceFile, json_encode($attendance, JSON_PRETTY_PRINT));
    echo "Attendance saved successfully.";
    exit;
}

?>

<form method="post">
    <?php foreach ($students as $student): ?>
        <p>
            <?= $student["name"] ?>
            <label>
                <input type="radio" name="status[<?= $student["student_id"] ?>]" value="present" required> Present
            </label>
            <label>
                <input type="radio" name="status[<?= $student["student_id"] ?>]" value="absent"> Absent
            </label>
        </p>
    <?php endforeach; ?>

    <button type="submit">Save Attendance</button>
</form>
