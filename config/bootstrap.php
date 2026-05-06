<?php
session_start();
require_once __DIR__ . '/database.php';
header('Content-Type: application/xml; charset=UTF-8');
function xml_response($status, $message = '', $payload = '') {
    $message = htmlspecialchars($message, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    echo "<?xml version=\"1.0\" encoding=\"UTF-8\"?>";
    echo "<response><status>{$status}</status>";
    if ($message !== '') echo "<message>{$message}</message>";
    if ($payload !== '') echo $payload;
    echo "</response>";
    exit;
}
function esc($value) { return htmlspecialchars((string) $value, ENT_XML1 | ENT_QUOTES, 'UTF-8'); }
function current_user_id() { return $_SESSION['user_id'] ?? null; }
function require_login() { if (!current_user_id()) { http_response_code(401); xml_response('error', 'Please login first.'); } }
function post($key, $default = '') { return trim($_POST[$key] ?? $default); }
