/**
 * Gmail 自动化分批外联发信脚本 (scripts/send_outreach_batch.mjs)
 *
 * 用法：
 *   node scripts/send_outreach_batch.mjs --mode=send --limit=15
 *   node scripts/send_outreach_batch.mjs --mode=draft --limit=15
 *
 * 特性：
 * - 自动读取 data/outreach_ready_to_send.csv
 * - 自动记录已发送/已建草稿邮箱至 data/sent_log.json，绝不重复发信
 * - 每封之间随机延迟 3–5 秒，保护 Gmail 发信信誉
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CSV_FILE = path.join(ROOT_DIR, 'data', 'outreach_ready_to_send.csv');
const LOG_FILE = path.join(ROOT_DIR, 'data', 'sent_log.json');

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? 'true'];
  })
);

const MODE = args.mode === 'draft' ? 'draft' : 'send';
const LIMIT = Math.min(Number(args.limit || 15), 25);

function parseCsvLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      result.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur);
  return result;
}

function loadSentLog() {
  if (!fs.existsSync(LOG_FILE)) return {};
  return JSON.parse(fs.readFileSync(LOG_FILE, 'utf-8'));
}

function saveSentLog(log) {
  fs.writeFileSync(LOG_FILE, JSON.stringify(log, null, 2), 'utf-8');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const lines = fs.readFileSync(CSV_FILE, 'utf-8').trim().split('\n');
  const rows = lines.slice(1).map((line) => {
    const [agency_name, contact_email, website, primary_stack, live_profile_url, email_subject, email_body] =
      parseCsvLine(line);
    return {
      agency_name,
      contact_email,
      website,
      primary_stack,
      live_profile_url,
      email_subject,
      email_body: (email_body || '').replace(/\\n/g, '\n'),
    };
  });

  const sentLog = loadSentLog();
  const EXCLUDED = new Set(['support@apify.com']);
  const pending = rows.filter(
    (r) => r.contact_email && !EXCLUDED.has(r.contact_email.toLowerCase()) && !sentLog[r.contact_email]
  );
  const batch = pending.slice(0, LIMIT);

  if (batch.length === 0) {
    console.log('[Outreach] 所有有效邮箱均已发送/处理完毕，无待发记录。');
    return;
  }

  console.log(`[Outreach] 准备以 [${MODE}] 模式处理本批 ${batch.length} 封邮件（剩余待发 ${pending.length} 封）...`);
  const tmpFile = path.join(os.tmpdir(), `stackrank_email_${Date.now()}.txt`);

  let success = 0;
  let failed = 0;

  for (let i = 0; i < batch.length; i++) {
    const item = batch[i];
    fs.writeFileSync(tmpFile, item.email_body, 'utf-8');
    const subCmd = MODE === 'draft' ? 'create-draft' : 'send';

    try {
      execFileSync(
        'gmail',
        [
          'mutate',
          subCmd,
          '--to',
          item.contact_email,
          '--subject',
          item.email_subject,
          '--body-file',
          tmpFile,
        ],
        {
          stdio: 'pipe',
          encoding: 'utf-8',
          env: { ...process.env, AGY_ACCOUNT: process.env.AGY_ACCOUNT || 'bling.aistudio@gmail.com' },
        }
      );
      sentLog[item.contact_email] = {
        agency: item.agency_name,
        mode: MODE,
        at: new Date().toISOString(),
      };
      saveSentLog(sentLog);
      success++;
      console.log(`  ✓ [${i + 1}/${batch.length}] ${item.agency_name} <${item.contact_email}>`);
    } catch (err) {
      failed++;
      const msg = (err.stderr || err.stdout || err.message || '').toString().trim().slice(0, 220);
      console.error(`  ✗ [${i + 1}/${batch.length}] ${item.agency_name} <${item.contact_email}> 失败: ${msg}`);
      // 若遇到权限策略拦截或 403，立即停止避免重复报错
      if (/security policy|403|insufficient|authentication/i.test(msg)) {
        break;
      }
    }

    if (i < batch.length - 1) {
      await sleep(3200 + Math.floor(Math.random() * 1500));
    }
  }

  if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  console.log(`[Done] 本批完成：成功 ${success} 封，失败 ${failed} 封。`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
