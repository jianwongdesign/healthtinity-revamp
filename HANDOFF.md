# Healthtinity website handoff

## Restart checkpoint — 22 December 2026

The homepage spacing fix and both language versions of the class directory are live. WordPress already holds 35 group classes, including 33 supplied write-ups and 30 pairs of ratings. After restarting, staff can continue editing in **Classes & services**. No production upload or content import is pending. See [CLASSES.md](CLASSES.md) for the editor and [the live class directory](https://healthtinity.com/classes/mat-pilates/#class-directory) for the visitor view.

## Mobile homepage hero spacing — 22 December 2026

The mobile hero now lays out the introduction and class photos in normal flow. The 390px English layout has 16px between the starter offer link and the first card. Phones have a swipeable strip containing the four original links, and tablets from 700px through 959px place all four cards in a row. The floating WhatsApp link returns after the hero scrolls out of view. Both homepages use the same component. The older desktop photo treatment remains in the 18 December checkpoint below.

The GitHub Pages release is `48914fb`. The production rollback archive is `~/healthtinity-backups/mobile-hero-spacing-kH9kE8Kj/before.tgz`.

## Compact group class directory — 22 December 2026

The three group directories now show five classes per comparison page on wider screens, with Intensity and Sweat in aligned columns and a single selected class profile. Narrow screens use the native picker. Notices expand within the profile. Links to `#class-directory` jump to the chooser. The design uses the existing WordPress classes feed and the static and server-rendered fallback entries.

At a 1440-pixel viewport, the English Mat Pilates directory section measured 671 pixels tall on initial load, down from 1,171. The Yoga section measured 660 pixels, down from 1,780. The private host backup is `~/healthtinity-backups/class-directory-layout-jHFcDSjE/before.tgz`. Restore this archive in the production document root to revert this layout.

## Group class write-ups and ratings — 22 December 2026

Published the studio’s class descriptions across the three bilingual group directories. The document covers 33 classes, including ten additions. Warm Mat Pilates and Warm Tone & Sculpt retain the previous descriptions. Yin Yang Yoga, Barefoot Flow, Therapy: Upper Body Stretch and the two retained classes have no supplied scores. Hot Flow + Recovery has a studio-supplied Sweat rating of 6/5.

Staff can edit the two scores and bilingual notices under **Classes & services**. Verified the public WordPress feeds, expanded desktop and tablet rows, mobile class selector and no-JavaScript pages in both languages. The private host backup is `~/healthtinity-backups/class-writeups-1gNxGSWI/`. It holds the previous public files, three original WordPress options and the release manifest.

## Private 1:1 introductory offer — 21 December 2026

The [English](https://healthtinity.com/classes/private-1-to-1/#studio-offers) and [Chinese](https://healthtinity.com/zh/classes/private-1-to-1/#studio-offers) cards are live. WordPress promotion 18 offers three 45-minute sessions for $288 ($96 per session) to first-time coaching clients. It has no expiry or pop-up. The booking button opens a prefilled WhatsApp enquiry. Promotion 5 remains on other pages. See [PROMOTIONS.md](PROMOTIONS.md) for editing and rollback instructions. No deployment or reseeding is needed after restart.

Verified both languages in Chromium and WebKit across 18 widths from 320 to 1440 pixels. Checked the WhatsApp destination without sending a message and confirmed the Yoga page still shows the group banner and pop-up. Saved [mobile](output/coaching-offer/mobile.png), [tablet](output/coaching-offer/tablet.png) and [desktop](output/coaching-offer/desktop.png) screenshots.

## Approved homepage layout — 18 December 2026

The English and Chinese homepages use the centered text layout from before the studio photo edits. The badge, headline, introduction and booking controls follow the original responsive positions. The background uses the top-aligned studio photograph and the approved fade over the floor. The visible crop can vary with the height of the text.

The homepage layout is in `src/assets/css/starter-pack.css`. The hero template is in `src/pages.mjs`. The rebuilt production homepages and their homepage stylesheet matched the live origin at this checkpoint.

## WordPress security plugin — 17 December 2026

Installed and activated AIOS Free 5.5.1 from WordPress.org. Verified its checksums and enabled automatic updates for AIOS. Its security features use the installation defaults. The other active WordPress plugins are Healthtinity Classes, Comments Off and Promotions.

Removed Hostinger Tools, AI Assistant, Easy Onboarding, Reach, Preview Domain and Smart Auto Updates from the live installation. Hostinger’s update setting is now Native auto-updates with minor core updates. The previous setting managed security updates for core, plugins and themes. Existing plugin data and a database and file backup are available in `~/healthtinity-backups/before-hostinger-aios-VgYkLm/` on the host.

Verified the signed-in Plugins screen, the signed-out login form, WordPress cron, all 60 public pages and the English and Chinese classes and promotions feeds on both the live and preview domains.

## WordPress admin cleanup — 17 December 2026

Removed the default comment on “Hello world!”, closed comments and pings on existing entries, and turned off the WordPress discussion defaults. The active Healthtinity Comments Off plugin closes comments and pingbacks across post types and hides the Comments menu and toolbar shortcut.

Removed Twenty Twenty-Three and Twenty Twenty-Four. Twenty Twenty-Five is active and Ipsum is the installed WordPress recovery theme. All 60 public pages and the classes and promotions feeds responded successfully after cleanup. The original comment, discussion settings and removed theme files are backed up in `~/healthtinity-backups/before-admin-cleanup-VtynOu/` on the host.

## Class packages on mobile — 16 December 2026

The English and Chinese Packages pages now show the S$60 new-member app offer above the online packs. Both pages read names, standard prices, credits, validity, descriptions and purchase IDs from Rezerv’s public package feed. A native category selector and expandable details fit the phone screen. Each Buy pack button points to the selected Rezerv product. The store buttons still follow the visitor’s device.

The page rechecks its catalogue every minute while visible and when the visitor returns. If it cannot read the feed, it displays the official Rezerv widget and keeps a direct catalogue link. The release replaced the two Packages HTML files and added `assets/css/packages.css` and `assets/js/packages.js`. The previous HTML and the list of added files are in `~/healthtinity-backups/before-package-layout-C3y4zP/`.

## HT Life app downloads — 16 December 2026

The download buttons in both languages now use one device check for the Starter Pack, FAQs and WordPress promotion banners and pop-ups. Recognized Apple mobile devices and Android devices go directly to their respective HT Life store listings. Existing shared `#download` links use the same routing. Desktop and unrecognized browsers show both store choices in a small dialog. The footer also has ordinary store links for visitors with JavaScript disabled.

Verified the public release files, both store listings, the English and Chinese button destinations and the desktop chooser. Tested with emulated iPhone, Android and desktop-mode iPad browsers. Physical app installation was outside the test. The production backup is `~/healthtinity-backups/before-mobile-store-46L6sY/files.tgz`.

## Search Console coverage and mobile layout — 16 December 2026

Google read the 60-page sitemap on 16 December. Its 11 December domain report listed 105 excluded URL examples across nine reasons. None matched a current sitemap URL and none was grouped under a `noindex` directive. The indexed-pages export contained 58 current URLs. Individual inspections on 16 December confirmed that Angie Choo’s English profile was also indexed and Jade Lim’s Chinese profile had been discovered. Google accepted the indexing request for Jade’s profile.

Restored 12 former studio URLs with permanent redirects to their closest current pages or sections. The old sitemap index now redirects to the current sitemap. Confirmed the destination and section anchor for both trailing-slash forms of all 12 paths. Retired content without an equivalent returns HTTP 404. Search Console showed **Validation started** on 16 December for both the server error and soft 404 groups.

Both booking hubs now have a footer link. All 60 sitemap pages are reachable from the homepage and passed HTTP, canonical, language-alternate and indexing checks. Checked all 60 at seven widths from 320 to 1440 pixels after making the mobile timetable’s Book and Join waitlist buttons the same width. No clipped text, navigation overlaps or page errors were detected in that check.

The production backups are `~/healthtinity-backups/before-layout-sitemap-13isjI/files.tgz` and `~/healthtinity-backups/before-legacy-indexing-ATnBcH/files.tgz`, in release order.

## Google search appearance — 15 December 2026

Published revised titles and descriptions for 48 English and Chinese pages, plus a corrected 404 page title. The homepages identify the studio, logo and website in structured data. Verified the published HTML head elements against the production build for all 60 sitemap URLs. Search Console accepted the sitemap and reported 60 discovered pages. The backup of the 49 replaced HTML files is `~/healthtinity-backups/before-search-appearance-fjlJt6/files.tgz`.

## Focused booking views — 9 December 2026

The class booking button opens the live class list. Packages and Memberships each show the relevant live catalogue with an optional price comparison below. The legacy Book & Buy page retains its three tabs and view links. Packages also links to the S$60 app-only offer before the catalogue.

Signed-out users see a member login form over the hosted Rezerv homepage. Browser verification found the selected session/date or plan in the sign-in return destination. See the [corrected link audit](reports/LINK-CHECK-2026-12-09.md). The pre-release backup is `~/healthtinity-backups/before-focused-booking-c1kJgg/files.tgz`.

## Live booking and Classes navigation — 8 December 2026

- Public site: `https://healthtinity.com/`. The DNS preparation notes below describe the earlier, pre-cutover state.
- Classes opens two choices on mobile and desktop. Group Classes links to `/timetable/` (Chinese `/zh/timetable/`) with the Rezerv group timetable as the first content after the heading. Class descriptions are available below it. Private 1:1 opens the existing coaching and enquiry page.
- The homepage embeds the group schedule. Pricing pages open on the matching live catalogue. The 13 non-app pricing cards link to the exact Rezerv product selected. The S$60 new-member offer stays with HT Life. Other pages can open booking in place. The legacy `/book/?view=...` routes remain available.
- Before publication, all 65 affected origin files matched the previous production build. Their backup is `~/healthtinity-backups/before-group-schedule-ZDOsJQ/website-files.tgz`. To roll back this release, restore those files into `domains/healthtinity.com/public_html/`.

## Main-domain cutover — 8 December 2026

The redesigned site is installed at the Hostinger web root. DNS still points visitors to Rezerv. Both main-domain SNI handshakes against the Hostinger origin failed before the switch. The temporary Hostinger hostname serves the release over HTTPS.

- Build with `npm run build:production`. Upload the contents of `.production-build/` to `domains/healthtinity.com/public_html/` without deleting existing WordPress or staging files. The root hosting rules include `scripts/production-htaccess.conf` above the existing WordPress block. Use the same release for subsequent uploads.
- Checked all 60 canonical English and Chinese marketing pages directly against the origin using the real Host header. Their HTTP responses matched the production build. Verified root and Chinese booking links, the sitemap, robots, 404, legacy article and package redirects, WordPress login, class and promotion feeds, and staging noindex. The branded Rezerv package catalogue opens its login form. No member transaction was performed.
- When the HTTPS cutover is agreed, use Wix DNS. The root A record is currently `3.0.109.119` (TTL 1800). The destination origin tested is `72.60.238.181`. The current www CNAME is `shops.rezerv.co` (TTL 3600). Point www to `healthtinity.com` for the marketing site. Keep the separate `book` CNAME on `shops.rezerv.co` and preserve the Wix nameservers and Google Workspace mail records. Verify both domains with normal TLS validation and retest the booking portal. Hostinger Lifetime SSL requires pointed DNS. A certificate imported in advance is the alternative to a managed-SSL cutover window.
- For DNS rollback, restore the previous root A and www CNAME above. The private backup at `~/healthtinity-backups/pre-cutover-20261208-k7jsp7/` includes the original web root, previous .htaccess and database export. To revert the origin, move the newly installed top-level release files/directories outside the web root and restore the previous .htaccess. The original WordPress files and database were retained during rollout.

## Homepage team collage — 7 December 2026

- The group photo fills the homepage content width. Portraits of Hasita J, Daniel Ding, Jade Lim and Angie Choo link to their profiles in the current language. The portraits form one row on tablet and desktop and two rows on phones.
- Checked five images and four profile destinations on English and Chinese staging, with layout checks at 320, 390, 768 and 1440px. Staging backup is in `~/healthtinity-backups/before-team-collage-Knq1KS/`.

## Starter Pack and studio photography — 7 December 2026

- The client corrected the usual price of the five-class offer to S$165. The December banner and popup now show S$60 and a saving of S$105 in both languages. The S$22 Starter Pack wallet benefit has ended. Home and Packages use the corrected benefits.
- The Yoga card, class page, reel and bilingual share artwork use the supplied DSC09632.jpg.jpeg. The homepage background uses Studio room.jpg, with a portrait version for phones. Private coaching uses frozen shoulder 4.jpg from the client's 1:1 Coaching / Rehab folder. The older separate Pilates and conditioning images also have real replacements from Mat Pilates.jpg and Tone & Sculpt.HEIC. The existing Mat Pilates & Conditioning and Therapy & Stretch photos already match Mat Pilates2.jpg and hero banner1.jpg from the client.
- Staging backup of the site, campaign metadata and seed is in `~/healthtinity-backups/before-pricing-photos-wVDS8e/`. The client manages fulfilment in HT Life and Rezerv.

## Radio feature logos — 2 December 2026

- English and Chinese Home and Articles show the three outlet logos together. The Kiss92 artwork comes from [SPH Audio](https://audio.sph.com.sg/kiss92/), and the LOVE 972 artwork comes from [Mediacorp’s audio brands](https://www.mediacorp.sg/corporate/brands/audio). Local copies retain the station artwork with trimmed margins.
- Verified all logos load on staging, the Zaobao article link opens, and the row fits from 320 to 1440px. Staging backup: `~/healthtinity-backups/before-radio-logos-v8Dwg1/staging.tgz`.

## Full Level 1 course outline — 2 December 2026

- Added the client’s complete 50-hour foundation course outline in English and Chinese, with learning outcomes, audience, teaching approach, format and venue. Register Your Interest selects Level 1 on the enquiry form.
- Verified expandable sections and course selection on staging at 320, 768 and 1440px. Rechecked the FAQ, schedule, About and pricing pages in both languages and compared the public Rezerv catalogue again. Staging backup: `~/healthtinity-backups/before-course-outline-2BTywd/staging.tgz`.

## Registration, media and corporate clients — 2 December 2026

- Healthtinity confirmed on 1 December that registration in HT Life immediately credits a new account with one complimentary group class. The bilingual December banner and popup explain the automatic credit and direct customers to the app to register and book. This is client confirmation. The website check covered the copy and store handoffs; it did not create a member account. The cancellation settings and separate S$60 follow-up pack still need an operational check before migration.
- Home and Articles list the three client-confirmed outlets. Only the Zaobao feature has a matching article link. No identifiable radio photographs were found in the shared folder. Corporate Wellness lists the eight supplied organisations and uses the client’s labelled SLS1.jpg and PEICHUN .jpg workshop photos.
- Staging backup (site, campaign metadata and seed): `~/healthtinity-backups/before-signup-media-S9vjGz/`.

## Training, studio copy and Rezerv catalogue — 1 December 2026

- English and Chinese Academy navigation now includes the 50-hour Yoga Rehab Therapy Level 1 foundation course and Continuing Education & Workshops. Reiki was removed. The 300-hour teacher training remains available. The new course accepts enquiries; its fee and intake date have not been supplied.
- The About page uses the client's new studio introduction. The schedule places Tone & Sculpt under Mat Pilates & Conditioning. The FAQ and terms reflect the client's 10-hour cancellation deadline for classes starting before 10am and 5-hour deadline from 10am onwards.
- Checked the public Rezerv catalogue at https://www.healthtinity.com/package. Added the S$165 and S$240 packs and the S$1,999 upfront membership, and corrected the 80-credit pack to S$1,500. The separate S$60 new-member offer points to HT Life. Confirm in-app fulfilment and Rezerv cancellation settings before migration.
- Verified both languages on staging from 320 to 1440px, including rehab course preselection, package cards and app links. Staging backup: `~/healthtinity-backups/before-training-catalogue-9rl53Y/staging.tgz`.

## Desktop text wrapping — 1 December 2026

- The shared December offer headings now fill their desktop columns before wrapping. Article titles use the full desktop page header. The homepage hero keeps its requested wrap.
- Checked all 61 English and Chinese content pages, including the 404 page, on staging at 1024, 1280 and 1600px. No premature line breaks or horizontal page overflow were detected in the browser checks. Also checked the homepage and article layout at 390 and 768px.
- Staging backup: `~/healthtinity-backups/before-desktop-wrap-jACniH/staging.tgz`.

## Roster and shared offer layout — 1 December 2026

- Removed Sam Chen and Jaclyn Lim from both team directories and redirected their former profiles. The eight affected weekly-guide classes retain their times without an instructor attribution. Live Rezerv bookings are managed separately.
- Updated only the layout of the shared inline December offer. Verified English and Chinese on the staging Academy page at 320, 390, 768, 1024 and 1559 pixels. Desktop headline fits on one line, mobile actions fit side by side, and both language versions of each retired profile lead to the team directory.
- Staging backup: `~/healthtinity-backups/before-roster-cwZfXK/staging.tgz`.

## Coach photography — 1 December 2026

- Updated the nine current coaches with named portraits in the client's Healthtinity Coaches folder. Home and About use the latest studio group portrait, DSC04567.jpg. Individual profiles and share previews use versioned image URLs.
- Dr Kai, Sam Chen and Jaclyn Lim retain their existing portraits pending a named match. DSC04517.jpg has no coach label. Coach Cindy.jpg has no corresponding team profile.
- Verified the ten staged images against the local exports and checked English and Chinese pages on phone, tablet and desktop. Staging backup is in `~/healthtinity-backups/before-coach-photos-HJOWEg/staging.tgz`.

## December offer and class updates — 30 November 2026

- The shared announcement, promotion card and popup use the bilingual complimentary-class offer in WordPress. Staging opened early for review. The end is exclusive at midnight on 1 January 2027 Singapore time. A new installation uses the 1 December start in the campaign JSON.
- The claim button sends iPhone and Android visitors to the HT Life store listing. Desktop visitors can choose either store. Rezerv still needs to confirm automatic credit on a new account, its 30-day validity and the S$60 pack before migration.
- Merged Mat Pilates and Tone & Sculpt into Mat Pilates & Conditioning, keeping seven class types. The old class URL redirects and the former schedule filter still works. The new class photo comes from the client’s Group Classes folder, file “Mat Pilates2.jpg”.
- Private coaching uses four goal-based accordions. Removed the article recommendation block, four marked team profiles and Dr Kai’s Founder title. Retired profiles lead to the team directory.
- Verified English and Chinese staging pages at phone, tablet and desktop widths, the promotion links, class types, article removal and legacy navigation. Production migration remains pending.
- Hostinger backup of staging, both plugins and affected WordPress records is in `~/healthtinity-backups/before-december-Kto385/`.

## Pre-migration audit — 24 November 2026

- **Hold migration.** See [readiness report](reports/MIGRATION-READINESS-2026-11-24.md).
- 77 public routes and 222 responsive geometry checks passed. Fresh checks still
  find invalid booking-subdomain TLS, package Buy Now handoffs landing at the old
  homepage, missing S$60 offer in the public widget, and 28 blank class details.
- Root remains the default WP theme; production/editable-pricing/SEO work is pending.
  Report includes current pricing/schedule differences and junior verification order.
- Audit only: no deployment, DNS change, customer login, message or transaction.

## Compact promotion spacing and sticky Academy intro — 24 November 2026

- Reduced shared promotion spacing and preceding section bottom padding when the
  promotion is visible. Single desktop text promotions use a 24px copy/action gap,
  content-sized action column and tighter card padding; popup layout is unchanged.
- At 1440px, booking-page gap above the card fell from 108px to 44px, card height
  from 302px to 220px, and gap below from 68px to 60px. Mobile retains two equal
  action columns, single-line short labels and 46px minimum button height.
- Academy enquiry intro follows desktop scroll (960px+), stops at the form bottom,
  and adapts its sticky offset to the navigation and available viewport height.
  Scoped body overflow uses clip so it does not create a false scroll container.
  Tablet/mobile remain in normal document flow; form behaviour is unchanged.
- Checked EN/ZH at 320/390/820/1024/1440px, including desktop mid-scroll and release.
  Public staging verified EN/ZH at 1440/390px: no horizontal or button overflow.
  No enquiries submitted. Physical iPhone Safari check remains for junior review.
- Backup: `/home/u146877548/healthtinity-backups/before-promo-spacing-sticky-nQZzZ7/staging.tar.gz`.

## Home hero text wrapping exception — 24 November 2026

- At user request, restored balanced wrapping only for home hero headline and
  description (16ch title, 46ch lead / 58ch desktop; Chinese title 12em).
  Site-wide natural wrapping and full-screen desktop hero height remain intact.
- Checked EN/ZH at 1895x1300, 1440x900, 1280x720, 1024x600 and 390x844.
  No hero-copy/reel overlap or horizontal overflow. Public staging confirms
  wrapped hero copy, natural wrapping elsewhere and strip bottom at viewport edge.
- Backup: `/home/u146877548/healthtinity-backups/before-home-hero-wrap-KLMpAX/staging.tar.gz`.

## Restored desktop home first-screen height — 24 November 2026

- Removed the 960px hero cap and 600px minimum that prevented viewport fitting.
  The desktop hero uses 100svh minus the measured announcement/navigation height
  and yellow strip. A ResizeObserver updates the measured header when it resizes.
- Short desktop windows use tighter spacing/type; reel uses remaining space.
  Mobile content-driven hero sizing is unchanged.
- EN/ZH checked at 1895x1300, 1920x1080, 1440x900, 1280x720, 1024x600 and 390x844.
  Desktop yellow strip bottom equals viewport height; no content/reel overlap or
  horizontal overflow. Public staging verified at 1300px and after resizing to 720px.
- Backup: `/home/u146877548/healthtinity-backups/before-home-viewport-height-ucTxLl/staging.tar.gz`.

## Mobile footer Download alignment — 24 November 2026

- Visit / Download now use equal columns and the same 24px gap as Studio / Classes
  and the pricing links above. Download aligns to the Classes column; Visit and
  Download headings share a baseline. Store buttons have equal sizes and aligned
  icon/text columns (44px minimum height). Desktop/tablet rules unchanged.
- Checked EN/ZH at 320/390/699/820/1440px: no button, label or page overflow.
  Published and verified public staging in both languages at 390px.
- Backup: `/home/u146877548/healthtinity-backups/before-footer-download-align-bqrSgn/staging.tar.gz`.

## Standard mobile instructor-profile actions — 24 November 2026

- All 16 instructor profiles reuse the shared mobile action sizing: two equal
  columns, 8px gap, minimum 44px height and single-line labels. Mobile labels are
  Book a class / Private 1:1 (预约课程 / 私人课程); full desktop labels retained.
- Floating WhatsApp is hidden on mobile profiles to avoid covering these actions;
  the Private 1:1 button still opens a personalised WhatsApp enquiry.
- Checked all profiles in EN/ZH at 320/390/699/820/1440px (160 layouts), with no
  wrapped/overflowing mobile buttons. Published and verified Dr Kai EN/ZH at
  320px, including booking and personalised enquiry destinations. Desktop unchanged.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-profile-buttons-RvgNHU/staging.tar.gz`.

## Equal mobile Academy card heights — 24 November 2026

- Mobile Academy tracks now stretch cards to the tallest content in each row.
  The 200-hour and 300-hour courses have equal widths/heights and aligned enquiry
  buttons; longer text and expanded outlines grow both containers without clipping.
  The same rule applies to the Reiki pair. No fixed content height or truncation.
- Verified EN/ZH at 320/390/699/820/1440px, outlines closed and expanded, plus
  public staging at 390px. Desktop behaviour is unchanged.
- Backup: `/home/u146877548/healthtinity-backups/before-equal-course-cards-r6tz2X/staging.tar.gz`.

## Academy card redesign and text-width audit — 24 November 2026

- Removed artificial text-width caps from shared section introductions, headings,
  home hero copy, CTA copy, promotion text and class descriptions. Text now wraps
  naturally at its available column width instead of balancing short lines.
  Address and legal contact line breaks remain intentional.
- Academy yoga courses now use two matching desktop cards with wide images,
  style labels, fee/duration panels, expandable outlines and aligned enquiry
  buttons. Reiki workshops use matching card styling. Mobile horizontal swiping,
  arrows, counters and enquiry preselection remain functional.
- Audited all 77 generated pages at 390/820/1440px (231 layouts): no page overflow,
  clipped visible heading/paragraph text or remaining artificial text-width caps.
  Academy also checked at 320/699/700px in EN/ZH, including course selection and
  outline expansion. Narrow-screen facts fit without clipping.
- Backup: `/home/u146877548/healthtinity-backups/before-academy-cards-widths-xpn96L/staging.tar.gz`.
- Published to Hostinger staging and verified Academy EN/ZH at 320/390/820/1440px.
  Physical iPhone testing remains pending. Historical course fee caveats retained.

## Mobile FAQ and Academy courses — 24 November 2026

- FAQ questions now precede the help panel below 700px. Help panel uses normal
  document flow and paired compact WhatsApp / Contact form buttons. Mobile
  floating chat is hidden on this page; the help panel retains direct contact.
- Academy yoga training and Reiki workshops each use horizontal swipe cards,
  arrows, keyboard navigation and counters on mobile. Course outlines and enquiry
  preselection remain functional. Desktop course layouts are preserved.
- Checked EN/ZH at 320/390/699/700/820/1440px: no page/card overflow, paired FAQ
  actions fit, seven questions remain accessible. Tested both carousels forwards
  and backwards, course outline expansion and enquiry preselection without sending.
- Published to Hostinger staging and checked public EN/ZH at 320/390/1440px.
  Desktop layouts remain unchanged; physical iPhone Safari testing is still pending.
- Backup: `/home/u146877548/healthtinity-backups/before-faq-academy-mobile-i4f1A3/staging.tar.gz`.

## Shared mobile page-hero standard — 24 November 2026

- Academy now matches the compact mobile pricing/schedule hero: 20x16px padding,
  28–32px heading, 16px body copy and paired 44px actions. Mobile labels are
  View courses / Next intake; desktop retains its full labels and appearance.
- Added a shared class in pageHero() and consolidated the mobile sizing rule for
  all standard inner-page heroes, including Contact Us, Team, About Us, FAQ,
  articles index, booking and legal pages. Custom article/profile/class/home
  heroes retain their own layouts. Contact Us uses Enquire / Directions on phones.
- Checked 12 page types in EN/ZH at 320/390/699/820/1440px (120 layouts), plus
  booking in both languages at 320px. No page or action overflow; paired mobile
  actions align. Visually reviewed Academy and verified its enquiry anchor.
- Backup: `/home/u146877548/healthtinity-backups/before-shared-mobile-heroes-V4v8Dz/staging.tar.gz`.
- Published and verified Academy EN/ZH on Hostinger staging.

## Paired mobile promotion actions — 24 November 2026

- Shared promotion banners and popups use two equal button columns below 700px;
  a single action stays full-width. Starter Pack and Schedule have short mobile
  labels, with full desktop/accessibility labels retained. Static CTA fallback
  uses the same pattern. Booking destinations and promotion content are unchanged.
- Checked live-feed content against the local build in EN/ZH at 320/390/699/820/
  1440px: banner and popup actions align, 46px tap heights, no button overflow.
  Verified public staging after upload. Client-defined future long labels may
  wrap safely; the current Starter Pack buttons fit on one line.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-promo-actions-lzwhog/staging.tar.gz`.

## Shared mobile enquiry form standard — 24 November 2026

- Contact Us and Academy now use the same mobile form sizing/spacing and a
  shared action-button renderer. Short labels keep WhatsApp and Email on one
  row; full accessible names and desktop labels remain. Mobile fields stay
  full width with 16px input text. Desktop form presentation is unchanged.
- Checked both forms in EN/ZH at 320/375/390/640/699/700/820/1440px (32 layouts):
  no field/page/button overflow and paired mobile buttons. Academy course
  preselection and required-field validation remain intact; no enquiry sent.
- Backup: `/home/u146877548/healthtinity-backups/before-shared-mobile-forms-l9Lf2O/staging.tar.gz`.
- Published to staging and verified both language versions of Academy.

## Mobile Contact Us form — 24 November 2026

- Short mobile form heading, readable full-width fields, tighter spacing and
  equal WhatsApp/Email submit buttons on one row below 700px. Inputs remain
  16px; buttons are 46px high. Desktop copy and form layout are unchanged.
- Removed the redundant floating chat button on mobile Contact Us so it does
  not cover form fields/actions. WhatsApp remains in the contact card and form.
- Checked EN/ZH at 320/375/390/640/699/700/820/1440px (16 layouts), fields inside
  the form, no page or button overflow, mobile buttons aligned. Required-field
  validation and Corporate Wellness subject preselection remain intact. No
  message was submitted. Visually reviewed mobile form and checked public upload.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-contact-VEznFv/staging.tar.gz`.

## Corporate cards, Schedule and language controls — 24 November 2026

- Corporate Wellness now uses the same compact mobile card carousel as Packages
  and Memberships. Both supplied prices/inclusions and enquiry links are retained.
  Desktop still shows two cards side by side.
- Schedule mobile hero is smaller, with Book a class / Get the app on one row.
  Day counts no longer wrap; day/category controls scroll horizontally and are
  no longer sticky on phones, avoiding overlap with the hero. Class rows put time
  and booking on one row, with class/instructor details below at full width.
- Language buttons now have 44x44px targets; adjusted the narrowest header brand
  to fit without wrapping. Desktop header and schedule styling are retained.
- Checked both pages in EN/ZH at 320/359/390/430/699/700/820/1440px (32 layouts),
  no horizontal page overflow. Exercised all seven days and five category filters,
  plus Corporate Wellness next-card navigation/count and desktop two-column layout.
  Visually reviewed mobile Schedule and Corporate cards; public upload verified.
- Schedule remains a typical weekly overview; Book links still open the live
  Rezerv booking page. This is layout work, not a change to booking data.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-schedule-0c882w/staging.tar.gz`.

## Compact mobile packages and memberships — 24 November 2026

- Package cards and both upfront/recurring membership groups now use horizontal
  snap-scrolling rows below 700px, with next-card previews, arrows and counts.
  Homepage pricing cards also share the smaller type, spacing and buttons.
  All pricing, validity, cancellation notes and purchase destinations are retained.
- Pricing heroes are smaller on phones. Pricing navigation uses separate pills in
  one scrollable row; the current page is kept visible. Desktop layout is preserved.
- Fixed the mobile header brand wrapping by fitting the logo, name, language switch
  and menu within narrow phone widths.
- Checked home, Packages, Memberships and Corporate Wellness in EN/ZH at
  320/390/699/700/820/1440px (48 layouts): no page overflow, mobile tabs stay on one
  row, cards scroll on narrow phones. Verified final-card access/counts for all
  five packages and both membership groups. Visually reviewed hero and cards.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-pricing-DS1sPF/staging.tar.gz`.
- Uploaded to Hostinger staging; no production routing or Rezerv data changes.

## Single-row mobile announcement — 24 November 2026

- Mobile promotion copy shortened to “New: Top up $90, get $10 bonus.” with
  Learn more on the same row. Chinese copy is likewise compact. The offer and
  destination remain the same; desktop keeps its full wording.
- Below 700px, the bar uses 13px text and a 44px-high link target. Checked EN/ZH
  at 320/375/390/430/699/700/1440px: one row, no page overflow. Visually reviewed
  the 320px bar and verified the uploaded staging result.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-announcement-R0b345/staging.tar.gz`.

## Desktop class directory restored — 24 November 2026

- Per user feedback, restored the original desktop/tablet accordion, introduction
  and team enquiry link at 700px and above. The compact selector is mobile-only.
  Both views receive the same saved WordPress content; resizing swaps views
  without a reload. All five EN/ZH category pages are covered.
- Checked 50 local layouts at 390/699/700/820/1440px, including selection and
  opening accordion rows, with no horizontal page overflow. Visually reviewed
  the restored desktop design. Public staging checked after upload.
- Backup: `/home/u146877548/healthtinity-backups/before-desktop-restore-YANHtl/staging.tar.gz`.

## Compact class-type selector — 24 November 2026

- Replaced the long class-type accordion display with a labelled dropdown and
  one detail card, plus Previous/Next buttons and a position count. Applied to
  all five categories in English and Chinese; the no-JavaScript accordion
  remains available as a fallback.
- Shortened the section introduction. Mobile category links scroll horizontally.
  Details preserve client descriptions, levels and durations from WordPress.
  The enquiry link includes the selected type; no new course facts were invented.
- Mobile class pages hide the floating WhatsApp button to avoid covering selector
  controls; hero and detail-card enquiry links remain. Desktop retains the button.
- Checked 40 local layouts (five categories, both languages, 320/390/820/1440px)
  without horizontal page/text overflow. Tested selection, Previous/Next,
  keyboard activation of buttons, no-JS fallback and fixture-fed content/meta.
  Visually reviewed mobile English/Chinese and desktop. Native iPhone picker
  behavior and physical-device review remain for the junior.
- After upload, all ten public class pages returned 200; verified their live
  WordPress types, selection and contextual enquiry URLs at 390px.
- Backup: `/home/u146877548/healthtinity-backups/before-class-selector-4Lpy1K/staging.tar.gz`.
- Published only to Hostinger `/staging/`; production routing is unchanged.

## Mobile cards, actions and class heroes — 24 November 2026

- Homepage Classes and Pricing now use horizontal snap-scrolling cards below
  700px, with a next-card preview, previous/next buttons and position count.
  No autoplay; reduced-motion preference respected. Desktop grids remain.
- Mobile visit actions are equal-width Directions and Call us buttons on one
  row. Download buttons now sit beside Visit details in the mobile footer.
- All five EN/ZH class heroes use compact copy spacing, 46px action buttons on
  one row, a shorter View schedule label and a shallower 16:9 image on phones.
  Private 1:1 retains its single full-width enquiry button. Copy is not truncated.
- Added bottom safe-area spacing for the floating WhatsApp button/footer links.
- Checked home and five class pages in both languages at 320/390/820/1440px:
  48 layouts with no page/text overflow or stacked paired mobile hero buttons.
  Tested both carousels through their final cards; reviewed mobile class cards,
  footer, visit actions and Yoga hero visually. Physical iPhone Safari remains
  for junior verification.
- Backup: `/home/u146877548/healthtinity-backups/before-mobile-layout-jxNTpw/staging.tar.gz`.

## App download button icons — 24 November 2026

- Added white Apple and Google Play SVG icons beside the footer button labels
  across EN/ZH pages. Preserved the existing HT Life app destinations. Icons are
  decorative for accessibility; visible text supplies the link name.
- Checked 320/390/820/1180/1440px, no horizontal overflow; visually reviewed icons.
- Backup: `/home/u146877548/healthtinity-backups/before-store-icons-7tboYZ/staging.tar.gz`.

## Compact footer and live booking verification — 24 November 2026

- Reduced the Classes footer column to five class categories. Moved booking and
  pricing links into a separate group and FAQ into Studio. The footer schedule
  link now opens the live booking timetable. Desktop uses five balanced columns;
  mobile uses paired groups. Applied across English and Chinese pages.
- Checked 320/390/820/1180/1440px in both languages without text/page overflow;
  visually reviewed the desktop footer (about 368px tall at 1440px).
- Verified the public header Book a class link opens `/book/?view=timetable`
  and the official Rezerv widget shows 24 November's seven classes and remaining
  places matching the user's screenshot. This is live provider content; the
  separate `/timetable/` page remains a static weekly overview. No authenticated
  booking or payment was completed.
- Backup: `/home/u146877548/healthtinity-backups/before-footer-KGIr2A/staging.tar.gz`.

Junior review: see [the complete change register and verification checklist](JUNIOR-VERIFICATION-CHECKLIST.md), reconciled with the two handwritten meeting notes on 22 November 2026. It distinguishes implemented staging work, outstanding original requests and launch gates.

## Corporate Wellness pricing — 22 November 2026

- Added EN/ZH `/corporate-wellness/` under Pricing, with mobile/footer links and
  a fourth pricing navigation option. The supplied handwritten note gives $30
  per person, minimum 15 participants, and from $20 per person for 30 or more.
  Copy includes yoga instruction and instructor transport; duration and group
  quote are confirmed by enquiry, with no invented session length or tax terms.
- Both cards link to Contact Us with Corporate Wellness preselected and a prompt
  for company name, group size, date, venue and duration. No enquiry was sent.
- Built 77 pages. Checked EN/ZH pricing at 320/390/820/1440px with no horizontal
  text overflow; visually inspected desktop and phone. Verified public Hostinger
  EN/ZH pages return 200 and enquiry preselection works after scripts load.
- Backup: `/home/u146877548/healthtinity-backups/before-corporate-wellness-VDixs3/staging.tar.gz`.
- Published to Hostinger `/staging/`; production DNS and Rezerv are unchanged.

## Live Rezerv booking widgets — 21 November 2026

- Added EN/ZH `/book/` with official live timetable, packages and memberships.
  Generic Book/Buy and promotion links now use this page. Rezerv retains member
  accounts, booking and hosted checkout. 75 HTML pages built.
- Public Hostinger preview verified on desktop, tablet and phone; real catalogue
  loads and Starter Pack Buy Now reaches the existing member-login page. No
  login/payment/booking was completed. No DNS or payment settings changed.
- `BOOKING_URL` configures the external Rezerv origin. Before moving the main
  domain, give Rezerv a verified booking address and test login/checkout there.
  See `REZERV-INTEGRATION.md` for account observations, launch sequence and limits.
- Backup: `/home/u146877548/healthtinity-backups/before-rezerv-uf97iJ/staging.tar.gz`.

## Academy course content and enquiry form — 21 November 2026

- Replaced the Academy placeholder with the user-supplied Wix course content:
  200-hour Hatha/Vinyasa, 300-hour Multi-style, Reiki Levels 1 and 2. Added original
  yoga programme images, expandable curriculum/assessments and EN/ZH copy.
- Added an Academy form with course preselection and WhatsApp/email handoff;
  validation and both destinations checked without sending messages.
- Source intakes are from 2023. Fees/durations are explicitly historical reference
  values; expired dates/offers/seats and unconfirmed accreditation are omitted.
  See `ACADEMY.md` for source provenance, pending confirmation and form behaviour.
- Responsive checks passed at 320/390/820/1440px. Still 73 HTML pages.
- Backup: `/home/u146877548/healthtinity-backups/before-academy-content-URZ2o2/staging.tar.gz`.

## Consistent navigation weight — 21 November 2026

- Removed the dropdown button's `font: inherit` reset, which was overriding
  Classes/Pricing typography. All seven main labels now use the same 700 weight
  and display font. Retained inherited line height for alignment.
- EN/ZH verified at 1180/1280/1440px with no header overlap or page overflow.
- Backup: `/home/u146877548/healthtinity-backups/before-nav-weight-pWkgmZ/staging.tar.gz`.

## Chinese homepage wording — 21 November 2026

- Replaced the literal hero headline with “用心指导，陪您一起进步。” and
  smoothed the supporting introduction, enquiry message and homepage section
  headings. Used “WhatsApp 咨询” consistently for enquiry buttons.
- Updated Chinese share metadata and the shared visit/FAQ wording. English copy,
  class names, prices and programme facts are unchanged. This is a homepage and
  related UI copy pass, not a complete review of all Chinese articles or bios.
- Checked the revised hero at 320/390/820/1440px with no horizontal overflow;
  visually reviewed phone and desktop. Both languages retain five class options.
- Backup: `/home/u146877548/healthtinity-backups/before-zh-copy-i9DPJM/staging.tar.gz`.

## Homepage hero class labels — 21 November 2026

- Hero photo reel and yellow scrolling strip now use only the five main options:
  Yoga, Mat Pilates, Therapy & Stretch, Tone & Sculpt and Private 1:1, in EN/ZH.
  Removed the extra Yoga Rehab, Hot Yoga and Osteopathy-informed category labels.
- Photo cards link directly to their corresponding class introduction pages.
  Repeated cards/strip labels remain solely for the existing seamless animation.
- Checked both languages at 390/820/1440px; five unique categories, images loaded,
  and no page overflow. Existing hero layout and introductory copy are preserved.
- Backup: `/home/u146877548/healthtinity-backups/before-hero-five-41R52B/staging.tar.gz`.

## Academy page — 21 November 2026

- Added Academy immediately after Contact Us in desktop/mobile navigation and in
  the footer. English `/academy/` and Chinese `/zh/academy/` introduce yoga
  instructor training with a clear course-details-coming-soon state.
- Client content is pending. `src/academy.mjs` owns the page and records the
  content to request: overview, syllabus, requirements, trainers, dates/duration,
  fees, confirmed accreditation, application process and FAQs. This page is
  currently a static template, not a WordPress admin editor.
- Training-specific WhatsApp enquiry and Contact Us buttons work now; no course
  hours, fees, certification or intake dates have been invented.
- Built 73 HTML files. Checked EN/ZH at 320/390/820/1180/1280/1440px with no page
  overflow or header overlap, including the active mobile Academy link.
- Backup: `/home/u146877548/healthtinity-backups/before-academy-20261121/staging.tar.gz`.

## Spacing, contact icons and preview email — 21 November 2026

- Tightened shared section padding to 56px mobile / 72px desktop; compact sections
  use 40px and sections immediately below page heroes use 32px. Fixed the cascade
  that previously replaced compact desktop spacing with 112px padding.
- Reduced page-header padding, large column gaps, team/pricing/article spacing,
  form padding, promotion spacing and footer gaps. Full-width hero text stays
  uncapped as requested. Contact header height fell from about 387px to 311px
  at 1440px; the following gap fell from 112px to 32px.
- Scoped contact-card subtitle colour so it no longer overrides icon colours.
  WhatsApp now displays white on green; contact icons use 24px SVGs.
- Hostinger was rewriting displayed emails, mailto URLs and the form recipient
  to the temporary domain. Build output now encodes the actual email in HTML
  entities and JSON Unicode escapes, preserving `ask@healthtinity.com` without
  relying on client-side JavaScript. Live EN/ZH contact links, form recipients
  and homepage structured data verified. Form handoff tested with window.open
  intercepted; no messages sent.
- Checked all 69 content pages at 320/390/820/1440px: no text overflow or section
  padding beyond the intended scale. Visually checked home, contact, classes,
  pricing, team and About Us layouts.
- Backup: `/home/u146877548/healthtinity-backups/before-spacing-icons-20261121-044835/staging.tar.gz`.

## Combined Contact Us page — 21 November 2026

- Merged the location map, address, MRT/bus/parking information and directions
  into `contact-us/#visit`, below the existing enquiry form. Hero shortcuts jump
  to the form or map. English and Chinese versions share the same structure.
- Desktop/mobile/footer navigation now has one Contact Us link. Old `location/`
  and `zh/location/` paths are lightweight static redirects to the matching
  language's Contact Us map section (with canonical links and a no-JS fallback).
- Site still builds 71 HTML files: 69 content pages and two redirect aliases.
  Checked form/map presence, anchor targets and legacy redirects; EN/ZH text fits
  at 320/390/820/1440 px. The Google Maps embed loaded successfully in Chromium.
- Backup: `/home/u146877548/healthtinity-backups/before-contact-merge-20261121-013510/staging.tar.gz`.

## Homepage team section and About Us — 21 November 2026

- Removed the homepage founder portrait, rehabilitation checklist and therapist
  buttons. Replaced them with a group collage of the existing 15 instructor
  portraits, plus Xenia Na's named initials placeholder (no photo on file).
- Added About Us and Meet the Instructors buttons. Created bilingual `about-us/`
  pages using existing studio facts and added the About Us footer link.
- An official instructor group photograph can replace the portrait collage later;
  no synthetic instructor faces were generated. The group visual is HTML/CSS.
- Built 71 pages. Checked EN/ZH homepage and About Us at 320/390/820/1440 px,
  all portraits loaded and no text overflow. The earlier header-width correction
  remains included in this deployment.
- Backup: `/home/u146877548/healthtinity-backups/before-team-section-20261120-173322/staging.tar.gz`.

## Header text width correction — 21 November 2026

- User clarified that premature wrapping meant unused width inside the blue
  headers, not merely overflow. Removed the 18ch heading / 60ch introduction caps
  from shared page heroes and the 48ch introduction cap from class heroes.
  Page-hero headings now use normal wrapping instead of balanced short lines.
- Measured five representative EN/ZH routes at 320, 390, 820, 1327 and 1440 px:
  introductions use the entire parent content width, with no page overflow.
  Team intro now spans 1112 px on desktop, matching the panel's inner width.
- Backup: `/home/u146877548/healthtinity-backups/before-hero-width-20261120-173108/staging.tar.gz`.

## Classes navigation and editable pages — 21 November 2026

- Added Classes immediately after Home: Yoga, Mat Pilates, Therapy & Stretch,
  Tone & Sculpt and Private 1:1. Each has an EN/ZH introduction page and editable
  class types; the site now builds 69 HTML pages.
- Homepage cards, Private 1:1 panel, footer and mobile navigation link to the
  pages. Category switch links, filtered schedules and enquiries connect them.
- Installed `healthtinity-classes`. WordPress admin → Classes edits introductions,
  optional expectations/photos, and ordered type names/descriptions/levels/durations.
  See `CLASSES.md` for client steps and the static fallback limitation.
- 20 integration checks passed; authorized save/read and Chinese fallback verified.
  Browser checked 69 pages at seven widths with no text-width failures. Editor
  add/reorder/remove tested against a private rendered admin fixture; menu keyboard
  and short-screen scrolling checked. Media picker uses WordPress's native library.
- Backup: `/home/u146877548/healthtinity-backups/before-classes-20261120-172223/`.
  Production DNS and the root WordPress theme remain unchanged.

## Text width review — 21 November 2026

- Fixed narrow-screen header crowding, coach-card overflow, membership heading
  punctuation, pricing tabs and timetable time columns. Buttons can wrap within
  their available width; grid/form children can shrink without stretching cards.
- Checked all 59 English/Chinese pages in Chromium at 320, 390, 768, 900, 1024,
  1180 and 1440 px with fonts loaded. Opened FAQ answers and exposed all schedule
  days for measurement: no text/container or page-width overflow detected.
  Intentional horizontal carousels and decorative rotations are excluded.
- Visually checked phone header/coaches/memberships/timetable, tablet Chinese
  content, desktop contact form and promotion placement. Physical devices and
  other browser engines were not tested in this pass.
- Pre-upload backup:
  `/home/u146877548/healthtinity-backups/before-text-width-20261120-171057/staging.tar.gz`.
- Deployment target remains the Hostinger `/staging/` preview; production DNS and
  the WordPress root are unchanged.

## Current preview — 21 November 2026

- Public Hostinger URL found in Opera's logged-in Healthtinity dashboard:
  `https://welcome-lightsteelblue-mosquito-41.hostingersite.com/staging/`.
- Add `?promo=1` to show the eligible promotion pop-up immediately for review.
  Normal visits use the WordPress delay and cooldown. EN and ZH pop-ups verified
  over public HTTPS without DNS overrides.
- Staging SITE_URL now uses the HTTPS preview URL. Both Hostinger staging and
  GitHub Pages use the same live WordPress promotion feed; no saved promo snapshot.
- The Hostinger preview proxy rewrites URLs even in static HTML and JSON responses.
  Booking links now carry encoded original destinations, restored and validated
  in the browser. Media URLs resolve against the feed origin for GitHub Pages.
  Actual HTTPS checks confirmed booking CTAs still point to healthtinity.com.
- The previous statements below about an unknown preview URL / static-only
  GitHub CTA are historical and superseded by this update.
- Backup before this change:
  `/home/u146877548/healthtinity-backups/before-preview-popup-20261120-161413/files.tar.gz`.
- Domain cutover remains unperformed. Preview provider may expire the temporary
  domain; update the default preview feed URL when switching to production.


21 November correction: renamed remaining article-index titles, share titles and
article breadcrumbs from "What's new" / 最新动态 to "Articles" / 文章. The homepage
navigation was already clear. All 59 English/Chinese HTML outputs were scanned
with zero remaining old labels. Rebuilt and uploaded Hostinger staging; publish
the matching `docs/` correction to GitHub Pages. Articles remain at their URLs.

Latest action: user requested Git publication on 20 November 2026. Publish the
current `main` branch and rebuilt `docs/` to the existing GitHub Pages preview.
GitHub Pages shows the updated typography/navigation and static promotion CTA;
the live WordPress-managed promotion feed and pop-up operate on Hostinger staging.
Earlier "not pushed" notes below describe the state before this publication.

Verified 2026-11-20. The user authorized uploading the current design for staging;
domain cutover waits for design approval.

## Server and current state

- SSH: `ssh adcendes-hostinger` (saved alias: `u146877548@72.60.238.181:65002`).
- Key: `~/.ssh/hostinger_deploy`; never copy the private key into this repository.
- WordPress root: `/home/u146877548/domains/healthtinity.com/public_html`.
- Design preview: `public_html/staging/`. This is the existing static design,
  not a WordPress theme or WordPress-editable page conversion.
- Original WordPress files/options were not changed. Public DNS still resolved
  healthtinity.com to `3.0.109.119` during verification; no DNS changes were made.
- Pre-upload backup outside the web root:
  `/home/u146877548/healthtinity-backups/before-staging-20261120-100525/`
  contains `wordpress-files.tar.gz` and `wordpress.sql` (private permissions).
  WP-CLI database export required `php -d disable_functions= /usr/local/bin/wp db export ...`
  because the default CLI PHP configuration disables process functions. No PHP
  configuration file was changed.

## Build and upload

Staging output is ignored by Git and separate from GitHub Pages `docs/`:

```sh
STAGING=1 BASE=/staging/ SITE_URL=https://welcome-lightsteelblue-mosquito-41.hostingersite.com/staging/ node scripts/build.mjs
rsync -az -e 'ssh -o BatchMode=yes -o ConnectTimeout=12' .staging-build/ adcendes-hostinger:/home/u146877548/domains/healthtinity.com/public_html/staging/
```

The current SITE_URL is a provisional server-test origin. Once the user provides
the actual Hostinger Preview URL, set SITE_URL to its staging URL, rebuild, and
upload again. Confirm BASE against that preview's path structure. Do not use
the production hostname as a publicly reachable staging link before DNS cutover.

Staging HTML includes robots noindex/nofollow/noarchive. Its `.htaccess` disables
directory listings, sets the matching X-Robots-Tag header and Cache-Control
no-store, and handles static 404s. These discourage indexing; they are not
password protection. Booking buttons still target the existing public booking
site. The booking destination must be confirmed before a future domain cutover.

## Verification and next step

- 59 HTML pages built (English and Chinese).
- All 98 non-hidden files fetched from the Hostinger IP with Host healthtinity.com:
  HTTP 200, byte-identical to local build, and noindex response headers.
- Internal staging file links resolved with no missing targets.
- Hostinger Preview URL requested from the user; not received yet.
- Shareable HTTPS preview verification remains pending that URL. Local responsive
  browser checks passed at 1440, 820 and 390 px after the typography update.
  Do not claim the public preview URL is verified yet.
- No Git commit or push performed during staging setup.

Example direct server check without modifying DNS:

```sh
curl --resolve healthtinity.com:80:72.60.238.181 -I http://healthtinity.com/staging/
```

## Client typography revision — 20 November 2026

- Client rejected rounded fonts and asked for a more professional appearance.
- Replaced Nunito/Nunito Sans and handwritten Caveat with IBM Plex Sans headings,
  navigation and labels, plus Source Sans 3 body text. Reduced heavy 800/900
  weights to 600/700 and allowed longer image labels to wrap on mobile.
- Updated both language styles, rebuilt `docs/` and uploaded `.staging-build/`.
- Before-update staging backup:
  `/home/u146877548/healthtinity-backups/before-font-update-20261120-142503/staging.tar.gz`.
- Checked nine representative routes at desktop, tablet and mobile widths with
  actual fonts loaded: no horizontal overflow or broken images. Inspected home
  screenshots at all three widths; mobile image labels have no clipped text.
- Verified all 59 deployed HTML pages and CSS against local file hashes, with
  HTTP 200 and noindex headers. GitHub Pages has not been pushed/updated.

## WordPress promotion system — 20 November 2026

- Installed and activated `healthtinity-promotions` on the new Hostinger WordPress
  site. Source is in `wordpress/healthtinity-promotions/`; editor instructions are
  in `PROMOTIONS.md`. This is the first WordPress-managed part of the static design.
- Admin menu **Promotions** manages images (including mobile artwork), headline,
  description, optional Chinese fields, two CTA links, schedule in Singapore time,
  display order and individual enable/banner/pop-up switches. Display settings
  provides master and placement switches, pop-up delay and cooldown.
- Seeded the existing Starter Pack as promotion ID 5, enabled for both placements.
  Defaults: 8-second popup delay, 24-hour visitor cooldown, no expiration date.
- Removed What's new from desktop/mobile/footer navigation. Articles and homepage
  article links remain. Moved the managed promotion area to the shared layout;
  every one of 59 built pages has exactly one placement, including legal/contact.
- Multiple promotions use native horizontal scrolling with smooth arrows, swipe,
  keyboard navigation and reduced-motion support. Native dialog provides modal
  focus handling, Escape/close/backdrop dismissal, sticky close controls, and
  optional image layouts. Storage is used only for local popup frequency.
- Feed is read-only, same-origin, no-store. It filters unpublished, disabled,
  future and expired items server-side. Existing open pages refresh every minute.
  No eligible items / API failure hides the area; no stale static offer fallback.
- Backup before installation:
  `/home/u146877548/healthtinity-backups/before-promotions-20261120-145526/`
  contains the previous staging files and WordPress SQL export.
- Validation: 20 WordPress integration assertions passed (dates and UTC+8
  boundaries, statuses, placements, global toggles, sanitization, ordering,
  Chinese fallback, rejected unauthenticated writes and valid admin saves).
  Browser fixtures verified multiple cards, image/mobile variants, keyboard/arrow
  scrolling, empty/off states, popup close and cooldown at 1440/820/390 px.
- Browser verification against the actual Hostinger IP, with an isolated test
  request route for the Host header, passed on seven EN/ZH routes at all three
  widths. Live popup appeared after 8 seconds. No OS DNS/hosts changes were made.
  All 99 served static files match local hashes and carry noindex headers;
  Chinese feed returns the sole real promotion and POST to the feed is rejected.
- Public Hostinger Preview URL remains unknown; these direct-server tests do not
  prove a shareable HTTPS preview. GitHub Pages has not been pushed; production
  DNS remains unchanged. At launch explicitly pass PROMOTIONS_API to the build
  and confirm all booking links before domain cutover.
