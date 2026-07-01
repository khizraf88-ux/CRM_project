<?php
// ============================================
// login.php — Handles User Login
// Method: POST
// Body: { "email": "...", "password": "..." }
// Returns: user data on success, error on failure
// ============================================

// --- CORS Headers ---
// These let the React frontend (different port) talk to this PHP backend
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request (browser sends this before POST)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only accept POST requests for login
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Only POST method is allowed"]);
    exit;
}

// Include database connection
require_once __DIR__ . '/../config/db.php';

// Read the JSON data sent from React (via axios)
$data = json_decode(file_get_contents("php://input"), true);

// Check if email and password were provided
if (empty($data['email']) || empty($data['password'])) {
    http_response_code(400);
    echo json_encode(["error" => "Email and password are required"]);
    exit;
}

$email = trim($data['email']);
$password = $data['password'];

try {
    // Find the user by email
    // We use a PREPARED STATEMENT (?) to prevent SQL injection attacks
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    // Check if user exists AND password matches
    // password_verify() compares the plain password with the hashed version
    if ($user && password_verify($password, $user['password'])) {
        // Login successful! Return user data (without the password)
        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "user" => [
                "id" => $user['id'],
                "name" => $user['name'],
                "email" => $user['email'],
            ]
        ]);
    } else {
        // Wrong email or password
        http_response_code(401);
        echo json_encode(["error" => "Invalid email or password"]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error: " . $e->getMessage()]);
}
