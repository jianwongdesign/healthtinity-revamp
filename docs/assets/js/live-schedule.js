// The public widget supplies Singapore wall-clock times and the actual trainers for each session.
(() => {
  const root = document.querySelector('[data-live-list]');
  if (!root) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (en, cn) => zh ? cn : en;
  const locale = zh ? 'zh-SG' : 'en-SG';
  const trainer = root.dataset.trainer;
  const domain = root.dataset.domain;
  const controls = root.querySelector('[data-schedule-controls]');
  const rows = root.querySelector('[data-schedule-rows]');
  const status = root.querySelector('[data-schedule-status]');
  const studioDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit' });
  const today = () => studioDate.format(new Date());
  const shift = (date, days) => new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);
  const formatDate = (date, options) => new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'));
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const dayStrip = make('div', '', 'live-list__days');
  const datePicker = make('input');
  datePicker.type = 'date';
  const instructor = make('select');
  const category = make('select');
  const params = new URLSearchParams(location.search);
  const requestedDate = params.get('classDate') || '';
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(requestedDate) && Number.isFinite(Date.parse(requestedDate)) && shift(requestedDate, 0) === requestedDate;
  let date = !trainer && validDate && requestedDate >= today() ? requestedDate : today();
  let selectedInstructor = params.get('instructor') || '';
  let selectedCategory = params.get('classType') || '';
  const lastGood = new Map();
  const staleMessage = t('Showing the last available timetable. Check availability on Rezerv before booking.', '当前显示上次载入的课表。预约前请在 Rezerv 确认余位。');
  const unavailable = t('The live timetable could not refresh. Check the full timetable on Rezerv.', '实时课表暂时无法更新，请前往 Rezerv 查看完整课表。');
  let days = [];
  let controller;
  let lastRender;
  let failures = 0;
  const actionLabel = t('Book', '预约');
  const filters = make('div', '', 'live-list__filters');
  for (const [field, label] of [[datePicker, t('Date', '日期')], [instructor, t('Instructor', '导师')], [category, t('Class type', '课程类别')]]) {
    const wrapper = make('label', label);
    wrapper.append(field);
    filters.append(wrapper);
  }
  if (!trainer) {
    controls.append(filters, dayStrip);
    controls.hidden = false;
  }

  function updateSelectionLinks() {
    if (trainer) return;
    const values = { classDate: date === today() ? '' : date, instructor: selectedInstructor, classType: selectedCategory };
    function withSelection(href) {
      const url = new URL(href, location.href);
      for (const [key, value] of Object.entries(values)) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      return url.href;
    }
    const next = withSelection(location.href);
    if (next !== location.href) history.replaceState(history.state, '', next);
    for (const link of document.querySelectorAll('.lang a[hreflang]')) {
      link.href = withSelection(link.href);
    }
  }

  function selectDate(value) {
    date = value >= today() ? value : today();
    selectedInstructor = selectedCategory = '';
    instructor.value = category.value = '';
    updateSelectionLinks();
    refresh(true);
  }
  datePicker.addEventListener('change', () => selectDate(datePicker.value));
  function updateDateControls() {
    datePicker.min = today();
    datePicker.value = date;
    const start = date > shift(today(), 6) ? date : today();
    dayStrip.replaceChildren();
    for (let i = 0; i < 7; i++) {
      const value = shift(start, i);
      const button = make('button');
      button.type = 'button';
      button.setAttribute('aria-label', formatDate(value, { dateStyle: 'full' }));
      button.setAttribute('aria-pressed', String(value === date));
      button.append(make('span', value === today() ? t('Today', '今天') : formatDate(value, { weekday: 'short' })), make('strong', String(Number(value.slice(-2)))));
      button.addEventListener('click', () => {
        selectDate(value);
        dayStrip.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
      });
      dayStrip.append(button);
    }
  }
  function options(select, entries, all, selected) {
    const previous = select.value;
    const previousName = select.selectedOptions[0]?.text;
    select.replaceChildren(new Option(all, ''));
    for (const [key, name] of [...new Map(entries)].sort((a, b) => a[1].localeCompare(b[1]))) select.add(new Option(name, key));
    if (selected && previous === selected && ![...select.options].some(o => o.value === previous)) select.add(new Option(previousName, previous));
    select.value = [...select.options].some(o => o.value === selected) ? selected : '';
  }

  async function loadDay(day, signal) {
    const url = new URL('https://widget-api.rezerv.co/v1/public/widget/timetable');
    url.search = new URLSearchParams({ BusinessDomain: domain, selectedDate: day, Type: 'Classes' });
    const response = await fetch(url, { signal, cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error('Schedule unavailable');
    const payload = (await response.json()).data;
    if (!Array.isArray(payload?.data) || payload.hasNextPage) throw new Error('Incomplete schedule');
    const sessions = payload.data.filter(s => !s.isCancelled && !s.isPrivate && s.isPublished !== false && s.scheduleClassId && s.className && /^\d\d:\d\d/.test(s.startTime))
      .map(s => ({
        id: s.scheduleClassId, name: s.className, time: s.startTime.slice(0, 5), duration: s.duration, description: s.description,
        started: Date.parse(day + 'T' + s.startTime.slice(0, 5) + ':00+08:00') <= Date.now(),
        teachers: (s.trainers || []).filter(p => p.trainerId && p.trainerName).map(p => ({ id: p.trainerId, name: p.trainerName })),
        category: s.categoryName, room: s.facilityName || s.location, available: s.availableSlot,
        showSlots: s.isShowSlotsLeftDisplay && (s.isAlwasyShowSlotsLeft || s.availableSlot <= s.maxSlotsLeftToShow),
        waitlist: s.isWaitListAvailable && s.availableWaitListSlot > 0, bookable: s.ableToBook === true,
        late: s.isLateJoin === true, reason: s.reason,
      })).filter(s => !trainer || s.teachers.some(person => person.id === trainer))
      .sort((a, b) => a.time.localeCompare(b.time));
    return { day, sessions: trainer ? sessions.filter(s => !s.started || s.late) : sessions };
  }

  function row(s, day, stale) {
    const item = make('li', '', 'live-list__row');
    const clock = make('time', formatDateTime(s.time), 'live-list__time');
    clock.dateTime = day + 'T' + s.time + ':00+08:00';
    const info = make('div', '', 'live-list__info');
    const name = make('strong', s.name);
    const teacher = s.teachers.map(p => p.name).join(' · ') || t('Instructor to be confirmed', '导师待定');
    const [hours, minutes] = String(s.duration || '').split(':').map(Number);
    const length = hours * 60 + minutes;
    if (s.description) {
      const details = make('details');
      const summary = make('summary');
      summary.append(name);
      const text = make('template');
      text.innerHTML = s.description;
      for (const tag of text.content.querySelectorAll('br,p,li,div')) tag.append('\n');
      details.append(summary, make('p', text.content.textContent.trim()));
      info.append(details);
    } else info.append(name);
    info.append(make('span', [teacher, length > 0 && (length + t(' min', ' 分钟')), s.room].filter(Boolean).join(' · ')));
    const action = make('div', '', 'live-list__action');
    if (stale) {
      action.append(make('small', t('Check Rezerv', '请查看 Rezerv')));
    } else if (s.bookable && (!s.started || s.late) && (s.available > 0 || s.waitlist)) {
      const waiting = s.available === 0;
      const link = make('a', waiting ? t('Join waitlist', '加入候补') : actionLabel, 'btn btn--primary btn--sm');
      const target = new URL('/booking', domain);
      target.search = new URLSearchParams({ status: 'booking', scheduleId: s.id, selectedDate: day });
      const query = new URLSearchParams(location.search);
      for (const key of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content']) if (query.has(key)) target.searchParams.set(key, query.get(key).slice(0, 500));
      link.href = target.href;
      link.setAttribute('aria-label', [link.textContent, s.name, day, s.time].join(' · '));
      if (!waiting && s.showSlots) action.append(make('small', t(s.available + ' left', '余 ' + s.available + ' 位')));
      action.append(link);
    } else {
      const label = s.started ? t('Closed', '已截止') : !s.bookable ? t('Booking unavailable', '暂不可预约') : t('Full', '已满');
      action.append(make('small', label));
      if (!s.started && s.reason) action.title = s.reason;
    }
    item.append(clock, info, action);
    return item;
  }
  function formatDateTime(time) {
    const [h, m] = time.split(':');
    return zh ? time : (Number(h) % 12 || 12) + ':' + m + (Number(h) < 12 ? ' am' : ' pm');
  }
  function render() {
    const content = document.createDocumentFragment();
    let count = 0;
    for (const { day, sessions, stale } of days) {
      const shown = sessions.filter(s => (!instructor.value || s.teachers.some(p => p.id === instructor.value)) && (!category.value || s.category === category.value));
      if (!shown.length) continue;
      content.append(make('h3', formatDate(day, { weekday: 'long', month: 'short', day: 'numeric' })));
      const list = make('ul');
      for (const s of shown) list.append(row(s, day, stale));
      content.append(list);
      count += shown.length;
    }
    rows.replaceChildren(content);
    if (failures) status.textContent = days.some(x => x.stale) ? staleMessage : unavailable;
    else if (!count) status.textContent = trainer ? t('No group classes listed for this instructor in the next seven days.', '这位导师在未来七天暂无团体课。') : t('No classes match this selection. Try another date or instructor.', '没有符合条件的课程，请选择其他日期或导师。');
    else status.textContent = '';
  }
  for (const select of [instructor, category]) select.addEventListener('change', () => {
    selectedInstructor = instructor.value;
    selectedCategory = category.value;
    updateSelectionLinks();
    if (days.length) render();
  });
  async function refresh(reset = false) {
    if (controller) controller.abort();
    const request = new AbortController();
    controller = request;
    if (date < today()) { date = today(); selectedInstructor = selectedCategory = ''; reset = true; }
    if (!trainer && (reset || datePicker.min !== today())) updateDateControls();
    if (reset) {
      days = [];
      lastRender = null;
      if (rows.dataset.day !== date || selectedInstructor || selectedCategory) rows.replaceChildren();
      updateSelectionLinks();
      status.textContent = rows.childElementCount ? (rows.dataset.stale ? staleMessage : '') : t('Loading classes…', '正在载入课表…');
      instructor.disabled = category.disabled = true;
    }
    const timeout = setTimeout(() => request.abort(), 12000);
    const dates = trainer ? Array.from({ length: 7 }, (_, i) => shift(today(), i)) : [date];
    const results = await Promise.allSettled(dates.map(day => loadDay(day, request.signal)));
    clearTimeout(timeout);
    if (controller !== request) return;
    days = [];
    failures = 0;
    for (const [index, result] of results.entries()) {
      const day = dates[index];
      if (result.status === 'fulfilled') {
        lastGood.set(day, result.value);
        days.push(result.value);
      } else {
        failures++;
        if (lastGood.has(day)) days.push({ ...lastGood.get(day), stale: true });
      }
    }
    // Keep only days in the current view. An unavailable new date must never show another day's rows.
    for (const day of lastGood.keys()) if (!dates.includes(day)) lastGood.delete(day);
    if (failures && !days.length) {
      lastRender = null;
      const hasSnapshot = rows.dataset.day === date && rows.childElementCount > 0;
      if (hasSnapshot) {
        for (const action of rows.querySelectorAll('.live-list__action')) action.replaceChildren();
      } else rows.replaceChildren();
      status.textContent = hasSnapshot ? staleMessage : unavailable;
      return;
    }
    const state = JSON.stringify([days, failures]);
    if (state === lastRender) return;
    lastRender = state;
    if (!trainer) {
      const sessions = days[0]?.sessions || [];
      options(instructor, sessions.flatMap(s => s.teachers.map(p => [p.id, p.name])), t('All instructors', '全部导师'), selectedInstructor);
      options(category, sessions.filter(s => s.category).map(s => [s.category, s.category]), t('All class types', '全部类别'), selectedCategory);
      selectedInstructor = instructor.value;
      selectedCategory = category.value;
      instructor.disabled = category.disabled = false;
      rows.dataset.day = date;
      if (failures) rows.dataset.stale = 'true';
      else delete rows.dataset.stale;
      updateSelectionLinks();
    }
    render();
  }
  refresh(true);
  setInterval(() => { if (!document.hidden) refresh(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
})();
