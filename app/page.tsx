import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import { SITE_CONFIG, STACK_CATALOG } from '@/lib/config';
import { getAllAgencies } from '@/lib/data';
import { AgencyDirectoryClient } from '@/components/AgencyDirectoryClient';

export default function HomePage() {
  const agencies = getAllAgencies();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${SITE_CONFIG.name} — Verified GTM & AI Automation Agencies`,
    description: SITE_CONFIG.description,
    numberOfItems: agencies.length,
    itemListElement: agencies.map((a, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: a.name,
      url: `${SITE_CONFIG.url}/agencies/${a.slug}/`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero 区域 */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-18">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Auto-updated daily · {agencies.length} vetted GTM & AI automation studios
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
            Compare Verified Clay, n8n, Voice AI &amp; GEO Agencies.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Skip generic marketing retainers. Find specialized B2B engineering studios with
            transparent pricing, proven stack combinations, and verifiable pipeline case studies.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#directory"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
            >
              Browse Agencies
            </a>
            <Link
              href="/submit/"
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-slate-400"
            >
              List Your Agency / Claim Profile
            </Link>
          </div>
        </div>

        {/* 信任指标条 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <div>
              <div className="text-sm font-semibold text-slate-900">Cross-Stack Comparison</div>
              <p className="mt-0.5 text-xs text-slate-500">
                Compare agencies that combine Clay + n8n + Instantly instead of single-vendor lists.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <div className="text-sm font-semibold text-slate-900">Transparent Retainers</div>
              <p className="mt-0.5 text-xs text-slate-500">
                Filter instantly by minimum monthly budget, project-based, or pay-per-meeting models.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
            <Zap className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <div className="text-sm font-semibold text-slate-900">Daily Automated Sync</div>
              <p className="mt-0.5 text-xs text-slate-500">
                Continuously refreshed via automated data pipelines so dead agencies are pruned out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 核心交互式目录 */}
      <AgencyDirectoryClient agencies={agencies} />

      {/* 高佣金工具联盟推荐区（内置第二变现引擎） */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Prefer to Build In-House?
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">
                The 2026 Automated GTM &amp; AI Tool Stack
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                The exact modular software tools used by the top agencies listed above to automate
                lead enrichment, workflow orchestration, voice callbacks, and AI search monitoring.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STACK_CATALOG.map((stack) => (
              <a
                key={stack.slug}
                href={stack.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/30 hover:bg-white/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">{stack.affiliateName}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:text-white" />
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-emerald-400">
                    {stack.shortName}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {stack.affiliateOffer}
                  </p>
                </div>
                <span className="mt-4 inline-block text-xs font-medium text-white underline underline-offset-4">
                  Try {stack.affiliateName} →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
