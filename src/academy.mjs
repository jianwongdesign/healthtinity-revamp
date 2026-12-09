import { pageHero, icon, esc, contactFormActions, mobileCarouselControls } from './layout.mjs';
import { t, ar } from './i18n.mjs';
import { site } from './data.mjs';

// Source: https://ask2929.wixsite.com/my-site-3/courses and its four detail pages.
// Retrieved 21 Nov 2026. Original intakes were in 2023; fees/durations below are
// historical reference values, not a current offer. See ACADEMY.md before updates.
const courses = () => [
  {
    id: 'yoga-200', title: t('200-hour Yoga Teacher Training', '200 小时瑜伽导师培训'),
    style: t('Hatha & Vinyasa', '哈他瑜伽与流瑜伽'), fee: '3,250', duration: t('10 weeks', '10 周'), image: 'graduation-200-hour.webp',
    alt: t('Graduates holding their yoga teacher certificates in a group photo', '学员们手持瑜伽导师证书合影'),
    caption: t('200-hour yoga teacher training graduation', '200 小时瑜伽导师培训毕业合影'),
    intro: t('Build a foundation for teaching Hatha and Vinyasa yoga, with guided practice, alignment, anatomy and lesson planning.', '从哈他瑜伽与流瑜伽开始，学习体式练习、身体顺位、解剖知识与课程编排，为瑜伽教学打好基础。'),
    modules: [
      [t('Yoga philosophy', '瑜伽哲学'), t('History of yoga; the Vedas, Upanishads, Bhagavad Gita and Patanjali Sutras; Gunas, Koshas, Prana and Doshas; the four paths and eight limbs of yoga.', '瑜伽历史；吠陀、奥义书、薄伽梵歌与帕坦伽利瑜伽经；三德、五鞘、生命能量与三种体质；瑜伽四大路径与八支瑜伽。')],
      [t('Practice & alignment', '体式练习与顺位'), t('Asana and alignment workshops, meditation, pranayama, adjustments, props and modifications, and the Ashtanga primary series.', '体式与顺位练习、冥想、呼吸法、辅助调整、辅具运用、体式变化，以及阿斯汤加初级序列。')],
      [t('Anatomy & teaching theory', '解剖学与教学理论'), t('Human anatomy, biomechanics and physiology; sequencing, specialised teaching and professional development.', '人体解剖学、生物力学与生理学；课程编排、专项教学及职业发展。')],
      [t('Teaching skills', '教学技巧'), t('Vinyasa Krama, lesson planning, class structure, voice and language, and verbal and non-verbal cues.', '循序渐进的流瑜伽编排、教案设计、课堂结构、声音与语言运用，以及口头和非口头引导。')],
    ],
    assessment: t('Theory exam, practical exam and assignments.', '理论考试、实操考试及作业。'),
  },
  {
    id: 'yoga-300', title: t('300-hour Yoga Teacher Training', '300 小时瑜伽导师培训'),
    style: t('Multi-style', '多风格进阶培训'), fee: '5,400', duration: t('13 weeks', '13 周'), image: 'teacher-training-practice.webp',
    alt: t('Yoga trainees practise balances and a split together outdoors', '瑜伽学员在户外一起练习平衡体式和劈叉'),
    intro: t('For yoga instructors and experienced practitioners who want to deepen their practice and teaching. Explore multiple styles, functional anatomy, sequencing and classroom leadership.', '适合希望深化练习与教学的瑜伽导师及有经验的练习者。内容涵盖多种瑜伽风格、功能解剖学、课程编排与课堂带领技巧。'),
    modules: [
      [t('Yin yoga & restorative practice', '阴瑜伽与修复练习'), t('Yin and yang principles, more than 20 Yin asanas, modifications and class structure; meridian theory, trigger points and myofascial release.', '阴阳原理、20 多种阴瑜伽体式、体式调整与课堂编排；经络理论、触发点与筋膜放松。')],
      [t('Develop your practice', '深化个人练习'), t('Ashtanga primary and secondary series postures, Vinyasa Krama, alignment, guided meditation, Yoga Nidra and kriyas.', '阿斯汤加初级与次级序列体式、流瑜伽编排、身体顺位、冥想引导、瑜伽睡眠与净化法。')],
      [t('Anatomy, philosophy & reflection', '解剖、哲学与反思'), t('Biomechanics, body systems, the Bhagavad Gita, practice and teaching journals, introductory Ayurveda, voice and language, and professional development.', '生物力学、人体系统、薄伽梵歌、练习与教学日志、阿育吠陀入门、声音与语言运用，以及职业发展。')],
      [t('Teaching & class leadership', '教学与课堂带领'), t('Teaching ethics, verbal and non-verbal instruction, pedagogy, creative lesson planning, and the use of props, yoga wheels and heated practice spaces.', '教学伦理、口头与非口头引导、教学方法、创意教案设计，以及辅具、瑜伽轮与热瑜伽环境的运用。')],
    ],
    assessment: t('Practical and written assessments.', '实操与书面评估。'),
  },
];

