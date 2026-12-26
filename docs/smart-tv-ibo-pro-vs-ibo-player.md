# IBO Pro Player (`iboproapp.com`) vs IBO Player (`iboiptv.com`) — Samsung, LG, Hisense & Philips Smart TV Fix

The #1 cause of **"Playlist Empty"** on Samsung Tizen, LG webOS, and Hisense VIDAA Smart TVs is uploading a valid MAC address + Device Key to the wrong IBO web portal — or exceeding the TV's parser RAM limit with an unfiltered 80,000-line M3U file.

> **Interactive Tools & 2-Minute Video:**
> - Smart TV RAM Slimmer (100% browser-local): [cosystream.eu/m3u-playlist-checker](https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=docs_ibo&utm_campaign=eu-iptv-setup-tools)
> - IBO Player Setup Guide: [cosystream.eu/ibo-player-iptv](https://www.cosystream.eu/ibo-player-iptv?utm_source=github&utm_medium=docs_ibo&utm_campaign=eu-iptv-setup-tools)
> - 2-Min YouTube Walkthrough: [youtu.be/35nS7BLaU4c](https://youtu.be/35nS7BLaU4c)

---

## 1. Portal Comparison Table

| App Installed on TV | Official Management Portal | Firestick / Android TV Downloader Code | Smart TV Store Support |
| :--- | :--- | :---: | :--- |
| **IBO Pro Player** | **`iboproapp.com`** | `481220` (alt `834339`) | Samsung Tizen, LG webOS, Hisense VIDAA, Android TV, Apple TV |
| **IBO Player (Classic)** | **`iboiptv.com`** | — | Samsung Tizen, LG webOS, Android TV |

> Both portals accept identical MAC address syntax, so uploading to the wrong domain silently succeeds on the website while leaving the TV app blank! Always match the exact URL printed on your TV app's welcome screen.

## 2. Fixing Smart TV RAM Crashes ("Playlist Empty" / Infinite Spinner)

Built-in Smart TV OS apps typically receive far less heap RAM than a Firestick 4K Max or Apple TV 4K. An unfiltered worldwide `.m3u` with 80,000+ entries can expand to `>200 MB` in memory and abort loading.

**Two fast fixes:**
1. **Use `Add XC Playlist` (Xtream Codes API)** inside `iboproapp.com` instead of raw M3U whenever possible.
2. **Trim unused regions locally before upload** using our zero-dep CLI:
   ```bash
   node tools/m3u-slimmer.mjs playlist.m3u --keep "UK,PT,FR,SPORTS" --out slim-tv.m3u
   ```
   Or use the zero-install browser tool: [cosystream.eu/m3u-playlist-checker](https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=docs_ibo&utm_campaign=eu-iptv-setup-tools).
3. **Full Power Cycle:** Unplug the Smart TV from wall power for 30 seconds after saving the playlist so Tizen/webOS/VIDAA flushes stale cache.

## 3. Philips Titan OS Note

Philips Titan OS has severely limited native store player support compared to Android TV / Google TV. For reliable 4K/50fps playback on Titan OS TVs, pair with an external **Fire TV Stick 4K Max (Fire OS)**, **Xiaomi TV Box S**, or **Apple TV 4K**.
