<?php
header("Content-Type: application/json; charset=UTF-8");

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    // Obtener las variables de entorno
    $host = getenv("DB_HOST");
    $port = (int) getenv("DB_PORT");
    $database = getenv("DB_NAME");
    $user = getenv("DB_USER");
    $password = getenv("DB_PASSWORD");

    // Establecer la conexión con MySQL
    $conexion = new mysqli(
        $host,
        $user,
        $password,
        $database,
        $port
    );

    // Configurar la codificación
    $conexion->set_charset("utf8mb4");

    // Consultar los registros
    $sql = "SELECT * FROM envios ORDER BY id ASC";

    $resultado = $conexion->query($sql);

    // Almacenar los registros
    $envios = [];

    while ($fila = $resultado->fetch_assoc()) {
        $envios[] = $fila;
    }

    // Devolver los datos en formato JSON
    echo json_encode(
        $envios,
        JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR
    );

    // Cerrar la conexión
    $conexion->close();

} catch (Exception $error) {

    // Registrar el error internamente
    error_log($error->getMessage());

    // Devolver un error HTTP 500
    http_response_code(500);

    echo json_encode([
        "error" => "No se pudieron consultar los envíos."
    ], JSON_UNESCAPED_UNICODE);
}
