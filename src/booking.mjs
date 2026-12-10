import { BOOK } from './data.mjs';
import { t } from './i18n.mjs';
import { esc, pageHero } from './layout.mjs';

// Public business ID and widget options copied from Rezerv > Settings > Embed Widget.
// No API key, payment credential or customer data belongs in this integration.
export const REZERV_BUSINESS_ID = 'a693bc84-8c0a-4266-bb42-0e796efe1cb0';
export function widgetUrl(view, groupsOnly = false, appointmentsOnly = false) {
  if (!['timetable', 'packages', 'memberships'].includes(view)) throw new Error('Unknown booking view');
  const params = new URLSearchParams({
    businessId: REZERV_BUSINESS_ID, businessUrl: BOOK,
    fontFamily: 'Inter', gaEnabled: 'false', gaId: '', hideBranding: 'false',
    layout: 'list', openInNewTab: 'true', outlinedButtonColor: '#00708F',
    primaryBackground: '#FFFFFF', secondaryBackground: '#EAF6FA',
    solidButtonBackground: '#007EA1', solidButtonText: '#FFFFFF', textColor: '#0F2B46',
    subCategory: 'Show all', showRatings: 'false', showPrice: 'true',
    scheduleViewType: 'list', scheduleViewTypeOrder: JSON.stringify(['list', 'grid']),
    scheduleViewTypeVisibility: JSON.stringify({ list: true, grid: true }),
  });
  if (view === 'timetable') {
    params.set('noClassDisplay', '4');
    params.set('showSlotsLeft', 'false');
    params.set('showSwitcherTabs', String(!groupsOnly && !appointmentsOnly));
    params.set('scheduleTabs', JSON.stringify([
      { id: 'classes', label: 'Classes', source: 'classes', visible: !appointmentsOnly },
      { id: 'appointments', label: 'Appointments', source: 'appointments', visible: !groupsOnly },
    ]));
  }
  return `https://widgets.rezerv.co/${view}?${params}`;
}

// Class times and trainer assignments are read together from the public Rezerv feed.
function scheduleList(trainerId = '') {
  return `<div class="live-list" data-live-list data-domain="${esc(BOOK)}" data-trainer="${esc(trainerId)}">
    <div class="live-list__controls" data-schedule-controls hidden></div>
    <p class="live-list__message" data-schedule-status role="status"></p>
    <div data-schedule-rows></div>
    <a class="booking__fallback" data-rezerv-direct href="${esc(BOOK + '/timetable')}" target="_blank" rel="noopener">${t('Full timetable on Rezerv', '在 Rezerv 查看完整课表')} ↗</a>
  </div>`;
}

export function groupSchedule(pageHeading = false) {
  const tag = pageHeading ? 'h1' : 'h2';
  return `<section id="live-booking" class="group-schedule" data-rezerv-booking data-fixed-schedule>
    <div class="container">
      <${tag} id="booking-title" tabindex="-1">${t('Group Classes', '团体课程')}</${tag}>
      <p>${t('Choose a class to book. All times are Singapore time.', '选择场次即可预约。以下均为新加坡时间。')}</p>
      ${scheduleList()}
    </div>
  </section>`;
}

export function trainerSchedule(m) {
  return `<section id="trainer-schedule" class="group-schedule">
    <div class="container">
      <h2>${esc(t(`Classes with ${m.name}`, `${m.name} 的团体课`))}</h2>
      <p>${t('Upcoming sessions in the next seven days, in Singapore time.', '未来七天的场次，均为新加坡时间。')}</p>
      ${scheduleList(m.rezervTrainerId)}
    </div>
  </section>`;
}

export function bookingWidget(initial = 'timetable', dialog = false, showTabs = false) {
  const views = [
    ['timetable', t('Live class schedule', '实时团体课表'), '/timetable'],
    ...(showTabs ? [['appointments', t('Appointments', '私人预约'), '/timetable']] : []),
    ['packages', t('Class packages', '课程配套'), '/package'],
    ['memberships', t('Memberships', '会员方案'), '/membership'],
  ].filter(([view]) => dialog || showTabs || view === initial);
  const [, heading, path] = views.find(([view]) => view === initial);
  const config = views.map(([view, label, path]) => ({
    view, label, path, widget: Buffer.from(view === 'appointments' ? widgetUrl('timetable', false, true) : widgetUrl(view, view === 'timetable' && !showTabs)).toString('base64'),
  }));
  const content = `<div class="booking" data-rezerv-booking data-initial-view="${initial}" data-views="${esc(JSON.stringify(config))}">
    <div class="booking__heading">
      <h2 id="booking-title" tabindex="-1">${heading}</h2>
${dialog ? `<form method="dialog"><button class="booking__close" aria-label="${t('Close booking', '关闭预约')}">×</button></form>` : ''}
    </div>
    <p class="booking__instruction">${t('Choose a session or plan below, then sign in if prompted.', '请选择下方场次或方案，并按提示登录。')}</p>
${showTabs ? `    <div class="booking__tabs" role="tablist" aria-label="${t('Booking options', '预约选项')}" hidden>
      ${views.map(([view, text]) => `<button type="button" role="tab" id="booking-tab-${view}" aria-controls="booking-panel" aria-selected="${view === initial}" tabindex="${view === initial ? 0 : -1}" data-booking-view="${view}">${text}</button>`).join('')}
    </div>` : ''}
    <div id="booking-panel" role="${showTabs ? 'tabpanel' : 'region'}" aria-labelledby="${showTabs ? 'booking-tab-' + initial : 'booking-title'}" tabindex="0" hidden>${showTabs ? `
      <div data-live-panel hidden>${scheduleList()}</div>` : ''}
      <p class="booking__status" role="status" data-booking-status></p>
      <iframe class="booking__frame" loading="lazy" data-booking-frame title="${heading}" referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div>
    <a class="booking__fallback" href="${esc(BOOK + path)}" data-rezerv-direct data-rezerv-fallback target="_blank" rel="noopener">${t('Open directly in Rezerv', '在 Rezerv 中打开')} ↗</a>
${showTabs ? `    <noscript><div class="actions">${views.map(([, text, path]) => `<a data-rezerv-direct href="${esc(BOOK + path)}">${text}</a>`).join('')}</div></noscript>` : ''}
  </div>`;
  return dialog
    ? `<dialog class="booking-dialog" aria-labelledby="booking-title">${content}</dialog>`
    : `<section id="live-booking" class="section section--flush"><div class="container">${content}</div></section>`;
}

export function bookingPage() {
  return {
    path: 'book/', title: t('Book & buy', '预约与购买'), active: 'book',
    description: t('Book a class or buy a package or membership at Healthtinity.', '预约 Healthtinity 的课程，或购买课程配套及会员方案。'),
    body: `${pageHero({ r: '../', title: t('Book &amp; buy', '预约与购买'), lead: t('Choose your class, package or membership below.', '请选择下方课程、配套或会员方案。'), crumbs: [[t('Book & buy', '预约与购买')]] })}${bookingWidget('timetable', false, true)}`,
  };
}
