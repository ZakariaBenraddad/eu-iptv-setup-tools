#!/usr/bin/env node
/**
 * Zero-dependency M3U Playlist Inspector & Smart TV RAM Slimmer (Node.js 18+ ESM)
 *
 * Inspects local .m3u / .m3u8 files, estimates Smart TV parser memory footprint
 * (Samsung Tizen, LG webOS, Hisense VIDAA, Philips Titan OS), lists group-title
 * categories, and optionally exports a trimmed playlist keeping only selected groups.
 *
 * 100% local execution — no playlist data or URLs ever leave your machine.
 *
 * CLI examples:
 *   node tools/m3u-slimmer.mjs playlist.m3u
 *   node tools/m3u-slimmer.mjs playlist.m3u --top 25
 *   node tools/m3u-slimmer.mjs playlist.m3u --keep "UK,PT,SPORTS" --out slim-tv.m3u
 *   node tools/m3u-slimmer.mjs playlist.m3u --no-vod --keep "EU,DE,FR" --out live-only.m3u
 */

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

/**
 * Parse an M3U/M3U8 string into header + entry records.
 * @param {string} text
 */
export function parseM3u(text) {
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  let header = '#EXTM3U';
  const entries = [];
  let pendingMeta = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('#EXTM3U')) {
      header = line;
      continue;
    }
    if (line.startsWith('#')) {
      pendingMeta.push(line);
      continue;
    }

    const extinf = pendingMeta.find((l) => l.startsWith('#EXTINF:')) ?? '';
    const groupMatch = extinf.match(/group-title="([^"]*)"/i);
    const group = (groupMatch?.[1] ?? 'Ungrouped').trim() || 'Ungrouped';
    const commaIdx = extinf.lastIndexOf(',');
    const name = commaIdx !== -1 ? extinf.slice(commaIdx + 1).trim() : line;
    const isVod = /\/(?:movie|series)\//i.test(line) || /\.(?:mp4|mkv|avi)(?:\?|$)/i.test(line);

    entries.push({
      meta: pendingMeta,
      url: line,
      group,
      name,
      isVod,
    });
    pendingMeta = [];
  }

  return { header, entries };
}

/**
 * Summarize playlist size, group breakdown, and Smart TV RAM risk.
 * @param {{ header: string, entries: Array<{ group: string, isVod: boolean }> }} parsed
 * @param {number} rawBytes
 */
export function inspectPlaylist(parsed, rawBytes) {
  const groups = new Map();
  let vodCount = 0;
  let liveCount = 0;

  for (const entry of parsed.entries) {
    if (entry.isVod) vodCount++;
    else liveCount++;
    groups.set(entry.group, (groups.get(entry.group) ?? 0) + 1);
  }

  const total = parsed.entries.length;
  // Built-in Smart TV web engines (Tizen/webOS/VIDAA) typically expand M3U text ~10-14x in JS/DOM objects.
  const estimatedRamMb = Math.round(((rawBytes * 12) / (1024 * 1024)) * 10) / 10;
  let smartTvRisk = 'LOW (Safe for Samsung Tizen, LG webOS, Hisense VIDAA & Firestick)';
  if (total > 45000 || estimatedRamMb > 180) {
    smartTvRisk = 'HIGH (Likely to freeze or show "Playlist Empty" on Smart TVs — trim unused country groups)';
  } else if (total > 20000 || estimatedRamMb > 90) {
    smartTvRisk = 'MEDIUM (Noticeable EPG/load delay on older Smart TVs — consider removing unused regions or VOD)';
  }

  const sortedGroups = [...groups.entries()].sort((a, b) => b[1] - a[1]);

  return {
    totalEntries: total,
    liveChannels: liveCount,
    vodAndSeries: vodCount,
    groupCount: groups.size,
    rawSizeMb: Math.round((rawBytes / (1024 * 1024)) * 100) / 100,
    estimatedRamMb,
    smartTvRisk,
    groups: sortedGroups,
  };
}

/**
 * Filter parsed M3U entries by comma-separated case-insensitive group substrings and optional VOD exclusion.
 */
export function filterPlaylist(parsed, { keepPatterns = [], dropPatterns = [], excludeVod = false } = {}) {
  const keeps = keepPatterns.map((p) => p.trim().toLowerCase()).filter(Boolean);
  const drops = dropPatterns.map((p) => p.trim().toLowerCase()).filter(Boolean);

  const filtered = parsed.entries.filter((entry) => {
    if (excludeVod && entry.isVod) return false;
    const g = entry.group.toLowerCase();
    if (keeps.length > 0 && !keeps.some((k) => g.includes(k))) return false;
    if (drops.length > 0 && drops.some((d) => g.includes(d))) return false;
    return true;
  });

  const lines = [parsed.header];
  for (const e of filtered) {
    lines.push(...e.meta, e.url);
  }

  return {
    count: filtered.length,
    output: `${lines.join('\n')}\n`,
  };
}

