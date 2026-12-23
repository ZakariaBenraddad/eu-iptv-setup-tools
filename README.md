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

## CLI: `M3U ↔ Xtream Codes` Converter & Linter

Zero-dependency Node.js ESM utility ([`tools/m3u-to-xtream.mjs`](./tools/m3u-to-xtream.mjs)) that converts Xtream-backed M3U URLs (`get.php?username=...&password=...`) into structured Xtream Codes credentials (plus auto-derived `xmltv.php` EPG URL), rebuilds M3U links from Xtream fields, and lints common copy-paste mistakes.

### Parse M3U → Xtream Codes (+ Lint Warnings)
```bash
node tools/m3u-to-xtream.mjs "http://portal.example.com:8080/get.php?username=demo_user&password=demo_pass&type=m3u_plus&output=ts"
```

### JSON Output (for scripts & automation)
```bash
node tools/m3u-to-xtream.mjs --json "http://portal.example.com:8080/get.php?username=demo_user&password=demo_pass&type=m3u_plus&output=m3u8"
```

### Build Xtream Codes → M3U + XMLTV EPG URL
```bash
node tools/m3u-to-xtream.mjs --to-m3u --server "http://portal.example.com:8080" --user "demo_user" --pass "demo_pass" --output m3u8
```

### Programmatic ESM Usage
```js
import { convertM3uToXtream, convertXtreamToM3u, lintXtreamConfig } from './tools/m3u-to-xtream.mjs';

const parsed = convertM3uToXtream('http://portal.example.com:8080/get.php?username=alice&password=secret&type=m3u_plus&output=ts');
console.log(parsed);
// {
//   serverUrl: 'http://portal.example.com:8080',
//   username: 'alice',
//   password: 'secret',
//   epgUrl: 'http://portal.example.com:8080/xmltv.php?username=alice&password=secret',
//   type: 'm3u_plus',
//   output: 'ts',
//   warnings: []
// }
```

---

## Technical Documentation Included

- **[`docs/error-codes-reference.md`](./docs/error-codes-reference.md)** — Deep technical breakdown of TiviMate (`401`, `403`, `404`, `456`, `458`, `ParserException`, `HttpDataSourceException`), IPTV Smarters Pro (`Authorization Failed`), IBO Player / IBO Pro (`Playlist Empty`), and XMLTV EPG failure modes.
- **[`docs/eu-isp-buffering-checklist.md`](./docs/eu-isp-buffering-checklist.md)** — Engineering checklist for European residential broadband networks (MEO/NOS/Vodafone PT, Movistar/DIGI ES, Orange/Free/SFR FR, Ziggo/KPN/Odido NL, Telekom/Vodafone DE): Wi-Fi 5 GHz vs 2.4 GHz, Ethernet, IPv6 / DS-Lite, DNS (`1.1.1.1` / `8.8.8.8`), Hardware Decoding, and HLS vs MPEG-TS.
- **[`docs/buyer-testing-checklist.md`](./docs/buyer-testing-checklist.md)** — Independent 6-point technical evaluation protocol for testing European IPTV players and setups during a 24-hour window: 50fps peak-hour stress testing, ISP vs upstream hotspot isolation, XMLTV EPG latency/timezone verification, Smart TV M3U RAM budgets, and player security hygiene.

## 2-Minute Narrated Video Walkthroughs (`@CosyStreamGuides`)

- **Complete Setup Playlist (All 4 Guides):** https://www.youtube.com/playlist?list=PLHE3Cyzvsh8U
- **Firestick Downloader Codes 2026/2027 + Vega OS Warning:** https://youtu.be/W0_LkD1nI_A
- **Fix TiviMate Error 403, 458, 401 & Smarters Authorization Failed:** https://youtu.be/D3Yl70Pep34
- **IBO Pro Player (`iboproapp.com`) vs IBO Player (`iboiptv.com`) on Samsung, LG & Hisense:** https://youtu.be/35nS7BLaU4c
- **Apple TV 4K UHF Setup + True 50fps Live Sports Settings:** https://youtu.be/A1e_XO3PIIo

## Localized Quick-Reference Gists (6 European Languages)

- **English (EN):** https://gist.github.com/ZakariaBenraddad/350ee450e470943e54c032312e16dcb5
- **Português (PT — MEO/NOS/Vodafone):** https://gist.github.com/ZakariaBenraddad/87f502f31ad12a2a6206d142569c8d4d
- **Français (FR — Orange/Free/SFR):** https://gist.github.com/ZakariaBenraddad/0dc10bebec11893a74ef212ee2a215a9
- **Deutsch (DE — Telekom/Vodafone DS-Lite):** https://gist.github.com/ZakariaBenraddad/018253ddadff74e664f14d2afe2a0dbc
- **Nederlands (NL — Ziggo/KPN/Odido):** https://gist.github.com/ZakariaBenraddad/c12cd0512d791fcd53b053f980d19900
- **Español (ES — Movistar/DIGI):** https://gist.github.com/ZakariaBenraddad/029a27bb3145ecbfa3c26a4bcfbd5ac3

---

## License

MIT — see [`LICENSE`](./LICENSE). Maintained with ❤️ for European cord-cutters by [CosyStream](https://www.cosystream.eu/?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools).
