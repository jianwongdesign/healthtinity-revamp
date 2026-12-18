// Read the same public catalogue as the Rezerv widget. Checkout stays on Rezerv.
(() => {
  const catalogue = document.querySelector('[data-package-catalogue]');
  if (!catalogue) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (en, cn) => zh ? cn : en;
  const portal = new URL(catalogue.dataset.portal);
  const endpoint = new URL('https://widget-api.rezerv.co/v1/public/widget/packages');
  endpoint.searchParams.set('BusinessDomain', portal.origin);
  const list = catalogue.querySelector('[data-pack-list]');
  const filter = catalogue.querySelector('[data-pack-filter]');
  const select = filter.querySelector('select');
  const status = catalogue.querySelector('[data-pack-status]');
  const frame = catalogue.querySelector('[data-pack-frame]');
  const currency = new Intl.NumberFormat(zh ? 'zh-SG' : 'en-SG', { maximumFractionDigits: 2 });
  const campaign = new URLSearchParams(location.search);
  const copy = catalogue.dataset.terms
    ? fetch(catalogue.dataset.terms, { signal: AbortSignal.timeout(4000) }).then(response => response.ok ? response.json() : {}).catch(() => ({}))
    : {};
  let previous = '';
  let loading = false;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  async function reviewedCopy(pack) {
    const entry = (await copy)[pack.packageId];
    if (!entry || !pack.description || !window.crypto?.subtle) return null;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pack.description));
    const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
    return hash === entry.sourceHash ? entry : null;
  }

  async function renderPack(pack, group) {
    const price = pack.packagePricing?.price;
    if (!pack.packageId || !pack.packageName || !pack.currency || !Number.isFinite(price)) {
      throw new Error('Use the hosted catalogue for this price format');
    }
    const name = pack.packageName.trim().replace(/\s+/g, ' ');
    const title = zh ? name.replace(/^([\d\s+]+) class pack$/i, '$1 堂课程配套') : name;
    const card = element('li');
    card.dataset.group = group;
    const top = element('div', '', 'pack-list__top');
    top.append(element('h3', title), element('strong', pack.currency + currency.format(price), 'pack-list__price'));
    card.append(top);

    const facts = [];
    if (Number.isFinite(pack.numOfPass)) facts.push(t(pack.numOfPass + ' credits', pack.numOfPass + ' 个课时'));
    const unit = { Days: '天', Weeks: '周', Months: '个月', Years: '年' }[pack.validatePlanType];
    const start = { DateofPurchase: t('from purchase', '自购买日起'), DateofFirstBooking: t('from first booking', '自首次预约起') }[pack.startType];
    if (unit && start && pack.validatePlan > 0) {
      const plural = pack.validatePlanType.toLowerCase();
      const units = Number(pack.validatePlan) === 1 ? plural.slice(0, -1) : plural;
      facts.push(t(`${pack.validatePlan} ${units} ${start}`, `${start} ${pack.validatePlan} ${unit}内有效`));
    }
    if (pack.isShareable) facts.push(t('Shareable', '可共享'));
    if (facts.length) card.append(element('p', facts.join(' · ')));

    const reviewed = await reviewedCopy(pack);
    if (reviewed?.note) {
      const note = element('p', reviewed.note[zh ? 'zh' : 'en'], 'pack-list__notice');
      const contact = element('a', t('Ask the studio', '咨询工作室'));
      contact.href = '../contact-us/#enquiry';
      note.append(' ', contact);
      card.append(note);
    }

    const actions = element('div', '', 'pack-list__actions');
    if (pack.description) {
      const template = element('template');
      template.innerHTML = pack.description;
      template.content.querySelectorAll('script,style').forEach(node => node.remove());
      template.content.querySelectorAll('p,li,br,div').forEach(node => node.append('\n'));
      const terms = template.content.textContent.replace(/\u00a0/g, ' ').replace(/\n\s*\n/g, '\n\n').trim();
      if (terms) {
        const details = element('details');
        const studioTerms = reviewed?.[zh ? 'zh' : 'en'];
        const summary = zh && !studioTerms ? '配套详情（Rezerv 原文）' : t('Pack details', '配套详情');
        details.append(element('summary', summary), element('div', studioTerms || terms, 'pack-list__terms'));
        actions.append(details);
      }
    }
    const buy = element('a', t('Buy pack', '购买配套'), 'btn btn--primary');
    const target = new URL(portal.pathname + '/' + encodeURIComponent(pack.packageId), portal.origin);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
      if (campaign.has(key)) target.searchParams.set(key, campaign.get(key).slice(0, 500));
    }
    buy.href = target.href;
    buy.setAttribute('aria-label', t('Buy ', '购买') + title);
    actions.append(buy);
    card.append(actions);
    return card;
  }

  function applyFilter() {
    for (const card of list.children) card.hidden = Boolean(select.value && card.dataset.group !== select.value);
  }
  select.addEventListener('change', applyFilter);

  async function refresh() {
    if (loading || document.hidden) return;
    loading = true;
    try {
      const response = await fetch(endpoint, { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Catalogue unavailable');
      const { data } = await response.json();
      if (!Array.isArray(data)) throw new Error('Unknown catalogue format');
      const version = JSON.stringify(data);
      if (version === previous) return;
      const cards = document.createDocumentFragment();
      const options = [new Option(t('All packages', '全部配套'), '')];
      for (const group of data) {
        const packs = group.package.filter(pack => pack.status === 'Active');
        if (!packs.length) continue;
        const name = group.packageCategoryName;
        const label = zh ? name.replace(/^Starter Pack$/i, '入门配套').replace(/^(\d{4}) Year End Holiday Promotion$/i, '$1 年终优惠') : name;
        options.push(new Option(label, group.packageCategoryId));
        const groupCards = await Promise.all(packs.map(pack => renderPack(pack, group.packageCategoryId)));
        cards.append(...groupCards);
      }
      const selected = select.value;
      select.replaceChildren(...options);
      select.value = options.some(option => option.value === selected) ? selected : '';
      list.replaceChildren(cards);
      applyFilter();
      filter.hidden = options.length <= 2;
      status.textContent = list.children.length ? '' : t('No class packs are currently available.', '目前暂无可购买的课程配套。');
      frame.hidden = true;
      previous = version;
    } catch {
      previous = '';
      list.replaceChildren();
      filter.hidden = true;
      status.textContent = t('Browse the live Rezerv catalogue below.', '请在下方查看 Rezerv 实时配套目录。');
      if (!frame.hasAttribute('src')) frame.src = frame.dataset.src;
      frame.hidden = false;
    } finally {
      loading = false;
    }
  }
  if (!list.childElementCount) status.textContent = t('Loading class packs…', '正在加载课程配套…');
  refresh();
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
})();
