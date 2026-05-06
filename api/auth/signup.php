<?php
require_once __DIR__ . '/../../config/bootstrap.php';
$name = post('name'); $email = strtolower(post('email')); $password = post('password');
if (strlen($name) < 3 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) xml_response('error', 'Invalid signup details.');
$exists = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1'); $exists->execute([$email]);
if ($exists->fetch()) xml_response('error', 'Email is already registered.');
$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $pdo->prepare('INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)');
$stmt->execute([$name, $email, $hash]); $_SESSION['user_id'] = (int) $pdo->lastInsertId();
xml_response('success', 'Account created successfully.');
