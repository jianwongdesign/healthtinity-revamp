import { site as siteEn, SITE_URL, wa, topups } from './data.mjs';
import { terms, privacy } from './legal.mjs';
import { assetVersion, photoUrl, esc, icon, initials, pageHero, contactFormActions, mobileCarouselControls } from './layout.mjs';
import { t, ar, isZh, L } from './i18n.mjs';
import { classPages, classPage, classLabel, classesApi } from './classes.mjs';
import { academyPage } from './academy.mjs';
import { bookingPage, bookingWidget, groupSchedule, trainerSchedule, widgetUrl } from './booking.mjs';

const pressLogos = r => `<span class="press-logos">
  <a href="${r}blog/yoga-for-better-sleep-in-singapore-healthtinity-featured-in-lianhe-zaobao/" aria-label="${t('Read the Lianhe Zaobao feature', '阅读《联合早报》报道')}"><img src="${ar(r)}assets/img/press/zaobao.svg" alt="Lianhe Zaobao" width="251" height="78"></a>
  <img src="${ar(r)}assets/img/press/kiss92.svg" alt="Kiss92 FM" width="86" height="34">
  <img src="${ar(r)}assets/img/press/love972.jpg" alt="LOVE 972" width="510" height="138">
</span>`;

const site = siteEn; // links, phone, address: same in both languages
const money = (n) => n.toLocaleString('en-SG');
const teamPhoto = (file) => photoUrl('team/' + file);
const avatar = (m, r, cls = '') =>
  m.photo
    ? `<img class="${cls}" src="${ar(r)}${teamPhoto(m.photo)}" alt="${esc(m.name)}" loading="lazy" width="560" height="560">`
    : `<div class="${cls} avatar-fallback" aria-hidden="true">${initials(m.name)}</div>`;

const teamGroup = r => `<figure class="team-group">
  <img src="${ar(r)}${teamPhoto('studio-team.jpg')}" alt="${t('Healthtinity coaches together at the studio', 'Healthtinity 导师们在工作室的合影')}" loading="lazy" width="1440" height="960">
  <figcaption>${t('The Healthtinity instructor team', 'Healthtinity 导师团队')}</figcaption>
</figure>`;

function homeTeamCollage(r) {
  const featured = ['hasita-j', 'daniel-ding', 'jade-lim', 'angie-choo'];
  const coaches = L.team().filter(m => m.photo && featured.includes(m.slug));
  return `<div class="team-collage">
    ${teamGroup(r)}
    <div class="team-collage__portraits">
      ${coaches.map(m => `<a class="team-collage__portrait" href="${r}team/${m.slug}/">
        <img src="${ar(r)}${teamPhoto(m.photo)}" alt="" loading="lazy" width="560" height="560">
        <span>${esc(m.name)} ${icon.arrow}</span>
      </a>`).join('')}
    </div>
  </div>`;
}

const faqList = (items) => `
<div class="faq">
  ${items.map(([q, a, target]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}${target === 'schedule' ? ` <a href="${site.links.schedule}">${t('View live schedule', '查看实时课表')}</a>` : ''}${target === 'download' ? ` <a href="#download">${t('Get the HT Life app', '下载 HT Life 应用程序')}</a>` : ''}</p></details>`).join('\n  ')}
</div>`;

const getting = () => L.site().getting;

// ---------------------------------------------------------------------
// Pricing cards
// ---------------------------------------------------------------------
const priceCard = (p, href, cta = t('Buy now', '立即购买')) => `
<article class="price${p.featured ? ' price--hot' : ''} reveal">
${p.badge ? `<span class="ribbon">${esc(p.badge)}</span>` : ''}
  <h3>${esc(p.name)}</h3>
${p.sub ? `<p class="price__sub">${esc(p.sub)}</p>` : ''}
  <p class="price__amt"><sup>S$</sup>${money(p.price)}${p.per ? `<small>/ ${p.per}</small>` : ''}</p>
  <p class="price__meta">${esc(p.credits || p.billing || t('One-time payment', '一次性付款'))}${p.credits ? t(' · One-time payment', ' · 一次性付款') : ''}</p>
  <ul>
    <li>${esc(p.validity)}</li>
${(p.perks || []).map((x) => `<li>${esc(x)}</li>`).join('')}
  </ul>
${p.note ? `<p class="price__note">${esc(p.note)}</p>` : ''}
  <a class="btn ${p.featured ? 'btn--light' : 'btn--ghost'} btn--block" href="${p.rezervId ? href + '/' + p.rezervId : href}">${cta}</a>
</article>`;

const topupBlock = () => `
<div class="topup reveal" id="topup">
  <div>
    <h3>${t('Top Up &amp; Flow: more flexibility, more you.', '储值随心练：更灵活，更自在。')}</h3>
    <p>${t("Not everyone wants to commit to a package, and now you don't have to. Top up your HT Wallet, receive bonus credits and use them however you like.", '不是每个人都想绑定课程配套，现在您不必了。为 HT 钱包储值，获得额外赠送额度，随心使用。')}</p>
  </div>
  <ul class="topup__tiers">
    ${topups.map((x) => `<li><strong>$${x.pay}</strong><span>${t(`+ $${x.bonus} bonus`, `额外送 $${x.bonus}`)}</span></li>`).join('')}
  </ul>
  <a class="btn btn--light" href="${wa(t("Hi Healthtinity! 👋 I saw the Top Up & Flow offer on your website and would like to find out more about the HT Wallet Top Up options", '您好 Healthtinity！👋 我在网站上看到储值随心练（Top Up & Flow）优惠，想了解 HT 钱包储值的详情。'))}" target="_blank" rel="noopener">${t('Enquire on WhatsApp', 'WhatsApp 咨询')}</a>
