// Builds tools/ai-price-watch.html and tools/ai-price-watch.xml (Atom) from assets/data/model-prices.json.
// To update prices: edit the JSON (as_of, models, changes), then run from the repo root:
//   node scripts/build-price-watch.mjs && node scripts/build-sw.mjs
// The ROI calculator and the AI Adoption Kit read the same JSON in the browser.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'assets/data/model-prices.json'), 'utf8'));
const version = readFileSync(join(root, 'VERSION'), 'utf8').trim();
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const usd = (n) => '$' + (n >= 100 ? n.toFixed(0) : n.toFixed(2));
const date = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const typical = (m) => (2000 * m.in + 500 * m.out) / 1e6 * 1000;

const rows = [...data.models].sort((a, b) => typical(a) - typical(b)).map((m) =>
  `<tr data-p="${esc(m.provider)}"><td>${esc(m.name)}<small>${m.note ? esc(m.note) : ''}</small></td><td>${esc(m.tier)}</td>` +
  `<td class="n">${usd(m.in)}</td><td class="n">${usd(m.out)}</td><td class="n">${usd(typical(m))}</td></tr>`).join('\n              ');

const asOf = new Date(data.as_of + 'T00:00:00Z');
const soonLimit = new Date(asOf.getTime() + 60 * 864e5);
const changes = [...data.changes].sort((a, b) => b.date.localeCompare(a.date)).map((c) => {
  const d = new Date(c.date + 'T00:00:00Z');
  const label = d > asOf ? 'Coming ' : '';
  const soon = d > asOf && d <= soonLimit ? ' class="soon"' : '';
  return `<li${soon}><time datetime="${c.date}">${label}${date(c.date)}</time> · ${esc(c.provider)}<strong>${esc(c.title)}</strong><p>${esc(c.detail)}</p></li>`;
}).join('\n            ');

const sources = data.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a>`).join(', ');

let html = readFileSync(join(root, 'scripts/price-watch-template.html'), 'utf8')
  .replace('<!--rows-->', rows).replace('<!--changes-->', changes).replace('<!--sources-->', sources)
  .replace('<!--asof-iso-->', data.as_of).replace('<!--asof-->', date(data.as_of))
  .replace(/(\.(?:css|js)\?v=)[0-9A-Za-z.]+/g, `$1${version}`);
writeFileSync(join(root, 'tools/ai-price-watch.html'), html);

const BASE = 'https://iggym.github.io/tools/ai-price-watch.html';
const entries = [...data.changes].sort((a, b) => b.date.localeCompare(a.date)).map((c) => `  <entry>
    <title>${esc(c.provider)}: ${esc(c.title)} (${date(c.date)})</title>
    <id>${BASE}#${c.date}-${esc(c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}</id>
    <link href="${BASE}"/>
    <updated>${data.as_of}T12:00:00Z</updated>
    <summary>${esc(c.detail)}</summary>
  </entry>`).join('\n');
writeFileSync(join(root, 'tools/ai-price-watch.xml'), `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>AI Price Watch: model price changes</title>
  <link href="${BASE}"/>
  <link rel="self" href="https://iggym.github.io/tools/ai-price-watch.xml"/>
  <id>${BASE}</id>
  <updated>${data.as_of}T12:00:00Z</updated>
  <author><name>Iggy Mwangi</name></author>
${entries}
</feed>
`);
console.log(`wrote tools/ai-price-watch.html (${data.models.length} models, ${data.changes.length} changes) and tools/ai-price-watch.xml`);
