<?php
// ============================================
// create.php — Add a New Customer (CREATE)
// Method: POST
// Body: { "name": "...", "email": "...", "phone": "...", "company": "...", "status": "..." }
// Returns: the new customer's data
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

// Read JSON body from React
$data = json_decode(file_get_contents("php://input"), true);

// --- Validation ---
// Check required fields
$errors = [];
if (empty($data['name']))  $errors[] = "Name is required";
if (empty($data['email'])) $errors[] = "Email is required";

// Validate email format
if (!empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Invalid email format";
}

// If there are validation errors, return them
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(["error" => implode(", ", $errors)]);
    exit;
}

try {
    // Insert the new customer into the database
    $stmt = $pdo->prepare(
        "INSERT INTO customers (name, email, phone, company, status) VALUES (?, ?, ?, ?, ?)"
    );
    $stmt->execute([
        trim($data['name']),
        trim($data['email']),
        trim($data['phone'] ?? ''),
        trim($data['company'] ?? ''),
        $data['status'] ?? 'active',
    ]);

    // Get the ID of the newly created customer
    $newId = $pdo->lastInsertId();

    echo json_encode([
        "success" => true,
        "message" => "Customer created successfully",
        "customer" => [
            "id" => (int)$newId,
            "name" => $data['name'],
            "email" => $data['email'],
        ]
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to create customer: " . $e->getMessage()]);
}