</div>`;

// =====================================================================
// HOME
// =====================================================================
function home() {
  const r = '';
  const A = ar(r);
  const packages = L.packages();
  const membershipsRecurring = L.membershipsRecurring();
  // Class photos for the hero reel. Repeated so the loop is wide enough on large screens.
  const reelBase = [
    ['yoga', t('Yoga', '瑜伽'), 'class-yoga.jpg', t('A Healthtinity yoga class practising lunges with arms raised', 'Healthtinity 瑜伽班学员双臂上举，练习弓步')],
    ['mat-pilates', t('Mat Pilates &amp; Conditioning', '垫上普拉提与体能训练'), 'pilates-conditioning.jpg', t('A Healthtinity class holding light weights overhead in a wide squat', '团体课学员宽距下蹲，双手将轻哑铃举过头顶')],
    ['therapy-stretch', t('Therapy &amp; Stretch', '理疗伸展'), 'hero.jpg', t('A therapy and stretch class easing into a knee hug', '理疗伸展课学员抱膝放松')],
    ['private-1-to-1', t('Private 1:1', '私人一对一'), 'hero-coach.jpg', t('A coach supports a participant practising balance on a board', '教练在一旁扶着学员，协助她使用平衡板练习')],
  ];
  const reel = [...reelBase, ...reelBase];
  const ticker = reel.map(([, label]) => `<span>${label}</span><i></i>`).join('');
  // Headline split into words (EN) or phrases (ZH) for the staggered rise
  const words = t('Coaches who know your name.', '用心指导，|陪您一起进步。').split(t(' ', '|'));
  return {
    path: '',
    active: 'home',
    og: {
      title: t('Healthtinity · Coaches who know your name', 'Healthtinity · 用心指导，陪您一起进步'),
      description: t('Yoga, Mat Pilates and Intergrative Movement Therapy at Upper Thomson, led by a Doctor of Osteopathy and taught in English and Mandarin. New here? Your first 5 classes are $60.', 'Upper Thomson 的瑜伽、垫上普拉提与整合运动疗法工作室，由整骨医学博士带领，提供英语及华语教学。新朋友前 5 堂课只需 $60。'),
    },
    title: t('Yoga & Mat Pilates Studio in Upper Thomson', '新加坡汤申路上段瑜伽与垫上普拉提工作室'),
    description: t('Join a yoga, mat Pilates or stretch class near Upper Thomson MRT in Singapore. See live class times and instructors, or enquire about private one-to-one coaching.', '在新加坡汤申路上段地铁站（Upper Thomson MRT）附近练习瑜伽、垫上普拉提或伸展。查看团体课的实时课表与授课导师，或咨询一对一私人指导。'),
    schema: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': SITE_URL + '#website', url: SITE_URL, name: site.name,
          inLanguage: ['en', 'zh-Hans'], publisher: { '@id': SITE_URL + '#studio' } },
        { '@type': 'HealthClub', '@id': SITE_URL + '#studio', name: site.name, legalName: site.legalName, url: SITE_URL,
          telephone: site.phone, email: site.email, foundingDate: '2019',
          logo: SITE_URL + 'assets/img/logo-512.png', image: SITE_URL + 'assets/img/hero-studio.jpg',
          address: { '@type': 'PostalAddress', streetAddress: site.address[0], addressLocality: 'Singapore', postalCode: '574370', addressCountry: 'SG' },
          sameAs: Object.values(site.social) },
      ],
    })}</script>`,
    body: `
<section class="hero">
  <picture>
    <source media="(max-width: 640px)" type="image/webp" srcset="${A}${photoUrl('hero-studio-mobile.webp')}">
    <source media="(max-width: 640px)" srcset="${A}${photoUrl('hero-studio-mobile.jpg')}">
    <img class="hero__bg" src="${A}${photoUrl('hero-studio.jpg')}" srcset="${A}${photoUrl('hero-studio-1200.jpg')} 1200w, ${A}${photoUrl('hero-studio.jpg')} 2400w" sizes="100vw" width="2400" height="1350" alt="" fetchpriority="high">
  </picture>
  <div class="hero__panel">
    <div class="hero__copy">
      <div class="hero__tag">
        <span>${t('Featured in', '媒体报道')}</span>
        ${pressLogos(r)}
      </div>
      <h1>${words.map((w, i) => `<span class="hero__word" style="--i:${i}">${w}</span>`).join(t(' ', ''))}</h1>
      <p class="hero__lead">${t('Yoga, Mat Pilates and Intergrative Movement Therapy at Upper Thomson, taught in English and Mandarin and led by Dr Kai, Doctor of Osteopathy.', '在 Upper Thomson，与我们一起练习瑜伽、垫上普拉提，或体验整合运动疗法。由整骨医学博士 Dr Kai 带领的导师团队，提供英语及华语教学。')}</p>
      <div class="actions">
        <a class="btn btn--primary" href="${site.links.schedule}">${t('Book a class', '预约课程')} ${icon.arrow}</a>
        <a class="btn btn--ghost hero__download" href="#download">
          <span>${t('Download HT Life', '下载 HT Life')}</span>
          <span data-offer-store="ios" hidden>${icon.apple} App Store</span>
          <span data-offer-store="android" hidden>${icon.googlePlay} Google Play</span>
        </a>
        <a class="arrow-link" href="#start">${t('5 classes for $60', '$60 体验 5 堂课')}</a>
      </div>
    </div>
    <div class="reel">
      <div class="reel__track">
        ${[...reel, ...reel].map(([c, label, img, alt], i) => { const dup = i >= reelBase.length; return `<a class="reel__card" href="${c === 'private-1-to-1' ? r + 'classes/private-1-to-1/' : r + 'timetable/'}"${dup ? ' aria-hidden="true" tabindex="-1"' : ''}><img src="${A}${photoUrl('hero-reel/' + img)}" alt="${dup ? '' : alt}" width="480" height="640" loading="lazy" decoding="async" fetchpriority="low"><span class="reel__name">${label}</span></a>`; }).join('')}
      </div>
    </div>
  </div>
</section>
<script>
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([hero]) => {
      document.body.classList.toggle('home-hero-visible', hero.isIntersecting);
    }).observe(document.querySelector('.hero'));
  }
</script>

<div class="marquee" aria-hidden="true">
  <div class="marquee__track">
    <div class="marquee__group">${ticker}</div>
    <div class="marquee__group">${ticker}</div>
  </div>
</div>

${groupSchedule()}
<section class="starter-pack" id="start" aria-labelledby="starter-pack-title">
  <div class="container starter-pack__card">
    <div class="starter-pack__offer">
      <p class="stamp__kind">${t('New Members Starter Pack', '新会员体验配套')}</p>
      <h2 id="starter-pack-title">${t('5 classes for $60', '5 堂课 · $60')}</h2>
      <ol class="stamp__dots" aria-label="${t('Five classes', '五堂课')}">
        <li class="is-stamped"><img src="${A}assets/img/logo-180.png" alt="" width="40" height="40"></li><li>2</li><li>3</li><li>4</li><li>5</li>
      </ol>
    </div>
    <div class="starter-pack__details">
      <p>${t('Try Yoga, Mat Pilates &amp; Conditioning, or Therapy &amp; Stretch. Beginners are welcome.', '体验瑜伽、垫上普拉提与体能训练，或理疗伸展。欢迎初学者参加。')}</p>
      <p>${t('Book in the HT Life app up to 7 days ahead.', '可通过 HT Life 应用程序提前最多 7 天预约。')}</p>
      <div class="actions">
        <a class="btn btn--primary" href="#download">${t('Get the Starter Pack', '购买体验配套')} ${icon.arrow}</a>
        <a class="arrow-link" href="${r}package/">${t('All packages', '所有配套')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--sand" id="story">
  <div class="container team-intro">
    <div class="section__head section__head--row">
      <div><h2>${t('Meet the people behind your practice.', '认识陪伴您练习的团队。')}</h2>
      <p class="lead">${t('Get to know our studio and the instructors who guide every class.', '了解我们的工作室，以及每堂课背后用心指导的导师。')}</p></div>
    </div>
    ${homeTeamCollage(r)}
    <div class="actions actions--center">
      <a class="btn btn--primary" href="${r}about-us/">${t('About Us', '关于我们')} ${icon.arrow}</a>
      <a class="btn btn--ghost" href="${r}team/">${t('Meet the Instructors', '认识导师团队')} ${icon.arrow}</a>
    </div>
  </div>
</section>

<section class="section" id="classes">
  <div class="container">
    <div class="section__head"><h2>${t('Classes', '课程')}</h2></div>
    <div class="class-choices">
      <a class="tile" href="${r}timetable/">
        <div class="tile__img"><img src="${A}${photoUrl('class-yoga.jpg')}" alt="" loading="lazy" width="1200" height="900"></div>
        <div class="tile__body"><h3>${t('Group Classes', '团体课程')} ${icon.arrow}</h3><p>${t('Yoga, Mat Pilates &amp; Conditioning, and Therapy &amp; Stretch. See times, instructors and available classes.', '瑜伽、垫上普拉提与体能训练、理疗伸展。查看上课时间、导师和可预约课程。')}</p></div>
      </a>
      <a class="tile" href="${r}classes/private-1-to-1/">
        <div class="tile__img"><img src="${A}${photoUrl('hero-coach.jpg')}" alt="" loading="lazy" width="1200" height="900"></div>
        <div class="tile__body"><h3>${t('Private 1:1', '私人一对一')} ${icon.arrow}</h3><p>${t('Individual coaching tailored to your goals. Ask the studio about a private session.', '根据您的目标安排个人指导。欢迎向工作室咨询私人课程。')}</p></div>
      </a>
    </div>
  </div>
</section>

<section class="section section--sun" id="pricing">
  <div class="container">
    <div class="section__head section__head--row reveal">
      <h2>${t('Flexible ways to flow.', '选择适合您的课程配套。')}</h2>
      <a class="arrow-link" href="${r}package/">${t('Compare all options', '比较所有方案')} ${icon.arrow}</a>
    </div>
    <div class="pricing mobile-carousel" id="home-price-cards" data-mobile-carousel tabindex="0" role="region" aria-label="${t('Explore pricing options', '浏览价格方案')}">
      ${priceCard(packages.find(p => p.appOffer), '#download', t('Get started', '立即开始'))}
      ${priceCard(packages.find(p => p.featured), site.links.packages, t('Choose pack', '选择配套'))}
      ${priceCard({ ...membershipsRecurring[2], featured: false, badge: null }, site.links.memberships, t('Choose membership', '选择会员方案'))}
    </div>
    ${mobileCarouselControls('home-price-cards', 3)}
    ${topupBlock()}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section__head section__head--row reveal">
      <h2>${t('From the studio.', '工作室动态。')}</h2>
      <a class="arrow-link" href="${r}blog/">${t('See all articles', '查看所有文章')} ${icon.arrow}</a>
    </div>
    <div class="posts">
      ${journalCards(r)}
    </div>
  </div>
</section>

${visitBlock(r)}
`,
  };
}

