import type { Metadata } from 'next';
import { Check, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Submit or Feature Your Agency',
  description:
    'Get your Clay, n8n, Voice AI, or GEO agency listed in front of high-intent B2B buyers.',
};

const PLANS = [
  {
    name: 'Standard Listing',
    price: '$0',
    period: 'forever',
    description: 'Get indexed in our daily-synced directory and category comparison tables.',
    features: [
      'Dedicated SEO agency profile page',
      'Stack & pricing model tags',
      'Reviewed within 5–7 business days',
    ],
    cta: 'Submit Free Listing',
    href: SITE_CONFIG.checkoutUrls.freeSubmitForm,
    highlighted: false,
  },
  {
    name: 'Featured Partner',
    price: '$199',
    period: '/month',
    description: 'Pin your agency at the top of your primary stack category and earn a Verified badge.',
    features: [
      'Pinned top-3 placement in stack category',
      'Verified & Featured partner badges',
      'Do-follow backlink to your main website',
      'Priority review within 24 hours',
    ],
    cta: 'Get Featured Now',
    href: SITE_CONFIG.checkoutUrls.featuredMonthly,
    highlighted: true,
  },
  {
    name: 'Category Spotlight',
    price: '$499',
    period: '/month',
    description: 'Maximum visibility across the homepage, category pages, and inbound buyer matching.',
    features: [
      'Everything in Featured Partner',
      'Homepage top-row pinned spotlight',
      'Custom case study callout box',
      'Direct inbound B2B lead forwarding',
    ],
    cta: 'Claim Spotlight Slot',
    href: SITE_CONFIG.checkoutUrls.spotlightMonthly,
    highlighted: false,
  },
];

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Put Your Agency in Front of High-Intent B2B Buyers
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          If one closed Clay, n8n, or GEO retainer brings you $5,000+/month, a featured placement
          pays for itself 25x over on a single lead.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          When checking out via PayPal, include your agency name &amp; website URL in the payment note for 24-hour activation.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col justify-between rounded-3xl border p-7 ${
              plan.highlighted
                ? 'border-slate-900 bg-slate-950 text-white shadow-xl'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div>
              <div className="text-sm font-semibold">{plan.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                <span className={`text-xs ${plan.highlighted ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.period}
                </span>
              </div>
              <p
                className={`mt-3 text-xs leading-relaxed ${
                  plan.highlighted ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {plan.description}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.highlighted ? 'text-emerald-400' : 'text-slate-900'
                      }`}
                    />
                    <span className="text-xs">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={plan.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                plan.highlighted
                  ? 'bg-white text-slate-950 hover:bg-slate-200'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {plan.cta} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
