// Shared by the static build and the browser when it refreshes the WordPress feed.
const html = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function classRatings(type, zh) {
  let metrics = '';
  for (const [key, label] of [['intensity', zh ? '运动强度' : 'Intensity'], ['sweat', zh ? '排汗程度' : 'Sweat']]) {
    const score = Number(type[key]);
    if (!Number.isInteger(score) || score < 1 || score > (key === 'sweat' ? 6 : 5)) continue;
    const marks = '<i class="filled"></i>'.repeat(score) + '<i></i>'.repeat(Math.max(0, 5 - score));
    metrics += `<span class="class-metric class-metric--${key}"><span>${label}</span> <b>${score}/5</b><span class="class-marks" aria-hidden="true">${marks}</span></span>`;
  }
  return metrics ? `<span class="class-ratings">${metrics}</span>` : '';
}

export function classEntry(type, zh) {
  const metadata = [[zh ? '程度' : 'Level', type.level], [zh ? '时长' : 'Duration', type.duration]]
    .filter(([, value]) => value).map(([label, value]) => `<div><dt>${label}</dt><dd>${html(value)}</dd></div>`).join('');
  const description = type.description || (zh ? '欢迎联系我们，了解课程详情并选择合适的课程。' : 'Contact our team for details about this class and help choosing a session.');
  const paragraphs = description.split(/\n\s*\n/).map(text => `<p>${html(text)}</p>`).join('');
  const points = (type.notice || '').split(/\r?\n/).filter(Boolean).map(line => `<li>${html(line)}</li>`).join('');
  const notice = points ? `<aside class="class-notice"><strong>${zh ? '重要须知' : 'Important notice'}</strong><ul>${points}</ul></aside>` : '';
  return `<details class="class-type"><summary><span class="class-type__name">${html(type.name)}</span>${classRatings(type, zh)}</summary><div class="class-type__body">${metadata ? `<dl class="class-type__meta">${metadata}</dl>` : ''}${paragraphs}${notice}</div></details>`;
}