const postCard = (p, r) => `
<a class="post reveal" href="${r}blog/${p.slug}/">
  <div class="post__img"><img src="${ar(r)}assets/img/${p.image}" alt="" loading="lazy" width="640" height="360"></div>
  <div class="post__meta"><span class="tag tag--soft">${esc(p.category)}</span><span>${esc(p.date)}</span></div>
  <h3>${esc(p.title)}</h3>
  <p class="muted">${esc(p.excerpt)}</p>
</a>`;

// Unlisted articles keep their original URLs for existing readers.
const journalCards = r => `${L.posts().filter(p => p.listed !== false).map(p => postCard(p, r)).join('')}
  <div class="press-card reveal">
    <h3>${t('In the media', '媒体报道')}</h3>
    ${pressLogos(r)}
    <p class="muted">${t('Healthtinity shared gentle yoga practices for better sleep and relaxation in Lianhe Zaobao in September 2026. The studio has also been featured on Kiss92 and 97.2FM.', 'Healthtinity 于 2026 年 9 月在《联合早报》分享有助睡眠与放松的温和瑜伽练习，也曾受 Kiss92 和 97.2FM 电台报道。')}</p>
  </div>`;

const directions = 'https://www.google.com/maps/dir/?api=1&amp;destination=246J+Upper+Thomson+Road+Singapore+574370';

const visitBlock = (r, withMap = true) => `
<section class="section">
  <div class="container">
    <div class="visit reveal">
      <div class="visit__copy">
        <h2>${t('Your first class is <em>closer</em> than you think.', '来 Upper Thomson，<em>与我们一起练习</em>。')}</h2>
        <address>${site.address.join('<br>')}</address>
        <ul class="visit__how">
          ${getting().map(([e, x]) => `<li><span>${e}</span>${esc(x)}</li>`).join('')}
        </ul>
        <div class="actions">
          <a class="btn btn--light" href="${directions}" target="_blank" rel="noopener"><span class="desktop-label">${t('Get directions', '获取路线')}</span><span class="mobile-label">${t('Directions', '获取路线')}</span></a>
          <a class="btn btn--outline-light" href="${site.phoneHref}" aria-label="${t('Call', '致电')} ${site.phone}"><span class="desktop-label">${site.phone}</span><span class="mobile-label">${icon.phone} ${t('Call us', '致电我们')}</span></a>
        </div>
      </div>
      ${withMap ? `<div class="visit__map"><iframe title="${t('Map of Healthtinity, 246J Upper Thomson Road', 'Healthtinity 地图，246J Upper Thomson Road')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=246J+Upper+Thomson+Road+Singapore+574370&amp;output=embed${isZh() ? '&amp;hl=zh-CN' : ''}"></iframe></div>` : ''}
    </div>
  </div>
</section>`;

// =====================================================================
// BLOG
// =====================================================================
function blogIndex() {
  const r = '../';
  return {
    path: 'blog/',
    active: 'blog',
    og: {
      title: t('Articles from Healthtinity', 'Healthtinity 文章'),
      description: t('Studio news, our Lianhe Zaobao feature and practical tips to help you move better, feel stronger and live brighter.', '工作室新闻、《联合早报》报道，以及帮助您动得更好、感觉更强壮的实用小贴士。'),
    },
    title: t('Articles', '文章'),
    description: t('News, features and wellness tips from Healthtinity, the Yoga, Pilates & Rehab Therapy studio at Upper Thomson, Singapore.', '来自 Healthtinity 的新闻、媒体报道与健康小贴士。我们是位于新加坡 Upper Thomson 的瑜伽、普拉提与康复疗法工作室。'),
    body: `
${pageHero({ r, title: t('Stories, news &amp; <em>gentle wisdom</em>.', '故事、新闻与<em>温柔的智慧</em>。'), lead: t('Studio news, press features and practical tips to help you move better, feel stronger and live brighter.', '工作室新闻、媒体报道和实用小贴士，帮助您动得更好、感觉更强壮、活得更精彩。'), crumbs: [[t('Articles', '文章')]] })}
<section class="section section--flush">
  <div class="container">
    <div class="posts">
      ${journalCards(r)}
    </div>
  </div>
</section>
`,
  };
}

function blogPost(p) {
  const r = '../../';
  return {
    path: `blog/${p.slug}/`,
    active: 'blog',
    og: {
      title: p.title,
      description: p.excerpt,
      type: 'article',
      meta: [['article:published_time', p.iso], ['article:author', p.author], ['article:section', p.category]],
    },
    title: p.searchTitle || p.title,
    description: p.excerpt,
    body: `
<article>
  <section class="page-hero page-hero--post">
    <div class="container">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${r}">${t('Home', '首页')}</a> <span>/</span> <a href="${r}blog/">${t('Articles', '文章')}</a> <span>/</span> <span aria-current="page">${esc(p.category)}</span></nav>
      <div class="post__meta"><span class="tag tag--soft">${esc(p.category)}</span><span>${t('By', '作者：')} ${esc(p.author)} · ${esc(p.date)}</span></div>
      <h1>${esc(p.title)}</h1>
    </div>
  </section>
  <div class="container container--narrow">
    <div class="post-cover reveal"><img src="${ar(r)}assets/img/${p.image}" alt="" width="640" height="360"></div>
    <div class="prose">${isZh() ? p.body : p.body.replace(/\s*\(联合早报\)/g, '')}</div>${p.slug === 'yoga-for-better-sleep-in-singapore-healthtinity-featured-in-lianhe-zaobao' ? `
    <p><a class="arrow-link" href="https://www.zaobao.com.sg/lifestyle/health/story20260908-9608393">${t('Read the original Lianhe Zaobao interview (in Chinese)', '阅读《联合早报》采访原文')} ${icon.arrow}</a></p>` : ''}
    <div class="post-cta">
      <div><strong>${t('Ready to try a class?', '准备好来上课了吗？')}</strong><span>${t('New members: 5 classes for $60.', '新会员：$60 体验 5 堂课。')}</span></div>
      <a class="btn btn--primary" href="#download">${t('Get the Starter Pack', '购买体验配套')}</a>
    </div>
  </div>
</article>`,
  };
}

