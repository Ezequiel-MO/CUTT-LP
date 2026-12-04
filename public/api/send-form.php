<?php
/**
 * CUTT/events: receptor de los formularios /request-a-proposal/ y /contact/.
 *
 * - Recibe POST (FormData). El campo oculto form_type distingue "proposal" de "contact".
 * - Envía un email de texto plano (UTF-8) con mail() a los destinatarios de config.php.
 * - Sin servicios de terceros, sin CAPTCHA, sin cookies. Anti-spam: honeypot, tiempo mínimo y límite por IP.
 * - Responde JSON: {"ok":true} o {"ok":false,"error":"..."} (HTTP 200, 400, 405, 429 o 500).
 *
 * Configuración: ver docs/api-config.example.php (plantilla fuera del build). Si no existe config.php se usan los valores por defecto de abajo.
 * Las reglas de validación (límites, listas) deben coincidir con src/lib/request-form.ts.
 */

declare(strict_types=1);

// ---------------------------------------------------------------------------------------------
// Valores por defecto (config.php los sustituye)
// ---------------------------------------------------------------------------------------------
$defaults = [
    'recipients'      => ['hola@cutt.events', 'minerva@cutt.events'],
    'from_email'      => 'no-reply@cutt.events',
    'from_name'       => 'CUTT/events website',
    'envelope_sender' => '',   // p. ej. 'no-reply@cutt.events' si IONOS exige el parámetro -f de mail()
    'data_dir'        => '',   // vacío: se busca solo una carpeta fuera de la web (ver README)
    'rate_limit'      => 5,    // envíos por IP...
    'rate_window'     => 3600, // ...cada esta cantidad de segundos
    'min_seconds'     => 3,    // tiempo mínimo entre cargar el formulario y enviarlo
    'timezone'        => 'Europe/Madrid',
    'site_url'        => 'https://cutt.events',
];

$config = $defaults;
$configFile = __DIR__ . '/config.php';
if (is_file($configFile)) {
    $custom = require $configFile;
    if (is_array($custom)) {
        $config = array_merge($defaults, $custom);
    }
}
date_default_timezone_set((string) $config['timezone']);

// Texto de consentimiento que ve la persona en el formulario (debe coincidir con la casilla de la web).
const CONSENT_TEXT = 'I have read and accept the Privacy policy';
const CONSENT_TEXT_ES = 'He leído y acepto la política de privacidad';

const PROGRAMMES = ['Incentive travel', 'Meetings & congresses', 'Team building', 'Special events', 'Not sure yet'];
const CONTACT_METHODS = ['Email', 'Phone', 'WhatsApp'];

// Campos de cada formulario: máximo de caracteres y si es obligatorio.
$FORMS = [
    'proposal' => [
        'name'              => ['label' => 'Name',                 'max' => 100,  'required' => true],
        'company'           => ['label' => 'Company',              'max' => 120,  'required' => true],
        'email'             => ['label' => 'Email',                'max' => 200,  'required' => true],
        'phone'             => ['label' => 'Phone',                'max' => 200,  'required' => false],
        'programme'         => ['label' => 'Programme',            'max' => 200,  'required' => false],
        'destination'       => ['label' => 'Destination',          'max' => 200,  'required' => false],
        'dates'             => ['label' => 'Approximate dates',    'max' => 200,  'required' => false],
        'group_size'        => ['label' => 'Group size',           'max' => 200,  'required' => false],
        'message'           => ['label' => 'Tell us about your event', 'max' => 5000, 'required' => false, 'multiline' => true],
        'source'            => ['label' => 'How did you hear about us', 'max' => 200, 'required' => false],
        'preferred_contact' => ['label' => 'Preferred way to be contacted', 'max' => 200, 'required' => false],
    ],
    'contact' => [
        'name'    => ['label' => 'Name',    'max' => 100,  'required' => true],
        'company' => ['label' => 'Company', 'max' => 120,  'required' => false],
        'email'   => ['label' => 'Email',   'max' => 200,  'required' => true],
        'phone'   => ['label' => 'Phone',   'max' => 200,  'required' => false],
        'message' => ['label' => 'Message', 'max' => 5000, 'required' => true, 'multiline' => true],
    ],
];

