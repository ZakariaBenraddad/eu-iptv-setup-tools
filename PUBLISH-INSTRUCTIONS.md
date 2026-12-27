# Publishing Instructions (`github.com/cosystream/eu-iptv-setup-tools`)

This directory is a standalone, ready-to-publish open-source repository. Do **not** push the private CosyStream website repo here — initialize a clean standalone git repo from inside this folder only.

## Option A: One-Command Publish via GitHub CLI (`gh`)

```bash
cd marketing/github-repo/eu-iptv-setup-tools

# 1. Verify the CLI tool works cleanly before publishing
node tools/m3u-to-xtream.mjs "http://portal.example.com:8080/get.php?username=demo&password=secret&type=m3u_plus&output=ts"

# 2. Initialize standalone git history
git init -b main
git add README.md LICENSE tools/ docs/
git commit -m "feat: initial release of EU IPTV setup tools, M3U-to-Xtream CLI, and diagnostic docs"

# 3. Create public repo under the cosystream GitHub org/account and push
gh repo create cosystream/eu-iptv-setup-tools \
  --public \
  --description "Open-source M3U ↔ Xtream Codes CLI converter/linter, verified 2026/2027 Downloader codes matrix, error-code reference & EU ISP buffering checklist." \
  --homepage "https://www.cosystream.eu/iptv-xtream-codes-m3u-guide?utm_source=github&utm_medium=readme&utm_campaign=eu-iptv-setup-tools" \
  --source=. \
  --remote=origin \
  --push

# 4. Add GitHub repository topics for discovery
gh repo edit cosystream/eu-iptv-setup-tools \
  --add-topic iptv \
  --add-topic xtream-codes \
  --add-topic m3u \
  --add-topic tivimate \
  --add-topic firestick \
  --add-topic smart-tv \
  --add-topic apple-tv \
  --add-topic nodejs
```

## Option B: Manual Git Remote Push (if repo is already created on GitHub)

```bash
cd marketing/github-repo/eu-iptv-setup-tools
git init -b main
git add README.md LICENSE tools/ docs/
git commit -m "feat: initial release of EU IPTV setup tools and M3U-to-Xtream CLI"
git remote add origin git@github.com:cosystream/eu-iptv-setup-tools.git
git push -u origin main
```

> **Note:** Exclude `PUBLISH-INSTRUCTIONS.md` from the public commit (notice `git add README.md LICENSE tools/ docs/` above omits it intentionally).