// =====================================================================
// TEAM
// =====================================================================
function aboutPage() {
  const r = '../';
  return {
    path: 'about-us/', active: 'about', title: t('About Our Upper Thomson Studio', '关于我们的汤申路上段工作室'),
    description: t('Get to know Healthtinity, our Upper Thomson studio and the instructors behind our Yoga, Mat Pilates and Rehab Therapy classes.', '认识 Healthtinity、我们的 Upper Thomson 工作室，以及瑜伽、垫上普拉提与康复疗法导师。'),
    body: `
${pageHero({ r, title: t('About Healthtinity', '关于 Healthtinity'), lead: t('Established in 2019, Healthtinity is a boutique Yoga, Pilates and movement wellness studio in Upper Thomson, Singapore.', 'Healthtinity 成立于 2019 年，是一家位于新加坡 Upper Thomson 的精品瑜伽、普拉提与运动健康工作室。'), crumbs: [[t('About Us', '关于我们')]] })}
<section class="section">
  <div class="container about-story">
    <div><h2>${t('Move Better. Feel Better. Live Better.', '动得更好，感受更好，生活更好。')}</h2></div>
    <div>
      <p class="lead">${t('We offer a diverse range of group classes, personalised 1:1 movement coaching, corporate wellness and professional teacher training programmes.', '我们提供多种团体课、个性化一对一运动指导、企业健康活动及专业导师培训课程。')}</p>
      <p>${t('Rooted in physio-informed movement principles, we emphasise small-group classes, hands-on guidance and personalised attention to help individuals build strength, improve mobility and move with confidence.', '我们以借鉴物理治疗知识的运动原则为基础，注重小班教学、实操指导及个人化关注，帮助每位学员增强力量、改善活动能力，更自信地运动。')}</p>
      <p>${t('We believe movement is for everyone, regardless of age, experience or fitness level.', '我们相信，无论年龄、经验或体能水平如何，每个人都可以享受运动。')}</p>
      <div class="actions"><a class="arrow-link" href="${r}timetable/">${t('Group Classes', '团体课程')} ${icon.arrow}</a><a class="arrow-link" href="${r}classes/private-1-to-1/">${t('Discover Private 1:1', '了解私人一对一')} ${icon.arrow}</a></div>
    </div>
  </div>
</section>
<section class="section section--sand">
  <div class="container team-intro">
    <div class="section__head section__head--row"><div><h2>${t('The people you will meet.', '即将与您相遇的导师。')}</h2><p class="lead">${t('Get to know their teaching styles, backgrounds and classes.', '了解导师的教学风格、专业背景与课程。')}</p></div></div>
    ${teamGroup(r)}
    <div class="actions actions--center"><a class="btn btn--primary" href="${r}team/">${t('Meet the Instructors', '认识导师团队')} ${icon.arrow}</a></div>
  </div>
</section>
<section class="section"><div class="container about-visit"><div><h2>${t('Come say hello.', '欢迎来认识我们。')}</h2><p class="lead">${t('246J Upper Thomson Road, Singapore 574370. A 1-minute walk from Upper Thomson MRT, Exit 3.', '246J Upper Thomson Road，Singapore 574370。距 Upper Thomson 地铁站 3 号出口步行约 1 分钟。')}</p></div><div class="actions"><a class="btn btn--primary" href="${r}contact-us/#visit">${t('Find the studio', '查看交通位置')} ${icon.arrow}</a><a class="btn btn--ghost" href="${r}contact-us/">${t('Contact us', '联系我们')}</a></div></div></section>`,
  };
}

function teamIndex() {
  const r = '../';
  const team = L.team();
  const leads = team.filter((m) => m.lead);
  const rest = team.filter((m) => !m.lead);
  return {
    path: 'team/',
    active: 'team',
    og: {
      title: t('Meet the Healthtinity coaches', '认识 Healthtinity 导师团队'),
      description: t(`${team.length} instructors led by a Doctor of Osteopathy and a senior rehab coach, teaching Yoga, Mat Pilates and Barre in English and Mandarin at Upper Thomson.`, `${team.length} 位导师，由整骨医学博士与资深康复教练带领，在 Upper Thomson 以英语及华语教授瑜伽、垫上普拉提与芭蕾。`),
    },
    title: t('Yoga, Pilates & Rehab Instructors', '瑜伽、普拉提与康复训练导师'),
    description: t('Meet the Healthtinity team: Doctor of Osteopathy, rehab therapists and certified Yoga, Mat Pilates and Barre instructors in Singapore.', '认识 Healthtinity 团队：整骨医学博士、康复治疗师，以及持证的瑜伽、垫上普拉提与芭蕾导师。'),
    body: `
${pageHero({ r, title: t('Coaches who <em>care</em>.', '<em>用心</em>的教练团队。'), lead: t(`Led by a Doctor of Osteopathy and our senior rehab coach, our ${team.length} instructors teach in English and Mandarin. All of them are passionate about helping you move with confidence.`, `由整骨医学博士与资深康复教练带领，我们的 ${team.length} 位导师提供英语及华语教学，热衷于帮助您自信地活动身体。`), crumbs: [[t('Team', '团队')]] })}
<section class="section section--flush">
  <div class="container">
    <div class="leads">
      ${leads.map((m) => `
      <a class="lead-card reveal" href="${m.slug}/">
        ${avatar(m, r, 'lead-card__img')}
        <div class="lead-card__copy">
          <p class="role">${esc(m.role)}</p>
          <h2>${esc(m.name)}</h2>
          <p class="muted">${esc(m.bio[0].slice(0, isZh() ? 90 : 210))}…</p>
          <span class="arrow-link">${t('Read full bio', '阅读完整简介')} ${icon.arrow}</span>
        </div>
      </a>`).join('')}
    </div>
    <div class="section__head reveal" style="margin-top:48px"><h2>${t('The <em>team</em>.', '<em>团队</em>成员。')}</h2></div>
    <div class="team-grid">
      ${rest.map((m) => `
      <a class="coach reveal" href="${m.slug}/">
        ${avatar(m, r, 'coach__img')}
        <strong>${esc(m.name)}</strong>
        <span>${esc(m.role)}</span>
      </a>`).join('')}
    </div>
  </div>
</section>
`,
  };
}

function teamMember(m) {
  const r = '../../';
  const others = L.team().filter((x) => x.slug !== m.slug && x.photo).slice(0, 4);
  const first = m.name.split(' ')[0];
  const sentences = new Intl.Segmenter(t('en-SG', 'zh-SG'), { granularity: 'sentence' });
  const description = [...sentences.segment(m.bio[0])][0].segment.trim();
  return {
    path: `team/${m.slug}/`,
    schema: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Person',
      '@id': new URL(`team/${m.slug}/#person`, SITE_URL).href,
      name: m.name, jobTitle: m.role, description,
      url: new URL(`${isZh() ? 'zh/' : ''}team/${m.slug}/`, SITE_URL).href,
      worksFor: { '@id': SITE_URL + '#studio', name: 'Healthtinity' },
    }).replace(/</g, '\\u003c')}</script>`,
    active: 'team',
    og: {
      title: t(`${m.name} · ${m.role} at Healthtinity`, `${m.name} · Healthtinity ${m.role}`),
      description,
      image: m.photo ? teamPhoto(m.photo) : null,
      width: m.photo ? 560 : null,
      height: m.photo ? 560 : null,
      alt: m.photo ? t(`${m.name}, ${m.role} at Healthtinity`, `Healthtinity ${m.role} ${m.name}`) : null,
      type: 'profile',
    },
    title: t(`${m.name}, ${m.role}`, `${m.name} · ${m.role}`),
    description,
    body: `
<section class="page-hero">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${r}">${t('Home', '首页')}</a> <span>/</span> <a href="${r}team/">${t('Team', '团队')}</a> <span>/</span> <span aria-current="page">${esc(m.name)}</span></nav>
    <div class="profile">
      <div class="profile__photo reveal">${avatar(m, r, 'profile__img')}</div>
      <div class="profile__copy reveal">
        <p class="role">${esc(m.role)}</p>
        <h1>${esc(m.name)}</h1>${m.headline ? `
        <p class="lead">${esc(m.headline)}</p>` : ''}${m.skills ? `
        <p class="profile__skills"><strong>${t('Skilled in', '专长')}</strong> ${esc(m.skills)}</p>` : ''}
        <div class="actions">
          <a class="btn btn--primary" href="#trainer-schedule">${t('Book a class', '预约课程')}</a>
          <a class="btn btn--ghost" href="${wa(t(`Hi Healthtinity! I'd like to enquire about a private session with ${m.name}.`, `您好 Healthtinity！我想咨询与 ${m.name} 的私人课程。`))}" target="_blank" rel="noopener" aria-label="${t('Enquire about 1:1', '咨询一对一课程')}"><span class="desktop-label">${t('Enquire about 1:1', '咨询一对一课程')}</span><span class="mobile-label">${t('Private 1:1', '私人课程')}</span></a>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section section--flush">
  <div class="container profile-body">
    <div class="prose">
      <h2>${t('Bio', '简介')}</h2>
      ${m.bio.map((p) => `<p>${esc(p)}</p>`).join('\n')}
      ${m.quote ? `<blockquote>${t('“', '「')}${esc(m.quote)}${t('”', '」')}<cite>— ${esc(first)}</cite></blockquote>` : ''}
    </div>${m.specialties?.length ? `
    <aside class="profile-aside">
      <div class="aside-card"><h3>${t('Specialties', '专长领域')}</h3><ul class="checklist checklist--sm">${m.specialties.map((s) => `<li>${icon.check} ${esc(s)}</li>`).join('')}</ul></div>
    </aside>` : ''}
  </div>