function getFlag(args, flag) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  const eq = args.find((a) => a.startsWith(`${flag}=`));
  return eq ? eq.slice(flag.length + 1) : undefined;
}

function printHelp() {
  console.log(`M3U Playlist Inspector & Smart TV RAM Slimmer (zero-dependency Node ESM)

Usage:
  node tools/m3u-slimmer.mjs <input.m3u> [options]

Options:
  --top <n>           Show top N group-title categories (default: 20)
  --keep <list>       Comma-separated group-title substrings to keep (e.g. "UK,PT,SPORTS")
  --drop <list>       Comma-separated group-title substrings to exclude
  --no-vod            Remove VOD / Series entries and keep live streams only
  --out <file.m3u>    Write trimmed M3U playlist to disk
  --json              Emit inspection summary as JSON
  --help, -h          Show help

Browser-local web UI (zero install):
  https://www.cosystream.eu/m3u-playlist-checker?utm_source=github&utm_medium=cli&utm_campaign=eu-iptv-setup-tools`);
}

async function runCli() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(0);
  }

  const inputPath = args.find((a) => !a.startsWith('-'));
  if (!inputPath) {
    console.error('Error: Provide a path to an .m3u or .m3u8 file.');
    process.exit(1);
  }

  const raw = await readFile(resolve(inputPath), 'utf8');
  const rawBytes = Buffer.byteLength(raw, 'utf8');
  const parsed = parseM3u(raw);
  const stats = inspectPlaylist(parsed, rawBytes);

  const keepRaw = getFlag(args, '--keep');
  const dropRaw = getFlag(args, '--drop');
  const outPath = getFlag(args, '--out');
  const excludeVod = args.includes('--no-vod');
  const topN = Number(getFlag(args, '--top') ?? '20');
  const asJson = args.includes('--json');

  let trimResult = null;
  if (keepRaw || dropRaw || excludeVod || outPath) {
    trimResult = filterPlaylist(parsed, {
      keepPatterns: keepRaw ? keepRaw.split(',') : [],
      dropPatterns: dropRaw ? dropRaw.split(',') : [],
      excludeVod,
    });
    if (outPath) {
      await writeFile(resolve(outPath), trimResult.output, 'utf8');
    }
  }

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          ...stats,
          groups: stats.groups.slice(0, topN).map(([name, count]) => ({ name, count })),
          trimmed: trimResult
            ? {
                keptEntries: trimResult.count,
                removedEntries: stats.totalEntries - trimResult.count,
                outputFile: outPath ? resolve(outPath) : null,
              }
            : null,
        },
        null,
        2,
      ),
    );
    return;
  }

  console.log('=== M3U Playlist Inspection ===');
  console.log(`Total Entries   : ${stats.totalEntries.toLocaleString()}`);
  console.log(`Live Channels   : ${stats.liveChannels.toLocaleString()}`);
  console.log(`VOD / Series    : ${stats.vodAndSeries.toLocaleString()}`);
  console.log(`Groups          : ${stats.groupCount.toLocaleString()}`);
  console.log(`File Size       : ${stats.rawSizeMb} MB`);
  console.log(`Est. TV RAM     : ~${stats.estimatedRamMb} MB`);
  console.log(`Smart TV Risk   : ${stats.smartTvRisk}`);
  console.log(`\nTop ${Math.min(topN, stats.groups.length)} Categories:`);
  for (const [name, count] of stats.groups.slice(0, topN)) {
    console.log(`  ${String(count).padStart(7)}  ${name}`);
  }

  if (trimResult) {
    const pct = stats.totalEntries ? Math.round(((stats.totalEntries - trimResult.count) / stats.totalEntries) * 100) : 0;
    console.log('\n=== Smart TV RAM Slimmer Result ===');
    console.log(`Kept Entries    : ${trimResult.count.toLocaleString()} (-${pct}% lighter)`);
    if (outPath) console.log(`Saved Output    : ${resolve(outPath)}`);
    else console.log('Tip             : Add --out slim.m3u to write the filtered playlist.');
  }
}

const isDirectRun = process.argv[1] && resolve(fileURLToPath(import.meta.url)) === resolve(process.argv[1]);
if (isDirectRun) {
  runCli().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
}