/* Class content is edited in WordPress; built copy remains available offline. */
function enhanceClasses() {
  const zh = document.documentElement.lang.startsWith('zh');
  async function loadService(element) {
    const endpoint = new URL(element.dataset.classesApi, location.origin);
    endpoint.searchParams.set('lang', zh ? 'zh' : 'en');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(endpoint, { signal: controller.signal, cache: 'no-store' });
      if (!response.ok) throw new Error('Class content unavailable');
      const data = await response.json();
      if (typeof data.intro !== 'string' || !Array.isArray(data.types)) throw new Error('Invalid class content');
      const intro = element.querySelector('[data-class-intro]');
      intro.textContent = data.intro;
      intro.hidden = !data.intro;
      if (data.image?.src) {
        const url = new URL(data.image.src, endpoint.origin);
        if (url.protocol === 'https:') {
          const image = element.querySelector('[data-class-image]');
          image.src = url.href;
          image.alt = data.image.alt || '';
        }
      }
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }
  for (const card of document.querySelectorAll('[data-class-card]')) {
    loadService(card).catch(() => { /* Keep the built photo and introduction. */ });
  }
  const page = document.querySelector('[data-class-page]');
  if (!page?.dataset.classesApi) return;
  const make = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const list = page.querySelector('[data-class-types]');
  const group = Boolean(list.closest('.class-details--group'));
  let types = [];
  let selected = 0;
  const picker = make('select');
  picker.id = 'class-type-picker';
  picker.setAttribute('aria-controls', 'class-type-panel');
  const label = make('label', zh ? '选择课程类型' : 'Choose a class type');
  label.htmlFor = picker.id;
  const heading = make('div', '', 'class-browser__heading');
  const total = make('span', '', 'class-browser__total');
  heading.append(label, total);
  const chooser = make('div', '', 'class-browser__chooser');
  chooser.append(heading, picker);
  const panel = make('div', '', 'class-browser__panel');
  panel.id = 'class-type-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', 'class-type-title');

  const title = make('h3'); title.id = 'class-type-title';
  title.setAttribute('aria-live', 'polite');
  const content = make('div', '', 'class-browser__content');
  panel.append(title, content);
  const enquiry = make('a', zh ? '咨询这项课程' : 'Ask about this class', 'btn btn--primary');
  const actions = make('div', '', 'class-browser__actions');
  actions.append(enquiry);
  const navigation = make('div', '', 'class-browser__navigation');
  const previous = make('button', zh ? '← 上一个' : '← Previous');
  const next = make('button', zh ? '下一个 →' : 'Next →');
  const position = make('span');
  previous.type = next.type = 'button';
  previous.setAttribute('aria-controls', panel.id);
  next.setAttribute('aria-controls', panel.id);
  navigation.append(previous, position, next);
  const empty = make('p', zh ? '欢迎联系我们，了解课程选项。' : 'Contact our team to explore the class options.');

  // The compact comparison list and the native picker share one selection.
  const pageSize = 5;
  const index = make('div', '', 'class-index');
  const columns = make('div', '', 'class-index__columns');
  columns.append(make('span', zh ? '课程' : 'Class'), make('span', zh ? '强度' : 'Intensity'), make('span', zh ? '排汗' : 'Sweat'));
  const choices = make('div', '', 'class-index__choices');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', zh ? '选择课程' : 'Choose a class');
  choices.id = 'class-choices';
  const pager = make('div', '', 'class-index__pager');
  const range = make('span');
  const back = make('button', '←');
  const forward = make('button', '→');
  for (const [button, caption] of [[back, zh ? '上一组课程' : 'Previous classes'], [forward, zh ? '下一组课程' : 'More classes']]) {
    button.type = 'button';
    button.setAttribute('aria-label', caption);
    button.setAttribute('aria-controls', choices.id);
    button.title = caption;
  }
  pager.append(range, back, forward);
  index.append(columns, choices, pager);
  const buildIndex = () => {
    choices.replaceChildren(...types.map((type, i) => {
      const name = type.querySelector('.class-type__name').textContent;
      const button = make('button', '', 'class-index__choice');
      button.type = 'button';
      button.setAttribute('aria-controls', panel.id);
      button.append(make('span', name));
      const spoken = [name];
      for (const [key, caption] of [['intensity', zh ? '运动强度' : 'Intensity'], ['sweat', zh ? '排汗程度' : 'Sweat']]) {
        const score = type.querySelector(`.class-metric--${key} b`)?.textContent;
        spoken.push(caption + ' ' + (score || (zh ? '暂无评分' : 'unrated')));
        const cell = make('span', score || '—', 'class-index__' + key);
        if (!score) cell.classList.add('unrated');
        button.append(cell);
      }
      button.setAttribute('aria-label', spoken.join(', '));
      button.addEventListener('click', () => { selected = i; show(); });
      return button;
    }));
  };
  const updateIndex = () => {
    const start = Math.floor(selected / pageSize) * pageSize;
    const end = Math.min(start + pageSize, types.length);
    [...choices.children].forEach((button, i) => {
      button.hidden = i < start || i >= end;
      button.setAttribute('aria-pressed', String(i === selected));
    });
    range.textContent = zh ? `第 ${start + 1}–${end} 项，共 ${types.length} 项` : `${start + 1}–${end} of ${types.length} classes`;
    back.disabled = start === 0;
    forward.disabled = end === types.length;
  };
  const turnPage = direction => {
    selected = (Math.floor(selected / pageSize) + direction) * pageSize;
    show();
    choices.children[selected].focus({ preventScroll: true });
  };
  back.addEventListener('click', () => turnPage(-1));
  forward.addEventListener('click', () => turnPage(1));

  const show = () => {
    const type = types[selected];
    if (!type) return;
    picker.value = String(selected);
    const name = type.querySelector('.class-type__name').textContent;
    const keepNoticeOpen = title.textContent === name && content.querySelector('details.class-notice')?.open;
    title.textContent = name;
    const ratings = type.querySelector('.class-ratings');
    const body = type.querySelector('.class-type__body').cloneNode(true);
    const notice = body.querySelector('aside.class-notice');
    if (group && notice) {
      const disclosure = make('details', '', 'class-notice');
      disclosure.open = Boolean(keepNoticeOpen);
      disclosure.append(make('summary', notice.querySelector('strong').textContent), notice.querySelector('ul'));
      notice.replaceWith(disclosure);
    }
    content.replaceChildren(...(ratings ? [ratings.cloneNode(true)] : []), body);
    if (group) updateIndex();
    const url = new URL(list.dataset.classEnquiry);
    url.searchParams.set('text', zh ? `您好 Healthtinity！我想了解 ${name}。` : `Hi Healthtinity! I'd like to find out more about ${name}.`);
    enquiry.href = url.href;
    position.textContent = `${selected + 1} / ${types.length}`;
    previous.disabled = selected === 0;
    next.disabled = selected === types.length - 1;
  };
  const render = () => {
    const restoreChoiceFocus = choices.contains(document.activeElement);
    const restoreNoticeFocus = content.querySelector('.class-notice summary') === document.activeElement;
    const selectedName = title.textContent;
    types = [...list.querySelectorAll(':scope > details')];
    const names = types.map(type => type.querySelector('.class-type__name').textContent);
    const previousIndex = names.indexOf(selectedName);
    selected = previousIndex >= 0 ? previousIndex : Math.max(0, group ? types.findIndex(type => type.querySelector('.class-ratings')) : 0);
    if (group) buildIndex();
    picker.replaceChildren(...names.map((name, index) => {
      const option = make('option', name); option.value = String(index); return option;
    }));
    total.textContent = zh ? `${types.length} 种选择` : `${types.length} options`;
    index.hidden = !types.length;
    chooser.hidden = panel.hidden = navigation.hidden = !types.length;
    empty.hidden = !!types.length;
    enquiry.textContent = types.length ? (zh ? '咨询这项课程' : 'Ask about this class') : (zh ? '咨询我们的团队' : 'Talk to our team');
    enquiry.href = list.dataset.classEnquiry;
    show();
    if (restoreChoiceFocus) choices.children[selected]?.focus({ preventScroll: true });
    if (restoreNoticeFocus) content.querySelector('.class-notice summary')?.focus({ preventScroll: true });
  };
  picker.addEventListener('change', () => { selected = Number(picker.value); show(); });
  previous.addEventListener('click', () => { selected = Math.max(0, selected - 1); show(); });
  next.addEventListener('click', () => { selected = Math.min(types.length - 1, selected + 1); show(); });
  const browser = make('div', '', 'class-browser');
  browser.append(chooser, panel, empty, actions, navigation);
  if (group) {
    const reader = make('div', '', 'class-reader');
    reader.append(panel, empty, actions);
    browser.replaceChildren(chooser, index, reader, navigation);
  }
  list.after(browser);
  list.classList.add('class-types--enhanced');
  render();
  loadService(page).then(data => {
    for (const heading of page.querySelectorAll('[data-directory-heading]')) {
      if (data.directory_heading) heading.textContent = data.directory_heading;
      if (!data.directory_copy) continue;
      const originals = heading.parentElement.querySelectorAll('[data-directory-copy]');
      if (!originals.length) continue;
      const paragraphs = data.directory_copy.split(/\n\s*\n/).map(text => make('p', text, originals[0].className));
      originals[0].before(...paragraphs);
      originals.forEach(node => node.remove());
    }
    const expect = page.querySelector('[data-class-expect]');
    expect.textContent = data.expect || '';
    page.querySelector('[data-class-expect-section]').hidden = !data.expect;
    const expanded = new Set([...list.querySelectorAll('details[open] .class-type__name')].map(node => node.textContent));
    list.innerHTML = data.types.filter(type => typeof type?.name === 'string' && type.name.trim())
      .map(type => classEntry(type, zh)).join('');
    for (const details of list.querySelectorAll('details')) {
      details.open = expanded.has(details.querySelector('.class-type__name').textContent);
    }
    if (!list.childElementCount) list.append(make('p', empty.textContent));
    render();
  }).catch(() => { /* Keep the full initial directory if the feed is unavailable. */ });
}

if (typeof document !== 'undefined') enhanceClasses();