</section>
${trainerSchedule(m)}
<section class="section section--sand">
  <div class="container">
    <div class="section__head section__head--row reveal"><div><h2>${t('Meet more <em>coaches</em>.', '认识更多<em>导师</em>。')}</h2></div><a class="arrow-link" href="${r}team/">${t('All coaches', '所有导师')} ${icon.arrow}</a></div>
    <div class="team-grid team-grid--4">
      ${others.map((o) => `<a class="coach reveal" href="${r}team/${o.slug}/">${avatar(o, r, 'coach__img')}<strong>${esc(o.name)}</strong><span>${esc(o.role)}</span></a>`).join('')}
    </div>
  </div>
</section>`,
  };
}

// =====================================================================
// PRICING
// =====================================================================
function packagePage() {
  const r = '../';
  return {
    path: 'package/',
    active: 'pricing',
    og: {
      title: t('Class packs from $60 · Healthtinity', '课程配套 $60 起 · Healthtinity'),
      description: t('Start with 5 classes for $60, or save with shareable class packs that come with up to 20 bonus classes. Yoga, Mat Pilates and Therapy at Upper Thomson.', '$60 体验 5 堂课，或选择可共享的课程配套，最多赠送 20 堂课。Upper Thomson 的瑜伽、垫上普拉提与理疗课程。'),
    },
    title: t('Yoga & Mat Pilates Class Packages', '瑜伽与垫上普拉提课程配套'),
    description: t('Healthtinity class packages: New Members Starter Pack (5 classes for $60), shareable class packs with bonus classes, and HT Wallet Top Up & Flow.', 'Healthtinity 课程配套：新会员体验配套（$60 体验 5 堂课）、可共享并附赠课程的课程配套，以及 HT 钱包储值随心练。'),
    body: `
<header class="container packs-intro">
  <h1>${t('Class packages', '课程配套')}</h1>
  <p>${t('Choose a pack for yoga, Mat Pilates or therapy and stretch classes.', '可用于瑜伽、垫上普拉提或理疗伸展团体课。')}</p>
</header>
<section class="container packs-offer" aria-labelledby="packs-offer-title">
  <div class="packs-offer__copy">
    <p>${t('New member offer', '新会员专享')}</p>
    <h2 id="packs-offer-title">${t('5 classes for S$60', '5 堂课 S$60')}</h2>
    <span>${t('Buy in the HT Life app. Valid for 30 days from purchase.', '在 HT Life 应用内购买，自购买日起 30 天内有效。')}</span>
  </div>
  <div class="packs-offer__stores">
    <a class="btn btn--primary" data-offer-store="ios" href="${site.apps.ios}">${icon.apple} App Store</a>
    <a class="btn btn--primary" data-offer-store="android" href="${site.apps.android}">${icon.googlePlay} Google Play</a>
  </div>
</section>
<section id="live-booking" class="container pack-catalogue" aria-labelledby="pack-heading" data-rezerv-booking data-package-catalogue data-terms="${ar(r)}assets/data/package-terms.json?v=${assetVersion('data/package-terms.json')}" data-portal="${esc(site.links.packages)}">
  <div class="pack-catalogue__head">
    <h2 id="pack-heading">${t('Online class packs', '网上选购配套')}</h2>
    <label hidden data-pack-filter>${t('Category', '类别')} <select></select></label>
  </div>
  <p data-pack-status role="status"></p>
  <ul class="pack-list" id="package-cards" data-pack-list></ul>
  <iframe class="booking__frame" data-pack-frame data-src="${esc(widgetUrl('packages'))}" title="${t('Rezerv class packages', 'Rezerv 课程配套')}" hidden></iframe>
  <a class="booking__fallback" data-rezerv-direct href="${esc(site.links.packages)}">${t('Full catalogue and package details on Rezerv', '在 Rezerv 查看完整配套及详情')} ↗</a>
</section>
<section class="section section--flush">
  <div class="container">
    <nav class="packs-related" aria-label="${t('Other pricing options', '其他价格方案')}">
      <a href="${r}membership/">${t('Memberships', '会员方案')}</a>
      <a href="#topup">${t('Top Up &amp; Flow', '储值随心练')}</a>
      <a href="${r}corporate-wellness/">${t('Corporate wellness', '企业健康活动')}</a>
    </nav>
    ${topupBlock()}
    <div class="compare reveal">
      <h2>${t('Which option is right for <em>me</em>?', '哪个方案<em>适合我</em>？')}</h2>
      <div class="compare__grid">
        <div><h3>${t('Just starting out', '刚开始练习')}</h3><p>${t('Try the <strong>Starter Pack</strong>: 5 classes in 30 days for $60 in the HT Life app.', '试试<strong>新会员体验配套</strong>：30 天内 5 堂课只需 $60，可在 HT Life 应用程序内购买。')}</p></div>
        <div><h3>${t('Coming 1–2× a week', '每周来 1–2 次')}</h3><p>${t('A <strong>class pack</strong> gives you bonus classes and flexible validity from your first booking.', '<strong>课程配套</strong>附赠额外课程，有效期从首次预约起计算，更灵活。')}</p></div>
        <div><h3>${t('Coming 3×+ a week', '每周来 3 次以上')}</h3><p>${t(`Go <strong>unlimited</strong> with a <a href="${r}membership/">membership</a>, from $162/month.`, `选择<a href="${r}membership/">会员方案</a>，<strong>无限上课</strong>，每月 $162 起。`)}</p></div>
        <div><h3>${t('Prefer no commitment', '不想有任何承诺')}</h3><p>${t('<strong>Top Up &amp; Flow</strong>: load your wallet, get bonus credit and book as you go.', '<strong>储值随心练</strong>：为钱包储值，获赠额外额度，想上就预约。')}</p></div>
      </div>
    </div>
  </div>
</section>
${faqSection(r, L.faqs().slice(1, 4))}`,
  };
}

function membershipPage() {
  const r = '../';
  return {
    path: 'membership/',
    active: 'pricing',
    og: {
      title: t('Unlimited classes from $162/month · Healthtinity', '团体课无限上，每月 $162 起 · Healthtinity'),
      description: t('Unlimited Yoga, Mat Pilates and Therapy group classes at Upper Thomson. Pay upfront or monthly; the longer you commit, the lower the rate.', 'Upper Thomson 瑜伽、垫上普拉提与理疗团体课无限上。可一次性付款或按月付款，承诺期越长，月费越低。'),
    },
    title: t('Unlimited Yoga & Mat Pilates Memberships', '瑜伽与垫上普拉提无限次团课会员'),
    description: t('Unlimited group class memberships at Healthtinity Singapore, from $162/month. Upfront and recurring options.', 'Healthtinity 新加坡团体课无限上会员方案，每月 $162 起，提供一次性付款及自动续费选项。'),
    body: `
