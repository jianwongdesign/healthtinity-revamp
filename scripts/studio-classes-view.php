<?php
// Use the local WordPress editor data for the initial class directory as well as the browser.
declare(strict_types=1);
$path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
if (!preg_match('~^/(zh/)?classes/(yoga|mat-pilates|therapy-stretch|private-1-to-1)/$~D', $path ?? '', $match)) {
    http_response_code(404);
    exit;
}
$template = file_get_contents(__DIR__ . $path . 'index.html');
$zh = $match[1] === 'zh/';
if (is_file(__DIR__ . '/wp-load.php')) {
    require_once __DIR__ . '/wp-load.php';
    $service = function_exists('htc_payload') ? htc_payload($match[2], $zh ? 'zh' : 'en') : null;
    if (is_array($service) && isset($service['types'])) {
        $entries = '';
        foreach ($service['types'] as $type) {
            $description = $type['description'] ?: ($zh ? '欢迎联系我们，了解课程详情并选择合适的课程。' : 'Contact our team for details about this class and help choosing a session.');
            $meta = '';
            foreach (['level' => $zh ? '程度' : 'Level', 'duration' => $zh ? '时长' : 'Duration'] as $key => $label) {
                if (!empty($type[$key])) $meta .= '<div><dt>' . $label . '</dt><dd>' . esc_html($type[$key]) . '</dd></div>';
            }
            $entries .= '<details class="class-type"><summary>' . esc_html($type['name']) . '</summary><div class="class-type__body">' .
                ($meta ? '<dl class="class-type__meta">' . $meta . '</dl>' : '') . '<p>' . esc_html($description) . '</p></div></details>';
        }
        $template = preg_replace_callback('~<!--class-entries-->.*?<!--/class-entries-->~s', fn() => $entries, $template, 1);
        $template = preg_replace_callback('~(<p class="lead" data-class-intro>).*?(</p>)~s', fn($m) => $m[1] . esc_html($service['intro']) . $m[2], $template, 1);
    }
}
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, max-age=0');
header('Expires: Thu, 01 Jan 1970 00:00:00 GMT');
header('X-LiteSpeed-Cache-Control: no-cache');
echo $template;
