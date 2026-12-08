/* Official Rezerv widgets: live catalogue here; login and checkout on Rezerv. */
(() => {
  const root = document.querySelector('[data-rezerv-booking]');
  if (!root) return;
  const dialog = root.closest('dialog');
  const bookingPage = document.body.hasAttribute('data-booking-active');
  const tabs = [...root.querySelectorAll('[data-booking-view]')];
  const panel = root.querySelector('#booking-panel');
  const frame = root.querySelector('[data-booking-frame]');
  const status = root.querySelector('[data-booking-status]');
  const fallback = root.querySelector('[data-rezerv-fallback]');
  const zh = document.documentElement.lang.startsWith('zh');
  const widgetOrigin = 'https://widgets.rezerv.co';
  const paths = { timetable: '/timetable', packages: '/package', memberships: '/membership' };
  const utmKeys = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_term', 'utm_content'];
  const query = new URLSearchParams(location.search);
  const utms = Object.fromEntries(utmKeys.filter(key => query.has(key)).map(key => [key, query.get(key).slice(0, 500)]));
  let timers = [];
  const sendUtms = () => {
    if (Object.keys(utms).length) frame.contentWindow?.postMessage({ type: 'UTM_PARAMS', utms }, widgetOrigin);
  };
  window.addEventListener('message', event => {
    if (event.origin === widgetOrigin && event.source === frame.contentWindow && event.data?.type === 'REQUEST_UTM_PARAMS') sendUtms();
  });
  frame.addEventListener('load', () => {
    // A cross-origin load does not prove the catalogue loaded successfully.
    // Keep the visible recovery link and do not announce a false success.
    if (status) status.textContent = '';
    timers.forEach(clearTimeout);
    sendUtms();
    timers = [setTimeout(sendUtms, 500), setTimeout(sendUtms, 1500)];
  });
  if (root.hasAttribute('data-fixed-schedule')) {
    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-open-booking="timetable"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      link.closest('.promo-dialog')?.close();
      if (document.querySelector('[data-menu].is-open')) document.querySelector('[data-menu-toggle]').click();
      root.scrollIntoView({ behavior: 'instant' });
      root.querySelector('#booking-title').focus({ preventScroll: true });
    });
    return;
  }
  frame.addEventListener('error', () => {
    status.textContent = zh ? '暂时无法加载，请在 Rezerv 中打开。' : 'Unable to load. Open directly in Rezerv.';
  });
  function select(view, updateHistory = false) {
    const tab = tabs.find(item => item.dataset.bookingView === view) || tabs.find(item => item.dataset.bookingView === root.dataset.initialView);
    view = tab.dataset.bookingView;
    const url = new URL(atob(tab.dataset.widget));
    if (url.origin !== widgetOrigin || url.pathname !== '/' + view) return;
    if (frame.getAttribute('src') === url.href) return;
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    root.querySelector('h2').textContent = tab.textContent;
    frame.title = `Healthtinity — ${tab.textContent}`;
    fallback.href = new URL(paths[view], url.searchParams.get('businessUrl')).href;
    status.textContent = zh ? '正在加载实时预约信息…' : 'Loading live booking options…';
    timers.forEach(clearTimeout);
    timers = [setTimeout(() => {
      status.textContent = zh ? '加载时间较长？请在 Rezerv 中打开。' : 'Taking a while? Open directly in Rezerv.';
    }, 12000)];
    frame.src = url.href;
    if (!bookingPage) return;
    if (updateHistory) {
      const next = new URL(location.href);
      next.searchParams.set('view', view);
      history.pushState({ view }, '', next);
    }
    // Keep the chosen view when switching between the English and Chinese page.
    document.querySelectorAll('.lang a').forEach(link => {
      const next = new URL(link.href);
      next.searchParams.set('view', view);
      link.href = next.href;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab.dataset.bookingView, true));
    tab.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length
        : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length
        : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
      if (next === null) return;
      event.preventDefault(); tabs[next].focus(); select(tabs[next].dataset.bookingView, true);
    });
  });
  if (bookingPage) window.addEventListener('popstate', () => select(new URLSearchParams(location.search).get('view')));
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[data-open-booking]');
    if (!link || (dialog && !dialog.showModal)) return;
    event.preventDefault();
    link.closest('.promo-dialog')?.close();
    const menu = document.querySelector('[data-menu].is-open');
    if (menu) document.querySelector('[data-menu-toggle]').click();
    if (dialog && !dialog.open) dialog.showModal();
    select(link.dataset.openBooking, true);
    if (!dialog) {
      root.scrollIntoView({ behavior: 'instant', block: 'start' });
      root.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
    }
  });
  root.querySelector('[role="tablist"]').hidden = false;
  panel.hidden = false;
  if (!dialog) select(bookingPage ? query.get('view') : root.dataset.initialView);
})();
