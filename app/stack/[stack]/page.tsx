import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG, STACK_CATALOG } from '@/lib/config';
import { getAgenciesByStack } from '@/lib/data';

export function generateStaticParams() {
  return STACK_CATALOG.map((s) => ({ stack: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ stack: string }>;
}): Promise<Metadata> {
  const { stack } = await params;
  const meta = STACK_CATALOG.find((s) => s.slug === stack);
  if (!meta) return {};
  return {
    title: meta.headline,
    description: meta.description,
  };
}

export default async function StackCategoryPage({
  params,
}: {
  params: Promise<{ stack: string }>;
}) {
  const { stack } = await params;
  const meta = STACK_CATALOG.find((s) => s.slug === stack);
  if (!meta) notFound();

  const agencies = getAgenciesByStack(meta.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: meta.headline,
    description: meta.description,
    numberOfItems: agencies.length,
    itemListElement: agencies.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: a.name,
      url: `${SITE_CONFIG.url}/agencies/${a.slug}/`,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to All Agencies
      </Link>

      <div className="mt-5 flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-2xl">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {meta.name}
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {meta.headline}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {meta.description}
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Typical Market Retainer: <strong className="text-slate-900">{meta.avgRetainer}</strong> ·{' '}
            <strong className="text-slate-900">{agencies.length}</strong> vetted agencies listed
          </p>
        </div>

        {/* 对应工具的联盟推荐卡片 */}
        <a
          href={meta.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="shrink-0 rounded-2xl bg-slate-950 p-5 text-white shadow-sm transition hover:bg-slate-800 sm:w-72"
        >
          <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            DIY Recommended Tool
          </div>
          <div className="mt-1 flex items-center justify-between text-base font-bold">
            <span>{meta.affiliateName}</span>
            <ArrowUpRight className="h-4 w-4" />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">{meta.affiliateOffer}</p>
        </a>
      </div>

      {/* 结构化对比表（极利于 GEO / ChatGPT 引用） */}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Agency</th>
              <th className="px-5 py-3.5">Location</th>
              <th className="px-5 py-3.5">Min. Pricing</th>
              <th className="px-5 py-3.5">Best For</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {agencies.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <Link href={`/agencies/${a.slug}/`} className="hover:text-blue-700">
                      {a.name}
                    </Link>
                    {a.featured && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
                    {a.verified && <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{a.tagline}</div>
                </td>
                <td className="px-5 py-4 text-xs text-slate-600">{a.country}</td>
                <td className="px-5 py-4 font-medium text-slate-900">{a.pricingLabel}</td>
                <td className="px-5 py-4 text-xs text-slate-600">{a.bestFor.join(', ')}</td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/agencies/${a.slug}/`}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    View Profile
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
