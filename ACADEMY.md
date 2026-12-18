# Certification courses and enquiries

Updated 17 December 2026. Public pages are `/certification/` and `/zh/certification/`. The former Academy URLs redirect permanently. Page source: `src/academy.mjs` (English and Chinese).
This remains a static site page, not a WordPress admin content editor.

## Source and content decisions

User supplied https://ask2929.wixsite.com/my-site-3/courses and requested its
Academy information be arranged on the new page with a contact form.
Read the course index and all four linked detail pages:

- `/courses/200-hours-yoga-teacher-training-(hatha-%26-vinyasa)`
- `/courses/300-hours-yoga-teacher-training-(multi-style)`
- `/courses/reiki-level-1`
- `/courses/reiki-level-2`

All paths are on the Wix site above. Yoga curriculum and assessments are
condensed and translated. The 200-hour course card shows the graduation photo supplied by the client on 9 December 2026.
The 300-hour course card uses the general outdoor practice photograph `YTT2.jpg` from the client's Academy Drive folder.
The workshop and graduation gallery uses `Therapy workshop2.jpg`, `Therapyworkshop4.jpg`
and `graduates.jpg`, in that order. Web-sized exports are under `src/assets/img/academy/`.

The original intakes were in 2023. Do not reinstate their dates, remaining seats,
early-bird offers, deposits, instalments or inclusions without client confirmation.
The old address (230A) is not used; the current site's 246J address is retained.

The cards show the studio’s current fees and identify durations as those of previous intakes.

| Course | Current fee | Previous intake duration |
| --- | --- | --- |
| 200-hour Hatha & Vinyasa | S$3,800 | 10 weeks |
| 300-hour Multi-style | S$6,000 | 13 weeks |

The old 200-hour World Yoga Alliance (India) recognition and certificate claims
need current confirmation. No present accreditation claim is published.
Intergrative Movement Therapy – Level 1 (整合运动疗法（一级）) lists its 50 hours in Course Information. Its learning outcomes include fundamentals of sports massage and its audience includes caregivers. Enquire about its fee and next intake. Continuing Education & Workshops links to the enquiry form.

## Enquiry form

Fields: name, email, optional mobile, course selection, experience/questions.
Course buttons scroll to the form and preselect the course. Shared contact form
JavaScript prepares a WhatsApp message or email for the visitor to send.
It does not send server-side, store leads in WordPress, or claim submission success.
Recipients: WhatsApp +65 8282 9515; email ask@healthtinity.com. HTML encoding protects
the email from Hostinger's preview proxy. Required fields use browser validation.

## Verification

EN/ZH checked at 320, 390, 820 and 1440px, images loaded, no page overflow.
Course selection and both WhatsApp/email handoffs were intercepted and checked;
no messages were sent. Production DNS and root WordPress site unchanged.
