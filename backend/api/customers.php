<?php
// ============================================
// customers.php — Get All Customers (READ)
// Method: GET
// Optional query params: ?search=name&status=active
// Returns: array of customer objects
// ============================================

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../config/db.php';

try {
    // Start building the SQL query
    $sql = "SELECT * FROM customers WHERE 1=1";
    $params = [];

    // --- Search Filter ---
    // If ?search=something is in the URL, filter by name, email, or company
    if (!empty($_GET['search'])) {
        $searchTerm = "%" . trim($_GET['search']) . "%";
        $sql .= " AND (name LIKE ? OR email LIKE ? OR company LIKE ?)";
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $params[] = $searchTerm;
    }

    // --- Status Filter ---
    // If ?status=active is in the URL, filter by status
    if (!empty($_GET['status']) && $_GET['status'] !== 'all') {
        $sql .= " AND status = ?";
        $params[] = $_GET['status'];
    }

    // Order by newest first
    $sql .= " ORDER BY created_at DESC";

    // Execute the query with parameters
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $customers = $stmt->fetchAll();

    // Also get some stats for the dashboard
    $totalStmt = $pdo->query("SELECT COUNT(*) as total FROM customers");
    $total = $totalStmt->fetch()['total'];

    $activeStmt = $pdo->query("SELECT COUNT(*) as count FROM customers WHERE status='active'");
    $activeCount = $activeStmt->fetch()['count'];

    $leadStmt = $pdo->query("SELECT COUNT(*) as count FROM customers WHERE status='lead'");
    $leadCount = $leadStmt->fetch()['count'];

    $inactiveStmt = $pdo->query("SELECT COUNT(*) as count FROM customers WHERE status='inactive'");
    $inactiveCount = $inactiveStmt->fetch()['count'];

    // Return everything as JSON
    echo json_encode([
        "success" => true,
        "customers" => $customers,
        "stats" => [
            "total" => (int)$total,
            "active" => (int)$activeCount,
            "leads" => (int)$leadCount,
            "inactive" => (int)$inactiveCount,
        ]
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Failed to fetch customers: " . $e->getMessage()]);
}