${pageHero({ r, title: t('Unlimited <em>memberships</em>.', '无限上课<em>会员</em>。'), lead: t('Build a consistent practice with unlimited group classes: Yoga, Mat Pilates, Therapy and more.', '团体课无限上：瑜伽、垫上普拉提、理疗等，帮助您建立持续的练习习惯。'), crumbs: [[t('Pricing', '价格')], [t('Memberships', '会员')]], extra: pricingTabs('membership') })}
${bookingWidget('memberships')}
<section class="section section--flush">
  <div class="container">
    <details class="plan-comparison"><summary>${t('Compare membership prices and commitments', '比较会员价格与期限')}</summary>
    <div class="group-head reveal"><h2>${t('Upfront payment', '一次性付款')}</h2><p class="muted">${t('Pay once, practise unlimited.', '付款一次，无限练习。')}</p></div>
    <div class="pricing mobile-carousel" id="membership-upfront-cards" data-mobile-carousel tabindex="0" role="region" aria-label="${t('Browse upfront memberships', '浏览一次性付款会员方案')}">
      ${L.membershipsUpfront().map((p) => priceCard(p, site.links.memberships)).join('')}
    </div>
    ${mobileCarouselControls('membership-upfront-cards', L.membershipsUpfront().length)}
    <div class="group-head reveal"><h2>${t('Recurring membership', '自动续费会员')}</h2><p class="muted">${t('Auto-renewing. The longer the commitment, the lower the monthly rate.', '自动续费。承诺期越长，月费越低。')}</p></div>
    <div class="pricing pricing--4 mobile-carousel" id="membership-recurring-cards" data-mobile-carousel tabindex="0" role="region" aria-label="${t('Browse recurring memberships', '浏览自动续费会员方案')}">
      ${L.membershipsRecurring().map((p) => priceCard(p, site.links.memberships)).join('')}
    </div>
    ${mobileCarouselControls('membership-recurring-cards', L.membershipsRecurring().length)}
    </details>
    <p class="fineprint reveal">${t(`Recurring memberships renew automatically at the billing interval shown. A S$350 cancellation fee applies before the minimum commitment ends. See our <a href="${r}terms/terms-and-conditions/">Terms &amp; Conditions</a>.`, `自动续费会员将按所示的计费周期自动续费。在最低承诺期结束前取消，须缴付 S$350 手续费。详情请参阅<a href="${r}terms/terms-and-conditions/">条款与细则</a>。`)}</p>
  </div>
</section>
`,
  };
}

function corporateWellnessPage() {
  const r = '../';
  const enquiry = `${r}contact-us/?enquiry=corporate-wellness#enquiry`;
  return {
    path: 'corporate-wellness/',
    active: 'pricing',
    title: t('Corporate Yoga & Workplace Wellness in Singapore', '新加坡企业瑜伽与员工健康活动'),
    description: t('Corporate yoga with Healthtinity. $30 per person with a minimum of 15 participants; from $20 per person for groups of 30 or more. Contact us to plan your session.', 'Healthtinity 企业瑜伽活动：每人 $30，至少 15 人；30 人及以上每人 $20 起。欢迎联系团队安排活动。'),
    body: `
${pageHero({ r, title: t('Corporate <em>wellness</em>.', '企业<em>健康活动</em>。'), lead: t('Make time for your team to move together. Bring yoga into your corporate wellness programme with Healthtinity.', '与同事一起动起来。让 Healthtinity 为您的企业健康活动安排瑜伽课程。'), crumbs: [[t('Pricing', '价格')], [t('Corporate Wellness', '企业健康活动')]], extra: pricingTabs('corporate') })}
<section class="section section--flush">
  <div class="container corporate-wellness">
    <div class="corporate-wellness__intro reveal">
      <h2>${t('Yoga for <em>your team</em>.', '让团队一起<em>练瑜伽</em>。')}</h2>
      <p>${t('Yoga instruction and instructor transport are included. Share your group size, preferred date and venue with us to arrange your session.', '费用包含瑜伽教学及导师交通。请告诉我们参加人数、希望的日期与地点，方便我们为您安排课程。')}</p>
      <p class="muted">${t('All prices are in Singapore dollars.', '价格均以新加坡元计算。')}</p>
    </div>
    <div class="corporate-wellness__offers">
    <div class="pricing corporate-wellness__plans mobile-carousel" id="corporate-price-cards" data-mobile-carousel tabindex="0" role="region" aria-label="${t('Browse corporate wellness rates', '浏览企业健康活动价格')}">
      <article class="price reveal">
        <h3>${t('Team session', '团队瑜伽')}</h3>
        <p class="price__sub">${t('Standard rate', '标准价格')}</p>
        <div class="price__amt"><sup>S$</sup>30<small>${t('/ person', '／人')}</small></div>
        <p class="price__meta">${t('Minimum 15 participants', '至少 15 人参加')}</p>
        <ul><li>${t('Yoga instruction included', '包含瑜伽教学')}</li><li>${t('Instructor transport included', '包含导师交通')}</li></ul>
        <a class="btn btn--primary" href="${enquiry}">${t('Enquire about a session', '咨询团队活动')} ${icon.arrow}</a>
      </article>
      <article class="price price--hot reveal">
        <h3>${t('Larger groups', '大型团体')}</h3>
        <p class="price__sub">${t('From', '每人起价')}</p>
        <div class="price__amt"><sup>S$</sup>20<small>${t('/ person', '／人')}</small></div>
        <p class="price__meta">${t('30 participants or more', '30 人及以上')}</p>
        <ul><li>${t('Yoga instruction included', '包含瑜伽教学')}</li><li>${t('Instructor transport included', '包含导师交通')}</li></ul>
        <a class="btn btn--light" href="${enquiry}">${t('Request a group quote', '咨询团体报价')} ${icon.arrow}</a>
      </article>
    </div>
    ${mobileCarouselControls('corporate-price-cards', 2)}
    </div>
    <p class="fineprint">${t('Contact us to confirm availability, session duration and the quote for your group.', '请联系我们，确认可预约时间、课程时长及团体报价。')}</p>
  </div>
</section>
<section class="section section--sand">
  <div class="container corporate-clients">
    <div>
      <h2>${t('Teams we’ve worked with', '我们服务过的机构')}</h2>
      <ul>${['SLS Bearings', 'AIA', 'Prudential', 'Pei Chun School', 'Breast Cancer Foundation', 'Singapore General Hospital', 'DBS', 'Tennex Sports'].map(name => `<li>${esc(name)}</li>`).join('')}</ul>
    </div>
    <div class="corporate-clients__photos">
      <figure><img loading="lazy" src="${ar(r)}assets/img/corporate/sls-bearings.webp" width="800" height="800" alt="${t('A group practising lunges on mats during an SLS Bearings session', 'SLS Bearings 活动中，参加者在垫上练习弓步')}"><figcaption>SLS Bearings</figcaption></figure>
      <figure><img loading="lazy" src="${ar(r)}assets/img/corporate/pei-chun.webp" width="800" height="800" alt="${t('Pei Chun School participants balancing in tree pose', 'Pei Chun School 活动的参加者在练习树式平衡')}"><figcaption>Pei Chun School</figcaption></figure>
    </div>
  </div>
</section>`,
  };
}

const pricingTabs = (active) => `
<nav class="tabs pricing-tabs" aria-label="${t('Pricing options', '价格方案')}">
  <a href="../package/" class="tab${active === 'package' ? ' is-active' : ''}">${t('Packages', '课程配套')}</a>
  <a href="../membership/" class="tab${active === 'membership' ? ' is-active' : ''}">${t('Memberships', '会员')}</a>
  <a href="../package/#topup" class="tab">${t('Top Up &amp; Flow', '储值随心练')}</a>
  <a href="../corporate-wellness/" class="tab${active === 'corporate' ? ' is-active' : ''}"${active === 'corporate' ? ' aria-current="page"' : ''}>${t('Corporate Wellness', '企业健康活动')}</a>
</nav>`;

const faqSection = (r, items) => `
<section class="section section--sand">
  <div class="container split split--faq">
    <div class="reveal">
      <h2>${t('Good to <em>know</em>.', '<em>须知</em>。')}</h2>
      <p class="muted">${t(`More answers on our <a href="${r}faqs/">FAQ page</a>, or <a href="${site.whatsapp}" target="_blank" rel="noopener">message us on WhatsApp</a>.`, `更多解答请看<a href="${r}faqs/">常见问题</a>，或<a href="${site.whatsapp}" target="_blank" rel="noopener">通过 WhatsApp 联系我们</a>。`)}</p>
    </div>
    <div class="reveal">${faqList(items)}</div>
  </div>
</section>`;

