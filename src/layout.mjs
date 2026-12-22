import { wa, SITE_URL, BOOK } from './data.mjs';
import { t, ar, isZh, L } from './i18n.mjs';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { bookingWidget } from './booking.mjs';

// Content hash per asset, so each deploy busts browser/CDN caches when a file changes
export const assetVersion = (f) => createHash('md5').update(readFileSync(new URL(`./assets/${f}`, import.meta.url))).digest('hex').slice(0, 8);
export const photoUrl = file => `assets/img/${file}?v=${assetVersion('img/' + file)}`;
const ver = { css: assetVersion('css/styles.css'), js: assetVersion('js/main.js'), promos: assetVersion('js/promotions.js'), classes: assetVersion('js/class-directory.js'), booking: assetVersion('js/booking.js') };
const promotionsApi = process.env.PROMOTIONS_API ?? (process.env.STAGING === '1'
  ? '/index.php?rest_route=/healthtinity/v1/promotions'
  : 'https://welcome-lightsteelblue-mosquito-41.hostingersite.com/index.php?rest_route=/healthtinity/v1/promotions');

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const icon = {
  apple: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.77 3.08.83 1.18-.24 2.31-.96 3.57-.87 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01ZM12.03 7.25C11.88 5.02 13.69 3.18 15.77 3c.29 2.58-2.34 4.5-3.74 4.25Z"/></svg>',
  googlePlay: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 2.7v18.6L12.3 12 3 2.7Zm1.3-1L15.6 8.2l-2.4 2.4-8.9-8.9Zm12.5 7.2 3.5 2c.9.5.9 1.7 0 2.2l-3.5 2-3.1-3.1 3.1-3.1ZM15.6 15.8 4.3 22.3l8.9-8.9 2.4 2.4Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/></svg>',
  tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 3 2.5 5 5.5 5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg>',
};

