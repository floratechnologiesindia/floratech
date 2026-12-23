/** Case-study text in the CMS carries its link inline ("Live site: https://…", "Live at https://…."). */
const LIVE_LINK = /\s*(?:Live site:|Live at)\s*(https?:\/\/[^\s]+?)\.?(?=\s|$)/gi;

function stripLiveLink(text) {
  return String(text || '').replace(LIVE_LINK, '').trim();
}

/** Screenshots of the clients' home pages, in public/images/work. They stand in for the CMS image. */
const SCREENSHOTS = new Set([
  'rbs-silver-jewellery',
  'karthikeyan-ramanujam-portfolio',
  'examsdaily',
  'icred-technologys',
  'engleash-academy-lms',
  'ngpm-smpm-trust',
  'theeng-student-portal',
]);

/** Sites that were not publicly viewable when last checked (23 Dec 2026). Remove a slug once its site is back. */
const OFFLINE = new Set(['nutrifreaks-crm']);

/** Split the live URL out of the prose so pages can show it as a proper link. */
export function presentCase(item) {
  const match = [item.summary, item.result].join('\n').match(new RegExp(LIVE_LINK.source, 'i'));
  const liveUrl = match && !OFFLINE.has(item.slug) ? match[1] : '';
  return {
    ...item,
    summary: stripLiveLink(item.summary),
    result: stripLiveLink(item.result),
    screenshot: SCREENSHOTS.has(item.slug) ? `/images/work/${item.slug}.webp` : '',
    liveUrl,
    liveHost: liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  };
}

/** Projects with a screenshot first, in the order above, then the rest. */
export function arrangeCases(items) {
  const order = [...SCREENSHOTS];
  const cases = items.map(presentCase);
  const shown = cases
    .filter((c) => c.screenshot)
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  return { shown, rest: cases.filter((c) => !c.screenshot) };
}

export function sectorLabel(industry) {
  return industry === 'MSME' ? 'Small business' : industry;
}