// ---------------------------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------------------------
function respond(int $code, array $payload): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function str_len(string $s): int
{
    return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
}

function str_cut(string $s, int $n): string
{
    return function_exists('mb_substr') ? mb_substr($s, 0, $n, 'UTF-8') : substr($s, 0, $n);
}

/** Una línea limpia: sin saltos ni caracteres de control, espacios colapsados, recortada. Para asunto y cabeceras. */
function one_line(string $s, int $max): string
{
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s) ?? '';
    $s = trim(preg_replace('/\s+/u', ' ', $s) ?? '');
    return str_cut($s, $max);
}

/** Carpeta de datos (límite de frecuencia, sal, log): fuera de la web si se puede; si no, una carpeta protegida. */
function data_dir(array $config): string
{
    static $dir = null;
    if ($dir !== null) {
        return $dir;
    }
    $candidates = [];
    if (!empty($config['data_dir'])) {
        $candidates[] = rtrim((string) $config['data_dir'], '/\\');
    }
    $docRoot = isset($_SERVER['DOCUMENT_ROOT']) ? rtrim((string) $_SERVER['DOCUMENT_ROOT'], '/\\') : '';
    if ($docRoot !== '') {
        $candidates[] = dirname($docRoot) . '/cutt-forms-data';
    }
    foreach ($candidates as $candidate) {
        if ((is_dir($candidate) || @mkdir($candidate, 0700, true)) && is_writable($candidate)) {
            return $dir = $candidate;
        }
    }
    // Último recurso: dentro de api/, cerrada al público con .htaccess.
    $fallback = __DIR__ . '/_data';
    if (is_dir($fallback) || @mkdir($fallback, 0700, true)) {
        $htaccess = $fallback . '/.htaccess';
        if (!is_file($htaccess)) {
            @file_put_contents($htaccess, "Require all denied\n");
        }
        if (is_writable($fallback)) {
            return $dir = $fallback;
        }
    }
    return $dir = '';
}

function log_error(array $config, string $message): void
{
    $line = '[' . date('c') . '] ' . one_line($message, 300) . "\n";
    $dir = data_dir($config);
    if ($dir !== '') {
        @file_put_contents($dir . '/form-errors.log', $line, FILE_APPEND | LOCK_EX);
    } else {
        error_log('send-form: ' . $line);
    }
}

/** Hash de la IP (nunca se guarda en claro): HMAC con una sal propia del sitio. */
function ip_hash(array $config): string
{
    $ip = isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : 'unknown';
    $dir = data_dir($config);
    $salt = 'cutt-events';
    if ($dir !== '') {
        $saltFile = $dir . '/salt.key';
        if (!is_file($saltFile)) {
            @file_put_contents($saltFile, bin2hex(random_bytes(32)), LOCK_EX);
            @chmod($saltFile, 0600);
        }
        $stored = @file_get_contents($saltFile);
        if (is_string($stored) && $stored !== '') {
            $salt = $stored;
        }
    }
    return hash_hmac('sha256', $ip, $salt);
}

/** true si esta IP ya agotó su cupo. Registra el intento cuando no. */
function rate_limited(array $config, string $key): bool
{
    $dir = data_dir($config);
    if ($dir === '') {
        return false; // sin dónde guardar el control no se puede limitar; el resto de filtros siguen activos
    }
    $limit = (int) $config['rate_limit'];
    $window = (int) $config['rate_window'];
    $now = time();
    $handle = @fopen($dir . '/rate-limit.json', 'c+');
    if ($handle === false) {
        return false;
    }
    flock($handle, LOCK_EX);
    $raw = stream_get_contents($handle);
    $data = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
    if (!is_array($data)) {
        $data = [];
    }
    // Quita lo que ya caducó (también de otras IP, para que el archivo no crezca).
    foreach ($data as $k => $times) {
        $data[$k] = array_values(array_filter(is_array($times) ? $times : [], static function ($t) use ($now, $window) {
            return is_int($t) && $t > $now - $window;
        }));
        if ($data[$k] === []) {
            unset($data[$k]);
        }
    }
    $limited = isset($data[$key]) && count($data[$key]) >= $limit;
    if (!$limited) {
        $data[$key][] = $now;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($data));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return $limited;
}

