#!/usr/bin/env node
/**
 * Zero-dependency M3U ↔ Xtream Codes Converter & Configuration Linter
 *
 * Dual-use developer/user utility for inspecting and converting standard
 * Xtream-formatted M3U playlist URLs (get.php?username=...&password=...)
 * into Xtream Codes API fields (serverUrl, username, password, epgUrl) and back,
 * while flagging common copy-paste configuration errors.
 *
 * CLI examples:
 *   node tools/m3u-to-xtream.mjs "http://host.example:8080/get.php?username=u&password=p&type=m3u_plus&output=ts"
 *   node tools/m3u-to-xtream.mjs --json "http://host.example:8080/get.php?username=u&password=p"
 *   node tools/m3u-to-xtream.mjs --to-m3u --server "http://host.example:8080" --user "u" --pass "p" --output m3u8
 */

import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

/**
 * Lint raw input URL or Xtream config fields for common IPTV player errors.
 * @param {{ rawUrl?: string, serverUrl?: string, username?: string, password?: string, output?: string, type?: string }} input
 * @returns {string[]} Array of actionable lint warnings
 */
export function lintXtreamConfig(input) {
  const warnings = [];

  if (typeof input.rawUrl === 'string') {
    if (input.rawUrl !== input.rawUrl.trim()) {
      warnings.push('Input URL contains leading or trailing whitespace (common TV keyboard copy-paste error causing 401/Authorization Failed).');
    }
    if (/\s/.test(input.rawUrl.trim())) {
      warnings.push('Input URL contains internal spaces. Remove spaces or percent-encode special characters.');
    }
    if (!/^https?:\/\//i.test(input.rawUrl.trim())) {
      warnings.push('Missing protocol prefix (http:// or https://). Assumed http:// during parsing.');
    }
  }

  if (typeof input.serverUrl === 'string') {
    const rawServer = input.serverUrl;
    if (rawServer !== rawServer.trim()) {
      warnings.push('Server URL contains leading or trailing whitespace.');
    }
    const trimmed = rawServer.trim();
    if (trimmed.endsWith('/')) {
      warnings.push('Server URL ends with a trailing slash ("/"). Some players (e.g., IPTV Smarters) reject trailing slashes.');
    }
    if (/^https:\/\//i.test(trimmed) && /:8080\b|:80\b|:25461\b/.test(trimmed)) {
      warnings.push('Server URL uses https:// with a typically plain-HTTP port (80/8080/25461). Verify whether your server expects http://.');
    }
    if (/^http:\/\//i.test(trimmed) && /:443\b/.test(trimmed)) {
      warnings.push('Server URL uses http:// on port 443. Port 443 normally requires https://.');
    }
    try {
      const u = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`);
      if (!u.port) {
        warnings.push('No explicit port detected in Server URL. That is valid for default ports (80/443), but double-check if your provider assigns a custom port like :8080 or :2086.');
      }
      if (u.pathname && u.pathname !== '/' && !u.pathname.endsWith('/get.php')) {
        warnings.push(`Unexpected path "${u.pathname}" in Server URL. Xtream API Host URLs should normally be scheme://host[:port] only.`);
      }
    } catch {
      warnings.push('Server URL is not a valid URL format.');
    }
  }

  if (typeof input.username === 'string') {
    if (input.username !== input.username.trim()) {
      warnings.push('Username contains leading or trailing whitespace.');
    }
    if (!input.username.trim()) {
      warnings.push('Username is empty.');
    }
  }

  if (typeof input.password === 'string') {
    if (input.password !== input.password.trim()) {
      warnings.push('Password contains leading or trailing whitespace.');
    }
    if (!input.password.trim()) {
      warnings.push('Password is empty.');
    }
  }

  if (input.output && !['ts', 'mpegts', 'm3u8', 'hls', 'rtmp'].includes(input.output.toLowerCase())) {
    warnings.push(`Unusual stream output format "${input.output}". Standard values are "ts" (MPEG-TS) or "m3u8" (HLS).`);
  }

  if (input.type && input.type.toLowerCase() === 'm3u') {
    warnings.push('Playlist type is "m3u" instead of "m3u_plus". Using "m3u_plus" includes group-title categories and channel logos.');
  }

  return warnings;
}

/**
 * Convert an Xtream-style M3U playlist URL into structured Xtream Codes credentials + EPG URL.
 * @param {string} rawUrl
 */
export function convertM3uToXtream(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    throw new Error('Provide a non-empty M3U URL string.');
  }

  const trimmed = rawUrl.trim();
  const normalizedInput = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(normalizedInput);
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`);
  }

  const username = parsed.searchParams.get('username') ?? parsed.searchParams.get('user') ?? '';
  const password = parsed.searchParams.get('password') ?? parsed.searchParams.get('pass') ?? '';
  const type = parsed.searchParams.get('type') ?? 'm3u_plus';
  const output = parsed.searchParams.get('output') ?? 'ts';

  const serverUrl = `${parsed.protocol}//${parsed.host}`;

  const warnings = lintXtreamConfig({
    rawUrl,
    serverUrl,
    username,
    password,
    output,
    type,
  });

  if (!parsed.pathname.toLowerCase().includes('get.php')) {
    warnings.push(`Path "${parsed.pathname}" does not end in "/get.php". Confirm this is an Xtream-compatible M3U URL.`);
  }

  if (!username || !password) {
    throw new Error('Could not extract both "username" and "password" query parameters from the M3U URL.');
  }

  const epgParams = new URLSearchParams({
    username: username.trim(),
    password: password.trim(),
  });
  const epgUrl = `${serverUrl}/xmltv.php?${epgParams.toString()}`;

  return {
    serverUrl,
    username: username.trim(),
    password: password.trim(),
    epgUrl,
    type,
    output,
    warnings,
  };
}

