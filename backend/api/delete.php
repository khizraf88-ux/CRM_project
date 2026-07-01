<?php
// ============================================
// delete.php — Delete a Customer (DELETE)
// Method: POST
// Body: { "id": 1 }
// Returns: success message
// ============================================

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Only POST method is allowed"]);
    exit;
}

require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents("php://input"), true);

// Validate: ID is required
if (empty($data['id'])) {
    http_response_code(400);
    echo json_encode(["error" => "Customer ID is required"]);
    exit;
}

try {
    // Delete the customer from the database
    $stmt = $pdo->prepare("DELETE FROM customers WHERE id = ?");
    $stmt->execute([(int)$data['id']]);

    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode(["error" => "Customer not found"]);
        exit;
    }

    echo json_encode([
        "success" => true,
        "message" => "Customer deleted successfully",
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to delete customer: " . $e->getMessage()]);
}
