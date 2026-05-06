<?php
require_once __DIR__ . '/../../config/bootstrap.php';
if (!current_user_id()) xml_response('success', '', '<auth><is_logged_in>false</is_logged_in></auth>');
$stmt = $pdo->prepare('SELECT id, full_name, email, phone, dob, address, city, state, license_number FROM users WHERE id = ?');
$stmt->execute([current_user_id()]); $user = $stmt->fetch();
if (!$user) { session_destroy(); xml_response('success', '', '<auth><is_logged_in>false</is_logged_in></auth>'); }
$xml = '<auth><is_logged_in>true</is_logged_in><user>'; foreach ($user as $k => $v) $xml .= '<' . $k . '>' . esc($v ?? '') . '</' . $k . '>'; $xml .= '</user></auth>';
xml_response('success', '', $xml);
