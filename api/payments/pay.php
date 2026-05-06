<?php
require_once __DIR__ . '/../../config/bootstrap.php'; require_login();
$bookingId = (int) post('booking_id', '0'); $method = post('method', 'upi'); if ($bookingId <= 0) xml_response('error', 'Invalid booking id.');
$stmt = $pdo->prepare('SELECT id, payment_status FROM bookings WHERE id = ? AND user_id = ? LIMIT 1'); $stmt->execute([$bookingId, current_user_id()]); $b = $stmt->fetch();
if (!$b) xml_response('error', 'Booking not found.'); if ($b['payment_status'] === 'paid') xml_response('error', 'Payment already completed.');
$pdo->prepare("UPDATE bookings SET payment_status = 'paid' WHERE id = ?")->execute([$bookingId]);
$insert = $pdo->prepare('INSERT INTO payments (booking_id, user_id, method, amount, paid_at) SELECT id, user_id, ?, total_amount, NOW() FROM bookings WHERE id = ?'); $insert->execute([$method, $bookingId]);
xml_response('success', 'Payment completed successfully.');
