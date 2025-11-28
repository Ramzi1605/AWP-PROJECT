<?php
$db = require "db_connect.php";

$stmt = $db->prepare("INSERT INTO students (fullname, matricule, group_id) VALUES (?, ?, ?)");
$stmt->execute([$_POST["fullname"], $_POST["matricule"], $_POST["group_id"]]);

echo "Student inserted successfully.";
