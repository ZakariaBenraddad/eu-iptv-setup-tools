#!/usr/bin/env node
/**
 * Zero-dependency IPTV Player Error-Code CLI Decoder (TiviMate, Smarters, IBO Pro, EPG)
 *
 * Usage:
 *   node tools/error-lookup.mjs 403
 *   node tools/error-lookup.mjs 458
 *   node tools/error-lookup.mjs "playlist empty"
 *   node tools/error-lookup.mjs --list
 */

import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export const ERROR_DATABASE = [
  {
    code: '401',
    aliases: ['http 401', 'unauthorized', 'invalid credentials'],
    player: 'TiviMate / ExoPlayer',
    meaning: 'HTTP 401 Unauthorized — upstream server rejected login credentials.',
    causes: [
      'Trailing whitespace added by TV on-screen keyboard in username or password',
      'Typo between 0/O or l/I',
      'Expired or inactive subscription line',
    ],
    fixes: [
      'Re-type Username and Password manually via Xtream Codes API (avoid raw M3U)',
      'Verify zero trailing spaces and exact http:// vs https:// Server URL',
      'Lint your M3U URL with: node tools/m3u-to-xtream.mjs "<url>"',
    ],
  },
  {
    code: '403',
    aliases: ['http 403', 'forbidden', 'tivimate 403'],
    player: 'TiviMate / ExoPlayer',
    meaning: 'HTTP 403 Forbidden — server firewall or European ISP blocked the request.',
    causes: [
      'Portal blocks default TiviMate / ExoPlayer User-Agent header',
      'European ISP matchday DNS/SNI filtering (MEO, NOS, Movistar, Ziggo, Sky UK, Virgin)',
      'Upstream IP/country lock on the subscription',
    ],
    fixes: [
      'In TiviMate: Settings -> General -> User-Agent -> enter "VLC" or "IPTVSmartersPlayer"',
      'Switch device/router DNS to 1.1.1.1 / 8.8.8.8 and disable IPv6',
      'Run a 2-minute 5G phone hotspot test to isolate home ISP blocking from server load',
    ],
  },
  {
    code: '404',
    aliases: ['http 404', 'not found', 'tivimate 404'],
    player: 'TiviMate / ExoPlayer',
    meaning: 'HTTP 404 Not Found — stream ID or endpoint path does not exist.',
    causes: [
      'Outdated local channel list after provider updated stream IDs',
      'Extra path (/get.php or /c/) accidentally pasted into Xtream Server URL field',
    ],
    fixes: [
      'Run Update Playlist inside TiviMate Settings -> Playlists',
      'Keep Xtream Server URL strictly scheme://host:port with no trailing slash or path',
    ],
  },
  {
    code: '456',
    aliases: ['458', 'http 456', 'http 458', 'tivimate 458', 'tivimate 456', 'connection limit'],
    player: 'TiviMate / ExoPlayer',
    meaning: 'HTTP 456 / 458 — simultaneous stream slot conflict or ghost session lock.',
    causes: [
      'Second TV, phone, or background app still holds the single active stream slot',
      'Zombie TCP session left open after rapid channel zapping or app crash',
    ],
    fixes: [
      'Force Stop the player on every other device in the house',
      'Wait 60-90 seconds for the ghost session timeout to clear, then retry',
      'Use a dedicated second connection if streaming in two rooms simultaneously',
    ],
  },
  {
    code: 'ParserException',
    aliases: ['unrecognizedinputformatexception', 'parser', 'parserexception'],
    player: 'TiviMate / Android ExoPlayer',
    meaning: 'Player received non-media output (HTML block page or incompatible container).',
    causes: [
      'ISP returned an HTML block/redirect page instead of a video transport stream',
      'MPEG-TS (.ts) packet drops on Wi-Fi causing decoder resync failure',
    ],
    fixes: [
      'Switch Stream Output Format from MPEG-TS (.ts) to HLS (.m3u8) in Xtream Codes Parameters',
      'Switch from raw M3U URL to Xtream Codes API login',
      'Test Cloudflare DNS 1.1.1.1 + disable IPv6',
    ],
  },
  {
    code: 'HttpDataSourceException',
    aliases: ['httpdatasourceexception', 'datasource', 'timeout'],
    player: 'TiviMate / Android ExoPlayer',
    meaning: 'Transport-layer TCP/TLS connection failure or DNS timeout.',
    causes: [
      'Using https:// on a plain-HTTP port (:8080, :25461)',
      'Router IPv6 or Vodafone DE DS-Lite blackhole',
      '2.4 GHz Wi-Fi packet loss',
    ],
    fixes: [
      'Verify exact http:// vs https:// protocol and port',
      'Disable IPv6 on router/TV box and set manual DNS 1.1.1.1',
      'Connect via Ethernet or 5 GHz Wi-Fi and reboot router',
    ],
  },
  {
    code: 'Authorization Failed',
    aliases: ['smarters', 'auth failed', 'invalid details'],
    player: 'IPTV Smarters Pro',
    meaning: 'Xtream Codes API handshake rejected by server.',
    causes: [
      'Trailing "/" at the end of Server URL',
      'Raw M3U link pasted into the Xtream Server URL field',
      'Wrong protocol (https instead of http) or trailing space',
    ],
    fixes: [
      'Extract exact Server URL, Username, and Password with tools/m3u-to-xtream.mjs',
      'Remove any trailing slash from Server URL (use http://host:port)',
      'Clear app cache and re-add the user profile',
    ],
  },
  {
    code: 'Playlist Empty',
    aliases: ['ibo', 'iboproapp', 'iboiptv', 'no channels'],
    player: 'IBO Pro Player / IBO Player (Samsung, LG, Hisense)',
    meaning: 'TV app loaded zero channels after portal upload.',
    causes: [
      'Uploaded to the wrong web portal: IBO Pro uses iboproapp.com; classic IBO Player uses iboiptv.com',
      'Unfiltered 80,000+ channel M3U exceeded Smart TV RAM limit',
    ],
    fixes: [
      'Confirm the exact portal URL shown on your TV app welcome screen (iboproapp.com vs iboiptv.com)',
      'Add playlist via Xtream Codes (Add XC Playlist) instead of raw M3U',
      'Slim large M3U files first with: node tools/m3u-slimmer.mjs playlist.m3u --keep "UK,EU" --out slim.m3u',
      'Power-cycle the TV (unplug 30 seconds) to clear Tizen/webOS/VIDAA cache',
    ],
  },
  {
    code: 'EPG No Information',
    aliases: ['epg', 'no information', 'tv guide', 'xmltv'],
    player: 'All Players (TiviMate, IBO Pro, UHF, Smarters)',
    meaning: 'Electronic Program Guide failed to populate or shows shifted times.',
    causes: [
      'Corrupted EPG cache or missing xmltv.php URL',
      'TV system timezone or Daylight Saving Time offset mismatch',
    ],
    fixes: [
      'Clear EPG cache and run Update EPG inside player settings',
      'Use Xtream Codes API so xmltv.php maps automatically',
      'Adjust EPG Time Offset (+/- 1h) inside player settings for CET/WET alignment',
    ],
  },
];