/**
 * Convert Xtream Codes credentials into a clean M3U Plus URL and XMLTV EPG URL.
 * @param {{ serverUrl: string, username: string, password: string, type?: string, output?: string }} config
 */
export function convertXtreamToM3u({ serverUrl, username, password, type = 'm3u_plus', output = 'ts' }) {
  if (!serverUrl || !username || !password) {
    throw new Error('serverUrl, username, and password are all required.');
  }

  const warnings = lintXtreamConfig({ serverUrl, username, password, type, output });

  const trimmedServer = serverUrl.trim().replace(/\/+$/, '');
  const withProto = /^https?:\/\//i.test(trimmedServer) ? trimmedServer : `http://${trimmedServer}`;

  let parsed;
  try {
    parsed = new URL(withProto);
  } catch {
    throw new Error(`Invalid serverUrl: "${serverUrl}"`);
  }

  const cleanServer = `${parsed.protocol}//${parsed.host}`;
  const cleanUser = username.trim();
  const cleanPass = password.trim();

  const m3uParams = new URLSearchParams({
    username: cleanUser,
    password: cleanPass,
    type,
    output,
  });
  const epgParams = new URLSearchParams({
    username: cleanUser,
    password: cleanPass,
  });

  return {
    serverUrl: cleanServer,
    username: cleanUser,
    password: cleanPass,
    m3uUrl: `${cleanServer}/get.php?${m3uParams.toString()}`,
    epgUrl: `${cleanServer}/xmltv.php?${epgParams.toString()}`,
    type,
    output,
    warnings,
  };
}

function printHelp() {
  console.log(`M3U ↔ Xtream Codes Converter & Linter (zero-dependency Node ESM)

Usage:
  1) M3U URL → Xtream Codes:
     node tools/m3u-to-xtream.mjs "<m3u_url>" [--json]

  2) Xtream Codes → M3U URL:
     node tools/m3u-to-xtream.mjs --to-m3u --server <url> --user <username> --pass <password> [--output ts|m3u8] [--type m3u_plus|m3u] [--json]

Options:
  --to-m3u         Convert Xtream fields into M3U + XMLTV EPG URLs
  --server <url>   Server URL (e.g. http://portal.example.com:8080)
  --user <name>    Xtream username
  --pass <secret>  Xtream password
  --output <fmt>   Stream output format: ts (default) or m3u8
  --type <type>    Playlist type: m3u_plus (default) or m3u
  --json           Output machine-readable JSON
  --help, -h       Show this help text

Online browser version:
  https://www.cosystream.eu/iptv-xtream-codes-m3u-guide?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools`);
}

function getFlagValue(args, flag) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  const eq = args.find((a) => a.startsWith(`${flag}=`));
  if (eq) return eq.slice(flag.length + 1);
  return undefined;
}

function runCli() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(0);
  }

  const asJson = args.includes('--json');
  const toM3u = args.includes('--to-m3u');

  try {
    if (toM3u) {
      const serverUrl = getFlagValue(args, '--server');
      const username = getFlagValue(args, '--user');
      const password = getFlagValue(args, '--pass');
      const output = getFlagValue(args, '--output') ?? 'ts';
      const type = getFlagValue(args, '--type') ?? 'm3u_plus';

      const result = convertXtreamToM3u({ serverUrl, username, password, type, output });
      if (asJson) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      console.log('=== Xtream Codes → M3U ===');
      console.log(`Server URL : ${result.serverUrl}`);
      console.log(`Username   : ${result.username}`);
      console.log(`Password   : ${result.password}`);
      console.log(`M3U URL    : ${result.m3uUrl}`);
      console.log(`EPG URL    : ${result.epgUrl}`);
      if (result.warnings.length > 0) {
        console.log('\nLint Warnings:');
        for (const w of result.warnings) console.log(`  [!] ${w}`);
      } else {
        console.log('\nLint Status: OK (0 warnings)');
      }
      return;
    }

    const positional = args.find((a) => !a.startsWith('--'));
    if (!positional) {
      throw new Error('Missing M3U URL argument. Run with --help for usage.');
    }

    const result = convertM3uToXtream(positional);
    if (asJson) {
      console.log(JSON.stringify(result, null, 2));
      return;
    }

    console.log('=== M3U → Xtream Codes ===');
    console.log(`Server URL : ${result.serverUrl}`);
    console.log(`Username   : ${result.username}`);
    console.log(`Password   : ${result.password}`);
    console.log(`EPG URL    : ${result.epgUrl}`);
    console.log(`Type/Out   : ${result.type} / ${result.output}`);
    if (result.warnings.length > 0) {
      console.log('\nLint Warnings:');
      for (const w of result.warnings) console.log(`  [!] ${w}`);
    } else {
      console.log('\nLint Status: OK (0 warnings)');
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

const isDirectRun = process.argv[1] && resolve(fileURLToPath(import.meta.url)) === resolve(process.argv[1]);
if (isDirectRun) {
  runCli();
}
