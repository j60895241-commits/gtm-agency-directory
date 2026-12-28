#!/usr/bin/env bash
set -euo pipefail

# 全自动抓取、构建并发布到 GitHub Pages (gh-pages 分支)，全程零点击
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

echo "[1/4] 正在抓取并更新最新代理商数据与外联清单..."
npm run fetch-data
node scripts/generate_outreach.mjs

echo "[2/4] 正在静态构建 Next.js 站点 (GitHub Pages 模式)..."
GITHUB_PAGES=true REPO_NAME=gtm-agency-directory npm run build
touch out/.nojekyll

echo "[3/4] 同步源码与数据更新至 main 分支..."
if [[ -n "$(git status --porcelain data/)" ]]; then
  git add data/
  git commit -m "chore(data): automated agency directory sync $(date -u +%Y-%m-%d)"
  git push origin main
fi

echo "[4/4] 发布最新静态页面至 gh-pages 分支..."
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT
cp -R out/. "$TMP_DIR/"
cd "$TMP_DIR"
git init -b gh-pages >/dev/null
git add .
git commit -m "deploy: automated site publish $(date -u +%Y-%m-%dT%H:%M:%SZ)" >/dev/null
git remote add origin https://github.com/j60895241-commits/gtm-agency-directory.git
git push --force origin gh-pages

echo "✅ 发布完成！线上地址: https://j60895241-commits.github.io/gtm-agency-directory/"