export function lookupError(query) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return [];
  return ERROR_DATABASE.filter(
    (entry) =>
      entry.code.toLowerCase().includes(q) ||
      entry.player.toLowerCase().includes(q) ||
      entry.meaning.toLowerCase().includes(q) ||
      entry.aliases.some((a) => a.includes(q) || q.includes(a)),
  );
}

function runCli() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`IPTV Player Error-Code CLI Decoder (zero-dependency Node ESM)

Usage:
  node tools/error-lookup.mjs <code-or-symptom>
  node tools/error-lookup.mjs --list

Examples:
  node tools/error-lookup.mjs 403
  node tools/error-lookup.mjs 458
  node tools/error-lookup.mjs "playlist empty"

Interactive browser decoder (8 languages):
  https://www.cosystream.eu/iptv-error-codes?utm_source=github&utm_medium=cli&utm_campaign=eu-iptv-setup-tools`);
    process.exit(0);
  }

  if (args.includes('--list')) {
    for (const e of ERROR_DATABASE) {
      console.log(`- ${e.code.padEnd(24)} [${e.player}] — ${e.meaning}`);
    }
    return;
  }

  const query = args.join(' ');
  const matches = lookupError(query);
  if (matches.length === 0) {
    console.log(`No match for "${query}". Run --list to see all supported codes.`);
    process.exit(1);
  }

  for (const m of matches) {
    console.log(`\n=== ${m.code} (${m.player}) ===`);
    console.log(`Meaning : ${m.meaning}`);
    console.log('Causes  :');
    for (const c of m.causes) console.log(`  - ${c}`);
    console.log('Fixes   :');
    m.fixes.forEach((f, idx) => console.log(`  ${idx + 1}. ${f}`));
  }
  console.log('\nInteractive web decoder: https://www.cosystream.eu/iptv-error-codes?utm_source=github&utm_medium=cli&utm_campaign=eu-iptv-setup-tools');
}

const isDirectRun = process.argv[1] && resolve(fileURLToPath(import.meta.url)) === resolve(process.argv[1]);
if (isDirectRun) {
  runCli();
}
