# Independent 6-Point European Streaming Technical Testing Checklist

This strictly technical, vendor-neutral engineering checklist outlines how to verify media-player performance, residential network routing, playlist memory safety, and EPG integrity during a 24-hour evaluation window on European hardware and broadband connections.

> **Interactive Web Edition:** [cosystream.eu/iptv-buyer-checklist](https://www.cosystream.eu/iptv-buyer-checklist?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
> **Browser-Local M3U RAM Slimmer:** [cosystream.eu/m3u-playlist-checker](https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
> **Disclaimer:** This documentation covers strictly media-player diagnostics, codec/frame-rate verification, and residential network testing. It contains zero playlists, zero streams, and zero credentials.

---

## 1. 50fps Peak-Hour Stress Testing (Avoid Off-Peak False Positives)

Testing a live stream at 11:00 CET on a weekday measures almost nothing about real-world evening capacity.

- **Test Window:** Benchmark live 1080p/4K feeds during European prime-time sports or evening peaks (`19:30–22:30 CET` or weekend afternoon windows).
- **Native European Frame Rate (`25fps / 50fps`):** European broadcast television is produced at `50Hz` (`25fps` / `50fps`). Check your media player's codec/stream info overlay (`TiviMate -> Info`, `UHF -> Stream Info`) to verify native `50fps` output rather than jittery `30fps` or `60fps` re-encodes.
- **Frame-Rate Matching:**
  - **Apple TV 4K (`UHF`):** Enable `Settings -> Video and Audio -> Match Content -> Match Frame Rate & Match Dynamic Range`.
  - **Fire OS / Android TV (`TiviMate` / `Sparkle TV`):** Enable **Auto Frame Rate (AFR)** and **Hardware Video Decoding (`HW`)**.
- **Sustained Bitrate Check:** True `4K HEVC` live sports require `15–25 Mbps` sustained throughput with low jitter. Watch for 15 continuous minutes during high-motion scenes without frame drops or audio drift.

---

## 2. ISP Routing vs Upstream Server Isolation (The 2-Minute Hotspot Test)

When a live stream stalls, isolate whether the bottleneck sits inside your home network/European ISP or on the remote server before changing hardware.

1. Confirm your streaming device is wired via **Ethernet** or locked to **5 GHz Wi-Fi** (never `2.4 GHz` Wi-Fi for live 4K streams).
2. If stalling persists during peak hours, temporarily switch the TV box or Firestick to a **4G/5G mobile hotspot** for 2 minutes:
   - **Plays smoothly on 5G mobile data:** The bottleneck is local router configuration or ISP peering/filtering (common on MEO/NOS IPv6 fallback, Vodafone DE DS-Lite CGNAT, Ziggo Safe Online, or Movistar match-window DNS filtering). Apply DNS `1.1.1.1` / `8.8.8.8`, disable IPv6, and test **HLS (`.m3u8`)** vs **MPEG-TS (`.ts`)**. See [`docs/eu-isp-buffering-checklist.md`](./eu-isp-buffering-checklist.md).
   - **Freezes identically on 5G mobile data:** The bottleneck is upstream server congestion or broken transcoding, not your home broadband.

---

## 3. XMLTV EPG Integrity & Timezone Verification

A clean player interface depends on lightweight, properly synchronized Electronic Program Guide (`XMLTV`) data.

- **Endpoint Health:** Confirm `xmltv.php` (or standalone `.xml.gz` EPG source) downloads cleanly without HTTP `502`/`504` timeouts or XML parse failures.
- **Timezone Alignment (`GMT / WET / CET`):** Verify program start times match your local European timezone without requiring per-channel manual offsets.
- **Refresh Weight:** Overly large uncompressed XMLTV files (100 MB+) can stall low-RAM Firesticks and Android TV sticks during background EPG refresh. Prefer compressed `.xml.gz` feeds and limit EPG retention to `1–3 days past / 2–3 days ahead` unless Catch-Up archive requires more.
- **Catch-Up Sync:** If evaluating Catch-Up playback, test scrubbing forward/backward on a completed program to confirm timestamp alignment and HLS segment seeking.

---

## 4. M3U Playlist Size & Smart TV RAM Limits

Built-in Smart TV operating systems (**Samsung Tizen**, **LG webOS**, **Hisense VIDAA**, **Philips Titan OS**) enforce strict per-app memory limits compared to dedicated boxes (`Apple TV 4K`, `Nvidia Shield`, `Formuler Z11`).

| Device Class | Practical Safe Playlist Size | Symptom When Exceeded |
| :--- | :---: | :--- |
| **Smart TVs (Tizen / webOS / VIDAA)** | `< 10,000–15,000` entries | `Playlist Empty`, infinite spinner, or app crash to home screen |
| **Fire TV Stick 4K / Entry Android TV** | `< 25,000–40,000` entries | Slow EPG indexing, sluggish category scrolling |
| **Apple TV 4K / Nvidia Shield / Formuler** | `50,000+` entries (Xtream API) | Minimal impact when using Xtream Codes API instead of raw `.m3u` |

- **Prefer Xtream Codes API Over Raw M3U:** Xtream Codes loads categories and metadata on demand instead of parsing a massive flat text file into RAM on boot. Convert and lint configurations locally with [`tools/m3u-to-xtream.mjs`](../tools/m3u-to-xtream.mjs).
- **Prune Unused Country Groups Locally:** Before uploading a large `.m3u` file to `iboproapp.com` or `iboiptv.com`, strip unused regions inside your browser using the zero-upload [M3U Inspector & Smart TV RAM Slimmer](https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools).

---

## 5. Player, Hardware & Security Hygiene

Protect your home network and streaming hardware from incompatible sticks, misconfigured portals, and unsafe APKs:

- **Avoid Modified/Cracked APKs:** Never sideload unverified "unlocked" or modded player APKs from chat groups. Install only official builds via App Stores or verified AFTVnews Downloader shortcodes (`TiviMate 272483`, `IPTV Smarters Pro 6468112`, `IBO Pro Player 481220`, `Sparkle TV 7090558`, `Televizo 474318`).
- **Verify Hardware OS Before Buying:** Amazon's **Fire TV Stick 4K Select** runs Linux-based **Vega OS** and blocks Android `.apk` sideloading completely. Use Fire OS sticks, Google TV / Android TV boxes, or Apple TV 4K (`UHF`) for full player compatibility.
- **Match the Exact Smart TV Web Portal:** **IBO Pro Player** uses `iboproapp.com`; classic **IBO Player** uses `iboiptv.com`. Never expose your device MAC address or Device Key in public forums.
- **Credential Hygiene:** Never paste live credentials into untrusted server-side web converters. Use open-source CLI scripts (`tools/m3u-to-xtream.mjs`) or 100% browser-local tools.

---

## 6. Protocol & Support Responsiveness Audit

Before finalizing any long-term configuration or setup workflow:

1. **Test Stream Format Flexibility:** Confirm your setup can cleanly toggle between **MPEG-TS (`.ts`)** (lowest latency on wired Ethernet) and **HLS (`.m3u8`)** (higher resilience on Wi-Fi or congested ISPs).
2. **Test Error-Code Recovery:** Confirm single-stream session locks (`HTTP 458`) release cleanly within 30–60 seconds when switching devices. See [`docs/error-codes-reference.md`](./error-codes-reference.md).
3. **Verify Support Response Time During Evaluation:** Ask one concrete technical question (such as User-Agent headers, HLS output, or bouquet pruning) during your 24-hour test window to verify real engineering support exists before committing.

---

### Related Tools & References
- [Interactive 6-Point European Testing Checklist](https://www.cosystream.eu/iptv-buyer-checklist?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- [Browser-Local M3U Inspector & Smart TV RAM Slimmer](https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- [60-Second Buffering Diagnostic](https://www.cosystream.eu/fix-iptv-buffering?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)
- [Error Codes Reference (`401`, `403`, `458`, `ParserException`)](./error-codes-reference.md)
