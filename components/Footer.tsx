import Link from 'next/link';
import { SITE_CONFIG, STACK_CATALOG } from '@/lib/config';

export function Footer({ lastSyncedAt }: { lastSyncedAt?: string }) {
  const formattedDate = lastSyncedAt
    ? new Date(lastSyncedAt).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-base font-semibold text-slate-900">{SITE_CONFIG.name}</div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Independent, auto-updated directory of vetted Clay GTM studios, n8n workflow engineers,
              AI Voice Agent builders, and GEO/AEO search agencies.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Auto-synced daily via automated data pipeline · Last updated {formattedDate}
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Browse by Stack
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {STACK_CATALOG.map((stack) => (
                <li key={stack.slug}>
                  <Link href={`/stack/${stack.slug}/`} className="hover:text-slate-950">
                    Best {stack.name} Agencies
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Recommended GTM Tools
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {STACK_CATALOG.map((stack) => (
                <li key={stack.affiliateName}>
                  <a
                    href={stack.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="hover:text-slate-950"
                  >
                    {stack.affiliateName} — {stack.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Some tool links may earn an affiliate commission at no extra cost to you.</p>
          <div className="flex gap-4">
            <Link href="/submit/" className="hover:text-slate-700">
              Submit / Claim Agency
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
