# Architecture
- Static files served by GitHub Pages. No build step.
- index.html loads app.js and one script per tool in js/tools/. Each tool calls registerTool({id,title,blurb,render}).
- app.js builds navigation (top bar, left rail, right rail, mobile chips) from the NAVG list, and routes by URL hash (#/toolid).
- i18n: English and Bangla through t('en','bn'). Bangla is machine-translated.
- Storage: browser localStorage only (inputs, progress). No personal data is sent anywhere. Exception: the optional AI button in Ask sends the typed question to text.pollinations.ai.
- Security: strict Content-Security-Policy (self + text.pollinations.ai).
- Data: rates.json and news.json are refreshed by scheduled bots. Rates and news are informational.
- Cache busting: the ?v= tag in index.html is bumped on each release.
- Tests (outside repo): headless-browser checks for the course, Ask, navigation and Compare Modes, run before each release.

## Card illustrations
The four featured-tool card illustrations and icons (js/tools/site2.js, ART array) are original inline SVG drawn for this site. No third-party assets, no licence needed. Copyright: All Rights Reserved.
