import Link from 'next/link';
import { Layers, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, STACK_CATALOG } from '@/lib/config';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Layers className="h-4 w-4" />
          </span>
          <span className="text-lg">{SITE_CONFIG.name}</span>
          <span className="hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 sm:inline-block">
            2026 Index
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {STACK_CATALOG.slice(0, 4).map((stack) => (
            <Link
              key={stack.slug}
              href={`/stack/${stack.slug}/`}
              className="transition-colors hover:text-slate-950"
            >
              {stack.shortName}
            </Link>
          ))}
          <Link
            href="/geo-audit/"
            className="font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
          >
            GEO Audit ($49)
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/submit/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
          >
            <span>Get Featured</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
