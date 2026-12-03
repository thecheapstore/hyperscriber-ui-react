<?php
// Request handler for Hostinger. Copied to /.netlify-compat-404.php by the deploy workflow.
// .htaccess sends it every URL that is not an exact file or folder, plus folders asked
// for without their trailing slash and /pricing. It reproduces what Netlify did:
//   /pricing, /pricing/          -> 301 /our-team/ (public/_redirects)
//   /contact                     -> 301 /contact/ (Pretty URLs)
//   /Services/, /services/index  -> 301 /services/ (paths are case insensitive)
//   /Robots.txt, /robots.txt/    -> 200 with the file (files are case insensitive)
//   anything else                -> 404 with the prerendered noindex 404.html
// Locations are relative and keep the query string, exactly as Netlify sent them.

$root = __DIR__;
$path = rawurldecode((string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$query = (string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_QUERY);
$qs = $query !== '' ? '?' . $query : '';

$security = [
    'X-Content-Type-Options: nosniff',
    'X-Frame-Options: SAMEORIGIN',
    'Referrer-Policy: strict-origin-when-cross-origin',
    'Permissions-Policy: camera=(), microphone=(), geolocation=()',
];
$types = [
    'html' => 'text/html; charset=UTF-8', 'css' => 'text/css; charset=UTF-8',
    'js' => 'application/javascript; charset=UTF-8', 'txt' => 'text/plain; charset=UTF-8',
    'xml' => 'application/xml; charset=utf-8', 'webmanifest' => 'application/octet-stream',
    'ico' => 'image/vnd.microsoft.icon', 'webp' => 'image/webp', 'avif' => 'image/avif',
    'mp4' => 'video/mp4', 'pdf' => 'application/pdf', 'png' => 'image/png', 'jpg' => 'image/jpeg',
];

function cache_for($p) {
    if (stripos($p, '/assets/') === 0) return 'public,max-age=31536000,immutable';
    if (stripos($p, '/og/') === 0) return 'public,max-age=86400';
    return 'public,max-age=0,must-revalidate';
}

function send_headers($list) {
    foreach ($list as $h) header($h);
}

// Netlify's own body for its Pretty URL redirects.
function pretty_redirect($to) {
    ini_set('default_charset', '');
    header('Location: ' . $to, true, 301);
    header('Content-Type: text/html');
    echo '<HTML><HEAD><TITLE>Document moved</TITLE></HEAD><BODY>Document moved permanently</a></BODY></HTML>';
    exit;
}

// Finds $rel under $root ignoring letter case. Returns the real path or null.
// Never matches dotfiles, so .htaccess, .git and this handler stay hidden.
function ci_resolve($root, $rel) {
    $real = '';
    foreach (array_filter(explode('/', $rel), 'strlen') as $seg) {
        if ($seg[0] === '.') return null;
        $dir = $root . $real;
        if (!is_dir($dir)) return null;
        $hit = null;
        foreach (scandir($dir) as $name) {
            if ($name === $seg) { $hit = $name; break; }
            if ($hit === null && $name[0] !== '.' && strcasecmp($name, $seg) === 0) $hit = $name;
        }
        if ($hit === null) return null;
        $real .= '/' . $hit;
    }
    return $real === '' ? '/' : $real;
}

if (preg_match('#^/pricing/?$#', $path)) {
    send_headers($security);
    header('Cache-Control: public,max-age=0,must-revalidate');
    header('Location: /our-team/' . $qs, true, 301);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Redirecting to /our-team/';
    exit;
}

if (strpos($path, '..') === false && strpos($path, "\0") === false) {
    $want = preg_replace('#/index$#i', '/', $path);
    $real = ci_resolve($root, rtrim($want, '/'));
    if ($real !== null) {
        $fs = $root . $real;
        if (is_dir($fs) && is_file($fs . '/index.html')) {
            $canonical = rtrim($real, '/') . '/';
            if ($canonical !== $path) pretty_redirect($canonical . $qs);
        } elseif (is_file($fs)) {
            $ext = strtolower(pathinfo($fs, PATHINFO_EXTENSION));
            if (isset($types[$ext])) {
                http_response_code(200);
                send_headers($security);
                header('Cache-Control: ' . cache_for($real));
                header('Content-Type: ' . $types[$ext]);
                header('Content-Length: ' . filesize($fs));
                readfile($fs);
                exit;
            }
        }
    }
}

http_response_code(404);
send_headers($security);
header('Cache-Control: ' . cache_for($path));
// Netlify's config files 404 with a lowercase charset, every other 404 with UTF-8.
$is_config = in_array($path, ['/_headers', '/_redirects'], true);
header('Content-Type: text/html; charset=' . ($is_config ? 'utf-8' : 'UTF-8'));
readfile($root . '/404.html');