// =====================================================================
// TIMETABLE
// =====================================================================
function timetable() {
  const r = '../';
  return {
    path: 'timetable/', active: 'timetable', title: t('Yoga & Pilates Class Timetable in Upper Thomson', '汤申路上段瑜伽与普拉提团体课表'),
    description: t('See class times, instructors and availability for Yoga, Mat Pilates & Conditioning, and Therapy & Stretch at Upper Thomson. Select a class to book.', '查看 Upper Thomson 瑜伽、垫上普拉提与体能训练、理疗伸展的上课时间、导师与名额，选择课程即可预约。'),
    body: `${groupSchedule(true)}
<section class="class-guide" aria-labelledby="class-guide-title"><div class="container">
  <h2 id="class-guide-title">${t('About the classes', '了解团体课程')}</h2>
  <nav class="class-guide__grid" aria-labelledby="class-guide-title">${classPages.filter(c => c.category !== 'private').map(c => `
    <a class="class-guide__card" href="${r}classes/${c.slug}/" data-class-card data-classes-api="${esc(classesApi + c.slug)}" aria-labelledby="guide-${c.slug}">
      <img data-class-image src="${ar(r)}${photoUrl(c.image)}" alt="" loading="lazy">
      <div class="class-guide__copy">
        <h3 id="guide-${c.slug}">${esc(classLabel(c))}</h3>
        <p data-class-intro>${esc(t(c.intro, c.intro_zh))}</p>
        <span class="class-guide__link">${t('Explore classes', '查看课程种类')} ${icon.arrow}</span>
      </div>
    </a>`).join('')}
  </nav>
</div></section>`,
  };
}

// =====================================================================
// CONTACT
// =====================================================================
function contact() {
  const r = '../';
  const subjects = t(
    ['General', 'Group classes', 'Intergrative Movement Therapy', 'Private 1:1 sessions', 'Packages &amp; memberships', 'Corporate Wellness', 'My account / booking'],
    ['一般咨询', '团体课', '整合运动疗法', '私人一对一课程', '配套与会员', '企业健康活动', '我的账户／预约'],
  );
  return {
    path: 'contact-us/',
    active: 'contact',
    og: {
      title: t('Contact Healthtinity', '联系 Healthtinity'),
      description: t('WhatsApp +65 8282 9515 for the fastest reply, email ask@healthtinity.com, or drop by 246J Upper Thomson Road.', 'WhatsApp +65 8282 9515 回复最快，或电邮 ask@healthtinity.com，也欢迎亲临 246J Upper Thomson Road。'),
    },
    title: t('Studio Location & Directions in Upper Thomson', '汤申路上段工作室地址、交通与联系方式'),
    description: t('Contact Healthtinity: WhatsApp +65 8282 9515, email ask@healthtinity.com, or visit us at 246J Upper Thomson Road, Singapore 574370.', '联系 Healthtinity：WhatsApp +65 8282 9515，电邮 ask@healthtinity.com，或亲临 246J Upper Thomson Road, Singapore 574370。'),
    body: `
${pageHero({ r, title: t("We're here to <em>help</em>.", '我们随时为您<em>服务</em>。'), lead: t('Questions about classes or planning a visit? Contact our team, send an enquiry or find your way to our Upper Thomson studio.', '对课程有疑问，或计划来访？联系我们、发送咨询，或查看前往 Upper Thomson 工作室的路线。'), crumbs: [[t('Contact us', '联系我们')]], extra: `<div class="actions"><a class="btn btn--primary" href="#enquiry"><span class="desktop-label">${t('Send an enquiry', '发送咨询')}</span><span class="mobile-label">${t('Enquire', '发送咨询')}</span></a><a class="btn btn--ghost" href="#visit"><span class="desktop-label">${t('Map & directions', '地图与路线')}</span><span class="mobile-label">${t('Directions', '地图路线')}</span></a></div>` })}
<section class="section section--flush">
  <div class="container contact">
    <div class="contact__cards">
      <a class="info-card reveal" href="${site.whatsapp}" target="_blank" rel="noopener"><span class="info-card__icon info-card__icon--wa">${icon.wa}</span><div><strong>WhatsApp</strong><span>${t('Fastest reply', '回复最快')} · ${site.phone}</span></div></a>
      <a class="info-card reveal" href="${site.phoneHref}"><span class="info-card__icon">${icon.phone}</span><div><strong>${t('Call us', '致电我们')}</strong><span>${site.phone}</span></div></a>
      <a class="info-card reveal" href="mailto:${site.email}"><span class="info-card__icon">${icon.mail}</span><div><strong>${t('Email', '电邮')}</strong><span>${site.email}</span></div></a>
      <a class="info-card reveal" href="#visit"><span class="info-card__icon">${icon.pin}</span><div><strong>${t('Visit', '到访')}</strong><span>${site.address.join(', ')}</span></div></a>
      <div class="info-card info-card--plain reveal">
        <div><strong>${t('New to Healthtinity?', '第一次来 Healthtinity？')}</strong><span>${t(`Check out our <a href="${r}faqs/">FAQ</a> for booking, arrival and cancellation info.`, `请查看<a href="${r}faqs/">常见问题</a>，了解预约、到达及取消须知。`)}</span></div>
      </div>
    </div>
    <form id="enquiry" class="form reveal" data-contact-form data-wa="${site.whatsapp}" data-email="${site.email}">
      <h2><span class="desktop-label">${t('What can we help you with?', '有什么可以帮您？')}</span><span class="mobile-label">${t('Send an enquiry', '发送咨询')}</span></h2>
      <div class="form__row">
        <label>${t('Name', '姓名')}<input name="name" required autocomplete="name"></label>
        <label>${t('Email address', '电邮地址')}<input name="email" type="email" required autocomplete="email"></label>
      </div>
      <div class="form__row">
        <label>${t('Mobile number', '手机号码')}<input name="mobile" type="tel" autocomplete="tel" placeholder="+65"></label>
        <label>${t('Subject', '主题')}
          <select name="subject">
            ${subjects.map((x) => `<option>${x}</option>`).join('\n            ')}
          </select>
        </label>
      </div>
      <label>${t('Description', '详情')}<textarea name="message" rows="5" required placeholder="${t("Tell us a little about what you're looking for…", '请简单告诉我们您的需求……')}"></textarea></label>
      ${contactFormActions()}
      <p class="fineprint">${t(`By contacting us you agree to our <a href="${r}terms/private-policy/">Privacy Policy</a>.`, `联系我们即表示您同意我们的<a href="${r}terms/private-policy/">隐私政策</a>。`)}</p>
    </form>
  </div>
</section>
${visitSection(r)}
<section class="section section--tight">
  <div class="container social-band reveal">
    <h2>${t('Connect with us on <em>social</em>.', '在<em>社交媒体</em>关注我们。')}</h2>
    <div class="social social--lg">
      <a href="${site.social.instagram}" target="_blank" rel="noopener">${icon.ig}<span>Instagram</span></a>
      <a href="${site.social.facebook}" target="_blank" rel="noopener">${icon.fb}<span>Facebook</span></a>
      <a href="${site.social.tiktok}" target="_blank" rel="noopener">${icon.tt}<span>TikTok</span></a>
    </div>
  </div>
</section>`,
  };
}

