<?php
/* DRS Marine Consultancy: contact form mailer.
   Receives the form as JSON and emails it to the company inbox. */
$TO     = 'drsmarineconsultancy@gmail.com';
$DOMAIN = 'drsmarineconsultancy.in';
$FROM   = 'noreply@' . $DOMAIN;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function out($ok, $msg, $code) {
    http_response_code($code);
    echo json_encode(array('success' => $ok, 'message' => $msg));
    exit;
}
function field($d, $k, $max) {
    $v = (isset($d[$k]) && is_string($d[$k])) ? trim($d[$k]) : '';
    $v = str_replace("\0", '', $v);
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}
function oneline($v) {            /* no line breaks: these values go into mail headers */
    return trim(preg_replace('/[\r\n\t]+/', ' ', $v));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Send the form with POST.', 405);

$raw = file_get_contents('php://input');
if (strlen($raw) > 20000) out(false, 'Message is too long.', 413);
$d = json_decode($raw, true);
if (!is_array($d)) $d = $_POST;

if (field($d, '_honey', 200) !== '') out(true, 'ok', 200);     /* bots fill the hidden field */

$name    = oneline(field($d, 'name', 120));
$email   = oneline(field($d, 'email', 160));
$phone   = oneline(field($d, 'phone', 40));
$address = oneline(field($d, 'address', 200));
$service = oneline(field($d, 'service', 120));
$message = field($d, 'message', 5000);

if ($name === '' || $message === '')   out(false, 'Name and requirements are needed.', 422);
if ($email === '' && $phone === '')    out(false, 'Email or phone number is needed.', 422);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 'Email address is not valid.', 422);

$none = 'Not given';
$body = "New enquiry from the website\r\n"
      . "----------------------------------------\r\n"
      . "Name:          " . $name . "\r\n"
      . "Email:         " . ($email   !== '' ? $email   : $none) . "\r\n"
      . "Phone:         " . ($phone   !== '' ? $phone   : $none) . "\r\n"
      . "Address:       " . ($address !== '' ? $address : $none) . "\r\n"
      . "Interested in: " . ($service !== '' ? $service : $none) . "\r\n"
      . "----------------------------------------\r\n"
      . "Requirements:\r\n" . str_replace(array("\r\n", "\r", "\n"), "\r\n", $message) . "\r\n";

$subject = '=?UTF-8?B?' . base64_encode('Website enquiry from ' . $name) . '?=';
$headers = "From: DRS Marine Website <" . $FROM . ">\r\n"
         . ($email !== '' ? "Reply-To: " . $email . "\r\n" : '')
         . "MIME-Version: 1.0\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n"
         . "Content-Transfer-Encoding: 8bit\r\n"
         . "X-Mailer: DRS-Website";

$sent = @mail($TO, $subject, $body, $headers, '-f' . $FROM);
if (!$sent) $sent = @mail($TO, $subject, $body, $headers);

if ($sent) out(true, 'sent', 200);
out(false, 'The server could not send the email.', 500);
