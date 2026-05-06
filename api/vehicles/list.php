<?php
require_once __DIR__ . '/../../config/bootstrap.php';
$rows = $pdo->query('SELECT id, code, name, category, type_label, fuel_type, seats, transmission, engine, model_year, daily_rate, weekly_rate, security_deposit, image_url, description, is_available FROM vehicles ORDER BY id DESC')->fetchAll();
$xml = '<vehicles>'; foreach ($rows as $v) { $xml .= '<vehicle>'; foreach ($v as $k => $x) $xml .= '<' . $k . '>' . esc($x) . '</' . $k . '>'; $xml .= '</vehicle>'; }
$xml .= '</vehicles>'; xml_response('success', '', $xml);
