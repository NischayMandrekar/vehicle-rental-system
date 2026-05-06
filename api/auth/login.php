<?php
require_once __DIR__ . '/../../config/bootstrap.php';
$email = strtolower(post('email')); $password = post('password');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) xml_response('error', 'Invalid email or password.');
$stmt = $pdo->prepare('SELECT id, password_hash FROM users WHERE email = ? LIMIT 1'); $stmt->execute([$email]); $user = $stmt->fetch();
if (!$user || !password_verify($password, $user['password_hash'])) xml_response('error', 'Invalid email or password.');
$_SESSION['user_id'] = (int) $user['id']; xml_response('success', 'Login successful.');
