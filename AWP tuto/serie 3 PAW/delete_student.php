<?php
$db = require "db_connect.php";

$stmt = $db->prepare("DELETE FROM students WHERE id=?");
$stmt->execute([$_POST["id"]]);

echo "Student deleted.";
