<?php
// Run with: wp eval-file /private/path/classes-integration.php
// Restores the existing Yoga option in finally; does not leave fixture content.
$checks = 0;
$assert = function ($ok, $label) use (&$checks) {
    if (!$ok) { throw new RuntimeException($label); }
    $checks++;
};
$original = get_option('htc_yoga', null);
$user_id = get_current_user_id();
try {
    $assert(count(htc_defaults()) === 4, 'Four fixed class pages');
    $assert(count(htc_payload('yoga')['types']) >= 1, 'Yoga types are available');
    $assert(is_wp_error(htc_payload('unknown')), 'Unknown categories rejected');
    $input = ['intro' => '<b>Test introduction</b>', 'expect' => "First line\nSecond line", 'image_id' => -999999,
        'types' => [['name' => '<b>Test class</b>', 'name_zh' => '测试课程', 'description' => '<img src=x onerror=alert(1)>Plain description', "notice" => "Studio notice\nSecond point", "notice_zh" => '学员须知', 'intensity' => '4', 'sweat' => '6', 'duration' => '60 minutes', 'level' => 'All levels'], ['name' => ''], 'invalid']];
    $clean = htc_clean($input);
    $assert($clean['intro'] === 'Test introduction', 'Intro markup sanitized');
    $assert($clean['expect'] === "First line\nSecond line", 'Paragraph line breaks preserved');
    $assert($clean['image_id'] === 0, 'Invalid attachment rejected');
    $assert(count($clean['types']) === 1 && $clean['types'][0]['name'] === 'Test class', 'Unnamed and malformed types removed');
    $assert($clean['types'][0]['description'] === 'Plain description', 'Type HTML sanitized');
    $assert(count(htc_clean(['types' => array_fill(0, 45, ['name' => 'Class'])])['types']) === 40, 'Type limit enforced');
    $assert(htc_clean(['intro' => [], 'image_id' => []])['intro'] === '', 'Malformed scalar fields handled');
    wp_set_current_user(0);
    $assert(is_wp_error(htc_store('yoga', $input, 'invalid')), 'Anonymous write rejected');
    $admins = get_users(['role' => 'administrator', 'number' => 1, 'fields' => 'ID']);
    wp_set_current_user($admins[0]);
    $assert(is_wp_error(htc_store('yoga', $input, 'invalid')), 'Invalid nonce rejected');
    $assert(is_wp_error(htc_store('unknown', $input, wp_create_nonce('htc_save_unknown'))), 'Unknown save target rejected');
    $assert(htc_store('yoga', $input, wp_create_nonce('htc_save_yoga')) === true, 'Authorized save accepted');
    $input['directory_heading'] = '<b>Explore the studio</b>';
    $input['directory_copy'] = "First paragraph.\n\nNext paragraph.";
    $input['directory_copy_zh'] = '中文简介';
    htc_store('yoga', $input, wp_create_nonce('htc_save_yoga'));
    $assert(htc_payload('yoga', 'zh')['directory_heading'] === 'Explore the studio', 'Heading sanitized and translated via English fallback');
    $assert(htc_payload('yoga')['directory_copy'] === $input['directory_copy'] && htc_payload('yoga', 'zh')['directory_copy'] === '中文简介', 'Paragraphs and Chinese section copy preserved');
    unset($input['directory_copy']);
    $input['directory_heading'] = '';
    htc_store('yoga', $input, wp_create_nonce('htc_save_yoga'));
    $assert(htc_payload('yoga')['directory_heading'] === '' && htc_payload('yoga')['directory_copy'] !== '', 'Explicit clear restores default while omitted fields retain saved text');
    $en = htc_payload('yoga'); $zh = htc_payload('yoga', 'zh');
    $assert($en['intro'] === 'Test introduction' && $en['types'][0]['duration'] === '60 minutes', 'Saved editor content reaches public payload');
    $assert($en['types'][0]['intensity'] === 4 && $en['types'][0]['sweat'] === 6, 'Scores include the supplied above-scale sweat rating');
    $assert($en['types'][0]['notice'] === "Studio notice\nSecond point" && $zh['types'][0]['notice'] === '学员须知', 'Notices preserve lines and language');
    $assert(htc_rating('__/5', 'sweat') === null && htc_rating(6, 'intensity') === null, 'Placeholders and invalid scores are unrated');
    $legacy = htc_clean(['types' => [['name' => 'Test class']]], $clean['types']);
    $assert($legacy['types'][0]['sweat'] === 6, 'An older form preserves omitted ratings');
    $clear = htc_clean(['types' => [['name' => 'Test class', 'sweat' => '']]], $clean['types']);
    $assert($clear['types'][0]['sweat'] === null, 'An explicit blank clears a score');
    $assert($zh['types'][0]['name'] === '测试课程', 'Chinese translation selected');
    $assert($zh['intro'] === $en['intro'], 'Blank Chinese fields fall back to English');
    $input['types'] = [];
    htc_store('yoga', $input, wp_create_nonce('htc_save_yoga'));
    $assert(htc_payload('yoga')['types'] === [], 'Removing all types is respected');
    $get = rest_do_request(new WP_REST_Request('GET', '/healthtinity/v1/classes/yoga'));
    $assert($get->get_status() === 200 && str_contains($get->get_headers()['Cache-Control'], 'no-store'), 'Read-only feed uses fresh content');
    $post = rest_do_request(new WP_REST_Request('POST', '/healthtinity/v1/classes/yoga'));
    $assert($post->get_status() === 404, 'Public feed does not accept writes');
} finally {
    if ($original === null) { delete_option('htc_yoga'); } else { update_option('htc_yoga', $original, false); }
    wp_set_current_user($user_id);
}
echo "PASS: $checks class integration checks; original content restored.\n";
