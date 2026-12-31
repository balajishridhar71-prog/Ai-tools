import { ExternalLink, Play } from 'lucide-react';
import { SOURCE_VIDEO_URL, TOTAL_CATEGORIES, TOTAL_TOOLS, TOTAL_TOP_PICKS } from '../data/categories';

interface HeroProps {
  matchingCategories: number;
  matchingTools: number;
  isFiltered: boolean;
}

export function Hero({ matchingCategories, matchingTools, isFiltered }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/70 bg-gradient-to-b from-white via-slate-50 to-slate-50 dark:from-[#0F1523] dark:via-[#0B0F17] dark:to-[#0B0F17]"
    >
      {/* Subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 dark:opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-50 dark:from-[#0B0F17] to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-4xl">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.15] text-balance">
            The 14 AI Tool Categories — 56 Tools &amp; Real-World Stack
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Stop using one AI for everything — explore 56 tools across 14 categories with real-world production insights.
          </p>

          {/* Compact stats & source link row */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono font-semibold text-base text-slate-900 dark:text-white tabular-nums">
                  {isFiltered ? `${matchingCategories}/${TOTAL_CATEGORIES}` : TOTAL_CATEGORIES}
                </span>
                <span className="text-slate-500 dark:text-slate-400">Categories</span>
              </div>

              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700 select-none">
                ·
              </span>

              <div className="flex items-baseline gap-1.5">
                <span className="font-mono font-semibold text-base text-slate-900 dark:text-white tabular-nums">
                  {isFiltered ? `${matchingTools}/${TOTAL_TOOLS}` : TOTAL_TOOLS}
                </span>
                <span className="text-slate-500 dark:text-slate-400">Tools</span>
              </div>

              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700 select-none">
                ·
              </span>

              <div className="flex items-baseline gap-1.5">
                <span className="font-mono font-semibold text-base text-amber-600 dark:text-amber-400 tabular-nums">
                  {TOTAL_TOP_PICKS}
                </span>
                <span className="text-slate-500 dark:text-slate-400">Team-Tested Picks</span>
              </div>
            </div>

            <a
              href={SOURCE_VIDEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/80 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-blue-500/60 hover:text-blue-600 dark:hover:border-blue-400/60 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Play className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" aria-hidden="true" />
              <span>Watch Source Breakdown</span>
              <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
