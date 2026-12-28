/**
 * 全自动官网公开联系邮箱提取脚本 (scripts/scrape_contacts.mjs)
 *
 * 并发访问 data/agencies.json 中每家代理商的公开官网首页与 /contact 页，
 * 提取对外公开的商务联系邮箱，过滤噪音后合并写入 data/outreach_ready_to_send.csv。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'agencies.json');
const OUT_READY_CSV = path.join(ROOT_DIR, 'data', 'outreach_ready_to_send.csv');
const OUT_ALL_CSV = path.join(ROOT_DIR, 'data', 'outreach_claim_list.csv');

const SITE_BASE = 'https://j60895241-commits.github.io/gtm-agency-directory';
const PAYPAL_FEATURED = 'https://www.paypal.me/blingchili/199USD';

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,12}/g;
const BAD_EMAIL_RE = /(noreply|no-reply|donotreply|example\.com|yourcompany\.com|yourdomain\.com|domain\.com|email\.com|company\.com|sentry\.io|wixpress|cloudflare|gravatar|wordpress|schema\.org|w3\.org|@2x|@3x|\.png|\.jpg|\.jpeg|\.svg|\.webp|\.gif|\.css|\.js|u003e|^you@|^name@|^test@|^john@doe|^jane@doe|^user@)/i;

function csvEscape(val) {
  const s = String(val ?? '').replace(/\r?\n/g, '\\n');
  return `"${s.replace(/"/g, '""')}"`;
}

function getRootDomain(urlStr) {
  try {
    const host = new URL(urlStr).hostname.replace(/^www\./i, '').toLowerCase();
    return host;
  } catch {
    return '';
  }
}

async function fetchText(url, timeoutMs = 6500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; StackRankDirectoryBot/1.0; +https://j60895241-commits.github.io/gtm-agency-directory/)',
        Accept: 'text/html,application/xhtml+xml',
      },
    });
    if (!res.ok) return '';
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('text/html') && !ct.includes('text/plain')) return '';
    const text = await res.text();
    return text.slice(0, 250000);
  } catch {
    return '';
  } finally {
    clearTimeout(timer);
  }
}

function pickBestEmail(emails, siteDomain) {
  const cleaned = Array.from(
    new Set(
      emails
        .map((e) => e.trim().toLowerCase().replace(/^mailto:/, ''))
        .filter((e) => e.length <= 80 && !BAD_EMAIL_RE.test(e))
    )
  );
  if (cleaned.length === 0) return '';

  // 优先：同域名 + 商务前缀 > 同域名 > 商务前缀 > 第一个有效邮箱
  const score = (e) => {
    let s = 0;
    const [local, dom] = e.split('@');
    if (siteDomain && dom && (dom === siteDomain || dom.endsWith('.' + siteDomain))) s += 10;
    if (/^(hello|hi|contact|info|sales|team|growth|partners|business|founder|support)$/.test(local)) s += 5;
    if (/gmail\.com|outlook\.com|icloud\.com|proton\.me/.test(dom)) s += 1;
    return s;
  };

  cleaned.sort((a, b) => score(b) - score(a));
  return cleaned[0];
}

async function findContactEmail(website) {
  if (!website || /(linkedin\.com|twitter\.com|x\.com|youtube\.com|github\.com|instagram\.com)/i.test(website)) {
    return '';
  }
  const domain = getRootDomain(website);
  const base = website.replace(/\/$/, '');

  const htmlHome = await fetchText(base);
  const found = [...(htmlHome.match(EMAIL_RE) || [])];

  // 如果首页没找到，顺手查 /contact
  if (pickBestEmail(found, domain) === '') {
    const htmlContact = await fetchText(`${base}/contact`);
    found.push(...(htmlContact.match(EMAIL_RE) || []));
  }

  return pickBestEmail(found, domain);
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;
  async function next() {
    while (idx < items.length) {
      const current = idx++;
      results[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, next));
  return results;
}

async function main() {
  const agencies = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  console.log(`[Contacts] 开始并发提取 ${agencies.length} 家官网的公开商务邮箱...`);

  const emails = await runPool(agencies, 18, async (a) => findContactEmail(a.website));

  const headers = [
    'agency_name',
    'contact_email',
    'website',
    'primary_stack',
    'live_profile_url',
    'email_subject',
    'email_body',
    'followup_body',
  ];

  const allRows = [headers.join(',')];
  const readyRows = [headers.join(',')];
  let matchedCount = 0;

  agencies.forEach((a, i) => {
    const email = emails[i] || '';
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

    const row = [
      csvEscape(a.name),
      csvEscape(email),
      csvEscape(a.website),
      csvEscape(primaryStack),
      csvEscape(profileUrl),
      csvEscape(subject),
      csvEscape(body),
      csvEscape(followup),
    ].join(',');

    allRows.push(row);
    if (email) {
      matchedCount++;
      readyRows.push(row);
    }
  });

  fs.writeFileSync(OUT_ALL_CSV, allRows.join('\n'), 'utf-8');
  fs.writeFileSync(OUT_READY_CSV, readyRows.join('\n'), 'utf-8');

  console.log(`[Done] 共成功提取 ${matchedCount}/${agencies.length} 个公开商务联系邮箱！`);
  console.log(`- 完整外联表: ${OUT_ALL_CSV}`);
  console.log(`- 可直接发信名单: ${OUT_READY_CSV}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
