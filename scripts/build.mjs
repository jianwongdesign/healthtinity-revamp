#!/usr/bin/env node
// Static site builder: no dependencies. Renders src/pages.mjs into docs/.
// Usage: node scripts/build.mjs   (BASE=/ node scripts/build.mjs for a root-domain deploy)
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPages } from '../src/pages.mjs';
import { layout } from '../src/layout.mjs';
import { setLang } from '../src/i18n.mjs';
import { SITE_URL } from '../src/data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const staging = process.env.STAGING === '1';
const production = process.env.PRODUCTION === '1';
if (production && staging) throw new Error('Choose one build target.');
const out = join(root, production ? '.production-build' : staging ? '.staging-build' : 'docs');
const publicUrls = [];
const BASE = process.env.BASE || '/healthtinity-revamp/';
if (staging && (!process.env.SITE_URL || !process.env.BASE)) {
  throw new Error('Staging requires SITE_URL and BASE (both ending in /).');
}
if (staging && (!BASE.startsWith('/') || !BASE.endsWith('/') || !/^https?:\/\/.+\/$/.test(process.env.SITE_URL))) {
  throw new Error('Use an absolute SITE_URL ending in / and a BASE path starting and ending in /.');
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });

// English at the site root, Simplified Chinese under /zh/
let count = 0;
for (const [lang, prefix] of [['en', ''], ['zh', 'zh']]) {
  setLang(lang);
  for (const page of allPages()) {
    // Preserve old location links after consolidating them into Contact Us.
    const destination = page.redirect ? new URL(page.redirect, SITE_URL + (prefix ? prefix + '/' : '') + page.path) : null;
    let html = destination ? `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-Hans' : 'en'}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${page.title || (lang === 'zh' ? '联系我们' : 'Contact Us')} | Healthtinity</title>
  <link rel="canonical" href="${destination.href.split('#')[0]}">
  <meta http-equiv="refresh" content="0;url=${page.redirect}">
  <script>location.replace(${JSON.stringify(page.redirect)}${page.preserveLocation ? ' + location.search + location.hash' : ''})</script>
</head><body><a href="${page.redirect}">${page.title || (lang === 'zh' ? '查看联系方式、地图与路线' : 'View contact details, map and directions')}</a></body></html>` : layout(page);
    if (production && !page.redirect && !page.file) publicUrls.push(new URL((prefix ? prefix + '/' : '') + page.path, SITE_URL).href);
    if (staging) html = html.replace('<head>', '<head>\n  <meta name="robots" content="noindex, nofollow, noarchive">');
    if (page.file === '404.html') html = html.replace('<head>', `<head>\n  <base href="${BASE}">`);
    const file = join(out, prefix, page.file || join(page.path, 'index.html'));
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    count++;
  }
}
setLang('en');
await writeFile(join(out, '.nojekyll'), '');
if (production) {
  for (const file of ['studio-booking-view.php', 'studio-classes-view.php']) {
    await cp(join(root, 'scripts', file), join(out, file));
  }
  const urls = publicUrls.map(url => `  <url><loc>${url}</loc></url>`).join('\n');
  await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(join(out, 'llms.txt'), `# Healthtinity
Yoga, Mat Pilates and rehab therapy studio in Upper Thomson, Singapore.

- [Certification](${SITE_URL}certification/): Yoga teacher certification courses, Intergrative Movement Therapy Level 1 and workshops.
- [认证课程](${SITE_URL}zh/certification/): 瑜伽导师认证课程、整合运动疗法及进修工作坊。
- [Group classes](${SITE_URL}timetable/): Live timetable and instructors.
- [Contact the studio](${SITE_URL}contact-us/): Studio address and enquiries.
- [XML sitemap](${SITE_URL}sitemap.xml): English and Chinese public pages.
`);
  await writeFile(join(out, 'robots.txt'), `User-agent: *\nDisallow: /staging/\nDisallow: /wp-admin/\nSitemap: ${SITE_URL}sitemap.xml\n`);
}
if (staging) {
  await writeFile(join(out, '.htaccess'), `Options -Indexes
DirectoryIndex index.html
<IfModule mod_rewrite.c>
RewriteEngine Off
</IfModule>
<IfModule mod_headers.c>
Header always set X-Robots-Tag "noindex, nofollow, noarchive"
Header always set Cache-Control "no-store"
</IfModule>
ErrorDocument 404 ${BASE}404.html
`);
  await writeFile(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
}
console.log(`Built ${count} pages → ${production ? '.production-build' : staging ? '.staging-build' : 'docs'}/`);
