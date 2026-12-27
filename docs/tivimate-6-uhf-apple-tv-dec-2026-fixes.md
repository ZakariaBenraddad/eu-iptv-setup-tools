# TiviMate 6.0 (Walmart Onn 4K / LG OLED) & Apple TV 4K UHF Troubleshooting Fixes (Late 2026 / 2027)

> **Scope:** 100% legal, dual-use player engineering notes covering the top late-December 2026 / 2027 media-player bugs reported across `TiviMate 6.0`, `UHF` on Apple TV 4K, and `Google TV Streamer / LG OLED`. Zero playlists, streams, or credentials are hosted here.

---

## 1. TiviMate 6.0: Waking Paused / Frozen on Walmart Onn 4K Plus & Google TV

**Symptom:** After updating to **TiviMate 6.0**, Nvidia Shield Pro continues working normally, but **Walmart Onn 4K Plus / Onn 4K Pro** or budget Google TV sticks wake up paused/frozen on the last watched channel.

**Root Cause:** TiviMate 6.0's updated wake/resume and timeshift state hooks conflict with Google TV low-power suspend decoder re-initialization on Amlogic/Realtek SoCs.

**3-Step Fix:**
1. Open **TiviMate → Settings → General** and **turn OFF `Turn on last channel on app start`** (and disable auto-start on boot if enabled).
2. Go to **Android / Google TV Settings → Apps → TiviMate → Clear Cache** (do **not** clear data) → full power reboot of the Onn 4K box.
3. Under **TiviMate → Settings → Playlists → [Your Playlist] → Xtream Codes Parameters → Output Format**, toggle from `MPEG-TS` to **`HLS (.m3u8)`** if freeze recurs after waking from sleep.

Full interactive diagnostic: [IPTV Error-Code Decoder](https://www.cosystream.eu/iptv-error-codes?utm_source=github&utm_medium=pages&utm_campaign=reddit-fixes-2027) · [TiviMate 6.0 Setup Guide](https://www.cosystream.eu/tivimate-iptv?utm_source=github&utm_medium=pages&utm_campaign=reddit-fixes-2027).

---

## 2. Apple TV 4K UHF: Audio Drops After 1–3 Minutes on 4K UHD Channels

**Symptom:** Live 4K UHD channels play audio cleanly in preview and for the first 1–3 minutes in **UHF** on Apple TV 4K, then go completely silent (while the exact same stream works on Formuler Z11 or Android TV).

**Root Cause:** tvOS **Dolby Atmos / multi-track AC3/EAC3 passthrough** conflicts with live HEVC broadcast audio timestamp resets inside `KSPlayer / Metal`.

**3-Step Fix:**
1. In **UHF Settings → Player Engine**, switch from `KSPlayer` to **`VLCKit`** (or toggle **Audio Passthrough: OFF**) and test the same 4K channel for 5 minutes.
2. On **Apple TV 4K**, open **Settings → Video and Audio → Audio Format → Change Format: ON**, select **Dolby Digital 5.1** (or **Stereo** for soundbars/TV speakers), and turn off Atmos temporarily to confirm passthrough isolation.
3. Keep **Settings → Video and Audio → Match Content → Match Frame Rate: ON** and verify DNS `1.1.1.1` over Ethernet or 5 GHz Wi-Fi.

Complete Apple TV 4K tuning guide: [Apple TV 4K UHF Guide (2027)](https://www.cosystream.eu/uhf-iptv-apple-tv?utm_source=github&utm_medium=pages&utm_campaign=reddit-fixes-2027).

---

## 3. Apple TV / iOS UHF: EPG Shows `"Incorrect Format"` (While TiviMate Works Fine)

**Symptom:** Entering the exact same credentials loads EPG cleanly in TiviMate on Firestick, while **UHF** (or Smarters on Apple devices) rejects the guide with **`Incorrect Format`**.

**Root Cause:** Apple's native `XMLParser` enforces strict XMLTV compliance — rejecting unescaped XML characters, broken `gzip` headers, HTTP→HTTPS redirects, or malformed custom EPG URLs that Android's lenient parser ignores.

**3-Step Fix:**
1. Delete any manually pasted custom EPG URL and re-add the playlist strictly via **Xtream Codes API** (`Server URL`, `Username`, `Password`) with zero trailing whitespace.
2. Verify `http://` vs `https://` and generate a clean `xmltv.php` endpoint locally in your browser via the [Free M3U ↔ Xtream Codes Converter](https://www.cosystream.eu/iptv-xtream-codes-m3u-guide?utm_source=github&utm_medium=pages&utm_campaign=reddit-fixes-2027).
3. Force-close UHF, clear EPG cache, reload from one primary Apple device, then allow **iCloud Sync** to push the healthy EPG state to Apple TV 4K.

---

## 4. LG OLED (C6 / C4 / G4) + Google TV Streamer 4K: 24fps Movie Stutter & Slow Channel Zapping

**24fps OLED Judder Fix:**
- Enable **TiviMate → Settings → Playback → Auto Frame Rate (AFR) → Switch frame rate: ON** (and enable **Match Content Frame Rate: Seamless / Always** in Google TV Display settings).
- On **LG OLED**, open **Picture → Advanced Settings → Clarity**: set **Real Cinema / Cinema Screen: ON** and **TruMotion: OFF** (or *Cinematic Movement*) — OLED instantaneous pixel response magnifies 3:2 pulldown stutter whenever `60Hz` output plays `23.976fps` cinema.

**Faster Channel Switching (Eliminate Long Spinner):**
- Set **TiviMate → Settings → Playback → Buffer Size: `Small`** (or `None` on wired gigabit Ethernet — `Large`/`Very Large` forces multi-second pre-buffering on every zap).
- Keep **`MPEG-TS (.ts)`** on clean wired fiber (lowest zap latency) and switch to **`HLS (.m3u8)`** only when an ISP drops UDP/TCP bursts.
- In the USA/Canada, disable **Xfinity Advanced Security** / **Spectrum Security Shield** and set DNS to **`1.1.1.1`** ([USA 2027 Setup Guide](https://www.cosystream.eu/iptv-united-states?utm_source=github&utm_medium=pages&utm_campaign=reddit-fixes-2027) · [Canada & Québec 2027 Guide](https://www.cosystream.eu/fr/iptv-canada?utm_source=github&utm_medium=pages&utm_campaign=reddit-fixes-2027)).
