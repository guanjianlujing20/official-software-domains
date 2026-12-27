# Official Software Download Domains (Open Dataset & CLI)

Machine-readable MIT-licensed dataset of **100 verified official desktop software download domains** (Windows & macOS) and **36 known unofficial download portals / fake-ad lookalike domains**, maintained by [Smart Downloader](https://smart-downloader.com/).

- **Interactive Web Checker:** https://smart-downloader.com/guides/official-download-domains-cheat-sheet/
- **Live Official Link Finder:** https://smart-downloader.com/
- **Chrome / Edge / Brave Extension (MIT, 5 languages, Google/Bing/DuckDuckGo):** https://github.com/guanjianlujing20/smart-downloader-extension ([Chrome Web Store](https://chromewebstore.google.com/detail/lbcfdkicmgkgibiejblojmgfphhaejah))

## Files

- `data/official-domains.json` — 100 manually verified official desktop software publisher domains (`name`, `category`, `officialDomain`, `platforms`), covering AI dev tools, IDEs, browsers, media apps, archivers, VPNs, and Windows/macOS essentials.
- `data/known-unofficial-mirrors.json` — 36 common third-party adware download portals and known malvertising lookalike domains.
- `bin/verify-domain.mjs` — Zero-dependency Node.js CLI to verify whether a download URL or domain is official, flagged as an unofficial mirror/clone, or unlisted.

## Usage

```bash
node bin/verify-domain.mjs https://cdn-fastly.obsproject.com/downloads/obs.dmg
# -> { "status": "official", "host": "cdn-fastly.obsproject.com", ... }

node bin/verify-domain.mjs obsstudio.net
# -> { "status": "unofficial", "host": "obsstudio.net", "matchedRule": "obsstudio.net" } (exit 1)
```

## Contributing

Pull requests adding verified official publisher domains or reporting active malvertising clone domains are welcome. Please link directly to the software vendor's official website or GitHub organization.

## License

MIT License.
