// Writes sitemap.xml and robots.txt for search engines.
// Lists the home page, the sites index, every tool, every /p page and every essay, with each file's last git change.
// Pages marked <meta name="robots" content="noindex"> are left out.
// Run from the repo root: node scripts/build-sitemap.mjs   (bump-version.mjs runs it on every release)
import { readdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://iggym.github.io/';
function entry(file) {
  const path = file === 'index.html' ? '' : file.endsWith('/index.html') ? file.slice(0, -'index.html'.length) : file;
  return [file, path];
}
const pages = [
  entry('index.html'),
  entry('sites/index.html'),
  entry('now/index.html'),
  entry('work/index.html'),
  entry('contact/index.html'),
  entry('resume/index.html'),
  ...readdirSync(join(root, 'tools')).filter((f) => f.endsWith('.html')).sort().map((f) => entry('tools/' + f)),
  ...readdirSync(join(root, 'p')).filter((d) => existsSync(join(root, 'p', d, 'index.html'))).sort().map((d) => entry('p/' + d + '/index.html')),
  ...readdirSync(join(root, 'articles')).filter((f) => f.endsWith('.html')).sort().map((f) => entry('articles/' + f)),
].filter(([file]) => !/<meta name="robots" content="noindex/.test(readFileSync(join(root, file), 'utf8')));
const today = new Date().toISOString().slice(0, 10);
function lastmod(file) {
  const r = spawnSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: root, encoding: 'utf8' });
  return (r.stdout || '').trim() || today;
}
const urls = pages.map(([file, path]) =>
  `  <url><loc>${BASE}${path}</loc><lastmod>${lastmod(file)}</lastmod></url>`).join('\n');
writeFileSync(join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log(`wrote sitemap.xml (${pages.length} URLs) and robots.txt`);
