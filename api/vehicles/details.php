<?php
require_once __DIR__ . '/../../config/bootstrap.php';
$id = (int) ($_GET['id'] ?? 0); if ($id <= 0) xml_response('error', 'Vehicle id is required.');
$stmt = $pdo->prepare('SELECT * FROM vehicles WHERE id = ? LIMIT 1'); $stmt->execute([$id]); $v = $stmt->fetch(); if (!$v) xml_response('error', 'Vehicle not found.');
$xml = '<vehicle>'; foreach ($v as $k => $x) $xml .= '<' . $k . '>' . esc($x) . '</' . $k . '>'; $xml .= '</vehicle>'; xml_response('success', '', $xml);
