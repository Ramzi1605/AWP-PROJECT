<?php
$db = require "db_connect.php";

$stmt = $db->prepare("UPDATE attendance_sessions SET status='closed' WHERE id=?");
$stmt->execute([$_POST["id"]]);

echo "Session closed successfully.";
