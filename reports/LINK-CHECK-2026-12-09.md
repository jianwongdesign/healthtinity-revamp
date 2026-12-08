# Healthtinity live link check · 9 December 2026

## Booking handoff for signed-out visitors

The first audit followed the redirect to `/home` and incorrectly reported that the selection disappeared. A fresh browser check found a visible Rezerv sign-in form over the homepage. The sign-in state retained the exact selected package or membership path for all 13 advertised products. A timetable booking retained the class schedule ID and selected date. The website can therefore send visitors directly from a listing to member sign-in.

The public [timetable](https://book.healthtinity.com/timetable), [package catalogue](https://book.healthtinity.com/package) and [membership catalogue](https://book.healthtinity.com/membership) also opened sign-in when selecting an item there. Testing ended at sign-in. Completion after authentication requires a member. The four widget document URLs returned HTTP 404 even while their applications displayed the listings.

## Other results

| Check | Result |
| --- | --- |
| English and Chinese pages | All 60 sitemap pages returned 200 with their expected canonical address. |
| Navigation and fragments | Crawled rendered links, raw HTML and links exposed by the class picker. All 351 distinct internal links containing a fragment pointed to an existing target. |
| Older addresses | All 16 additional redirect pages led to current pages. An unknown address returned the custom 404 page. |
| Contact and Academy | Corporate and course links selected the expected subject. Both forms generated the correct WhatsApp and email drafts in both languages. No messages were sent. |
| Starter Pack | English and Chinese homepage buttons selected the correct store in iPhone and Android browser tests. Both store pages displayed HT Life. |
| External destinations | Maps and WhatsApp URLs responded. Facebook, Instagram and TikTok displayed Healthtinity profiles in Chrome. Facebook returned 400 to the command-line checker before passing browser verification. |

The audit covered 542 distinct link destinations across the static and rendered site, including fragment, telephone and email links. It did not make a member booking or payment.