function mime_subject(string $subject): string
{
    if (function_exists('mb_encode_mimeheader')) {
        return mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n");
    }
    return '=?UTF-8?B?' . base64_encode($subject) . '?=';
}

// ---------------------------------------------------------------------------------------------
// Petición
// ---------------------------------------------------------------------------------------------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

$formType = isset($_POST['form_type']) && is_string($_POST['form_type']) ? $_POST['form_type'] : '';
if (!isset($FORMS[$formType])) {
    respond(400, ['ok' => false, 'error' => 'Unknown form.']);
}
$spec = $FORMS[$formType];

// (a) Honeypot: si viene relleno, se responde OK sin enviar nada.
$honeypot = isset($_POST['website']) && is_string($_POST['website']) ? trim($_POST['website']) : '';
if ($honeypot !== '') {
    respond(200, ['ok' => true]);
}

// (b) Tiempo mínimo. form_ts = momento en que se cargó el formulario; form_sent = momento del envío (ambos del
// reloj del navegador, en milisegundos, para que un reloj desajustado no descarte a personas reales). Falta alguno
// o la diferencia es menor que min_seconds: se descarta en silencio.
$ts = $_POST['form_ts'] ?? null;
$sent = $_POST['form_sent'] ?? null;
if (!is_string($ts) || !is_string($sent) || !ctype_digit($ts) || !ctype_digit($sent)
    || ((int) $sent - (int) $ts) < ((int) $config['min_seconds'] * 1000)) {
    log_error($config, 'discarded (timing) ' . $formType);
    respond(200, ['ok' => true]);
}

