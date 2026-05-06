<?php
require_once __DIR__ . '/../../config/bootstrap.php'; require_login();
$fullName = post('full_name'); $phone = post('phone'); $dob = post('dob'); $address = post('address'); $city = post('city'); $state = post('state'); $license = post('license_number');
if (strlen($fullName) < 3) xml_response('error', 'Full name should be at least 3 characters.');
$stmt = $pdo->prepare('UPDATE users SET full_name = ?, phone = ?, dob = ?, address = ?, city = ?, state = ?, license_number = ? WHERE id = ?');
$stmt->execute([$fullName, $phone, $dob ?: null, $address, $city, $state, $license, current_user_id()]);
xml_response('success', 'Profile updated successfully.');