export function academyPage() {
  const r = '../';
  const yoga = courses();
  const rehab = { id: 'yoga-rehab-level-1', title: t('50-Hour Yoga Rehab Therapy – Level 1', '50 小时瑜伽康复训练（一级）') };
  const learningOutcomes = [
    t('Applied anatomy and biomechanics', '应用解剖学与生物力学'),
    t('Understanding posture and movement patterns', '理解姿势与动作模式'),
    t('Fundamentals of functional movement', '功能性动作基础'),
    t('Understanding common musculoskeletal conditions', '认识常见的肌肉骨骼问题'),
    t('Movement screening and observation', '动作筛查与观察'),
    t('Yoga modifications and therapeutic applications', '瑜伽体式调整及其在康复练习中的应用'),
    t('Mobility, stability and muscular activation', '活动度、稳定性与肌肉激活'),
    t('Safe hands-on adjustments and corrections', '安全的手法辅助与动作纠正'),
    t('Designing personalised movement programmes', '设计个性化运动方案'),
    t('Practical case studies and teaching applications', '案例研习与教学应用'),
  ];
  const participants = [
    t('Certified yoga instructors looking to advance their teaching skills', '希望提升教学能力的持证瑜伽导师'),
    t('Pilates instructors and fitness professionals', '普拉提导师与健身专业人士'),
    t('Personal trainers and movement coaches', '私人教练与运动指导员'),
    t('Wellness professionals', '健康与身心保健领域的从业者'),
    t('Yoga practitioners interested in deepening their understanding of anatomy and therapeutic movement', '希望深入了解解剖学与康复运动的瑜伽练习者'),
  ];
  const trainingFeatures = [
    [t('Physio-Informed Approach', '借鉴物理治疗知识'), t('Bridging yoga with functional anatomy, biomechanics and rehabilitation principles.', '将瑜伽与功能解剖学、生物力学及康复训练原则结合。')],
    [t('Practical, Hands-On Learning', '注重实操'), t('Develop practical skills beyond textbook knowledge through guided movement exercises and case-based learning.', '通过导师带领的动作练习与案例学习，将书本知识转化为实操技能。')],
    [t('Small Group Learning', '小班学习'), t('A personalised learning environment with individual guidance and feedback.', '在小班环境中获得个性化指导与反馈。')],
    [t('Real-World Applications', '实际应用'), t('Learn how to adapt movement practices to accommodate different physical abilities, mobility restrictions and individual needs.', '学习根据不同的体能、活动限制与个人需要调整练习。')],
  ];
  const all = [...yoga, rehab];
  const photos = [
    ['workshop-demonstration.webp', t('Therapy workshop demonstration', '理疗工作坊动作示范'), t('Participants observe a seated movement demonstration on the studio floor', '学员围坐在工作室内观看动作示范')],
    ['workshop-practice.webp', t('Putting theory into practice', '将理论用于练习'), t('Participants practise in pairs around the studio during a therapy workshop', '理疗工作坊学员在工作室内分组练习')],
    ['academy-graduates.webp', t('Academy graduates', '学院毕业学员'), t('Five graduates pose together at the studio', '五位毕业学员在工作室合影')],
  ];
  const enquire = (c, label = t('Enquire about this course', '咨询此课程')) => `<a class="btn btn--primary" href="#academy-enquiry" data-course-enquiry="${esc(c.title)}">${label} ${icon.arrow}</a>`;
  const facts = c => `<dl class="academy-facts"><div><dt>${t('Previously listed fee', '原公布学费')}</dt><dd>S$${c.fee}</dd></div><div><dt>${t('Listed duration', '原公布课时安排')}</dt><dd>${c.duration}</dd></div></dl>`;
  return {
    path: 'academy/', active: 'academy', title: t('Training & Education — Healthtinity Academy', '培训与进修 — Healthtinity 学院'),
    description: t('Explore 200-hour and 300-hour yoga teacher training, the 50-hour Yoga Rehab Therapy Level 1 foundation course, and continuing education at Healthtinity.', '了解 Healthtinity 学院的 200 与 300 小时瑜伽导师培训、50 小时瑜伽康复训练一级基础课程及进修工作坊。'),
    body: `
${pageHero({ r, title: t('Training &amp; Education', '培训与进修'), lead: t('Explore yoga teacher training, movement education and rehabilitation-based coaching at Healthtinity Academy.', '在 Healthtinity 学院探索瑜伽导师培训、动作教育与康复运动指导。'), crumbs: [[t('Training & Education', '培训与进修')]], extra: `<div class="actions"><a class="btn btn--primary" href="#academy-courses-nav"><span class="desktop-label">${t('Explore the courses', '浏览课程')}</span><span class="mobile-label">${t('View courses', '浏览课程')}</span></a><a class="btn btn--ghost" href="#academy-enquiry"><span class="desktop-label">${t('Ask about the next intake', '咨询下一期开课安排')}</span><span class="mobile-label">${t('Next intake', '咨询开课')}</span></a></div>` })}
<nav class="container class-nav academy-nav" id="academy-courses-nav" aria-label="${t('Training programmes', '培训课程')}">
  <a href="#yoga-200">${yoga[0].title}</a>
  <a href="#${rehab.id}">${rehab.title}</a>
  <a href="#academy-photos">${t('Continuing Education &amp; Workshops', '持续进修与工作坊')}</a>
</nav>
<section class="section section--flush" id="teacher-training">
  <div class="container">
    <div class="section__head"><h2>${t('Yoga teacher training', '瑜伽导师培训')}</h2><p class="lead">${t('Choose a foundation in Hatha and Vinyasa, or build on your experience with multi-style training.', '从哈他与流瑜伽的基础培训开始，或通过多风格课程深化现有的练习与教学经验。')}</p><p class="academy-note">${t('Fees and durations below are from our previous course listings. Contact us to confirm current fees, course arrangements and the next intake.', '以下学费与课时安排来自以往课程资料。最新费用、课程安排及下一期开课日期，请联系我们确认。')}</p></div>
    <div class="academy-courses mobile-carousel" id="academy-yoga-cards" data-mobile-carousel tabindex="0" role="region" aria-label="${t('Yoga teacher training courses', '瑜伽导师培训课程')}">
    ${yoga.map(c => `<article class="academy-course" id="${c.id}">
      ${c.caption ? `<figure><img src="${ar(r)}assets/img/academy/${c.image}" alt="${esc(c.alt)}" width="1200" height="1200" loading="lazy"><figcaption>${esc(c.caption)}</figcaption></figure>` : `<img class="academy-course__image" src="${ar(r)}assets/img/academy/${c.image}" alt="${esc(c.alt)}" width="1120" height="700" loading="lazy">`}
      <div class="academy-course__content"><h3>${c.title}</h3><p class="academy-course__style">${c.style}</p><p class="academy-course__intro">${c.intro}</p>${facts(c)}
        <details class="academy-outline"><summary>${t('View the course outline', '查看课程大纲')}</summary><div>${c.modules.map(([title, text])=>`<h4>${title}</h4><p>${text}</p>`).join('')}<h4>${t('Assessment', '评估方式')}</h4><p>${c.assessment}</p></div></details>
        <div class="actions">${enquire(c)}</div>
      </div>
    </article>`).join('')}
    </div>
    ${mobileCarouselControls('academy-yoga-cards', yoga.length)}
    <p class="academy-trainer">${t('Yoga training in the original programme is led by Kai.', '原瑜伽培训课程由 Kai 带领。')} <a class="arrow-link" href="${r}team/kai/">${t('Meet Dr Kai', '认识 Dr Kai')} ${icon.arrow}</a></p>
  </div>
</section>
<section class="section section--sand" id="${rehab.id}" aria-labelledby="rehab-course-title">
  <div class="container about-story">
    <div>
      <p class="eyebrow">${t('Foundation · 50-Hour Professional Training Programme', '基础课程 · 50 小时专业培训')}</p>
      <h2 id="rehab-course-title">${t('Yoga Rehab Therapy – Level 1', '瑜伽康复训练（一级）')}</h2>
      <p class="lead">${t('Beyond Yoga. Understanding Movement. Restoring Function.', '超越体式，理解动作，恢复功能。')}</p>
      <h3>${t('Course Information', '课程信息')}</h3>
      <dl class="rehab-course-facts">
        <dt>${t('Programme', '课程')}</dt><dd>${t('Yoga Rehab Therapy – Level 1', '瑜伽康复训练（一级）')}</dd>
        <dt>${t('Duration', '时数')}</dt><dd>${t('50 hours', '50 小时')}</dd>
        <dt>${t('Format', '形式')}</dt><dd>${t('Theory and practical training', '理论学习与实操训练')}</dd>
        <dt>${t('Venue', '地点')}</dt><dd>${t('Healthtinity, Upper Thomson, Singapore', 'Healthtinity，新加坡 Upper Thomson')}</dd>
      </dl>
    </div>
    <div>
      <p>${t('Discover a more purposeful approach to yoga through anatomy, functional movement and rehabilitation principles.', '通过解剖学、功能性动作及康复训练原则，学习更有针对性的瑜伽练习方法。')}</p>
      <p>${t('At Healthtinity, we believe that yoga goes beyond flexibility, strength and physical postures. It is also a powerful movement practice that can support physical recovery, improve movement quality and promote long-term well-being.', '在 Healthtinity，我们相信瑜伽的意义不止于柔韧性、力量与体式。作为一种运动练习，瑜伽也能支持身体恢复、改善动作质量，并促进长期身心健康。')}</p>
      <p>${t('Drawing on our experience in physio-informed yoga rehabilitation since 2019, this course bridges traditional yoga practices with modern movement science, providing participants with practical knowledge and skills to work with individuals of varying physical abilities and movement limitations.', '本课程结合我们自 2019 年以来借鉴物理治疗知识开展瑜伽康复练习的经验，将传统瑜伽与现代运动科学相结合，帮助您根据练习者不同的能力和动作限制调整指导方式。')}</p>
      <div class="rehab-course-outline">
        <details class="academy-outline"><summary>${t('What You Will Learn', '您将学到什么')}</summary>
          <ul>${learningOutcomes.map(item => `<li>${item}</li>`).join('')}</ul>
        </details>
        <details class="academy-outline"><summary>${t('Who Is This Course For?', '这门课适合谁？')}</summary>
          <ul>${participants.map(item => `<li>${item}</li>`).join('')}</ul>
        </details>
        <details class="academy-outline"><summary>${t('Why Train With Healthtinity?', '为什么选择 Healthtinity？')}</summary>
          ${trainingFeatures.map(([heading, text]) => `<h4>${heading}</h4><p>${text}</p>`).join('')}
        </details>
      </div>
      <h3>${t('Move Beyond Conventional Teaching', '拓展传统教学方式')}</h3>
      <p>${t('Develop the knowledge, confidence and practical skills to teach movement with greater understanding, precision and purpose.', '掌握相关知识与实操技能，建立信心，以更深入的理解、更精准的指导与更清晰的目标开展运动教学。')}</p>
      <p>${t('Take the next step in your professional movement education journey.', '迈出运动教育专业进修的下一步。')}</p>
      <div class="actions">${enquire(rehab, t('Register Your Interest', '登记课程意向'))}</div>
    </div>
  </div>
</section>
<section class="section section--tight" id="academy-photos" aria-labelledby="academy-photos-title">
  <div class="container">
    <div class="section__head"><h2 id="academy-photos-title">${t('Continuing Education &amp; Workshops', '持续进修与工作坊')}</h2><p class="lead">${t('Explore our past workshops below, or enquire about upcoming sessions.', '浏览以往的工作坊照片，或咨询下一期工作坊的安排。')} <a href="#academy-enquiry">${t('Ask about workshops', '咨询工作坊')}</a></p></div>
    <div class="academy-gallery mobile-carousel" id="academy-photo-gallery" data-mobile-carousel tabindex="0" role="region" aria-labelledby="academy-photos-title">
      ${photos.map(([file, caption, alt]) => `<figure><img src="${ar(r)}assets/img/academy/${file}" alt="${esc(alt)}" width="800" height="600" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}
    </div>
    ${mobileCarouselControls('academy-photo-gallery', photos.length)}
  </div>
</section>
<section class="section" id="academy-enquiry"><div class="container contact">
  <div class="academy-enquiry__intro"><h2>${t('Let’s talk about your next step.', '一起规划您的下一步。')}</h2><p class="lead">${t('Tell us which course interests you and a little about your experience. Our team can help with suitability, intake dates, fees and application details.', '告诉我们您感兴趣的课程及练习经验。我们可以为您解答课程选择、开课日期、学费与报名流程等问题。')}</p><p>${t('Ask us about the current syllabus, teaching team, assessment and certificate requirements before enrolling.', '报名前，欢迎向我们了解最新课程大纲、导师安排、评估与证书要求。')}</p><a class="info-card" href="${site.whatsapp}" target="_blank" rel="noopener"><span class="info-card__icon info-card__icon--wa">${icon.wa}</span><div><strong>WhatsApp</strong><span>${site.phone}</span></div></a></div>
  <form class="form" data-contact-form data-wa="${site.whatsapp}" data-email="${site.email}" aria-labelledby="academy-form-title">
    <h2 id="academy-form-title">${t('Course enquiry', '课程咨询')}</h2>
    <div class="form__row"><label>${t('Name', '姓名')}<input name="name" autocomplete="name" required></label><label>${t('Email address', '电邮地址')}<input name="email" type="email" autocomplete="email" required></label></div>
    <label>${t('Mobile number (optional)', '手机号码（选填）')}<input name="mobile" type="tel" autocomplete="tel" placeholder="+65"></label>
    <label>${t('Course of interest', '感兴趣的课程')}<select name="subject" required><option value="">${t('Select a course', '请选择课程')}</option>${all.map(c=>`<option value="${esc(c.title)}">${c.title}${c.style ? ' — '+c.style : ''}</option>`).join('')}<option>${t('Continuing Education &amp; Workshops', '持续进修与工作坊')}</option><option>${t('Academy — help me choose', '学院课程 — 请帮我选择')}</option></select></label>
    <label>${t('Your experience & questions', '您的经验与问题')}<textarea name="message" rows="5" required placeholder="${t('Share your practice or teaching experience, and what you would like to know.', '请简单介绍您的练习或教学经验，以及想了解的课程信息。')}"></textarea></label>
    ${contactFormActions()}
    <p class="fineprint">${t('Your enquiry opens in WhatsApp or your email app for you to send.', '填写后，将打开 WhatsApp 或您的电邮应用，由您确认发送。')}</p>
    <p class="fineprint"><a href="${r}terms/private-policy/">${t('Privacy Policy', '隐私政策')}</a></p>
  </form>
</div></section>`,
  };
}
