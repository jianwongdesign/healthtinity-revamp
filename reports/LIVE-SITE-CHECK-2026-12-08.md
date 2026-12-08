# Healthtinity live website check, 8 December 2026

| Check | Result |
| --- | --- |
| English and Chinese sitemap | All 60 pages returned HTTP 200, with the expected canonical URL, one main heading and no noindex directive. |
| Site links and assets | All 113 distinct same-domain destinations referenced by the pages responded successfully. Internal fragment links resolved to elements on their destination pages. |
| Responsive layout | Opened every sitemap URL in Chromium at 390, 768 and 1440 pixels. No document-level horizontal overflow or uncaught page JavaScript error was detected in those 180 checks. |
| Enquiries | The Contact corporate enquiry selected the expected subject. Academy course links selected their corresponding course. Both languages generated the expected WhatsApp and email drafts. The test intercepted the handoff before any message was sent. |
| Booking | The three booking tabs selected the corresponding Rezerv widgets and linked to the booking subdomain in both languages. The timetable displayed classes, the package catalogue displayed class credits and prices, and memberships displayed current plans. |
| Account recovery | A synthetic legacy reset link on www reached the password form on the booking subdomain. Only a member with a valid reset email can confirm completion. |
| External links | Checked the HTTP response of the linked app stores, map, social profiles, fonts, three direct Rezerv destinations and a representative WhatsApp link. This checks reachability. |

Rezerv returned HTTP 404 for all three widget documents while its JavaScript populated the catalogue. The direct portal link is available on the booking page. A member booking, payment, credit allocation and email delivery were outside the tests.

The 25 group-class entries (14 Yoga, seven Mat Pilates & Conditioning, four Therapy & Stretch) have no English description saved. The public pages use the contact invitation until the studio adds its copy. All four Private 1:1 entries have descriptions.

## Group Classes booking update

Checked the revised Classes menu on the public English and Chinese website at 320, 390, 768 and 1440 pixels. Group Classes opened the live timetable directly. Session rows displayed class times, instructor names and booking actions. Tapping Book Now opened the booking subdomain with the selected schedule ID and date. Private 1:1 linked to the coaching page in each language. Verification stopped at the Rezerv handoff.

The same-page booking action passed on all 60 sitemap pages in the release build at 390, 768 and 1440 pixels. All 65 updated public files matched that build. Live checks also covered homepage and team booking, package and membership listings, and the selected package handoff.
