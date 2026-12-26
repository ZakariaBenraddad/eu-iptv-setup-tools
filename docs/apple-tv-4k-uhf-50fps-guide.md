# Apple TV 4K + UHF App: True 50fps European Sports Setup Guide (2026/2027)

Technical walkthrough for eliminating 60Hz/50fps motion judder on Apple TV 4K using the native App Store **UHF** player, Xtream Codes API, and iCloud Sync.

> **Interactive Guide & 2-Minute Video:**
> - Full Web Guide: [cosystream.eu/uhf-iptv-apple-tv](https://www.cosystream.eu/uhf-iptv-apple-tv?utm_source=github&utm_medium=docs_uhf&utm_campaign=eu-iptv-setup-tools)
> - 2-Min YouTube Walkthrough: [youtu.be/A1e_XO3PIIo](https://youtu.be/A1e_XO3PIIo)

---

## 1. Why European Football Looks Choppy by Default on Apple TV 4K

European broadcasts (Premier League, Champions League, LaLiga, Bundesliga, Serie A, Liga Portugal, Formula 1) transmit natively at **25fps / 50fps**. Out of the box, Apple TV 4K outputs **60Hz**, forcing `50 → 60` frame pulldown that creates visible camera-pan stutter.

## 2. Exact tvOS Settings for Silky 50fps Motion

1. Open **Apple TV Settings → Video and Audio → Format**: select `4K SDR 50Hz` (or keep `4K SDR 60Hz` and let Match Content switch automatically).
2. Open **Settings → Video and Audio → Match Content**:
   - **Match Dynamic Range:** `ON`
   - **Match Frame Rate:** `ON`
3. Verify your TV HDMI port has **Game Mode / TruMotion** set cleanly (disable aggressive motion interpolation when outputting native 50Hz).

## 3. Zero-Typing UHF Configuration via iPhone & iCloud Sync

1. Install **UHF** from the App Store on both **iPhone/iPad** and **Apple TV 4K** under the same Apple ID.
2. Add your playlist on iPhone using **Xtream Codes API** (`Server URL`, `Username`, `Password`) — faster EPG loading and cleaner VOD categories than raw M3U.
3. Enable **iCloud Sync** in UHF settings so favorites, hidden groups, and continue-watching state appear automatically on Apple TV 4K without typing URLs on the Siri Remote.
4. Keep **Hardware Acceleration / Metal (KSPlayer)** active for 4K HEVC streams.

## 4. Matchday Network Polish

- Connect Apple TV 4K via **Gigabit Ethernet** (or lock to **5 GHz Wi-Fi**).
- Configure manual DNS **`1.1.1.1`** under `Settings → Network → Configure DNS → Manual`.
- If streams drop every 30–60s on European fiber, test **HLS (`.m3u8`)** output and verify your home network with [cosystream.eu/fix-iptv-buffering](https://www.cosystream.eu/fix-iptv-buffering?utm_source=github&utm_medium=docs_uhf&utm_campaign=eu-iptv-setup-tools).
