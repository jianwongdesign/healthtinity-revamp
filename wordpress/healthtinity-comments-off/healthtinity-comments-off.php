<?php
/**
 * Plugin Name: Healthtinity Comments Off
 * Description: Closes public comments and pingbacks and removes the comment controls from the studio dashboard.
 * Version: 1.0.0
 */

defined('ABSPATH') || exit;

add_filter('comments_open', '__return_false', PHP_INT_MAX);
add_filter('pings_open', '__return_false', PHP_INT_MAX);

add_action('init', static function () {
    foreach (get_post_types_by_support(['comments', 'trackbacks'], 'or') as $type) {
        remove_post_type_support($type, 'comments');
        remove_post_type_support($type, 'trackbacks');
    }
}, 100);

add_action('admin_menu', static function () {
    remove_menu_page('edit-comments.php');
});

add_action('admin_bar_menu', static function ($bar) {
    $bar->remove_node('comments');
}, 100);
