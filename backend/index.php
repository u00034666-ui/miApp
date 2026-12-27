<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$conn = new mysqli("db", "root", "root123", "bd_ventas");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Error de conexión: " . $conn->connect_error]);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents("php://input"), true);

switch ($method) {
    case 'GET':
        $res = $conn->query("SELECT id, nombre, apePaterno, apeMaterno, user, estado FROM usuarios");
        $data = [];
        while ($row = $res->fetch_assoc()) $data[] = $row;
        echo json_encode($data);
        break;

    case 'POST':
        $stmt = $conn->prepare("INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado) VALUES (?, ?, ?, ?, ?, ?)");
        $estado = isset($input['estado']) ? (int)$input['estado'] : 1;
        $hash = password_hash($input['password'], PASSWORD_BCRYPT);
        $stmt->bind_param("sssssi", $input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $hash, $estado);
        if ($stmt->execute()) {
            echo json_encode(["mensaje" => "Usuario registrado", "id" => $stmt->insert_id]);
        } else {
            http_response_code(400);
            echo json_encode(["error" => $stmt->error]);
        }
        break;

    case 'PUT':
        $stmt = $conn->prepare("UPDATE usuarios SET nombre=?, apePaterno=?, apeMaterno=?, user=?, estado=? WHERE id=?");
        $stmt->bind_param("ssssii", $input['nombre'], $input['apePaterno'], $input['apeMaterno'], $input['user'], $input['estado'], $input['id']);
        if ($stmt->execute()) {
            echo json_encode(["mensaje" => "Usuario actualizado"]);
        } else {
            http_response_code(400);
            echo json_encode(["error" => $stmt->error]);
        }
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? (int)$_GET['id'] : (int)($input['id'] ?? 0);
        $stmt = $conn->prepare("DELETE FROM usuarios WHERE id=?");
        $stmt->bind_param("i", $id);
        if ($stmt->execute()) {
            echo json_encode(["mensaje" => "Usuario eliminado"]);
        } else {
            http_response_code(400);
            echo json_encode(["error" => $stmt->error]);
        }
        break;
}
$conn->close();
?>