// =====================================================================
// LOCATION
// =====================================================================
const visitSection = (r) => `<section class="section section--sand" id="visit">
  <div class="container section__head section__head--row"><div><h2>${t('Visit our studio.', '欢迎来到我们的工作室。')}</h2><p class="lead">${t('Find us at Upper Thomson, a 1-minute walk from the MRT, Exit 3.', '我们位于 Upper Thomson，距地铁站 3 号出口步行约 1 分钟。')}</p></div></div>
  <div class="container location">
    <div class="location__map reveal">
      <iframe title="${t('Map of Healthtinity', 'Healthtinity 地图')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=246J+Upper+Thomson+Road+Singapore+574370&amp;output=embed${isZh() ? '&amp;hl=zh-CN' : ''}"></iframe>
    </div>
    <div class="location__card reveal">
      <img class="location__logo" src="${ar(r)}assets/img/logo-180.png" alt="" width="56" height="56">
      <h2>Healthtinity</h2>
      <p class="muted">${site.room}</p>
      <ul class="info-list">
        <li>${icon.pin}<span>${site.address.join(', ')}</span></li>
        <li>${icon.phone}<a href="${site.phoneHref}">${site.phone}</a></li>
        <li>${icon.mail}<a href="mailto:${site.email}">${site.email}</a></li>
      </ul>
      <h3>${t('Getting here', '如何前往')}</h3>
      <ul class="visit__how visit__how--dark">
        ${getting().map(([e, x]) => `<li><span>${e}</span>${esc(x)}</li>`).join('')}
      </ul>
      <div class="actions">
        <a class="btn btn--primary" href="${directions}" target="_blank" rel="noopener">${t('Get directions', '获取路线')}</a>
        <a class="btn btn--ghost" href="${site.whatsapp}" target="_blank" rel="noopener">${t('WhatsApp us', 'WhatsApp 咨询')}</a>
      </div>
    </div>
  </div>
</section>`;

// =====================================================================
// FAQ
// =====================================================================
function faqPage() {
  const r = '../';
  const faqs = L.faqs();
  return {
    path: 'faqs/',
    active: '',
    og: {
      title: t('Before your first class · Healthtinity FAQ', '第一堂课前须知 · Healthtinity 常见问题'),
      description: t('How to book, when to arrive, cancellations, what to bring and which class suits beginners, answered.', '如何预约、何时到达、取消政策、需要带什么，以及初学者适合哪一堂课，一次解答。'),
    },
    title: t('Frequently Asked Questions', '常见问题'),
    description: t('Answers to common questions about booking, arrival, cancellations, equipment and beginner classes at Healthtinity.', '关于 Healthtinity 预约、到达、取消、器材及初学者课程的常见问题解答。'),
    schema: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: t('en', 'zh-Hans'),
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    })}</script>`,
    body: `
${pageHero({ r, title: t('Frequently asked <em>questions</em>.', '常见<em>问题</em>。'), lead: t("Everything you need to know before your first class. Can't find your answer? We're a WhatsApp away.", '第一次上课前，您可能想了解这些。找不到答案？欢迎通过 WhatsApp 咨询我们。'), crumbs: [[t('FAQ', '常见问题')]] })}
<section class="section section--flush">
  <div class="container split split--faq faq-layout">
    <div class="reveal faq-help">
      <div class="aside-card aside-card--sticky">
        <h3>${t('Still have questions?', '还有疑问？')}</h3>
        <p class="muted">${t('Our team is happy to help you choose the right class or programme.', '我们的团队很乐意帮您选择合适的课程或方案。')}</p>
        <div class="actions actions--stack">
          <a class="btn btn--primary btn--block" href="${site.whatsapp}" target="_blank" rel="noopener">${icon.wa} <span class="desktop-label">${t('WhatsApp us', 'WhatsApp 咨询')}</span><span class="mobile-label">WhatsApp</span></a>
          <a class="btn btn--ghost btn--block" href="${r}contact-us/">${t('Contact form', '联系表格')}</a>
        </div>
      </div>
    </div>
    <div class="reveal faq-questions">${faqList(faqs)}</div>
  </div>
</section>
`,
  };
}

// =====================================================================
// LEGAL (English only; the Chinese site shows the English text with a note)
// =====================================================================
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function legal(doc, path, other, zhTitle, otherZh) {
  const r = '../../';
  const numbered = !doc.intro;
  const title = t(doc.title, zhTitle);
  return {
    path,
    active: '',
    title,
    description: t(`${doc.title} for Healthtinity classes, packages, memberships, website and booking application.`, `Healthtinity 课程、配套、会员、网站及预约应用程序的${zhTitle}。`),
    body: `
${pageHero({ r, title, lead: doc.effective ? t(`Effective date: ${doc.effective}`, `生效日期：${doc.effective}`) : `${site.legalName} · ${t('Reg.', '注册号')} ${site.reg}`, crumbs: [[title]] })}
<section class="section section--flush">
  <div class="container legal">
    <aside class="legal__toc">
      <div class="aside-card aside-card--sticky">
        <h3>${t('Contents', '目录')}</h3>
        <ol>${doc.sections.map(([h]) => `<li><a href="#${slugify(h)}">${esc(h)}</a></li>`).join('')}</ol>
        <a class="arrow-link" href="${r}${other[1]}">${t(other[0], otherZh)} ${icon.arrow}</a>
      </div>
    </aside>
    <div class="prose prose--legal" lang="en">
      ${isZh() ? `<p class="legal__note" lang="zh-Hans">本${zhTitle}仅提供英文版本，并以英文版本为准。如有疑问，欢迎<a href="${site.whatsapp}" target="_blank" rel="noopener">通过 WhatsApp 联系我们</a>。</p>` : ''}
      ${doc.intro ? `<p class="lead">${esc(doc.intro)}</p>` : ''}
      ${doc.sections.map(([h, ps], i) => `
      <section id="${slugify(h)}">
        <h2>${numbered ? `<span>${i + 1}.</span> ` : ''}${esc(h)}</h2>
        ${ps.map((p) => `<p>${esc(p)}</p>`).join('')}
      </section>`).join('')}
      ${numbered ? `<div class="aside-card"><p><strong>Data Protection Officer</strong><br>${site.legalName}<br>${site.address.join(', ')}<br><a href="mailto:${site.email}">${site.email}</a> · ${site.phone}</p></div>` : ''}
    </div>
  </div>
</section>`,
  };
}

// =====================================================================
// 404
// =====================================================================
function notFound() {
  return {
    path: '',
    file: '404.html',
    title: 'Page not found',
    description: 'Page not found',
    body: `
<section class="section">
  <div class="container center-block">
    <h1>Let's find your <em>flow</em> again.</h1>
    <p class="lead">The page you're looking for has moved or doesn't exist. <span lang="zh-Hans">您要找的页面已移动或不存在。</span></p>
    <div class="actions actions--center"><a class="btn btn--primary" href="./">Back to home</a><a class="btn btn--ghost" href="zh/">返回中文首页</a></div>
  </div>
</section>`,
  };
}

export function allPages() {
  return [
    home(),
    aboutPage(),
    academyPage(),
    { path: 'academy/', redirect: '../certification/', preserveLocation: true, title: t('Certification', '认证课程') },
    bookingPage(),
    ...classPages.map(classPage),
    { path: 'classes/tone-sculpt/', redirect: '../mat-pilates/', title: t('Mat Pilates &amp; Conditioning', '垫上普拉提与体能训练') },
    ...['pin-yi-chiang', 'zi-wei-ng', 'xenia-na', 'ariel-swee', 'sam-chen', 'jaclyn-lim'].map(slug => ({
      path: `team/${slug}/`, redirect: '../', title: t('Meet the team', '认识团队'),
    })),
    blogIndex(),
    ...L.posts().map(blogPost),
    teamIndex(),
    ...L.team().map(teamMember),
    packagePage(),
    membershipPage(),
    corporateWellnessPage(),
    timetable(),
    contact(),
    { path: 'location/', redirect: '../contact-us/#visit' },
    faqPage(),
    legal(terms, 'terms/terms-and-conditions/', ['Privacy Policy', 'terms/private-policy/'], '条款与细则', '隐私政策'),
    legal(privacy, 'terms/private-policy/', ['Terms & Conditions', 'terms/terms-and-conditions/'], '隐私政策', '条款与细则'),
    ...(isZh() ? [] : [notFound()]),
  ];
}
