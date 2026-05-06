<?php
require_once __DIR__ . '/../../config/bootstrap.php'; require_login();
$bookingId = (int) post('booking_id', '0'); if ($bookingId <= 0) xml_response('error', 'Invalid booking id.');
$stmt = $pdo->prepare('SELECT vehicle_id, status FROM bookings WHERE id = ? AND user_id = ? LIMIT 1'); $stmt->execute([$bookingId, current_user_id()]); $b = $stmt->fetch();
if (!$b) xml_response('error', 'Booking not found.'); if (in_array($b['status'], ['cancelled', 'returned'], true)) xml_response('error', 'Booking already closed.');
$pdo->prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?")->execute([$bookingId]); $pdo->prepare('UPDATE vehicles SET is_available = 1 WHERE id = ?')->execute([$b['vehicle_id']]);
xml_response('success', 'Booking cancelled successfully.');
