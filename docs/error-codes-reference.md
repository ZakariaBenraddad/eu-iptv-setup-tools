# IPTV Player Error-Code Technical Reference (2026/2027)

A diagnostic reference covering HTTP status codes, ExoPlayer exceptions, Smarters login failures, IBO portal mismatches, and XMLTV EPG errors across European streaming setups.

> **Interactive Web Decoder:** Look up any error interactively at [cosystream.eu/iptv-error-codes](https://www.cosystream.eu/iptv-error-codes?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools).

---

## 1. TiviMate (Android TV & Fire OS)

TiviMate wraps Android's ExoPlayer (`androidx.media3`). Most numeric errors directly mirror the upstream HTTP response code returned by the portal or CDN edge.

| Error Code / Exception | Technical Meaning | Common Root Causes | Exact Resolution Steps |
| :--- | :--- | :--- | :--- |
| **HTTP `401` Unauthorized** | Upstream portal rejected credentials. | 1. Trailing space inserted by TV on-screen keyboard.<br>2. Wrong character (`0` vs `O`, `l` vs `I`).<br>3. Expired or suspended subscription line. | 1. Re-enter **Username** and **Password** manually.<br>2. Check for trailing whitespace.<br>3. Confirm line expiry date in Settings → Playlists → Xtream Codes Parameters. |
| **HTTP `403` Forbidden** | Server or ISP refused the request despite valid format. | 1. Portal blocks default ExoPlayer/TiviMate `User-Agent`.<br>2. European ISP DNS/SNI block during live football.<br>3. IP/country lock on the server side. | 1. Open **Settings → General → User-Agent** and set to `VLC` or `IPTVSmartersPro`.<br>2. Switch DNS to `1.1.1.1` / `8.8.8.8` and disable IPv6.<br>3. Test over mobile hotspot to isolate ISP blocking. |
| **HTTP `404` Not Found** | Requested endpoint or stream ID does not exist. | 1. Outdated channel list after server reshuffle.<br>2. Typo in Server URL path (e.g. extra `/c/` or `/get.php` inside Xtream Host field). | 1. Run **Update Playlist** inside TiviMate.<br>2. Strip everything after `scheme://host:port` in Xtream Codes Parameters.<br>3. Try an alternate backup channel feed (e.g. FHD/HEVC/50fps variant). |
| **HTTP `456` / `458`** | Concurrent session limit or connection slot conflict. | 1. Another TV/phone is still holding an active stream session.<br>2. Zombie TCP session after abrupt app crash.<br>3. Single-connection line used on 2 devices simultaneously. | 1. Fully **Force Stop** the player on all other household devices.<br>2. Wait 60–90 seconds for the server session timeout to clear.<br>3. Upgrade to a multi-screen (2-connection) subscription if watching in two rooms. |
| **`ParserException`** | ExoPlayer received non-media data where a playlist or transport stream was expected. | 1. Portal returned an HTML error/block page instead of `.m3u` or `.ts`.<br>2. Malformed M3U query string.<br>3. Incompatible output container (`ts` vs `m3u8`). | 1. Switch from M3U URL to **Xtream Codes API**.<br>2. Switch stream format between **MPEG-TS** and **HLS** (`Settings → Playlists → Xtream Codes Parameters → Output format`).<br>3. Lint your M3U URL with `node tools/m3u-to-xtream.mjs "<url>"`. |
| **`HttpDataSourceException`** | Transport-layer socket failure, TLS mismatch, or timeout. | 1. Using `https://` on a plain HTTP port (e.g. `:8080`).<br>2. Router/ISP IPv6 routing blackhole.<br>3. Wi-Fi packet loss or DNS resolution failure. | 1. Verify exact `http://` vs `https://` protocol and port.<br>2. Disable IPv6 on router/device and switch DNS to `1.1.1.1`.<br>3. Reboot router + Firestick/Android TV box. |

---

## 2. IPTV Smarters Pro

| Error Message | Common Root Causes | Exact Resolution Steps |
| :--- | :--- | :--- |
| **`Authorization Failed`** | 1. Trailing slash `/` at end of Server URL.<br>2. Wrong protocol (`https://` instead of `http://`).<br>3. Missing port number.<br>4. Extra trailing space in username/password. | 1. Enter Server URL strictly as `http://host:port` (no trailing `/`).<br>2. Verify credentials with `tools/m3u-to-xtream.mjs`.<br>3. Clear app cache or delete & re-add the user profile. |
| **`Invalid Details`** | 1. M3U URL pasted into the Xtream Codes Server URL field.<br>2. Typo in credentials. | Extract the base `serverUrl`, `username`, and `password` from your M3U URL using `node tools/m3u-to-xtream.mjs "<m3u>"`. |
| **`Playback Error — Reconnects in 3s`** | 1. Codec mismatch on 4K/HEVC stream.<br>2. ISP throttling or unstable 2.4 GHz Wi-Fi. | 1. Go to **Settings → Player Selection** and switch between Built-in ExoPlayer and VLC/External Player.<br>2. Switch **Stream Format** between `HLS (.m3u8)` and `MPEGTS (.ts)`.<br>3. Enable **Hardware Decoder**. |

---

## 3. IBO Pro Player & IBO Player (Samsung Tizen, LG webOS, Hisense VIDAA)

| Error Message | Common Root Causes | Exact Resolution Steps |
| :--- | :--- | :--- |
| **`Playlist Empty` / `No Channels Loaded`** | **#1 Cause:** Playlist uploaded to the wrong portal (`iboproapp.com` vs `iboiptv.com`). | 1. Check the exact app icon/name on your TV:<br>&nbsp;&nbsp;• **IBO Pro Player** (Downloader code `481220` / `834339`) → **`iboproapp.com`**<br>&nbsp;&nbsp;• **IBO Player** (classic) → **`iboiptv.com`**<br>2. Log in with the on-screen **MAC Address** and **Device Key**.<br>3. Re-add via Xtream Codes (`Add XC Playlist`), save, and completely restart the TV app (unplug TV for 10 seconds if needed). |
| **`MAC Address Expired / Trial Ended`** | The IBO player app itself is a paid third-party media player with a 7-day app trial (separate from your IPTV service). | Activate the IBO player license once inside its official portal, or switch to a free player if using a Firestick/Android TV box. |

---

## 4. EPG (Electronic Program Guide) & XMLTV Issues

| Symptom | Root Cause | Resolution |
| :--- | :--- | :--- |
| **`No Information` across all channels** | 1. Stale/corrupted EPG cache.<br>2. Missing XMLTV URL on M3U playlists.<br>3. Outdated device date/time. | 1. **Clear EPG cache** in player settings, then trigger **Update EPG**.<br>2. Switch from M3U to **Xtream Codes API** (auto-maps `xmltv.php`).<br>3. Confirm TV date/time and timezone are set to **Automatic (Network-provided)**. |
| **Program times shifted by ±1 or ±2 hours** | Daylight Saving Time (CET/CEST or WET/WEST) offset mismatch. | Set **EPG Time Offset** inside your player's EPG settings (typically `+1:00` or `-1:00`) rather than changing the TV system clock. |

---

*See also: [European ISP Buffering Checklist](./eu-isp-buffering-checklist.md) · [Interactive Error Decoder](https://www.cosystream.eu/iptv-error-codes?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools)*
