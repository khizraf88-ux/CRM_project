<?php
// ============================================
// index.php — Backend Entry Point
// This is the first file that runs when you visit the backend URL.
// It simply confirms the API is working.
// ============================================

header("Content-Type: application/json");

echo json_encode([
    "message" => "CRM API is running!",
    "version" => "1.0",
    "endpoints" => [
        "POST /api/login.php"     => "Login with email & password",
        "GET  /api/customers.php" => "Get all customers",
        "POST /api/create.php"    => "Add a new customer",
        "POST /api/update.php"    => "Update a customer",
        "POST /api/delete.php"    => "Delete a customer",
    ]
]);
