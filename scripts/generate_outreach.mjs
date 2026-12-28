/**
 * 自动生成“免费收录 + 认领主页”冷启动外联 CSV (scripts/generate_outreach.mjs)
 *
 * 读取 data/agencies.json，为每一家已收录的代理商生成：
 * - 专属线上详情页 URL（真实可访问）
 * - 高打开率非推销英文首封邮件（Subject + Body）
 * - 3 天后自动跟进短邮件（Follow-up）
 * 输出到 data/outreach_claim_list.csv，可直接导入 Instantly / Smartlead / Apollo / Gmail 批量发送。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'agencies.json');
const OUT_CSV = path.join(ROOT_DIR, 'data', 'outreach_claim_list.csv');

const SITE_BASE = 'https://j60895241-commits.github.io/gtm-agency-directory';
const PAYPAL_FEATURED = 'https://www.paypal.me/blingchili/199USD';

function csvEscape(val) {
  const s = String(val ?? '').replace(/\r?\n/g, '\\n');
  return `"${s.replace(/"/g, '""')}"`;
}

function main() {
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error('请先运行 npm run fetch-data 生成 data/agencies.json');
  }
  const agencies = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

  const headers = [
    'agency_name',
    'website',
    'primary_stack',
    'live_profile_url',
    'email_subject',
    'email_body',
    'followup_body',
  ];

  const rows = [headers.join(',')];

  for (const a of agencies) {
    const profileUrl = `${SITE_BASE}/agencies/${a.slug}/`;
    const primaryStack = (a.stacks && a.stacks[0]) || 'n8n';
    const subject = `Quick note: featured ${a.name} on StackRank 2026`;

    const body = [
      `Hi ${a.name} team,`,
      ``,
      `We just added ${a.name} to StackRank — our independent 2026 directory comparing vetted Clay, n8n, Voice AI, and GEO agencies:`,
      profileUrl,
      ``,
      `Your profile is already live and indexed for B2B buyers comparing automation partners. Feel free to grab the free "Featured on StackRank" badge on your page anytime.`,
      ``,
      `If you'd like to update your case studies, add a do-follow link, or pin ${a.name} to the top 3 of the ${primaryStack.toUpperCase()} category ($199/mo), you can claim the featured slot directly here:`,
      `${SITE_BASE}/submit/`,
      `(or fast checkout via PayPal: ${PAYPAL_FEATURED})`,
      ``,
      `Best,`,
      `StackRank Directory Team`,
    ].join('\n');

    const followup = [
      `Hi ${a.name} team — quick bump in case this got buried.`,
      ``,
      `Your StackRank listing is live here: ${profileUrl}`,
      `Let me know if you want any edits to your pricing or case study blurb (happy to update for free), or if you'd like to grab one of the 3 pinned Featured slots this month.`,
      ``,
      `Best,`,
      `StackRank Team`,
    ].join('\n');

    rows.push(
      [
        csvEscape(a.name),
        csvEscape(a.website),
        csvEscape(primaryStack),
        csvEscape(profileUrl),
        csvEscape(subject),
        csvEscape(body),
        csvEscape(followup),
      ].join(',')
    );
  }

  fs.writeFileSync(OUT_CSV, rows.join('\n'), 'utf-8');
  console.log(`[Outreach] 已生成 ${agencies.length} 条定制英文认领外联清单 -> ${OUT_CSV}`);
}

main();
