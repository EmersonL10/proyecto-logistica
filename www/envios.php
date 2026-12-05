<?php
header("Content-Type: application/json; charset=UTF-8");

$host = getenv("DB_HOST");
$port = (int) getenv("DB_PORT");
$database = getenv("DB_NAME");
$user = getenv("DB_USER");
$password = getenv("DB_PASSWORD");

$conexion = new mysqli($host, $user, $password, $database, $port);
$conexion->set_charset("utf8mb4");

$sql = "SELECT * FROM envios";
$resultado = $conexion->query($sql);

$envios = [];

while ($fila = $resultado->fetch_assoc()) {
    $envios[] = $fila;
}

echo json_encode($envios, JSON_UNESCAPED_UNICODE);

$conexion->close();