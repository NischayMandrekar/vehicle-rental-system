<?php
require_once __DIR__ . '/../../config/bootstrap.php'; require_login();
$bookingId = (int) ($_GET['booking_id'] ?? 0); if ($bookingId <= 0) xml_response('error', 'Invalid booking id.');
$stmt = $pdo->prepare('SELECT b.id, b.booking_code, b.start_date, b.end_date, b.days_count, b.pickup_location, b.drop_location, b.status, b.payment_status, b.subtotal_amount, b.deposit_amount, b.total_amount, v.name AS vehicle_name, v.daily_rate, u.full_name FROM bookings b JOIN vehicles v ON v.id = b.vehicle_id JOIN users u ON u.id = b.user_id WHERE b.id = ? AND b.user_id = ? LIMIT 1');
$stmt->execute([$bookingId, current_user_id()]); $b = $stmt->fetch(); if (!$b) xml_response('error', 'Booking not found.');
$xml = '<booking>'; foreach ($b as $k => $x) $xml .= '<' . $k . '>' . esc($x) . '</' . $k . '>'; $xml .= '</booking>'; xml_response('success', '', $xml);
