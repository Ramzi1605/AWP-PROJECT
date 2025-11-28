<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $student_id = trim($_POST["student_id"]);
    $name = trim($_POST["name"]);
    $group = trim($_POST["group"]);

    if ($student_id === "" || $name === "" || $group === "") {
        die("All fields are required.");
    }

    $file = "students.json";
    $students = [];

    if (file_exists($file)) {
        $students = json_decode(file_get_contents($file), true);
    }

    $students[] = [
        "student_id" => $student_id,
        "name" => $name,
        "group" => $group
    ];

    file_put_contents($file, json_encode($students, JSON_PRETTY_PRINT));

    echo "Student added successfully.";
}

?>

<form method="post">
    <input type="text" name="student_id" placeholder="Student ID"><br>
    <input type="text" name="name" placeholder="Name"><br>
    <input type="text" name="group" placeholder="Group"><br>
    <button type="submit">Add Student</button>
</form>
