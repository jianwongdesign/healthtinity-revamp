# Managing Healthtinity promotions

Open **Promotions** in the studio’s [WordPress dashboard](https://healthtinity.com/wp-admin/). Preview the current offer on the [live homepage](https://healthtinity.com/?promo=1).

The `promo=1` review link opens eligible pop-ups immediately, even if previously
dismissed. Normal visits retain the configured delay and frequency. It never
bypasses enable switches, draft status or schedule dates.

## Private 1:1 introductory offer

The [English](https://healthtinity.com/classes/private-1-to-1/#studio-offers)
and [Chinese](https://healthtinity.com/zh/classes/private-1-to-1/#studio-offers)
coaching pages have their own promotions. Edit [the trial offer in WordPress](https://healthtinity.com/wp-admin/post.php?post=18&action=edit).
Keep **Private 1:1 pages only** checked for this offer. Leaving this box
unchecked puts a promotion on the other pages and excludes both coaching pages.
The selection applies to the announcement strip, page area and pop-up.

The offer published on 21 December 2026 appears in the page area only, with no
end date. The first three 45-minute sessions cost $288 in total. The per-session
field shows $96. If prices change, update both languages and the prefilled
WhatsApp messages in both primary button URLs. The site adds the terms link.

## Add or change a promotion

1. Choose **Promotions → Add promotion**, or open an existing promotion.
2. Enter the headline, description and optional label. The announcement field links the top strip to the card. Follow-up offer, usual price, savings and conditions are optional.
3. Choose a promotion image from the WordPress media library. A separate mobile
   image is optional. Add an image description for accessibility.
4. Use **Show full artwork** for posters with text. **Fill image area** is suitable
   for photographs where some cropping is acceptable.
5. Add a primary button label and full HTTPS link. You can add a Chinese primary URL and a second button.
6. Select **Enable this promotion** and choose the page area, pop-up, or both.
7. Check the page selection and enter optional start and end dates in **Singapore time (UTC+8)**. A blank start
   means immediately eligible; a blank end means no expiry. End time is exclusive.
8. Set display order: lower numbers appear first. Add optional Chinese copy;
   empty Chinese fields use English.
9. Publish or update. A draft, disabled, future or expired promotion stays hidden.

The promotion area is included once near the footer of every page. One promotion
uses a single card; multiple promotions gain smooth horizontal scrolling, swipe,
keyboard and arrow controls. Images are optional. The original article pages
and homepage article links remain; the What's new navigation item is removed.

## On/off controls

**Promotions → Display settings** contains the master switch, a separate switch
for the page area, and a separate switch for pop-ups. Each promotion also has its
own enable and placement switches.

Pop-ups currently appear **2 seconds after the promotion feed loads**, at most once every **24 hours** in
that browser. Both values are adjustable. Closing uses the close button, Escape,
or the backdrop. The site defers a pop-up while a visitor is editing a form or
using the mobile menu. If browser storage is blocked, frequency can only be
limited for the current page. There is no automatic slide movement.

Changes are fetched on page load and refreshed every minute while a page remains
open, so scheduling and disabling can take up to a minute for an existing visitor.
New page loads fetch the current state immediately. No eligible promotions means
no promotion area and no pop-up. If the feed is unavailable, promotions are hidden
rather than leaving a potentially expired offer visible.

For testing repeated pop-ups, use a fresh private browser session. The initial
Starter Pack promotion uses existing supplied copy and has no invented expiry.
Only this promotion is saved; additional QA cards were browser test fixtures.

## Implementation and maintenance

- Plugin: `wordpress/healthtinity-promotions/` → WordPress plugin folder of the same name.
- The Private 1:1 templates request `scope=private-1-to-1` and load `assets/css/coaching-offer.css`.
  The original coaching copy is in `wordpress/healthtinity-promotions/private-1-to-1.json`
  for standalone builds. WordPress owns the live copy.
- The 21 December backup is `~/healthtinity-backups/coaching-intro-gibaNgSJ/` on the host.
  To roll back, move promotion 18 to draft first, then restore `previous.tgz`
  at the site root. Earlier plugin versions ignore the Private 1:1 selection.
  The new stylesheet is unused once the previous templates are restored.
- Shared placement: `src/layout.mjs`; behaviour: `src/assets/js/promotions.js`.
- Staging builds automatically use `/index.php?rest_route=/healthtinity/v1/promotions`.
- A production static build must explicitly set
  `PROMOTIONS_API=/index.php?rest_route=/healthtinity/v1/promotions` when building.
  Default GitHub Pages builds use the public HTTPS Hostinger promotion feed.
  `PROMOTIONS_API=` explicitly selects the static CTA fallback for offline builds.
  The temporary Hostinger domain must be replaced in the preview configuration
  when that domain expires or the production site launches.
- Read-only public feed returns only published, enabled, date-eligible promotions.
  Editing remains in WordPress with capability and nonce checks.
- User content is rendered as text; URLs are restricted to HTTP/HTTPS; media
  fields accept WordPress image attachments. Feed responses use no-store.
- Integration checks: `tests/promotions-integration.php`, run with `wp eval-file`
  on staging only. It creates and removes temporary test promotions.
- Plugin deactivation preserves promotion records/settings. Do not deactivate
  the plugin unless you also intend to hide dynamic promotions on the design.

WordPress implementation references:
[custom endpoints](https://developer.wordpress.org/rest-api/extending-the-rest-api/adding-custom-endpoints/)
and [meta boxes](https://developer.wordpress.org/reference/functions/add_meta_box/).
