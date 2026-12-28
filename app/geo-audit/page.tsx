import type { Metadata } from 'next';
import { GeoAuditClient } from '@/components/GeoAuditClient';

export const metadata: Metadata = {
  title: 'Free GEO & AI Search Visibility Audit ($49 Full Report)',
  description:
    'Check if ChatGPT Search, Perplexity, and Google AI Overviews cite your B2B brand. Get an instant GEO readiness preview and full 18-point remediation report.',
};

export default function GeoAuditPage() {
  return <GeoAuditClient />;
}
