// Share bar and "reach out" footer, added to the end of <main> (or <body>) on every page that loads it.
// No third-party scripts: plain intent links for LinkedIn and X, the Web Share API where it exists,
// and copy-link as the fallback. Opt out on a page with <body data-no-share>.
(function () {
  if (document.body.hasAttribute('data-no-share') || document.querySelector('.iggy-share')) return;

  var url = (document.querySelector('link[rel="canonical"]') || {}).href || location.href.split('#')[0];
  var title = (document.querySelector('meta[property="og:title"]') || {}).content || document.title;
  var isHome = location.pathname === '/' || location.pathname === '/index.html';
  var LI = 'https://www.linkedin.com/in/iggym';
  // SINGLE CONFIG SPOT for the newsletter: paste the LinkedIn newsletter URL here. While it is empty,
  // every newsletter link stays hidden. Pages can add <a data-newsletter hidden> to get the link.
  // While it is empty, the links point to the LinkedIn profile and ask people to follow for the brief.
  var NEWSLETTER = '';
  var BRIEF_URL = NEWSLETTER || LI;
  var BRIEF_LABEL = NEWSLETTER ? 'Get the monthly AI brief' : 'Follow on LinkedIn for the monthly AI brief';
  document.querySelectorAll('[data-newsletter]').forEach(function (a) {
    a.href = BRIEF_URL; a.rel = 'noopener'; a.hidden = false;
    if (!NEWSLETTER && a.hasAttribute('data-follow-text')) a.textContent = a.getAttribute('data-follow-text');
    var w = a.closest('[data-newsletter-wrap]'); if (w) w.hidden = false;
  });

  var css = '.iggy-share{max-width:960px;margin:2.5rem auto 1.5rem;padding:1.1rem 1.25rem;border:1px solid rgba(127,127,127,.35);border-radius:14px;font:inherit;line-height:1.45}' +
    '.iggy-share p{margin:0 0 .7rem}.iggy-share .iggy-share-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}' +
    '.iggy-share a,.iggy-share button{font:inherit;font-size:.92rem;font-weight:600;color:inherit;text-decoration:none;background:transparent;border:1px solid rgba(127,127,127,.5);border-radius:999px;padding:.38rem .85rem;margin:0;line-height:1.3;min-height:0;cursor:pointer}' +
    '.iggy-share a:hover,.iggy-share button:hover,.iggy-share a:focus-visible,.iggy-share button:focus-visible{border-color:currentColor}' +
    '.iggy-share .iggy-share-cta{background:#0a66c2;border-color:#0a66c2;color:#fff}' +
    '.iggy-share .iggy-share-status{font-size:.85rem;opacity:.8}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  var box = el('aside', { class: 'iggy-share', 'aria-label': 'Share this page and contact Iggy' });
  var intro = el('p');
  intro.innerHTML = isHome
    ? '<strong>Know a team that needs dependable AI agents?</strong> Share this page with them. I’m open to full-time Staff and Principal AI roles and to consulting.'
    : '<strong>Found this useful?</strong> Share it with someone who would be too. Built by Iggy Mwangi, an AI systems architect open to full-time roles and consulting.';
  box.appendChild(intro);

  var row = el('div', { class: 'iggy-share-row' });
  var status = el('span', { class: 'iggy-share-status', role: 'status' });

  row.appendChild(el('a', { class: 'iggy-share-cta', href: LI, rel: 'noopener', target: '_blank' }, 'Message me on LinkedIn'));
  row.appendChild(el('a', { href: BRIEF_URL, rel: 'noopener', target: '_blank' }, BRIEF_LABEL));
  row.appendChild(el('a', { href: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url), rel: 'noopener', target: '_blank' }, 'Share on LinkedIn'));
  row.appendChild(el('a', { href: 'https://x.com/intent/post?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url) + '&via=iggym', rel: 'noopener', target: '_blank' }, 'Post on X'));

  var copy = el('button', { type: 'button' }, navigator.share ? 'Share…' : 'Copy link');
  copy.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function () {});
      return;
    }
    var done = function () { status.textContent = 'Link copied.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { status.textContent = url; });
    else status.textContent = url;
  });
  row.appendChild(copy);
  row.appendChild(status);
  box.appendChild(row);

  var host = document.querySelector('main') || document.body;
  host.appendChild(box);
})();
