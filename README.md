# EU IPTV Setup Tools & Technical Reference (2026/2027)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B%20Zero--Dep-green.svg)](#cli-m3u--xtream-codes-converter--linter)
[![Updated](https://img.shields.io/badge/Updated-2026%2F2027-orange.svg)](#verified-aftvnews-downloader-codes-20262027)

A **100% open-source, dual-use utility toolkit and technical documentation repository** for configuring compliant IPTV media players across European Smart TVs, streaming boxes, and broadband networks.

> **Disclaimer:** This repository contains **zero playlists, zero streams, zero credentials, and zero media content**. It provides strictly player compatibility tables, configuration linters (`M3U ↔ Xtream Codes`), HTTP/player error-code diagnostics, and European residential network troubleshooting checklists.

---

## Free Interactive Browser Tools

Prefer a web UI with zero installation? Use the free browser editions maintained by CosyStream:

- **M3U ↔ Xtream Codes Converter & Linter:** [cosystream.eu/iptv-xtream-codes-m3u-guide](https://www.cosystream.eu/iptv-xtream-codes-m3u-guide?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **Browser-Local M3U Inspector & Smart TV RAM Slimmer:** [cosystream.eu/m3u-playlist-checker](https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **2027 Firestick Alternatives Hardware Finder (Vega OS & Open Google TV):** [cosystream.eu/firestick-alternatives-2027](https://www.cosystream.eu/firestick-alternatives-2027?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **Chrome Web Store MV3 Extension (Source Included):** [`chrome-extension/`](./chrome-extension/) — 100% local M3U validator, Smart TV RAM warning & M3U↔Xtream extractor
- **Independent 6-Point European Testing Checklist:** [cosystream.eu/iptv-buyer-checklist](https://www.cosystream.eu/iptv-buyer-checklist?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **Live Verified Downloader Codes Hub:** [cosystream.eu/downloader-codes-iptv](https://www.cosystream.eu/downloader-codes-iptv?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **Interactive IPTV Error-Code Decoder:** [cosystream.eu/iptv-error-codes](https://www.cosystream.eu/iptv-error-codes?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **60-Second Buffering Diagnostic:** [cosystream.eu/fix-iptv-buffering](https://www.cosystream.eu/fix-iptv-buffering?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- **Apple TV 4K UHF 50fps Guide:** [cosystream.eu/uhf-iptv-apple-tv](https://www.cosystream.eu/uhf-iptv-apple-tv?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)

---

## European IPTV Player Compatibility Matrix (2026/2027)

| Player App | Fire OS (Firestick 4K/Max) | Fire TV Vega OS (4K Select) | Android TV / Google TV (Xiaomi Box S) | Samsung Tizen | LG webOS | Hisense VIDAA | Philips Titan OS | Apple tvOS (Apple TV 4K) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **TiviMate** | ✅ Sideload | ❌ Blocked | ✅ Play / APK | ❌ | ❌ | ❌ | ❌ | ❌ |
| **IPTV Smarters Pro** | ✅ Sideload | ❌ Blocked | ✅ Sideload | ⚠️ Legacy | ✅ Store | ⚠️ Varies | ❌ | ✅ App Store |
| **IBO Pro Player** | ✅ Sideload | ❌ Blocked | ✅ Play / APK | ✅ Store | ✅ Store | ✅ Store | ⚠️ Limited | ✅ App Store |
| **UHF** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Best (50fps) |
| **Sparkle TV** | ✅ Sideload | ❌ Blocked | ✅ Play / APK | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Televizo** | ✅ Sideload | ❌ Blocked | ✅ Play / APK | ❌ | ❌ | ❌ | ❌ | ❌ |

### Important Hardware & Portal Notes
1. **Amazon Fire TV Stick 4K Select (Vega OS) Warning:** Newer Fire TV Stick 4K Select hardware runs Amazon's Linux-based **Vega OS**, not Android-based Fire OS. It **cannot sideload Android `.apk` files** via Downloader. For TiviMate, Sparkle TV, or Televizo, use a Fire OS Fire TV Stick 4K / 4K Max, Xiaomi TV Box S, or Google TV Streamer.
2. **IBO Pro (`iboproapp.com`) vs IBO Player (`iboiptv.com`):** These are two separate applications with different web upload portals. Uploading your playlist to the wrong portal triggers `Playlist Empty` even when the MAC address and Device Key are valid.
3. **Philips Titan OS:** Native IPTV player availability on Titan OS is severely limited compared to Android TV / Google TV; pairing with an external Android TV / Fire OS stick or Apple TV 4K is strongly recommended.

---

## Verified AFTVnews Downloader Codes (2026/2027)

Enter these numeric shortcodes inside **Downloader by AFTVnews** on Fire OS (Fire TV Stick) or Android TV / Google TV devices:

| Player Application | Primary Code | Alternate Code | Notes |
| :--- | :---: | :---: | :--- |
| **TiviMate IPTV Player** | `272483` | — | Official APK · Best overall EPG, Catch-Up & multi-view |
| **IPTV Smarters Pro** | `6468112` | `78522` | Straightforward Xtream Codes API setup |
| **IBO Pro Player** | `481220` | `834339` | Manage playlist at `iboproapp.com` (not `iboiptv.com`) |
| **Sparkle TV** | `7090558` | — | Clean Android TV / Google TV interface with DVR support |
| **XCIPTV Player** | `7628011` | — | Lightweight dual-engine player (ExoPlayer + VLC) |
| **Televizo** | `474318` | — | Fast zapping on older Firesticks & entry-level boxes |
| **Multi-App Toolbox (TROYPOINT)** | `250931` | `28907` | Curated installer directory for Fire OS & Android TV |

Need step-by-step remote instructions per device? See the [Device Setup Guides](https://www.cosystream.eu/tutorials/fire-tv?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools) (Fire TV, Samsung, LG, Hisense VIDAA, Xiaomi TV Box S, Philips Titan OS, Apple TV 4K).

---

## CLI Utilities (Zero-Dependency Node.js 18+ ESM)

### 1. `M3U ↔ Xtream Codes` Converter & Linter ([`tools/m3u-to-xtream.mjs`](./tools/m3u-to-xtream.mjs))

Converts Xtream-backed M3U URLs (`get.php?username=...&password=...`) into structured Xtream Codes credentials (plus auto-derived `xmltv.php` EPG URL), rebuilds M3U links from Xtream fields, and lints common copy-paste mistakes.

```bash
# Parse M3U → Xtream Codes (+ Lint Warnings)
node tools/m3u-to-xtream.mjs "http://portal.example.com:8080/get.php?username=demo_user&password=demo_pass&type=m3u_plus&output=ts"

# Build Xtream Codes → M3U + XMLTV EPG URL
node tools/m3u-to-xtream.mjs --to-m3u --server "http://portal.example.com:8080" --user "demo_user" --pass "demo_pass" --output m3u8
```

### 2. M3U Inspector & Smart TV RAM Slimmer ([`tools/m3u-slimmer.mjs`](./tools/m3u-slimmer.mjs))

Inspects local `.m3u` / `.m3u8` files, estimates Smart TV parser memory footprint (Samsung Tizen, LG webOS, Hisense VIDAA, Philips Titan OS), and trims unused country/VOD groups locally so built-in Smart TVs never crash or show `Playlist Empty`.

```bash
# Inspect channel/VOD counts, categories & Smart TV RAM risk
node tools/m3u-slimmer.mjs playlist.m3u

# Keep only selected European/Sports groups & save a lightweight Smart TV playlist
node tools/m3u-slimmer.mjs playlist.m3u --keep "UK,PT,FR,SPORTS" --no-vod --out slim-tv.m3u
```

### 3. IPTV Player Error-Code CLI Decoder ([`tools/error-lookup.mjs`](./tools/error-lookup.mjs))

Instant terminal lookup for TiviMate (`401`, `403`, `404`, `456`, `458`, `ParserException`, `HttpDataSourceException`), IPTV Smarters Pro (`Authorization Failed`), IBO Pro (`Playlist Empty`), and EPG errors.

```bash
node tools/error-lookup.mjs 403
node tools/error-lookup.mjs "playlist empty"
node tools/error-lookup.mjs --list
```

---

## Technical Documentation & Localized European Guides

### Core Engineering References (English)
- **[`docs/tivimate-6-uhf-apple-tv-dec-2026-fixes.md`](./docs/tivimate-6-uhf-apple-tv-dec-2026-fixes.md)** — Late-2026 / 2027 fixes for **TiviMate 6.0 Onn 4K wake pause**, **Apple TV 4K UHF 4K audio drop & EPG `Incorrect Format`**, **LG OLED 24fps stutter**, and faster channel zapping.
- **[`docs/error-codes-reference.md`](./docs/error-codes-reference.md)** — Deep technical breakdown of TiviMate (`401`, `403`, `404`, `456`, `458`, `ParserException`, `HttpDataSourceException`), IPTV Smarters Pro (`Authorization Failed`), IBO Player / IBO Pro (`Playlist Empty`), and XMLTV EPG failure modes.
- **[`docs/eu-isp-buffering-checklist.md`](./docs/eu-isp-buffering-checklist.md)** — Engineering checklist for European residential broadband networks (MEO/NOS/Vodafone PT, Movistar/DIGI ES, Orange/Free/SFR FR, Ziggo/KPN/Odido NL, Telekom/Vodafone DE).
- **[`docs/smart-tv-ibo-pro-vs-ibo-player.md`](./docs/smart-tv-ibo-pro-vs-ibo-player.md)** — Exact fix for `Playlist Empty` (`iboproapp.com` vs `iboiptv.com`) and Smart TV RAM limits on Samsung Tizen, LG webOS, Hisense VIDAA & Philips Titan OS.
- **[`docs/apple-tv-4k-uhf-50fps-guide.md`](./docs/apple-tv-4k-uhf-50fps-guide.md)** — Native 50fps European football setup on Apple TV 4K with UHF, Match Frame Rate, and iCloud Sync.
- **[`docs/buyer-testing-checklist.md`](./docs/buyer-testing-checklist.md)** — Independent 6-point technical evaluation protocol for testing European setups during peak match hours.

### Localized European Guides (6 Languages)
- **Português (PT — MEO / NOS / Vodafone PT / DIGI):** [`docs/pt/guia-smart-tv-firestick-portugal.md`](./docs/pt/guia-smart-tv-firestick-portugal.md) · [IPTV Portugal 2027](https://www.cosystream.eu/pt/iptv-portugal?utm_source=github&utm_medium=readme&utm_campaign=country-2027)
- **Français (FR / BE / CH / LU — Orange / Free / SFR):** [`docs/fr/guide-smart-tv-firestick-france.md`](./docs/fr/guide-smart-tv-firestick-france.md) · [IPTV France 2027](https://www.cosystream.eu/fr/iptv-france?utm_source=github&utm_medium=readme&utm_campaign=country-2027) · [IPTV Luxembourg 2027](https://www.cosystream.eu/fr/iptv-luxembourg?utm_source=github&utm_medium=readme&utm_campaign=country-2027)
- **Nederlands (NL / BE — Ziggo / KPN / Odido / Proximus):** [`docs/nl/smart-tv-firestick-handleiding-nederland.md`](./docs/nl/smart-tv-firestick-handleiding-nederland.md) · [IPTV Nederland 2027](https://www.cosystream.eu/nl/iptv-netherlands?utm_source=github&utm_medium=readme&utm_campaign=country-2027) · [IPTV België 2027](https://www.cosystream.eu/nl/iptv-belgium?utm_source=github&utm_medium=readme&utm_campaign=country-2027)
- **Deutsch (DE / AT / CH — Telekom / Vodafone DS-Lite / Swisscom):** [`docs/de/smart-tv-firestick-anleitung-deutschland.md`](./docs/de/smart-tv-firestick-anleitung-deutschland.md) · [IPTV Deutschland 2027](https://www.cosystream.eu/de/iptv-germany?utm_source=github&utm_medium=readme&utm_campaign=country-2027) · [IPTV Schweiz 2027](https://www.cosystream.eu/de/iptv-switzerland?utm_source=github&utm_medium=readme&utm_campaign=country-2027) · [IPTV Österreich 2027](https://www.cosystream.eu/de/iptv-austria?utm_source=github&utm_medium=readme&utm_campaign=country-2027)
- **Español (ES — Movistar / DIGI / Orange):** [`docs/es/guia-smart-tv-firestick-espana.md`](./docs/es/guia-smart-tv-firestick-espana.md) · [IPTV España 2027](https://www.cosystream.eu/es/iptv-spain?utm_source=github&utm_medium=readme&utm_campaign=country-2027)
- **Italiano (IT / CH — TIM / Fastweb / Vodafone IT):** [`docs/it/guida-smart-tv-firestick-italia.md`](./docs/it/guida-smart-tv-firestick-italia.md) · [IPTV Italia 2027](https://www.cosystream.eu/it/iptv-italy?utm_source=github&utm_medium=readme&utm_campaign=country-2027)
- **English (UK / IE / Nordics — BT / Sky / Virgin / Eir):** [IPTV United Kingdom 2027](https://www.cosystream.eu/iptv-united-kingdom?utm_source=github&utm_medium=readme&utm_campaign=country-2027) · [IPTV Ireland 2027](https://www.cosystream.eu/iptv-ireland?utm_source=github&utm_medium=readme&utm_campaign=country-2027)

### North America Technical Guides (USA & Canada — 2027)
- **United States (EN — Xfinity / Spectrum / AT&T / Walmart Onn 4K Pro & Firestick):** [`docs/na/iptv-usa-2027-xfinity-spectrum-onn-4k-firestick.md`](./docs/na/iptv-usa-2027-xfinity-spectrum-onn-4k-firestick.md) · [Best IPTV USA 2027](https://www.cosystream.eu/iptv-united-states?utm_source=github&utm_medium=readme&utm_campaign=na-2027) · [IPTV Estados Unidos (PT)](https://www.cosystream.eu/pt/iptv-united-states?utm_source=github&utm_medium=readme&utm_campaign=na-2027)
- **Estados Unidos (ES — Liga MX / Univision / TUDN / Xfinity & Spectrum):** [`docs/es/iptv-estados-unidos-2027-xfinity-att-liga-mx-nfl.md`](./docs/es/iptv-estados-unidos-2027-xfinity-att-liga-mx-nfl.md) · [Mejor IPTV Estados Unidos 2027](https://www.cosystream.eu/es/iptv-united-states?utm_source=github&utm_medium=readme&utm_campaign=na-2027)
- **Canada & Québec (FR / EN — Bell Fibe / Vidéotron / Rogers / LNH & RDS):** [`docs/fr/iptv-canada-quebec-2027-bell-videotron-rogers.md`](./docs/fr/iptv-canada-quebec-2027-bell-videotron-rogers.md) · [Best IPTV Canada 2027](https://www.cosystream.eu/iptv-canada?utm_source=github&utm_medium=readme&utm_campaign=na-2027) · [Meilleur IPTV Canada & Québec 2027](https://www.cosystream.eu/fr/iptv-canada?utm_source=github&utm_medium=readme&utm_campaign=na-2027) · [IPTV Canadá (PT)](https://www.cosystream.eu/pt/iptv-canada?utm_source=github&utm_medium=readme&utm_campaign=na-2027)

### Printable 4-Page A4 PDF Cheat Sheets (6 Languages)
Download the latest localized 4-page A4 setup cheat sheets (EN, PT, FR, NL, DE, ES) directly from the **[Releases Page](https://github.com/ZakariaBenraddad/eu-iptv-setup-tools/releases)** (`v2026.12`).

## 2-Minute Narrated Video Walkthroughs (`@CosyStreamGuides`)

- **Complete Setup Playlist (All 4 Guides):** https://www.youtube.com/playlist?list=PLHE3Cyzvsh8U
- **Firestick Downloader Codes 2026/2027 + Vega OS Warning:** https://youtu.be/W0_LkD1nI_A
- **Fix TiviMate Error 403, 458, 401 & Smarters Authorization Failed:** https://youtu.be/D3Yl70Pep34
- **IBO Pro Player (`iboproapp.com`) vs IBO Player (`iboiptv.com`) on Samsung, LG & Hisense:** https://youtu.be/35nS7BLaU4c
- **Apple TV 4K UHF Setup + True 50fps Live Sports Settings:** https://youtu.be/A1e_XO3PIIo

## Localized Quick-Reference Gists & Live Docs Site

- **Live GitHub Pages Documentation Site:** https://zakariabenraddad.github.io/eu-iptv-setup-tools/
- **Release `v2026.12` (6-Language Printable A4 PDF Cheat Sheets):** https://github.com/ZakariaBenraddad/eu-iptv-setup-tools/releases/tag/v2026.12
- **English (EN) Downloader Codes:** https://gist.github.com/ZakariaBenraddad/350ee450e470943e54c032312e16dcb5
- **TiviMate Error 403 / 458 / 401 & Smarters Fix Reference:** https://gist.github.com/ZakariaBenraddad/5ec76e23051a66f1e50e524bca4d9d34
- **IBO Pro (`iboproapp.com`) vs IBO Player (`iboiptv.com`) Smart TV Fix:** https://gist.github.com/ZakariaBenraddad/fd621dd2ec58598c0bf081287d53c09e
- **Apple TV 4K UHF 50fps European Sports Setup:** https://gist.github.com/ZakariaBenraddad/a97fd7a2521aa6c99b59cc9b4262819b
- **Português (PT — MEO/NOS/Vodafone Codes):** https://gist.github.com/ZakariaBenraddad/87f502f31ad12a2a6206d142569c8d4d
- **Português (PT — Guia Completo Smart TV & Anti-Buffering):** https://gist.github.com/ZakariaBenraddad/5afdd3ddbf541474b46fb369f17ec4bf
- **Français (FR — Orange/Free/SFR):** https://gist.github.com/ZakariaBenraddad/0dc10bebec11893a74ef212ee2a215a9
- **Deutsch (DE — Telekom/Vodafone DS-Lite):** https://gist.github.com/ZakariaBenraddad/018253ddadff74e664f14d2afe2a0dbc
- **Nederlands (NL — Ziggo/KPN/Odido):** https://gist.github.com/ZakariaBenraddad/c12cd0512d791fcd53b053f980d19900
- **Español (ES — Movistar/DIGI):** https://gist.github.com/ZakariaBenraddad/029a27bb3145ecbfa3c26a4bcfbd5ac3

### Verified External Publications & Tool Directories (2027)
- **CosyStream Audio Guides Podcast RSS (4 Setup Episodes):** https://www.cosystream.eu/podcast.xml
- **Google Sites 2027 FR/EU Hardware & Setup Hub:** https://sites.google.com/view/cosystream-guides-2027/accueil
- **Dev.to Engineering Post #1 (Offline M3U CLI + Chrome MV3 Extension):** https://dev.to/cosystream/building-an-offline-m3u-xtream-codes-toolkit-zero-dep-node-cli-chrome-mv3-extension-24e5
- **Dev.to Engineering Post #2 (HTTP 401/403/458, IPv6 DS-Lite & DNS Sinkholes):** https://dev.to/cosystream/debugging-http-401403458-ipv6-ds-lite-dns-sinkholes-in-smart-tv-media-players-2027-reference-5aoa
- **Hashnode Technical Write-Up (Why 80k-Line M3U Playlists Crash Smart TVs):** https://cosystream-tools.hashnode.dev/why-80-000-line-m3u-playlists-crash-smart-tvs-and-how-we-built-a-zero-upload-browser-slimmer
- **Substack Post #1 (2027 Smart TV & Streaming Box Checklist):** https://cosystream.substack.com/p/2027-smart-tv-and-streaming-box-checklist
- **Substack Post #2 (2027 Cord-Cutter Verification Checklist):** https://cosystream.substack.com/p/the-2027-cord-cutter-verification
- **Medium 2027 Firestick Alternatives & Vega OS Guide:** https://medium.com/@cosystream2026/best-firestick-alternatives-in-2027-surviving-amazon-vega-os-smart-tv-ram-limits-b4e63f684bdf
- **SaaSHub Listing (CosyStream M3U Playlist Checker):** https://www.saashub.com/cosystream-m3u-playlist-checker

---

## License

MIT — see [`LICENSE`](./LICENSE). Maintained with ❤️ for European cord-cutters by [CosyStream](https://www.cosystream.eu/?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools).
