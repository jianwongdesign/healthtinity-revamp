import { readFileSync } from 'node:fs';
import { t, isZh, ar } from './i18n.mjs';
import { esc, icon, photoUrl, classMenuLinks } from './layout.mjs';
import { wa } from './data.mjs';

export const classPages = JSON.parse(readFileSync(new URL('../wordpress/healthtinity-classes/defaults.json', import.meta.url), 'utf8'));
export const classesApi = process.env.CLASSES_API ?? (process.env.STAGING === '1'
  ? '/index.php?rest_route=/healthtinity/v1/classes/'
  : 'https://welcome-lightsteelblue-mosquito-41.hostingersite.com/index.php?rest_route=/healthtinity/v1/classes/');
export const classLabel = c => isZh() ? c.title_zh : c.title;

export function classPage(c) {
  const r = '../../';
  const title = classLabel(c);
  const searchTitles = {
    yoga: t('Yoga Classes in Upper Thomson', '汤申路上段瑜伽团体课程'),
    'mat-pilates': t('Mat Pilates & Conditioning Classes in Upper Thomson', '汤申路上段垫上普拉提与体能训练'),
    'therapy-stretch': t('Stretch & Mobility Classes in Upper Thomson', '汤申路上段伸展与关节灵活度课程'),
    'private-1-to-1': t('Private Yoga & Pilates Coaching in Upper Thomson', '汤申路上段一对一私人瑜伽与普拉提'),
  };
  const intro = isZh() ? c.intro_zh : c.intro;
  const enquiry = wa(t(`Hi Healthtinity! I'd like to find out more about ${c.title}.`, `您好 Healthtinity！我想了解${c.title_zh}。`));
  const schedule = r + 'timetable/';
  return {
    path: `classes/${c.slug}/`, title: searchTitles[c.slug] || title, description: intro, active: 'classes',
    body: `
<article data-class-page data-classes-api="${esc(classesApi + c.slug)}">
  <section class="class-hero container">
    <div class="class-hero__copy">
      <div class="crumbs"><a href="${r}">${t('Home', '首页')}</a><span>/</span><a href="${r}#classes">${t('Classes', '课程')}</a><span>/</span><span>${esc(title)}</span></div>
      <h1>${esc(title)}</h1>
      <p class="lead" data-class-intro>${esc(intro)}</p>
      <div class="actions">
        <a class="btn btn--sun" href="${c.category === 'private' ? enquiry : schedule}"><span class="desktop-label">${t(c.category === 'private' ? 'Ask about Private 1:1' : 'Book a class', c.category === 'private' ? '咨询私人一对一' : '预约课程')}</span><span class="mobile-label">${t(c.category === 'private' ? 'Enquire about Private 1:1' : 'Book a class', c.category === 'private' ? '咨询私人一对一' : '预约课程')}</span>${icon.arrow}</a>
        ${c.category === 'private' ? '' : `<a class="btn btn--outline-light" href="${enquiry}">${t('Help me choose', '帮我选择课程')}</a>`}
      </div>
    </div>
    <img class="class-hero__image" data-class-image src="${ar(r)}${photoUrl(c.image)}" alt="${esc(title)}" width="1200" height="900">
  </section>
  <nav class="class-nav container" aria-label="${t('Explore classes', '浏览课程')}">
    ${classMenuLinks(r, `classes/${c.slug}/`)}
  </nav>
  <section class="section class-directory">
    <div class="container class-details${c.category === 'private' ? ' coaching-goals' : ''}">
      <div class="class-details__intro">
${c.category === 'private' ? `
        <span class="eyebrow">${t('1:1 Personal Coaching', '一对一个人指导')}</span>
        <h2 data-directory-heading>${t('Personalised movement. Meaningful progress.', '量身定制的运动，看得见的进步。')}</h2>
        <p data-directory-copy>${t('Our 1:1 Personal Coaching integrates Yoga, Pilates, functional movement and movement-based rehabilitation techniques to address your individual needs and goals.', '我们的一对一个人指导融合瑜伽、普拉提、功能性动作与运动康复技巧，针对您的个人需求与目标制定练习。')}</p>
        <p data-directory-copy>${t('Whether you are looking to build strength, improve flexibility, enhance mobility, work on postural imbalances or regain confidence in movement, every session is thoughtfully tailored to your abilities and progress.', '无论您希望增强力量、改善柔韧性、提升关节活动度、调整姿势失衡，还是重拾运动信心，每一堂课都会根据您的能力和进度细心安排。')}</p>
        <p data-directory-copy>${t('Move with purpose, build confidence and develop a stronger, more resilient body.', '有目标地练习，逐步建立信心，让身体更强健、更有韧性。')}</p>
        <a class="arrow-link" href="${enquiry}">${t('Talk to our team', '咨询我们的团队')} ${icon.arrow}</a>` : `
        <div class="class-directory__desktop">
        <h2 data-directory-heading>${t('Find your kind of movement.', '找到适合您的练习。')}</h2>
        <p class="lead" data-directory-copy>${t('Explore the different class types below. Not sure where to start? Ask our team for guidance.', '了解以下不同类型的课程。不知道从哪里开始？欢迎向我们的团队咨询。')}</p>
        <a class="arrow-link" href="${enquiry}">${t('Talk to our team', '咨询我们的团队')} ${icon.arrow}</a>
        </div>
        <div class="class-directory__mobile">
        <h2 data-directory-heading>${t('Find your class.', '找到适合您的课程。')}</h2>
        <p class="lead" data-directory-copy>${t('Choose a type to explore. Our team can help you find the right fit.', '选择课程类型，了解更多。我们也可以协助您选择。')}</p>
        </div>`}
        <div data-class-expect-section hidden><h3>${t('What to expect', '课程体验')}</h3><p data-class-expect></p></div>
      </div>
      <div class="class-types" data-class-types data-class-enquiry="${esc(enquiry)}">
        <!--class-entries-->${c.types.map(type => `<details class="class-type"><summary>${esc(isZh() ? type.name_zh || type.name : type.name)}</summary><div class="class-type__body"><p>${esc((isZh() ? type.description_zh || type.description : type.description) || t('Contact our team for details about this class and help choosing a session.', '欢迎联系我们，了解课程详情并选择合适的课程。'))}</p></div></details>`).join('')}<!--/class-entries-->
      </div>
    </div>
  </section>
</article>`,
  };
}
