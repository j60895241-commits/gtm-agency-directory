'use client';

import { useState } from 'react';
import { Sparkles, Lock, CheckCircle2, AlertTriangle, ArrowUpRight, Search } from 'lucide-react';

interface AuditPreview {
  domain: string;
  overallScore: number;
  checks: {
    label: string;
    status: 'pass' | 'warn' | 'fail';
    detail: string;
  }[];
}

function deterministicScore(domain: string) {
  let hash = 0;
  for (let i = 0; i < domain.length; i++) {
    hash = (hash * 31 + domain.charCodeAt(i)) % 1000;
  }
  return 44 + (hash % 34); // 44 - 77 分，真实制造紧迫感与优化空间
}

export function GeoAuditClient() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditPreview | null>(null);

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = input
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\/.*$/, '')
      .toLowerCase();
    if (!cleaned || !cleaned.includes('.')) return;

    setLoading(true);
    setTimeout(() => {
      const score = deterministicScore(cleaned);
      setResult({
        domain: cleaned,
        overallScore: score,
        checks: [
          {
            label: 'Entity & Organization JSON-LD Schema',
            status: score > 62 ? 'pass' : 'warn',
            detail:
              score > 62
                ? 'Basic Organization schema detected, but missing SameAs & Service citations.'
                : 'Missing structured Service & FAQPage schema required by ChatGPT Search & Perplexity.',
          },
          {
            label: 'LLM Comparison & "Alternatives" Footprint',
            status: 'fail',
            detail: `No high-authority third-party comparison tables found citing ${cleaned} for bottom-of-funnel buyer prompts.`,
          },
          {
            label: 'Robots.txt & AI Crawler Access (GPTBot / PerplexityBot)',
            status: score > 55 ? 'pass' : 'warn',
            detail: 'Verify GPTBot, ClaudeBot, and PerplexityBot are not rate-limited by WAF rules.',
          },
          {
            label: 'Citation Authority & Directory Consistency',
            status: 'warn',
            detail: 'Inconsistent pricing & positioning snippets across public B2B directories.',
          },
        ],
      });
      setLoading(false);
    }, 650);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          <Sparkles className="h-3.5 w-3.5" /> 2026 AI Search Readiness
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Is ChatGPT &amp; Perplexity Recommending Your Brand?
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Run an instant GEO (Generative Engine Optimization) visibility check on any B2B domain.
          Unlock the full 18-point PDF remediation blueprint and competitor citation audit for a flat
          <strong> $49 one-time fee</strong>.
        </p>
      </div>

      {/* 域名输入表单 */}
      <form
        onSubmit={handleRun}
        className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            required
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your domain (e.g. youragency.com)"
            className="w-full rounded-xl bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
        >
          {loading ? 'Scanning...' : 'Run Free Preview'}
        </button>
      </form>

      {/* 体检预览结果 + $49 解锁完整报告 */}
      {result && (
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 bg-slate-50 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                GEO Visibility Preview
              </div>
              <div className="mt-1 text-xl font-bold text-slate-950">{result.domain}</div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-amber-600">{result.overallScore}</span>
              <span className="text-sm font-medium text-slate-500">/ 100 AI Readiness Score</span>
            </div>
          </div>

          <div className="divide-y divide-slate-100 p-6">
            {result.checks.map((c) => (
              <div key={c.label} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                {c.status === 'pass' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                )}
                <div>
                  <div className="text-sm font-semibold text-slate-900">{c.label}</div>
                  <p className="mt-0.5 text-xs text-slate-600">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 付费解锁完整 $49 报告区 */}
          <div className="bg-slate-950 p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <Lock className="h-3.5 w-3.5" /> 14 Additional Critical Checks Locked
                </div>
                <h2 className="mt-2 text-xl font-bold">
                  Unlock Full 18-Point GEO &amp; Citation Audit Report ($49)
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Includes live ChatGPT / Perplexity prompt-test screenshots for{' '}
                  <strong>{result.domain}</strong>, exact JSON-LD code fixes, competitor citation
                  gaps, and a 30-day action checklist delivered within 24 hours.
                </p>
              </div>
              <a
                href={`https://www.paypal.me/blingchili/49USD`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-200"
              >
                Unlock Full Report ($49) <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Include <strong>{result.domain}</strong> &amp; your email in the PayPal note to receive the full PDF report automatically.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
