<?php
require_once __DIR__ . '/../../config/bootstrap.php';
session_destroy();
xml_response('success', 'Logged out successfully.');
