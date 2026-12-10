# iggym.github.io

Personal site for Iggy Mwangi, AI systems architect. The live site is [https://iggym.github.io](https://iggym.github.io).

He is open to Staff and Principal AI Platform, agent-infrastructure, applied AI architect, and forward-deployed AI roles. Consulting is welcome too. Current role: Senior Solutions Architect, AI & Cloud Infrastructure, at VynixAI (January 2025 – present). Nubla AI was January–December 2024.

Compound Engineering is his name for a method, and for the public projects on the site. It is not a company and not a job.

The site is static HTML, CSS, and JavaScript on GitHub Pages. There is no framework and no package install for the site itself. `_config.yml` tells Jekyll what to leave unpublished (`tasks/`, `scripts/`, `tests/`, planning notes, and the résumé generators).

## Contact form

The public contact path is X ([https://x.com/iggym](https://x.com/iggym)) and GitHub ([https://github.com/iggym](https://github.com/iggym)) until a Tally form exists.

The form URL lives in one place: `window.IGGY_TALLY_URL` in `assets/js/tally-config.js` (currently https://tally.so/r/aO6b92). The "Work with me / get in touch" buttons on the homepage contact card and `/work/` link to the same form directly, so they work without JavaScript. The contact section, `/contact/`, and `/now/` read that value. The content security policy already allows `https://tally.so` for the embed and form action. Do not add an email address or a phone number.

## Résumés

Public files are in `assets/resume/`. The site links the 2-page PDF first.

- 2-page Word: `python3 resume/build_2page.py assets/resume/iggy-resume-2page.docx`
- 2-page PDF: `python3 resume/build_2page_pdf.py` (needs `python-docx` and Chrome)
- Long Word: `python3 resume/build_docx.py assets/resume/iggy-resume.docx`
- Long PDF: `node resume/build_pdf.mjs assets/resume/iggy-resume.pdf`

Details are in `resume/README.md`. Do not put a phone number or email address in those files.

## Newsletter

The site's only signup is a LinkedIn newsletter, so the site itself collects no data. The newsletter URL lives in one place: `NEWSLETTER` near the top of `assets/js/share.js` (the static `href` on each `data-newsletter` link is the no-JavaScript fallback). If it is ever emptied, the links point to the LinkedIn profile and ask people to follow for the monthly AI brief. The links appear in the share bar on every page, the homepage contact card, `/now`, the Toolbox and the Price Watch.

## AI model prices

`assets/data/model-prices.json` is the one list of model prices. The AI Price Watch page, the AI agent cost & ROI calculator and the AI Adoption Kit all read it. To update prices, edit the JSON (`as_of`, `models`, `changes`, `sources`), then run:

```sh
node scripts/build-price-watch.mjs && node scripts/build-sw.mjs
```

That rebuilds `tools/ai-price-watch.html` from `scripts/price-watch-template.html`, and the Atom feed `tools/ai-price-watch.xml`.

## Version

The header version lives in `VERSION` (four numbers). Before a push to `main`:

```sh
node scripts/bump-version.mjs
```

That stamps `?v=` on asset links, rebuilds `sitemap.xml` and `robots.txt`, and rebuilds `sw.js`.

## Checks

```sh
node tests/check-site.mjs
```
