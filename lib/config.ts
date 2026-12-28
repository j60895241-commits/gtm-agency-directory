/**
 * 站点全局配置与变现入口配置
 * 后续只需修改此处的联盟链接（Affiliate URLs）与收款链接（Lemon Squeezy / Stripe），全站自动同步生效。
 */

export const SITE_CONFIG = {
  name: 'StackRank',
  tagline: 'Verified GTM, Clay, n8n, Voice AI & GEO Agencies',
  description:
    'The independent directory comparing verified Clay GTM engineers, n8n workflow studios, AI Voice Agent builders, and GEO/AEO search agencies—with transparent retainers, stack badges, and real case studies.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://j60895241-commits.github.io/gtm-agency-directory',
  contactEmail: 'hello@stackrank.directory',
  // 替换为你自己的 Lemon Squeezy / Stripe Checkout 链接即可自动收款
  checkoutUrls: {
    featuredMonthly: 'https://checkout.lemonsqueezy.com/buy/your-featured-plan',
    spotlightMonthly: 'https://checkout.lemonsqueezy.com/buy/your-spotlight-plan',
    freeSubmitForm: 'https://github.com/j60895241-commits/gtm-agency-directory/issues/new?title=Submit+Agency+Listing&body=Agency+Name:%0AWebsite:%0APrimary+Stacks+(Clay/n8n/GEO/Voice+AI):%0ALocation:%0AMinimum+Monthly+Retainer:',
  },
};

export interface StackMeta {
  slug: string;
  name: string;
  shortName: string;
  headline: string;
  description: string;
  avgRetainer: string;
  affiliateName: string;
  affiliateOffer: string;
  affiliateUrl: string;
}

export const STACK_CATALOG: StackMeta[] = [
  {
    slug: 'clay',
    name: 'Clay GTM Engineering',
    shortName: 'Clay',
    headline: 'Best Clay GTM & Outbound Engineering Agencies (2026)',
    description:
      'Vetted Clay solution partners building multi-source waterfall enrichment tables, signal-based outbound pipelines, and automated CRM syncs.',
    avgRetainer: '$3,500 – $10,000/mo',
    affiliateName: 'Clay',
    affiliateOffer: 'Build waterfall enrichment tables with 100+ data providers',
    affiliateUrl: 'https://www.clay.com/?via=stackrank',
  },
  {
    slug: 'n8n',
    name: 'n8n Workflow Automation',
    shortName: 'n8n',
    headline: 'Best n8n AI Workflow & Automation Agencies (2026)',
    description:
      'Engineering-led automation studios specializing in self-hosted n8n infrastructure, autonomous AI agents, API orchestration, and internal ops.',
    avgRetainer: '$2,500 – $8,000/mo',
    affiliateName: 'n8n Cloud',
    affiliateOffer: 'Deploy AI workflows & agent pipelines with full code control',
    affiliateUrl: 'https://n8n.io/?via=stackrank',
  },
  {
    slug: 'geo',
    name: 'GEO & AEO (AI Search)',
    shortName: 'GEO / AEO',
    headline: 'Best GEO & AEO Agencies for ChatGPT & Perplexity Visibility (2026)',
    description:
      'Specialized Generative Engine Optimization agencies helping B2B brands win citations in ChatGPT Search, Perplexity, Claude, and Google AI Overviews.',
    avgRetainer: '$4,000 – $12,000/mo',
    affiliateName: 'Apify',
    affiliateOffer: 'Scrape & monitor live SERP and AI search visibility at scale',
    affiliateUrl: 'https://apify.com/?fpr=stackrank',
  },
  {
    slug: 'voice-ai',
    name: 'AI Voice Agents (Retell & Vapi)',
    shortName: 'Voice AI',
    headline: 'Best AI Voice Agent & Receptionist Agencies (Retell / Vapi)',
    description:
      'Certified voice AI builders deploying sub-500ms inbound receptionists, speed-to-lead callbacks, and automated appointment setters for B2B & local services.',
    avgRetainer: '$1,500 – $5,000/mo',
    affiliateName: 'Retell AI',
    affiliateOffer: 'Launch human-like AI voice agents with built-in telephony',
    affiliateUrl: 'https://www.retellai.com/?via=stackrank',
  },
  {
    slug: 'outbound',
    name: 'Cold Email Infrastructure',
    shortName: 'Outbound Infra',
    headline: 'Best B2B Cold Email & Multi-Channel Outbound Agencies (2026)',
    description:
      'Deliverability-first outbound agencies running multi-domain inbox rotation on Instantly, Smartlead, and HeyReach to book qualified sales meetings.',
    avgRetainer: '$2,500 – $7,500/mo',
    affiliateName: 'Instantly.ai',
    affiliateOffer: 'Scale cold email with unlimited warmed-up sending accounts',
    affiliateUrl: 'https://instantly.ai/?via=stackrank',
  },
];

export interface Agency {
  id: string;
  slug: string;
  name: string;
  website: string;
  tagline: string;
  summary: string;
  stacks: string[]; // 对应 STACK_CATALOG.slug
  region: string;
  country: string;
  minRetainer: number; // USD / month
  pricingLabel: string;
  pricingModel: 'Monthly Retainer' | 'Project-Based' | 'Pay-Per-Meeting' | 'Hybrid';
  verified: boolean;
  featured: boolean;
  caseStudyHighlight: string;
  bestFor: string[];
  source: string;
  updatedAt: string;
}
