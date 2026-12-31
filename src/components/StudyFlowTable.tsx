import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ACCENT_STYLES, CATEGORY_ICONS, formatCategoryNumber } from '../lib/accents';
import { CategoryGroup, CategoryItem } from '../types/aiStack';
import { StudyFlowDiagram } from './StudyFlowDiagram';

interface StudyFlowTableProps {
  onOpenInsights: (category: CategoryItem, focusedToolId?: string) => void;
}

type GroupFilter = 'all' | CategoryGroup;

const GROUP_FILTERS: Array<{ key: GroupFilter; label: string }> = [
  { key: 'all', label: 'All 14 Flows' },
  { key: 'core', label: 'Core Daily' },
  { key: 'creative-media', label: 'Creative & Media' },
  { key: 'dev-automation', label: 'Dev & Automation' },
  { key: 'knowledge', label: 'Knowledge & OS' },
];

export function StudyFlowTable({ onOpenInsights }: StudyFlowTableProps) {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');

  const rows = useMemo(() => {
    if (groupFilter === 'all') return CATEGORIES;
    return CATEGORIES.filter((cat) => cat.groups.includes(groupFilter));
  }, [groupFilter]);

  return (
    <section
      id="study-flow"
      aria-labelledby="study-flow-heading"
      className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0D131F]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Overall Visual Reference</span>
            </p>
            <h2
              id="study-flow-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance"
            >
              Study Flow Chart &amp; Purpose Matrix
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Color-coded overview of how each of the 14 AI categories works end-to-end, what purpose it serves, and a direct browser link to launch the primary tool.
            </p>
          </div>

          {/* Group filter tabs */}
          <div
            role="tablist"
            aria-label="Filter study flow table by group"
            className="flex flex-wrap gap-1.5 shrink-0"
          >
            {GROUP_FILTERS.map((opt) => {
              const isActive = groupFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setGroupFilter(opt.key)}
                  className={`h-8 px-3 rounded-md text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-slate-900 border-slate-900 text-white dark:bg-slate-100 dark:border-slate-100 dark:text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 dark:bg-[#111827] dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinctly color-coded overall Study Flow table */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#111827]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1040px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-400">
                  <th scope="col" className="py-3.5 pl-4 pr-3 w-52">
                    Category
                  </th>
                  <th scope="col" className="py-3.5 px-3 w-64">
                    For What Purpose
                  </th>
                  <th scope="col" className="py-3.5 px-3">
                    Study Flow Chart (How It Works)
                  </th>
                  <th scope="col" className="py-3.5 pl-3 pr-4 w-48 text-right">
                    Start Here / Link
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {rows.map((category) => {
                  const Icon = CATEGORY_ICONS[category.icon];
                  const style = ACCENT_STYLES[category.accent];
                  const primaryTool =
                    category.tools.find((t) => t.isTopPick) ?? category.tools[0];

                  return (
                    <tr
                      key={category.id}
                      className={`transition-colors ${style.rowTint}`}
                    >
                      {/* Category with distinct color swatch & icon */}
                      <td className="py-3.5 pl-4 pr-3 align-middle">
                        <button
                          type="button"
                          onClick={() => onOpenInsights(category)}
                          className="group flex items-center gap-3 text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
                        >
                          <div
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${style.iconBox}`}
                            aria-hidden="true"
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <span className={`block font-mono text-[11px] font-semibold tabular-nums ${style.numText}`}>
                              {formatCategoryNumber(category.number)}
                            </span>
                            <span className="block font-display text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:underline truncate">
                              {category.title}
                            </span>
                          </div>
                        </button>
                      </td>

                      {/* Purpose */}
                      <td className="py-3.5 px-3 align-middle">
                        <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                          {category.studyFlow.purpose}
                        </p>
                      </td>

                      {/* Visual Study Flow Chart */}
                      <td className="py-3.5 px-3 align-middle">
                        <StudyFlowDiagram
                          studyFlow={category.studyFlow}
                          accent={category.accent}
                          mode="table"
                        />
                        <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400 leading-snug max-w-2xl">
                          {category.studyFlow.howItWorks}
                        </p>
                      </td>

                      {/* Direct browser opening link + full modal button */}
                      <td className="py-3.5 pl-3 pr-4 align-middle text-right">
                        <div className="inline-flex flex-col items-end gap-1.5">
                          {primaryTool?.url ? (
                            <a
                              href={primaryTool.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:border-blue-500/60 hover:text-blue-600 dark:hover:border-blue-400/60 dark:hover:text-blue-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                              <span>Open {primaryTool.shortName ?? primaryTool.name}</span>
                              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              {primaryTool?.name}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenInsights(category, primaryTool?.id)}
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold hover:underline cursor-pointer ${style.subtleText}`}
                          >
                            <span>Full details</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
