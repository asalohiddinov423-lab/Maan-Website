<?php
// maan.uz so'rov formasi: ma'lumotni tekshiradi va Telegram guruhiga yuboradi.
// Serverga config.php bilan birga bitta papkaga qo'ying (masalan /api/lead.php).
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out($code, $arr) { http_response_code($code); echo json_encode($arr); exit; }
function clean($v, $n) { $v = is_string($v) ? $v : ''; $v = preg_replace('/[\x00-\x08\x0b\x0c\x0e-\x1f]/', '', $v); return mb_substr(trim($v), 0, $n); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false]);
$raw = file_get_contents('php://input', false, null, 0, 20000);
$b = json_decode($raw, true);
if (!is_array($b)) out(400, ['ok' => false, 'error' => 'bad']);
if (clean($b['website'] ?? '', 50) !== '') out(200, ['ok' => true]); // honeypot

$name = clean($b['name'] ?? '', 80);
$d = preg_replace('/\D/', '', (string)($b['phone'] ?? ''));
if (strlen($d) === 9) $d = '998' . $d;
if (mb_strlen($name) < 2) out(400, ['ok' => false, 'error' => 'name']);
if (!preg_match('/^998[2-9]\d{8}$/', $d)) out(400, ['ok' => false, 'error' => 'phone']);
$phone = '+998 ' . substr($d, 3, 2) . ' ' . substr($d, 5, 3) . ' ' . substr($d, 8, 2) . ' ' . substr($d, 10);

// oddiy cheklov: bitta IP dan 10 daqiqada 5 ta
$f = sys_get_temp_dir() . '/maan_lead_' . md5($_SERVER['REMOTE_ADDR'] ?? '');
$hits = is_file($f) ? array_filter(array_map('intval', explode(',', (string)file_get_contents($f))), fn($t) => $t > time() - 600) : [];
if (count($hits) >= 5) out(429, ['ok' => false, 'error' => 'rate']);
$hits[] = time(); file_put_contents($f, implode(',', $hits));

$cfg = require __DIR__ . '/config.php';
date_default_timezone_set('Asia/Tashkent');
function h($v) { return htmlspecialchars((string)$v, ENT_NOQUOTES, 'UTF-8'); }
function tagify($v) { $v = mb_strtolower($v); $v = preg_replace("/[‘’ʻʼ'`]/u", '', $v); $v = preg_replace('/[^a-z0-9а-яё]+/u', '_', $v); return '#' . trim($v, '_'); }
function nf($n) { return number_format(round($n), 0, '', ' '); }

$c = (($b['source'] ?? '') === 'calc' && isset($b['calc']) && is_array($b['calc'])) ? $b['calc'] : null;
$hot = $c && (($c['speed'] ?? '') === 'fast');
$tags = [$c ? '#kalkulyator' : '#aloqa'];
if ($c && clean($c['service'] ?? '', 60) !== '') $tags[] = tagify(clean($c['service'], 60));
if ($hot) $tags[] = '#shoshilinch';

$L = [];
$L[] = ($hot ? '🔥' : '🆕') . ' <b>Yangi so‘rov</b> · maan.uz';
$L[] = implode(' ', $tags);
$L[] = '';
$L[] = '📅 ' . date('d.m.Y, H:i') . ' (Toshkent)';
$L[] = '';
$L[] = '👤 <b>Ism:</b> ' . h($name);
$L[] = '📞 <b>Telefon:</b> ' . h($phone);
$comment = clean($b['comment'] ?? '', 1000);
if ($comment !== '') $L[] = '💬 <b>Izoh:</b> ' . h($comment);
if ($c) {
  $lbl = [
    'install' => ['yes' => 'kerak', 'no' => 'o‘zi o‘rnatadi'],
    'design'  => ['need' => 'dizayn kerak', 'have' => 'maket tayyor'],
    'speed'   => ['normal' => 'odatdagi', 'fast' => 'shoshilinch ⚡'],
    'city'    => ['tash' => 'Toshkent', 'other' => 'boshqa shahar'],
  ];
  $g = function ($k) use ($c, $lbl) { $v = $c[$k] ?? ''; return is_string($v) && isset($lbl[$k][$v]) ? $lbl[$k][$v] : '-'; };
  $w = (float)($c['w'] ?? 0); $hh = (float)($c['h'] ?? 0); $q = max(1, (int)($c['qty'] ?? 1));
  $L[] = '';
  $L[] = '🧮 <b>Kalkulyatordan:</b>';
  $L[] = '🔹 Xizmat: ' . h(clean($c['service'] ?? '', 80));
  if (clean($c['type'] ?? '', 120) !== '') $L[] = '🔹 Turi: ' . h(clean($c['type'], 120));
  $text = clean($c['text'] ?? '', 80);
  if ($text !== '') {
    $L[] = '✏️ Yozuv: <b>' . h($text) . '</b>';
    $L[] = '📐 Harf balandligi: ' . nf((float)($c['lh'] ?? $hh)) . ' sm · taxminiy uzunlik ≈ ' . nf($w) . ' sm';
    if (clean($c['font'] ?? '', 40) !== '') $L[] = '🔤 Shrift: ' . h(clean($c['font'], 40));
    $L[] = '🔢 Harflar soni: ' . $q . ' ta';
  } else {
    $L[] = '📐 O‘lcham: ' . nf($w) . ' × ' . nf($hh) . ' sm (' . str_replace('.', ',', (string)(round($w * $hh / 10000, 2))) . ' m²)';
    $L[] = '🔢 Soni: ' . $q . ' dona';
  }
  $L[] = '🛠 O‘rnatish: ' . $g('install');
  $L[] = '🎨 Dizayn: ' . $g('design');
  $L[] = '⏱ Muddat: ' . $g('speed');
  $L[] = '📍 Joylashuv: ' . (clean($c['region'] ?? '', 60) !== '' ? h(clean($c['region'], 60)) : $g('city'));
  if ((float)($c['est'] ?? 0) > 0) $L[] = '💰 Taxminiy narx: ≈ ' . nf((float)$c['est']) . ' so‘m';
}
$L[] = '';
$L[] = '🌐 Til: ' . (['ru' => '🇷🇺 ruscha'][$b['lang'] ?? ''] ?? '🇺🇿 o‘zbekcha');
$page = clean($b['page'] ?? '', 200); if ($page !== '') $L[] = '🔗 ' . h($page);

$payload = json_encode(['chat_id' => $cfg['chat_id'], 'text' => implode("\n", $L), 'parse_mode' => 'HTML', 'disable_web_page_preview' => true]);
$ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/json\r\n", 'content' => $payload, 'timeout' => 10, 'ignore_errors' => true]]);
$res = @file_get_contents('https://api.telegram.org/bot' . $cfg['token'] . '/sendMessage', false, $ctx);
$j = $res ? json_decode($res, true) : null;
if (!$j || empty($j['ok'])) out(502, ['ok' => false, 'error' => 'telegram']);
out(200, ['ok' => true]);
