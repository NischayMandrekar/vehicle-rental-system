<?php
require_once __DIR__ . '/../../config/bootstrap.php'; require_login();
$vehicleId = (int) post('vehicle_id', '0'); $start = post('start_date'); $end = post('end_date'); $pickup = post('pickup_location'); $drop = post('drop_location'); $notes = post('notes');
if ($vehicleId <= 0 || !$start || !$end || !$pickup || !$drop) xml_response('error', 'Please fill all required booking fields.');
if (strtotime($end) < strtotime($start)) xml_response('error', 'End date must be after start date.');
$userStmt = $pdo->prepare('SELECT full_name, email, phone, license_number FROM users WHERE id = ? LIMIT 1');
$userStmt->execute([current_user_id()]);
$user = $userStmt->fetch();
if (!$user) xml_response('error', 'User not found.');
if (!$user['phone'] || !$user['license_number']) {
    xml_response('error', 'Please complete phone number and driving license in your profile before booking.');
}
$vStmt = $pdo->prepare('SELECT id, daily_rate, security_deposit, is_available FROM vehicles WHERE id = ? LIMIT 1'); $vStmt->execute([$vehicleId]); $vehicle = $vStmt->fetch();
if (!$vehicle) xml_response('error', 'Vehicle not found.'); if ((int) $vehicle['is_available'] !== 1) xml_response('error', 'Vehicle is currently not available.');
$conflict = $pdo->prepare("SELECT id FROM bookings WHERE vehicle_id = ? AND status IN ('active', 'pending') AND NOT (end_date < ? OR start_date > ?) LIMIT 1"); $conflict->execute([$vehicleId, $start, $end]);
if ($conflict->fetch()) xml_response('error', 'Vehicle already booked for selected dates.');
$days = max(1, (int) ((strtotime($end) - strtotime($start)) / 86400) + 1); $subtotal = $days * (float) $vehicle['daily_rate']; $total = $subtotal + (float) $vehicle['security_deposit'];
$bookingCode = 'BK-' . str_pad((string) random_int(1, 9999), 4, '0', STR_PAD_LEFT);
$insert = $pdo->prepare('INSERT INTO bookings (booking_code, user_id, vehicle_id, start_date, end_date, days_count, pickup_location, drop_location, notes, subtotal_amount, deposit_amount, total_amount, status, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
$insert->execute([$bookingCode, current_user_id(), $vehicleId, $start, $end, $days, $pickup, $drop, $notes, $subtotal, $vehicle['security_deposit'], $total, 'active', 'unpaid']);
$pdo->prepare('UPDATE vehicles SET is_available = 0 WHERE id = ?')->execute([$vehicleId]);
xml_response('success', 'Booking created successfully.', '<booking><id>' . esc($pdo->lastInsertId()) . '</id></booking>');
