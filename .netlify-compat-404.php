<?php
// 404 handler for Hostinger. Copied to /.netlify-compat-404.php by the deploy workflow.
// Reproduces two Netlify Pretty URL behaviours before falling back to the 404 page:
//   1. Paths are case insensitive: /Services/ -> 301 /services/
//   2. /services/index -> 301 /services/
// Everything else gets 404 with the prerendered noindex 404.html, like "/* /404.html 404".

$root = __DIR__;
$uri = isset($_SERVER['REDIRECT_URL']) ? $_SERVER['REDIRECT_URL'] : parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$query = isset($_SERVER['REDIRECT_QUERY_STRING']) ? $_SERVER['REDIRECT_QUERY_STRING'] : (isset($_SERVER['QUERY_STRING']) ? $_SERVER['QUERY_STRING'] : '');
$status = isset($_SERVER['REDIRECT_STATUS']) ? (int) $_SERVER['REDIRECT_STATUS'] : 404;

function page_target($root, $path) {
    // Returns the canonical URL for $path if it is a real page or file, else null.
    if ($path === '' || strpos($path, '..') !== false || preg_match('#(^|/)\.#', $path)) return null;
    $fs = $root . $path;
    if (substr($path, -1) === '/') return is_file($fs . 'index.html') ? $path : null;
    if (is_file($fs)) return $path;
    if (is_dir($fs) && is_file($fs . '/index.html')) return $path . '/';
    return null;
}

$target = null;
if ($status === 404 && $uri !== null) {
    $candidate = $uri;
    if (preg_match('#^(.*/)index$#', $candidate, $m)) $candidate = $m[1];
    $lower = strtolower($candidate);
    if ($lower !== $uri) $target = page_target($root, $lower);
}

if ($target !== null) {
    header('Location: ' . $target . ($query !== '' ? '?' . $query : ''), true, 301);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Redirecting to ' . $target;
    exit;
}

// The 404 page carries the same headers as every Netlify response, including the
// folder cache rules (a missing /assets/ file was still cached as immutable there).
$cache = 'public,max-age=0,must-revalidate';
if (strpos($uri, '/assets/') === 0) $cache = 'public,max-age=31536000,immutable';
elseif (strpos($uri, '/og/') === 0) $cache = 'public,max-age=86400';
http_response_code(404);
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: ' . $cache);
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
header('Strict-Transport-Security: max-age=31536000');
readfile($root . '/404.html');
