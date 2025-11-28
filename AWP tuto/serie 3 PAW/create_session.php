<?php
$db = require "db_connect.php";

$stmt = $db->prepare("
    INSERT INTO attendance_sessions (course_id, group_id, date, opened_by, status)
    VALUES (?, ?, CURDATE(), ?, 'open')
");

$stmt->execute([
    $_POST["course_id"],
    $_POST["group_id"],
    $_POST["opened_by"]
]);

echo "Session ID: " . $db->lastInsertId();
