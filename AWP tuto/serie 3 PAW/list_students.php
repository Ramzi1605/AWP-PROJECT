<?php
$db = require "db_connect.php";

$students = $db->query("SELECT * FROM students")->fetchAll();

foreach ($students as $s) {
    echo $s["id"] . " - " . $s["fullname"] . "<br>";
}
