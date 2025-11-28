<?php

$config = require "config.php";

try {
    $pdo = new PDO(
        "mysql:host={$config['host']};dbname={$config['dbname']}",
        $config['user'],
        $config['pass']
    );

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    return $pdo;

} catch (PDOException $e) {
    file_put_contents("error.log", $e->getMessage(), FILE_APPEND);
    die("Connection failed.");
}