export const initials = (name) => name.replace(/^Dr\s+/, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

/** Page header band used on every inner page */
export const pageHero = ({ eyebrow, title, lead, crumbs = [], r, extra = '' }) => `
<section class="page-hero page-hero--standard">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="${r || './'}">${t('Home', '首页')}</a>${crumbs.map(([label, href]) => ` <span>/</span> ${href ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}`).join('')}
    </nav>
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
  </div>
</section>`;

/** Closing call-to-action band */
export const ctaBand = (r, coaching = false) => {
  const api = coaching && promotionsApi
    ? promotionsApi + (promotionsApi.includes('?') ? '&' : '?') + 'scope=private-1-to-1'
    : promotionsApi;
  // Standalone exports use the matching WordPress campaign.
  let fallback = '';
  if (!promotionsApi) {
    const campaign = coaching ? 'private-1-to-1' : 'december-2026';
    const data = JSON.parse(readFileSync(new URL(`../wordpress/healthtinity-promotions/${campaign}.json`, import.meta.url)));
    const local = key => t(data[key], data[key + '_zh'] || data[key]);
    const offer = Object.fromEntries(['title', 'badge', 'announcement', 'summary', 'offer', 'saving', 'terms', 'button'].map(key => [key, local(key)]));
    Object.assign(offer, { id: campaign, banner: true, url: local('url'), usualPrice: data.usual_price,
      secondaryButton: local('secondary_button'), secondaryUrl: data.secondary_url,
      startsAt: data.start ? Date.parse(data.start + '+08:00') / 1000 : 0,
      endsAt: data.end ? Date.parse(data.end + '+08:00') / 1000 : null });
    fallback = ` data-static-offer="${esc(JSON.stringify(offer))}"`;
  }
  return `<section id="studio-offers" class="promotions" data-promotions-api="${esc(api)}"${fallback} data-terms-url="${r}terms/terms-and-conditions/" aria-label="${t('Studio promotions', '工作室优惠')}" hidden></section>`;
};

const appStoreLinks = ({ ios, android }) => `<div class="apps">
  <a data-app-store="ios" href="${ios}" target="_blank" rel="noopener">${icon.apple}<span>App Store</span></a>
  <a data-app-store="android" href="${android}" target="_blank" rel="noopener">${icon.googlePlay}<span>Google Play</span></a>
</div>`;

export function classMenuLinks(r, path = '') {
  return [['timetable/', t('Group Classes', '团体课程')], ['classes/private-1-to-1/', t('Private 1:1', '私人一对一')]]
    .map(([url, label]) => `<a href="${r}${url}"${path === url ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

export function layout({ path = '', title, description, body, active = '', schema = '', file, og = {} }) {
  const coaching = path === 'classes/private-1-to-1/';
  const site = L.site();
  const depth = path.split('/').filter(Boolean).length;
  const r = '../'.repeat(depth);
  const A = ar(r); // asset root
  const home = r || './';
  const inlineBooking = body.includes('data-rezerv-booking');
  const a = (key) => (active === key ? ' aria-current="page"' : '');
  const fullTitle = `${title} | Healthtinity`;
  // Same page in the other language
  const enHref = isZh() ? `${r}../${path}` : `${r}${path}`;
  const zhHref = isZh() ? `${r}${path}` : `${r}zh/${path}`;
  // Absolute URLs for share previews (Open Graph / X) and search engines
  const abs = (p) => SITE_URL + p;
  const pageUrl = abs((isZh() ? 'zh/' : '') + (file || path));
  const enUrl = abs(path);
  const zhUrl = abs('zh/' + path);
  const share = {
    title: og.title || fullTitle,
    description: og.description || description,
    image: abs(og.image || photoUrl(`og/share-${t('en', 'zh')}.jpg`)),
    width: og.width || 1200,
    height: og.height || 630,
    alt: og.alt || t('Healthtinity: coaches who know your name. Yoga, Mat Pilates and Intergrative Movement Therapy at Upper Thomson, Singapore.', 'Healthtinity：用心指导，陪您一起进步。新加坡 Upper Thomson 的瑜伽、垫上普拉提与整合运动疗法。'),
    type: og.type || 'website',
  };
  const fontStyles = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap';
  const langSwitch = (cls = '') => `<div class="lang${cls}" role="group" aria-label="Language / 语言">
        <a href="${enHref || './'}" lang="en" hreflang="en"${isZh() ? '' : ' aria-current="true"'}>EN</a>
        <a href="${zhHref || './'}" lang="zh-Hans" hreflang="zh-Hans"${isZh() ? ' aria-current="true"' : ''}>中文</a>
      </div>`;

  return `<!doctype html>
<html lang="${t('en', 'zh-Hans')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#007EA1">
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:type" content="${share.type}">
  <meta property="og:site_name" content="Healthtinity">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${esc(share.title)}">
  <meta property="og:description" content="${esc(share.description)}">
  <meta property="og:image" content="${share.image}">
  <meta property="og:image:width" content="${share.width}">
  <meta property="og:image:height" content="${share.height}">
  <meta property="og:image:alt" content="${esc(share.alt)}">
  <meta property="og:locale" content="${t('en_SG', 'zh_SG')}">
  <meta property="og:locale:alternate" content="${t('zh_SG', 'en_SG')}">
  ${(og.meta || []).map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`).join('\n  ')}
  <meta name="twitter:card" content="${share.width === share.height ? 'summary' : 'summary_large_image'}">
  <meta name="twitter:title" content="${esc(share.title)}">
  <meta name="twitter:description" content="${esc(share.description)}">
  <meta name="twitter:image" content="${share.image}">
  <meta name="twitter:image:alt" content="${esc(share.alt)}">
  <link rel="icon" type="image/png" href="${A}assets/img/logo-64.png">
  <link rel="apple-touch-icon" href="${A}assets/img/logo-180.png">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="zh-Hans" href="${zhUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
${active === 'home' ? `  <link rel="preload" as="image" type="image/webp" media="(max-width: 640px)" fetchpriority="high" href="${A}${photoUrl('hero-studio-mobile.webp')}">
` : ''}  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fontStyles}" rel="stylesheet"${active === 'home' ? ` media="print" onload="this.media='all'">
  <noscript><link href="${fontStyles}" rel="stylesheet"></noscript>` : '>'}
  <link rel="stylesheet" href="${A}assets/css/styles.css?v=${ver.css}">${active === 'home' ? `
  <link rel="stylesheet" href="${A}assets/css/starter-pack.css?v=${assetVersion('css/starter-pack.css')}">` : ''}${path === 'package/' ? `
  <link rel="stylesheet" href="${A}assets/css/packages.css?v=${assetVersion('css/packages.css')}">` : ''}${active === 'classes' && !coaching ? `
  <link rel="stylesheet" href="${A}assets/css/class-ratings.css?v=${assetVersion('css/class-ratings.css')}">` : ''}${coaching ? `
  <link rel="stylesheet" href="${A}assets/css/coaching-offer.css?v=${assetVersion('css/coaching-offer.css')}">` : ''}
${body.includes('data-live-list') ? `  <link rel="stylesheet" href="${A}assets/css/live-schedule.css?v=${assetVersion('css/live-schedule.css')}">
  <script src="${A}assets/js/live-schedule.js?v=${assetVersion('js/live-schedule.js')}" defer></script>` : ''}
  <script>document.documentElement.classList.add('js')</script>${active === 'timetable' ? `
  <link rel="stylesheet" href="${A}assets/css/class-guide.css?v=${assetVersion('css/class-guide.css')}">` : ''}
  ${schema}
</head>
<body data-booking-page="${r}book/" data-booking-origin="${Buffer.from(BOOK).toString('base64')}"${active === 'book' ? ' data-booking-active="true"' : ''}${active === 'classes' ? ' data-classes-active="true"' : ''}>
  <a class="skip" href="#main">${t('Skip to content', '跳至内容')}</a>

  <div class="announce" hidden>
    <div class="container announce__inner">
      <span data-announcement></span>
      <a href="#studio-offers">${t('Learn more', '了解更多')} →</a>
    </div>
  </div>

  <header class="nav" data-nav>
    <div class="container nav__inner">
      <a href="${home}" class="brand" aria-label="${t('Healthtinity home', 'Healthtinity 首页')}">
        <img src="${A}assets/img/logo-180.png" alt="" width="40" height="40">
        <span>Healthtinity</span>
      </a>
      <nav class="nav__links" aria-label="${t('Main', '主菜单')}">
        <a href="${home}"${a('home')}>${t('Home', '首页')}</a>
        <div class="dropdown">
          <button class="dropdown__btn${active === 'classes' || active === 'timetable' ? ' is-active' : ''}" aria-expanded="false" aria-controls="classes-menu" data-dropdown>${t('Classes', '课程')} ${icon.chev}</button>
          <div class="dropdown__menu" id="classes-menu">
            ${classMenuLinks(r, path)}
          </div>
        </div>
        <a href="${r}team/"${a('team')}>${t('Team', '团队')}</a>
        <div class="dropdown">
          <button class="dropdown__btn${active === 'pricing' ? ' is-active' : ''}" aria-expanded="false" data-dropdown>${t('Pricing', '价格')} ${icon.chev}</button>
          <div class="dropdown__menu">
            <a href="${r}package/"><strong>${t('Packages', '课程配套')}</strong><span>${t('Class packs &amp; Starter Pack', '课程配套与体验配套')}</span></a>
            <a href="${r}membership/"><strong>${t('Memberships', '会员')}</strong><span>${t('Unlimited group classes', '团体课无限上')}</span></a>
            <a href="${r}package/#topup"><strong>${t('Top Up &amp; Flow', '储值随心练')}</strong><span>${t('Wallet credits with bonus', '钱包储值送额度')}</span></a>
            <a href="${r}corporate-wellness/"><strong>${t('Corporate Wellness', '企业健康活动')}</strong><span>${t('Yoga for your team', '团队瑜伽活动')}</span></a>
          </div>
        </div>
        <a href="${r}timetable/"${a('timetable')}>${t('Schedule', '课表')}</a>
        <a href="${r}contact-us/"${a('contact')}>${t('Contact Us', '联系我们')}</a>
        <a href="${r}certification/"${a('certification')}>${t('Certification', '认证课程')}</a>
      </nav>
      <div class="nav__cta">
        ${langSwitch()}
        <a class="btn btn--primary btn--sm" href="${site.links.schedule}">${t('Book a class', '预约课程')}</a>
      </div>
      <a class="btn btn--primary nav__book-mobile" href="${site.links.schedule}">${t('Book', '预约')}</a>
      ${langSwitch(' lang--bar')}
      <button class="nav__toggle" aria-label="${t('Open menu', '打开菜单')}" aria-expanded="false" aria-controls="mobile-navigation" data-menu-toggle>
        <span></span><span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-navigation" data-menu inert>
      <a href="${home}">${t('Home', '首页')}</a>
      <details class="mobile-classes"${active === 'classes' || active === 'timetable' ? ' open' : ''}>
        <summary>${t('Classes', '课程')}</summary>
        <div>${classMenuLinks(r, path)}</div>
      </details>
      <a href="${r}team/">${t('Team', '团队')}</a>
      <a href="${r}package/">${t('Packages', '课程配套')}</a>
      <a href="${r}membership/">${t('Memberships', '会员')}</a>
      <a href="${r}corporate-wellness/">${t('Corporate Wellness', '企业健康活动')}</a>
      <a href="${r}contact-us/">${t('Contact us', '联系我们')}</a>
      <a href="${r}certification/"${a('certification')}>${t('Certification', '认证课程')}</a>
      <a href="${r}faqs/">${t('FAQ', '常见问题')}</a>
      <a class="btn btn--primary" href="${site.links.schedule}">${t('Book a class', '预约课程')}</a>
    </div>
  </header>

  <main id="main">
${body}
${ctaBand(r, coaching)}
  </main>

  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__about">
        <a href="${home}" class="brand">
          <img src="${A}assets/img/logo-180.png" alt="" width="40" height="40">
          <span>Healthtinity</span>
        </a>
        <p class="muted">${esc(site.tagline)}${t('. Helping people move better since 2019.', '。自 2019 年起，帮助大家动得更好。')}</p>
        <div class="social">
          <a href="${site.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon.ig}</a>
          <a href="${site.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon.fb}</a>
          <a href="${site.social.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${icon.tt}</a>
          <a href="${site.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon.wa}</a>
        </div>
      </div>
      <div>
        <h4>${t('Studio', '工作室')}</h4>
        <a href="${r}about-us/">${t('About Us', '关于我们')}</a>
        <a href="${r}team/">${t('Our team', '我们的团队')}</a>
        <a href="${r}contact-us/">${t('Contact us', '联系我们')}</a>
        <a href="${r}certification/">${t('Certification', '认证课程')}</a>
        <a href="${r}faqs/">${t('FAQ', '常见问题')}</a>
      </div>
      <div>
        <h4>${t('Classes', '课程')}</h4>
        ${classMenuLinks(r, path)}
      </div>
      <div class="footer__pricing">
        <h4>${t('Booking & pricing', '预约与价格')}</h4>
        <a href="${r}book/">${t('All booking options', '全部预约选项')}</a>
        <a href="${site.links.schedule}">${t('Live class schedule', '实时课表')}</a>
        <a href="${r}package/">${t('Packages', '课程配套')}</a>
        <a href="${r}membership/">${t('Memberships', '会员')}</a>
        <a href="${r}corporate-wellness/">${t('Corporate Wellness', '企业健康活动')}</a>
      </div>
      <div class="footer__visit">
        <div class="footer__contact">
        <h4>${t('Visit', '到访')}</h4>
        <p class="footer__addr">${site.address.join('<br>')}</p>
        <a href="${site.phoneHref}">${site.phone}</a>
        <a href="mailto:${site.email}">${site.email}</a>
        </div>
        <div class="footer__downloads" id="download" tabindex="-1">
        <h4>${t('Download', '下载应用')}</h4>
        ${appStoreLinks(site.apps)}
        </div>
      </div>
    </div>
    <div class="container footer__base">
      <span>© <span data-year>2026</span> ${site.legalName} · ${t('Reg.', '注册号')} ${site.reg}</span>
      <span><a href="${r}terms/terms-and-conditions/">${t('Terms &amp; Conditions', '条款与细则')}</a> · <a href="${r}terms/private-policy/">${t('Privacy Policy', '隐私政策')}</a> · <a href="${r}faqs/">${t('FAQ', '常见问题')}</a></span>
    </div>
  </footer>

  <dialog class="download-dialog" aria-labelledby="download-heading">
    <form method="dialog">
      <h2 id="download-heading">${t('Download HT Life', '下载 HT Life')}</h2>
      <button type="submit" aria-label="${t('Close', '关闭')}" autofocus>×</button>
    </form>
    ${appStoreLinks(site.apps)}
  </dialog>

  <a class="wa-fab" href="${wa(t('Hi Healthtinity! 👋 I have a question.', '您好 Healthtinity！👋 我想咨询一下。'))}" target="_blank" rel="noopener" aria-label="${t('Chat with us on WhatsApp', '通过 WhatsApp 联系我们')}">
    ${icon.wa}<span>${t('Chat with us', '联系我们')}</span>
  </a>

${inlineBooking ? '' : bookingWidget('timetable', true)}
  <script src="${A}assets/js/main.js?v=${ver.js}" defer></script>
  ${path === 'package/' ? `<script src="${A}assets/js/packages.js?v=${assetVersion('js/packages.js')}" defer></script>` : `<script src="${A}assets/js/booking.js?v=${ver.booking}" defer></script>`}
${active === 'classes' || active === 'timetable' ? `  <script type="module" src="${A}assets/js/class-directory.js?v=${ver.classes}"></script>` : ''}
  <script src="${A}assets/js/promotions.js?v=${ver.promos}" defer></script>
</body>
</html>
`.replace(/<a\b[^>]*>/g, (tag) => {
  const href = tag.match(/\bhref="([^"]+)"/);
  if (!href || !(href[1] === BOOK || href[1].startsWith(BOOK + '/'))) return tag;
  const bookingPath = new URL(href[1].replace(/&amp;/g, '&'));
  const view = { '/timetable': 'timetable', '/package': 'packages', '/membership': 'memberships' }[bookingPath.pathname.replace(/\/$/, '')];
  if (view && !bookingPath.search && !bookingPath.hash && !tag.includes('data-rezerv-direct')) {
    return tag.replace(href[0], `data-open-booking="${view}" href="${r}${bookingPath.pathname.replace(/^\/|\/$/g, '')}/"`);
  }
  // The Hostinger preview proxy rewrites absolute hrefs. Keep the intended
  // external booking destination separately for the browser to restore.
  const original = href[1].replace(/&amp;/g, '&');
  return tag.replace('<a ', `<a data-booking-href="${Buffer.from(original).toString('base64')}" `);
}).split(/(<script\b[^>]*>[\s\S]*?<\/script>)/gi).map((part, index) => {
  // Hostinger's preview proxy also rewrites email domains. HTML entities preserve
  // text, mailto links and form data without JavaScript; JSON uses Unicode escapes.
  const protectedEmail = index % 2
    ? site.email.replace('@', '\\u0040').replaceAll('.', '\\u002e')
    : [...site.email].map(char => `&#${char.codePointAt(0)};`).join('');
  return part.replaceAll(site.email, protectedEmail);
}).join('');
}

/** Consistent enquiry actions for Contact Us and Academy. */
export const contactFormActions = () => `<div class="form__actions">
        <button class="btn btn--primary" type="submit" data-via="wa" aria-label="${t('Send via WhatsApp', '通过 WhatsApp 发送')}">${icon.wa}<span class="desktop-label">${t('Send via WhatsApp', '通过 WhatsApp 发送')}</span><span class="mobile-label">WhatsApp</span></button>
        <button class="btn btn--ghost" type="submit" data-via="email" aria-label="${t('Send via email', '通过电邮发送')}"><span class="desktop-label">${t('Send via email', '通过电邮发送')}</span><span class="mobile-label">${t('Email', '电邮发送')}</span></button>
      </div>`;

export const mobileCarouselControls = (id, count) => `<div class="mobile-carousel-controls" data-carousel-controls="${id}">
  <span>${t('Swipe to explore', '左右滑动浏览')} <span data-carousel-count>1 / ${count}</span></span>
  <div><button type="button" data-carousel-prev aria-controls="${id}" aria-label="${t('Previous card', '上一张')}" disabled>${icon.arrow}</button><button type="button" data-carousel-next aria-controls="${id}" aria-label="${t('Next card', '下一张')}">${icon.arrow}</button></div>
</div>`;
