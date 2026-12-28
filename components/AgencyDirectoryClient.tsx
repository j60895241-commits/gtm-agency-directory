'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, CheckCircle2, Sparkles, MapPin, ArrowUpRight, Filter } from 'lucide-react';
import { STACK_CATALOG, type Agency } from '@/lib/config';

const STACK_NAME_MAP = Object.fromEntries(STACK_CATALOG.map((s) => [s.slug, s.shortName]));

export function AgencyDirectoryClient({ agencies }: { agencies: Agency[] }) {
  const [query, setQuery] = useState('');
  const [selectedStack, setSelectedStack] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [maxBudget, setMaxBudget] = useState<number>(99999);

  const regions = useMemo(() => {
    const set = new Set(agencies.map((a) => a.region));
    return ['all', ...Array.from(set)];
  }, [agencies]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agencies.filter((a) => {
      if (selectedStack !== 'all' && !a.stacks.includes(selectedStack)) return false;
      if (selectedRegion !== 'all' && a.region !== selectedRegion) return false;
      if (a.minRetainer > maxBudget) return false;
      if (!q) return true;
      const hay = `${a.name} ${a.tagline} ${a.summary} ${a.country} ${a.stacks.join(' ')} ${a.bestFor.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [agencies, query, selectedStack, selectedRegion, maxBudget]);

  return (
    <section id="directory" className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* 搜索与筛选控制栏 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search agencies by stack, country, or niche (e.g. Clay, n8n, GEO, SaaS)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-slate-900 focus:outline-none"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === 'all' ? 'All Regions' : r}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by monthly budget"
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-slate-900 focus:outline-none"
            >
              <option value={99999}>Any Budget</option>
              <option value={3500}>Under $3,500/mo</option>
              <option value={5000}>Under $5,000/mo</option>
              <option value={8000}>Under $8,000/mo</option>
            </select>
          </div>
        </div>

        {/* 技术栈快捷标签 */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Filter className="h-3.5 w-3.5" /> Stack:
          </span>
          <button
            type="button"
            onClick={() => setSelectedStack('all')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedStack === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All ({agencies.length})
          </button>
          {STACK_CATALOG.map((stack) => {
            const count = agencies.filter((a) => a.stacks.includes(stack.slug)).length;
            const active = selectedStack === stack.slug;
            return (
              <button
                key={stack.slug}
                type="button"
                onClick={() => setSelectedStack(stack.slug)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {stack.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* 结果统计 */}
      <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
        <span>
          Showing <strong className="text-slate-900">{filtered.length}</strong> verified agencies
        </span>
        <Link href="/submit/" className="font-medium text-slate-700 underline underline-offset-4 hover:text-slate-950">
          Want your agency pinned at #1? →
        </Link>
      </div>

      {/* 代理商卡片网格 */}
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {filtered.map((agency) => (
          <article
            key={agency.id}
            className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-0.5 hover:shadow-md ${
              agency.featured
                ? 'border-slate-900/20 bg-white shadow-sm ring-1 ring-slate-900/5'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/agencies/${agency.slug}/`}
                      className="text-lg font-semibold text-slate-950 transition group-hover:text-blue-700"
                    >
                      {agency.name}
                    </Link>
                    {agency.verified && (
                      <span
                        title="Verified Partner"
                        className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700"
                      >
                        <CheckCircle2 className="h-3 w-3" /> Verified
                      </span>
                    )}
                    {agency.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-inset ring-amber-500/20">
                        <Sparkles className="h-3 w-3" /> Featured
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-600">{agency.tagline}</p>
                </div>

                <div className="shrink-0 text-right">
                  <div className="text-sm font-semibold text-slate-900">{agency.pricingLabel}</div>
                  <div className="text-[11px] text-slate-400">{agency.pricingModel}</div>
                </div>
              </div>

              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {agency.summary}
              </p>

              <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Proof: </span>
                {agency.caseStudyHighlight}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {agency.stacks.map((st) => (
                  <Link
                    key={st}
                    href={`/stack/${st}/`}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
                  >
                    {STACK_NAME_MAP[st] || st}
                  </Link>
                ))}
                <span className="ml-1 inline-flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3 w-3" /> {agency.country}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/agencies/${agency.slug}/`}
                  className="text-xs font-medium text-slate-600 hover:text-slate-950"
                >
                  Details
                </Link>
                <a
                  href={agency.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                >
                  Visit <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-medium text-slate-700">No agencies matched your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedStack('all');
              setSelectedRegion('all');
              setMaxBudget(99999);
            }}
            className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
