<?php

declare(strict_types=1);

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$name = trim($_POST['name'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');
$citySlug = trim($_POST['city_slug'] ?? 'cincinnati-oh-roofing');

if ($name === '' || $phone === '' || $email === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'Invalid email']);
    exit;
}

$lead = [
    'id' => bin2hex(random_bytes(16)),
    'created_at' => gmdate('c'),
    'name' => $name,
    'phone' => $phone,
    'email' => $email,
    'message' => $message,
    'city_slug' => $citySlug,
    'source' => 'website',
    'status' => 'new',
];

$logPath = __DIR__ . '/../logs/leads.log';
file_put_contents($logPath, json_encode($lead) . PHP_EOL, FILE_APPEND | LOCK_EX);

// TODO: Insert into DB table (e.g., MySQL) for persistent querying.
// TODO: Trigger transactional email notification after lead intake.

echo json_encode(['success' => true, 'lead_id' => $lead['id']]);
