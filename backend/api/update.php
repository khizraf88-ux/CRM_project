<?php
// ============================================
// update.php — Update an Existing Customer (UPDATE)
// Method: POST (we use POST instead of PUT for simplicity)
// Body: { "id": 1, "name": "...", "email": "...", ... }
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

// Validate: ID is required to know WHICH customer to update
if (empty($data['id'])) {
    http_response_code(400);
    echo json_encode(["error" => "Customer ID is required"]);
    exit;
}

// Validate required fields
$errors = [];
if (empty($data['name']))  $errors[] = "Name is required";
if (empty($data['email'])) $errors[] = "Email is required";

if (!empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Invalid email format";
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(["error" => implode(", ", $errors)]);
    exit;
}

try {
    // Update the customer's data in the database
    $stmt = $pdo->prepare(
        "UPDATE customers SET name=?, email=?, phone=?, company=?, status=? WHERE id=?"
    );
    $stmt->execute([
        trim($data['name']),
        trim($data['email']),
        trim($data['phone'] ?? ''),
        trim($data['company'] ?? ''),
        $data['status'] ?? 'active',
        (int)$data['id'],
    ]);

    // Check if any row was actually updated
    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode(["error" => "Customer not found"]);
        exit;
    }

    echo json_encode([
        "success" => true,
        "message" => "Customer updated successfully",
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to update customer: " . $e->getMessage()]);
}
