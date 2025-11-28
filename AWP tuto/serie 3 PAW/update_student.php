<?php
$db = require "db_connect.php";

$stmt = $db->prepare("UPDATE students SET fullname=? WHERE id=?");
$stmt->execute([$_POST["fullname"], $_POST["id"]]);

echo "Student updated.";
