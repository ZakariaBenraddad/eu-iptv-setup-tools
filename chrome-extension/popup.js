const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
  });
});

let headerLine = '#EXTM3U';
let entries = [];
let selectedGroups = new Set();

function parseM3u(text) {
  const lines = text.split(/\r?\n/);
  headerLine = lines.find((l) => l.startsWith('#EXTM3U')) || '#EXTM3U';
  const out = [];
  let currentExtinf = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('#EXTINF')) {
      currentExtinf = line;
    } else if (!line.startsWith('#') && currentExtinf) {
      const grpMatch = currentExtinf.match(/group-title="([^"]*)"/i);
      const group = (grpMatch ? grpMatch[1] : 'Uncategorized').trim() || 'Uncategorized';
      const hasEpg = /tvg-id="[^"]+"/i.test(currentExtinf);
      out.push({ extinf: currentExtinf, url: line, group, hasEpg });
      currentExtinf = null;
    }
  }
  return out;
}

function renderGroups(filter = '') {
  const counts = new Map();
  for (const e of entries) counts.set(e.group, (counts.get(e.group) || 0) + 1);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const q = filter.trim().toLowerCase();
  const list = document.getElementById('groupList');
  list.innerHTML = '';
  for (const [grp, cnt] of sorted) {
    if (q && !grp.toLowerCase().includes(q)) continue;
    const row = document.createElement('div');
    row.className = 'grp-row';
    const lbl = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = selectedGroups.has(grp);
    cb.addEventListener('change', () => {
      if (cb.checked) selectedGroups.add(grp);
      else selectedGroups.delete(grp);
      updateDownloadLabel();
    });
    lbl.appendChild(cb);
    lbl.appendChild(document.createTextNode(grp));
    const badge = document.createElement('span');
    badge.textContent = String(cnt);
    row.appendChild(lbl);
    row.appendChild(badge);
    list.appendChild(row);
  }
  updateDownloadLabel();
}

function updateDownloadLabel() {
  const kept = entries.filter((e) => selectedGroups.has(e.group)).length;
  const btn = document.getElementById('downloadBtn');
  btn.textContent = `Download Slim .m3u (${kept.toLocaleString()} entries)`;
  btn.disabled = kept === 0;
}

document.getElementById('m3uFile').addEventListener('change', async (ev) => {
  const file = ev.target.files?.[0];
  if (!file) return;
  const text = await file.text();
  entries = parseM3u(text);
  const groups = new Set(entries.map((e) => e.group));
  selectedGroups = new Set(groups);
  const epgCount = entries.filter((e) => e.hasEpg).length;
  const epgPct = entries.length ? Math.round((epgCount / entries.length) * 100) : 0;

  document.getElementById('stTotal').textContent = entries.length.toLocaleString();
  document.getElementById('stGroups').textContent = groups.size.toLocaleString();
  document.getElementById('stEpg').textContent = `${epgPct}%`;
  document.getElementById('statsBox').classList.remove('hidden');
  document.getElementById('groupArea').classList.remove('hidden');

  const warn = document.getElementById('ramWarn');
  warn.classList.remove('hidden', 'ok');
  if (entries.length > 15000) {
    warn.textContent = `Smart TV RAM Warning: ${entries.length.toLocaleString()} entries exceeds Samsung/LG/Hisense 15,000-entry limit. Deselect unused countries below.`;
  } else {
    warn.classList.add('ok');
    warn.textContent = `Healthy size (${entries.length.toLocaleString()} entries) — safe for Samsung Tizen, LG webOS, Hisense VIDAA & Fire TV.`;
  }
  renderGroups();
});

document.getElementById('groupSearch').addEventListener('input', (ev) => {
  renderGroups(ev.target.value);
});

document.getElementById('downloadBtn').addEventListener('click', () => {
  const kept = entries.filter((e) => selectedGroups.has(e.group));
  const body = [headerLine, ...kept.flatMap((e) => [e.extinf, e.url])].join('\n');
  const blob = new Blob([body], { type: 'audio/x-mpegurl' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `slim-playlist-${kept.length}.m3u`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

document.getElementById('parseBtn').addEventListener('click', () => {
  const raw = document.getElementById('m3uUrlInput').value.trim();
  const out = document.getElementById('xtreamOut');
  const err = document.getElementById('xtreamErr');
  out.classList.add('hidden');
  err.classList.add('hidden');
  try {
    const u = new URL(raw);
    const user = u.searchParams.get('username');
    const pass = u.searchParams.get('password');
    if (!user || !pass) throw new Error('Missing username or password query parameters.');
    document.getElementById('outHost').textContent = `${u.protocol}//${u.host}`;
    document.getElementById('outUser').textContent = user;
    document.getElementById('outPass').textContent = pass;
    out.classList.remove('hidden');
  } catch (e) {
    err.textContent = e instanceof Error ? e.message : 'Invalid M3U URL.';
    err.classList.remove('hidden');
  }
});

document.querySelectorAll('.copy-code').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const code = btn.dataset.code || '';
    try {
      await navigator.clipboard.writeText(code);
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1400);
    } catch {
      // ignore
    }
  });
});
