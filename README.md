# StackRank — 自动化 GTM & AI 代理商目录站

全自动抓取、清洗、构建并发布到 GitHub Pages 的海外 B2B 目录站（覆盖 **Clay / n8n / Voice AI / GEO·AEO / Outbound Infra**）。

## 全自动运行机制（0 人工点击）
- GitHub Actions（`.github/workflows/auto-publish.yml`）每天 **北京时间 10:00（UTC 02:00）** 自动执行：
  1. 运行 `npm run fetch-data` 自动拉取并去重代理商数据；
  2. 若数据有增量变化，自动 commit 回仓库；
  3. 自动运行 Next.js 静态编译（生成全站详情页、pSEO 分类页、`sitemap.xml` 与 `robots.txt`）；
  4. 自动发布上线至 GitHub Pages。

## 接入你的 Apify 账号（可选增量）
在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 中添加以下 Secrets，流水线次日即可自动同步你在 Apify 跑出的新数据集：
- `APIFY_TOKEN`：你的 Apify Personal API Token
- `APIFY_DATASET_ID`：你在 Apify 运行 HubSpot / Shopify / Web Scraper 后生成的 Dataset ID

## 替换为你的真实收款与联盟链接
编辑 `lib/config.ts` 中的：
- `checkoutUrls.featuredMonthly` / `spotlightMonthly`（填入 Lemon Squeezy 或 Stripe 收款链接）
- `STACK_CATALOG[].affiliateUrl`（填入你的 Clay / n8n / Apify / Retell AI / Instantly 联盟链接）

推送后即自动重新部署生效。
