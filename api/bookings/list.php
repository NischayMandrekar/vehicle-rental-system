<?php
require_once __DIR__ . '/../../config/bootstrap.php'; require_login();
$stmt = $pdo->prepare(
    "SELECT b.id, b.booking_code, b.vehicle_id, b.start_date, b.end_date, b.days_count, b.pickup_location, b.drop_location,
            b.subtotal_amount, b.deposit_amount, b.total_amount, b.status, b.payment_status,
            v.name AS vehicle_name, v.category AS vehicle_category, v.daily_rate
     FROM bookings b
     JOIN vehicles v ON v.id = b.vehicle_id
     WHERE b.user_id = ?
     ORDER BY b.id DESC"
);
$stmt->execute([current_user_id()]); $rows = $stmt->fetchAll(); $xml = '<bookings>';
foreach ($rows as $r) { $xml .= '<booking>'; foreach ($r as $k => $x) $xml .= '<' . $k . '>' . esc($x) . '</' . $k . '>'; $xml .= '</booking>'; }
$xml .= '</bookings>'; xml_response('success', '', $xml);
