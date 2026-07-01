<?php
// ============================================
// db.php — Database Connection Configuration
// This file connects PHP to your MySQL database using PDO.
// PDO = PHP Data Objects (a safe way to talk to databases)
// ============================================

// --- Database Settings ---
// Change these if your MySQL credentials are different
$host = "localhost";       // Where MySQL is running
$dbname = "crm_db";        // The database name we created
$username = "root";        // MySQL username (default for local)
$password = "";            // MySQL password (empty for XAMPP/WAMP default)

try {
    // Create a PDO connection to MySQL
    // PDO is safer than old mysql_* functions because it prevents SQL injection
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,           // Show errors
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,      // Return arrays with column names
            PDO::ATTR_EMULATE_PREPARES => false,                   // Use real prepared statements
        ]
    );

    // --- Auto-seed: Create default admin user if none exists ---
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
    $result = $stmt->fetch();
    if ($result['count'] == 0) {
        // password_hash() securely encrypts the password
        $hashedPassword = password_hash("admin123", PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
        $stmt->execute(["Admin", "admin@crm.com", $hashedPassword]);
    }
} catch (PDOException $e) {
    // If connection fails, return a JSON error and stop
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed: " . $e->getMessage()]);
    exit;
}
