<?php
/**
 * Basit iletişim ve bülten formu alıcısı (HostGator / paylaşımlı hosting).
 * Ayarlar: aşağıdaki iki satırı düzenleyin.
 */
$TO_CONTACT    = 'bilgi@moderngelisim.org.tr';
$TO_NEWSLETTER = 'bilgi@moderngelisim.org.tr';
$FROM          = 'no-reply@moderngelisim.org.tr'; // alan adınıza ait bir adres olmalı (SPF)

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out($ok, $code = 200) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 405);

// Bot koruması: gizli alan doluysa sessizce "başarılı" dön.
if (!empty($_POST['website'])) out(true);
// Çok hızlı gönderim (< 3 sn) bot sayılır.
$ts = isset($_POST['_ts']) ? (int)$_POST['_ts'] : 0;
if ($ts > 0 && (microtime(true) * 1000 - $ts) < 3000) out(true);

$clean = function ($k, $max = 5000) {
  $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max);
};
$type    = $clean('form_type', 20) === 'newsletter' ? 'newsletter' : 'contact';
$email   = $clean('email', 254);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 422);

if ($type === 'newsletter') {
  $to = $TO_NEWSLETTER;
  $subject = 'Bülten kaydı';
  $body = "Yeni bülten kaydı: $email\n";
} else {
  $name    = $clean('name', 200);
  $subj    = $clean('subject', 200);
  $message = $clean('message');
  $consent = $clean('consent', 10);
  if ($name === '' || $message === '' || $consent === '') out(false, 422);
  $to = $TO_CONTACT;
  $subject = 'Web sitesi: ' . str_replace("\n", ' ', $subj ?: 'İletişim formu');
  $body = "Ad soyad: $name\nE-posta: $email\nKonu: $subj\n\n$message\n\nKVKK onayı: evet\nIP: " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n";
}
$headers = [
  'From: Modern Gelişim Derneği <' . $FROM . '>',
  'Reply-To: ' . $email,
  'Content-Type: text/plain; charset=UTF-8',
];
$sent = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
out($sent, $sent ? 200 : 500);
