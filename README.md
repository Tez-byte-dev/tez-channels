# tez-channels
Landing pages for TEZ Media: a hub plus one page per channel (pip/, lantern/, aipulse/).
Plain HTML, no build step. Hosted on GitHub Pages. Edit links in config.js only.
Domain: tezmediahq.com (John buys it on Cloudflare). GitHub Pages serves tezmediahq.com (hub) with /pip/, /lantern/, /aipulse/, /news/.
Subdomains pip., lantern., aipulse. are Cloudflare Redirect Rules (301) to tezmediahq.com/<channel>/.
Post an update: add an item to news/news.json (date, title, text, link, linkText) and push.