// Validación de campos.
$values = [];
$errors = [];
foreach ($spec as $key => $rule) {
    $raw = $_POST[$key] ?? '';
    if (!is_string($raw)) {
        $errors[$key] = 'Invalid value.';
        continue;
    }
    $raw = str_replace(["\r\n", "\r"], "\n", $raw);
    $multiline = !empty($rule['multiline']);
    if (!$multiline && preg_match('/[\r\n]/', $raw)) {
        // Anti header-injection: ningún campo de una línea admite saltos de línea.
        $errors[$key] = 'Line breaks are not allowed.';
        continue;
    }
    $value = trim($raw);
    // Fuera caracteres de control (menos tabulador y salto de línea en el mensaje).
    $value = preg_replace($multiline ? '/[\x00-\x08\x0B-\x1F\x7F]/u' : '/[\x00-\x1F\x7F]/u', '', $value) ?? '';
    if ($value === '' && !empty($rule['required'])) {
        $errors[$key] = 'Required.';
        continue;
    }
    if (str_len($value) > $rule['max']) {
        $errors[$key] = 'Too long (maximum ' . $rule['max'] . ' characters).';
        continue;
    }
    $values[$key] = $value;
}
if (!isset($errors['email']) && !filter_var($values['email'] ?? '', FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Invalid email address.';
}
if (!isset($errors['phone']) && ($values['phone'] ?? '') !== '' && !preg_match('/^[+\d][\d\s().\-]{5,24}$/', $values['phone'])) {
    $errors['phone'] = 'Invalid phone number.';
}
if ($formType === 'proposal') {
    if (($values['programme'] ?? '') !== '' && !in_array($values['programme'], PROGRAMMES, true)) {
        $errors['programme'] = 'Invalid programme.';
    }
    if (($values['preferred_contact'] ?? '') !== '' && !in_array($values['preferred_contact'], CONTACT_METHODS, true)) {
        $errors['preferred_contact'] = 'Invalid contact method.';
    }
}
$consent = isset($_POST['consent']) && is_string($_POST['consent']) ? $_POST['consent'] : '';
if ($consent !== 'yes') {
    $errors['consent'] = 'The privacy consent is required.';
}
if ($errors !== []) {
    respond(400, ['ok' => false, 'error' => 'Please check the form.', 'fields' => $errors]);
}

// (c) Límite por IP.
if (rate_limited($config, ip_hash($config))) {
    respond(429, ['ok' => false, 'error' => 'Too many requests. Please try again later.']);
}

// ---------------------------------------------------------------------------------------------
// Email
// ---------------------------------------------------------------------------------------------
$recipients = array_values(array_filter((array) $config['recipients'], static function ($r) {
    return is_string($r) && filter_var($r, FILTER_VALIDATE_EMAIL);
}));
$fromEmail = (string) $config['from_email'];
if ($recipients === [] || !filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) {
    log_error($config, 'bad configuration: recipients or from_email');
    respond(500, ['ok' => false, 'error' => 'Server configuration error.']);
}

$now = new DateTimeImmutable('now');
$utc = $now->setTimezone(new DateTimeZone('UTC'));
// Language of the page the form was sent from ("es" under /es/): shown in the email so the team replies in the same language.
$pageLang = (isset($_POST['lang']) && is_string($_POST['lang']) && $_POST['lang'] === 'es') ? 'es' : 'en';
$sourcePage = isset($_POST['source_page']) && is_string($_POST['source_page']) ? one_line($_POST['source_page'], 200) : '';
$referer = isset($_SERVER['HTTP_REFERER']) ? one_line((string) $_SERVER['HTTP_REFERER'], 300) : '';

if ($formType === 'proposal') {
    $parts = array_filter([
        one_line($values['company'], 60),
        one_line($values['programme'] ?? '', 40),
        one_line($values['group_size'] ?? '', 30),
    ], static function ($p) {
        return $p !== '';
    });
    $subject = '[CUTT/events] Proposal request: ' . implode(' · ', $parts);
    $title = 'New proposal request from the website';
} else {
    $subject = '[CUTT/events] Website enquiry: ' . one_line($values['name'], 80);
    $title = 'New message from the website contact form';
}

$lines = [$title, str_repeat('=', strlen($title)), ''];
$lines[] = 'Form: ' . $formType;
$lines[] = 'Page language: ' . ($pageLang === 'es' ? 'Spanish (es-ES): reply in Spanish' : 'English (en-GB): reply in English');
$lines[] = 'Page: ' . ($sourcePage !== '' ? $sourcePage : '(not sent)');
$lines[] = 'Referer: ' . ($referer !== '' ? $referer : '(none)');
$lines[] = 'Received: ' . $now->format('Y-m-d H:i:s') . ' (' . $config['timezone'] . ') / ' . $utc->format('Y-m-d H:i:s') . ' UTC';
$lines[] = '';
foreach ($spec as $key => $rule) {
    $value = $values[$key] ?? '';
    if (!empty($rule['multiline'])) {
        $lines[] = $rule['label'] . ':';
        $lines[] = $value !== '' ? $value : '(empty)';
    } else {
        $lines[] = $rule['label'] . ': ' . ($value !== '' ? $value : '(empty)');
    }
}
$lines[] = '';
$lines[] = 'Privacy consent: yes';
$lines[] = 'Consent text accepted: "' . ($pageLang === 'es' ? CONSENT_TEXT_ES . ' (' . rtrim((string) $config['site_url'], '/') . '/es/politica-de-privacidad/)' : CONSENT_TEXT . ' (' . rtrim((string) $config['site_url'], '/') . '/privacy-policy/)') . '"';
$lines[] = 'Consent given at: ' . $now->format('Y-m-d H:i:s') . ' (' . $config['timezone'] . ')';
$body = implode("\n", $lines) . "\n";

$headers = [
    'From: "' . one_line((string) $config['from_name'], 80) . '" <' . $fromEmail . '>',
    'Reply-To: ' . $values['email'],
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: CUTT-events-site',
];
$extra = $config['envelope_sender'] !== '' ? '-f' . $config['envelope_sender'] : '';

$ok = $extra !== ''
    ? @mail(implode(', ', $recipients), mime_subject($subject), $body, implode("\r\n", $headers), $extra)
    : @mail(implode(', ', $recipients), mime_subject($subject), $body, implode("\r\n", $headers));

if (!$ok) {
    $last = error_get_last();
    log_error($config, 'mail() failed (' . $formType . ')' . ($last ? ': ' . $last['message'] : ''));
    respond(500, ['ok' => false, 'error' => 'The message could not be sent.']);
}

respond(200, ['ok' => true]);
