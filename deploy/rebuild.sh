#!/usr/bin/env bash
# Rebuild the static site and publish it atomically. Run by the daily timer (00:05 IST) and after updates.
set -euo pipefail
if [ -f /etc/default/panchang ]; then . /etc/default/panchang; fi
REPO_DIR="${REPO_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"
WEB="${WEB:-/var/www/panchang}"
cd "$REPO_DIR"
if git remote get-url origin >/dev/null 2>&1; then git pull --ff-only || echo "git pull failed; building the current checkout"; fi
cd site
[ -d node_modules ] && [ package-lock.json -ot node_modules/.package-lock.json ] || npm ci --no-audit --no-fund
export SITE_URL TZ=Asia/Kolkata
npm run build
node scripts/budget.mjs
# Publish: copy to a fresh folder, then swap (visitors never see a half-written site).
rm -rf "$WEB.new" "$WEB.old"
cp -a dist "$WEB.new"
if [ -d "$WEB" ]; then mv "$WEB" "$WEB.old"; fi
mv "$WEB.new" "$WEB"
rm -rf "$WEB.old"
echo "published $(date -Is)"
