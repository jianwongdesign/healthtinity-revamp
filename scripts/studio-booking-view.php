<?php
// First-paint booking content for the six public English and Chinese landing pages.
declare(strict_types=1);

const BOOKING_ORIGIN = 'https://book.healthtinity.com';
function html(mixed $value): string {
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
function cachedEntry(string $file, string $key): ?array {
    $cache = json_decode((string) @file_get_contents($file), true);
    return ($cache['key'] ?? '') === $key && ($cache['expires'] ?? 0) > time() ? $cache : null;
}
function publicFeed(string $view, string $day): ?array {
    // The two languages share each feed. Keep the cache separate from public pages.
    $dir = dirname(__DIR__) . '/.healthtinity-feed-cache';
    if (!is_dir($dir) && !@mkdir($dir, 0700) && !is_dir($dir)) return null;
    $key = $view === 'packages' ? $view : $day;
    $file = "$dir/$view.json";
    $cache = cachedEntry($file, $key);
    if ($cache !== null) return $cache['feed'];
    $lock = @fopen("$dir/$view.lock", 'c');
    if (!$lock || !flock($lock, LOCK_EX)) return null;
    try {
        $cache = cachedEntry($file, $key);
        if ($cache !== null) return $cache['feed'];
        $query = ['BusinessDomain' => BOOKING_ORIGIN];
        if ($view === 'timetable') $query += ['selectedDate' => $day, 'Type' => 'Classes'];
        $curl = curl_init('https://widget-api.rezerv.co/v1/public/widget/' . $view . '?' . http_build_query($query));
        curl_setopt_array($curl, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT_MS => 800, CURLOPT_TIMEOUT_MS => 2000]);
        $body = curl_exec($curl);
        $data = curl_getinfo($curl, CURLINFO_RESPONSE_CODE) === 200 && is_string($body) ? (json_decode($body, true)['data'] ?? null) : null;
        $rows = $view === 'timetable' ? (($data['hasNextPage'] ?? false) ? null : ($data['data'] ?? null)) : $data;
        $feed = is_array($rows) && array_is_list($rows) ? ['rows' => $rows, 'time' => time()] : null;
        $ttl = $feed ? 55 : 8;
        if (!$feed && $view === 'timetable') {
            $previous = json_decode((string) @file_get_contents($file), true);
            if (($previous['key'] ?? '') === $key && ($previous['feed']['time'] ?? 0) >= time() - 3600) {
                $feed = $previous['feed'];
                $feed['stale'] = true;
            }
        }
        $entry = ['key' => $key, 'expires' => time() + $ttl, 'feed' => $feed];
        $temp = $file . '.tmp';
        if (file_put_contents($temp, json_encode($entry, JSON_INVALID_UTF8_SUBSTITUTE)) !== false) rename($temp, $file);
        return $feed;
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}
function scheduleRows(array $feed, string $day, bool $zh): string {
    $sessions = $feed['rows'];
    usort($sessions, fn($a, $b) => strcmp($a['startTime'] ?? '', $b['startTime'] ?? ''));
    $items = '';
    foreach ($sessions as $s) {
        if (!empty($s['isCancelled']) || !empty($s['isPrivate']) || ($s['isPublished'] ?? true) === false ||
            empty($s['scheduleClassId']) || empty($s['className']) || !preg_match('/^\d\d:\d\d/', $s['startTime'] ?? '')) continue;
        $time = substr($s['startTime'], 0, 5);
        $start = new DateTimeImmutable($day . 'T' . $time . ':00+08:00');
        $teachers = array_filter(array_column(array_filter($s['trainers'] ?? [], fn($p) => !empty($p['trainerId'])), 'trainerName'));
        $teacher = implode(' · ', $teachers) ?: ($zh ? '导师待定' : 'Instructor to be confirmed');
        $room = ($s['facilityName'] ?? '') ?: ($s['location'] ?? '');
        $closed = $start->getTimestamp() <= time() && empty($s['isLateJoin']);
        $seats = (int) ($s['availableSlot'] ?? 0);
        $wait = !empty($s['isWaitListAvailable']) && ($s['availableWaitListSlot'] ?? 0) > 0;
        $action = $closed ? ($zh ? '已截止' : 'Closed') : ($zh ? '暂不可预约' : 'Booking unavailable');
        if (!empty($feed['stale'])) {
            $action = '';
        } elseif (!$closed && !empty($s['ableToBook']) && ($seats > 0 || $wait)) {
            $url = BOOKING_ORIGIN . '/booking?' . http_build_query(['status' => 'booking', 'scheduleId' => $s['scheduleClassId'], 'selectedDate' => $day]);
            $label = $seats > 0 ? ($zh ? '预约' : 'Book') : ($zh ? '加入候补' : 'Join waitlist');
            $action = '<a class="btn btn--primary btn--sm" href="' . html($url) . '">' . $label . '</a>';
        }
        $items .= '<li class="live-list__row"><time class="live-list__time" datetime="' . html($start->format(DATE_ATOM)) . '">' .
            html($zh ? $time : $start->format('g:i a')) . '</time><div class="live-list__info"><strong>' . html($s['className']) .
            '</strong><span>' . html(implode(' · ', array_filter([$teacher, $room]))) . '</span></div><div class="live-list__action">' . $action . '</div></li>';
    }
    $stamp = date('H:i', $feed['time']);
    $heading = '<h3>' . html($day) . '</h3><small>' . ($zh ? '新加坡时间 ' . $stamp . ' 更新' : 'Updated ' . $stamp . ' Singapore time') . '</small>';
    return $heading . ($items ? '<ul>' . $items . '</ul>' : '<p>' . ($zh ? '当天暂无团体课。' : 'No group classes listed for this date.') . '</p>');
}
function packRows(array $groups, bool $zh): string {
    $cards = '';
    $copy = json_decode((string) @file_get_contents(__DIR__ . '/assets/data/package-terms.json'), true) ?: [];
    foreach ($groups as $group) {
        foreach ($group['package'] ?? [] as $p) {
            if (($p['status'] ?? '') !== 'Active') continue;
            if (empty($p['packageId']) || empty($p['packageName']) || empty($p['currency']) || !is_numeric($p['packagePricing']['price'] ?? null)) return '';
            $price = rtrim(rtrim(number_format((float) $p['packagePricing']['price'], 2, '.', ','), '0'), '.');
            $name = trim(preg_replace('/\s+/', ' ', $p['packageName']));
            if ($zh) $name = preg_replace('/^([\d\s+]+) class pack$/i', '$1 堂课程配套', $name);
            $facts = [];
            if (is_numeric($p['numOfPass'] ?? null)) $facts[] = $p['numOfPass'] . ($zh ? ' 个课时' : ' credits');
            $period = $p['validatePlan'] ?? 0;
            $units = ['Days' => '天', 'Weeks' => '周', 'Months' => '个月', 'Years' => '年'];
            $unit = $p['validatePlanType'] ?? '';
            $from = ['DateofPurchase' => $zh ? '自购买日起' : 'from purchase', 'DateofFirstBooking' => $zh ? '自首次预约起' : 'from first booking'][$p['startType'] ?? ''] ?? '';
            if ($period > 0 && isset($units[$unit]) && $from) $facts[] = $zh ? "$from $period {$units[$unit]}内有效" : $period . ' ' . strtolower($period == 1 ? rtrim($unit, 's') : $unit) . ' ' . $from;
            if (!empty($p['isShareable'])) $facts[] = $zh ? '可共享' : 'Shareable';
            $url = BOOKING_ORIGIN . '/package/' . rawurlencode($p['packageId']);
            $terms = trim(html_entity_decode(strip_tags(preg_replace('~<(?:br\s*/?|/p|/li|/div)>~i', "\n", $p['description'] ?? '')), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
            $entry = $copy[$p['packageId']] ?? null;
            if ($entry && $entry['sourceHash'] !== hash('sha256', $p['description'] ?? '')) $entry = null;
            $note = '';
            if (isset($entry['note'])) {
                $note = '<p class="pack-list__notice">' . html($entry['note'][$zh ? 'zh' : 'en']) .
                    ' <a href="../contact-us/#enquiry">' . ($zh ? '咨询工作室' : 'Ask the studio') . '</a></p>';
            }
            $terms = $entry[$zh ? 'zh' : 'en'] ?? $terms;
            $summary = $zh ? (isset($entry['zh']) ? '配套详情' : '配套详情（Rezerv 原文）') : 'Pack details';
            $details = $terms === '' ? '' : '<details><summary>' . $summary . '</summary><div class="pack-list__terms">' . html($terms) . '</div></details>';
            $cards .= '<li data-group="' . html($group['packageCategoryId'] ?? '') . '"><div class="pack-list__top"><h3>' . html($name) .
                '</h3><strong class="pack-list__price">' . html($p['currency'] . $price) . '</strong></div><p>' . html(implode(' · ', $facts)) .
                '</p>' . $note . '<div class="pack-list__actions">' . $details . '<a class="btn btn--primary" href="' . html($url) . '">' . ($zh ? '购买配套' : 'Buy pack') . '</a></div></li>';
        }
    }
    return $cards;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
if (!in_array($path, ['/', '/zh/', '/package/', '/zh/package/', '/timetable/', '/zh/timetable/'], true)) {
    http_response_code(404);
    exit;
}
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, max-age=0');
header('Expires: Thu, 01 Jan 1970 00:00:00 GMT');
header('X-LiteSpeed-Cache-Control: no-cache');
date_default_timezone_set('Asia/Singapore');
$template = file_get_contents(__DIR__ . $path . 'index.html');
$zh = str_starts_with($path, '/zh/');
$packages = str_ends_with($path, '/package/');
$day = date('Y-m-d');
try {
    $feed = publicFeed($packages ? 'packages' : 'timetable', $day);
    if ($feed !== null) {
        if ($packages) {
            $template = str_replace('data-pack-list></ul>', 'data-pack-list>' . packRows($feed['rows'], $zh) . '</ul>', $template);
        } else {
            if (!empty($feed['stale'])) {
                $message = $zh ? '当前显示上次载入的课表。预约前请在 Rezerv 确认余位。' :
                    'Showing the last available timetable. Check availability on Rezerv before booking.';
                $template = str_replace('data-schedule-status role="status"></p>', 'data-schedule-status role="status">' . $message . '</p>', $template);
            }
            $stale = !empty($feed['stale']) ? ' data-stale="true"' : '';
            $template = str_replace('<div data-schedule-rows></div>', '<div data-schedule-rows data-day="' . $day . '"' . $stale . '>' . scheduleRows($feed, $day, $zh) . '</div>', $template);
        }
    }
} catch (Throwable $error) {
    error_log('Healthtinity first-paint booking feed unavailable: ' . $error->getMessage());
}
echo $template;
