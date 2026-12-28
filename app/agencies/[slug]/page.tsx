import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles, MapPin, DollarSign, Award } from 'lucide-react';
import { SITE_CONFIG, STACK_CATALOG } from '@/lib/config';
import { getAgencyBySlug, getAllAgencies } from '@/lib/data';

const STACK_MAP = Object.fromEntries(STACK_CATALOG.map((s) => [s.slug, s]));

export function generateStaticParams() {
  return getAllAgencies().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agency = getAgencyBySlug(slug);
  if (!agency) return {};
  return {
    title: `${agency.name} — Pricing, Stack & Case Studies`,
    description: `${agency.tagline}. ${agency.summary}`,
  };
}

export default async function AgencyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agency = getAgencyBySlug(slug);
  if (!agency) notFound();

  const badgeHtml = `<a href="${SITE_CONFIG.url}/agencies/${agency.slug}/" target="_blank" rel="noopener"><img src="https://img.shields.io/badge/Featured%20on-StackRank%202026-0f172a?style=for-the-badge" alt="Featured on ${SITE_CONFIG.name}" /></a>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: agency.name,
    url: agency.website,
    description: agency.summary,
    areaServed: agency.region,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Directory
      </Link>

      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight text-slate-950">{agency.name}</h1>
              {agency.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                </span>
              )}
              {agency.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  <Sparkles className="h-3.5 w-3.5" /> Featured Partner
                </span>
              )}
            </div>
            <p className="mt-2 text-base text-slate-600">{agency.tagline}</p>
          </div>

          <a
            href={agency.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
          >
            Visit Website <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* 核心属性栏 */}
        <div className="mt-8 grid gap-4 border-y border-slate-100 py-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <DollarSign className="h-5 w-5 text-slate-400" />
            <div>
              <div className="text-xs text-slate-500">Starting Pricing</div>
              <div className="text-sm font-semibold text-slate-900">
                {agency.pricingLabel} ({agency.pricingModel})
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-slate-400" />
            <div>
              <div className="text-xs text-slate-500">Headquarters / Region</div>
              <div className="text-sm font-semibold text-slate-900">
                {agency.country} · {agency.region}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-slate-400" />
            <div>
              <div className="text-xs text-slate-500">Ideal Client Profile</div>
              <div className="text-sm font-semibold text-slate-900">{agency.bestFor.join(', ')}</div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{agency.summary}</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">Verified Case Study Highlight</h2>
            <p className="mt-1.5 text-sm text-slate-700">{agency.caseStudyHighlight}</p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-slate-900">Core Technology Stacks</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {agency.stacks.map((s) => {
                const info = STACK_MAP[s];
                return (
                  <Link
                    key={s}
                    href={`/stack/${s}/`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:border-slate-900"
                  >
                    {info ? info.name : s} →
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* 认领主页 & 自动变现 + 外链反哺区 */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Is this your agency? Claim &amp; Upgrade this Profile
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Update your case studies, add a Verified badge, or pin your agency to the top of
                your stack category to capture high-intent B2B buyers.
              </p>
            </div>
            <Link
              href="/submit/"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
            >
              Claim / Upgrade ($199/mo)
            </Link>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <div className="text-xs font-medium text-slate-700">
              Embed &ldquo;Featured on {SITE_CONFIG.name}&rdquo; Badge (Free Backlink Boost):
            </div>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[11px] text-slate-200">
              <code>{badgeHtml}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
